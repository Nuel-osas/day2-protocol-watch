// Checks every claim the class and the app make, against the live networks. Moves no money.
//
//   1. All three networks serve their current protocol config over GraphQL.
//   2. The publish charge is on where the class says, with the rates the class quotes.
//   3. GraphQL serves only versions a network ran: mainnet went 142 -> 144 and has no config for 143.
//   4. sui::clock::borrow and sui::derived_object::release are in the framework on testnet and mainnet.
//   5. Each recorded testnet transaction (scripts/verified-run.json) still reads back with the same
//      status and gas, and its computation_cost contains exactly the charge the calculator computes.
//   6. The class package on testnet is at version 2 with stamp::age_ms, and its UpgradeCap says so.
//   7. Since 4 September 2026: mainnet ran protocol 135 that day, and each change the deck lists
//      between 135 and 145 reads back from the two configs with the values the deck quotes.
//   8. The framework functions those changes added are on mainnet, and public full nodes refuse
//      JSON-RPC.
//   9. The whats_new position on testnet is PositionV1 at version 1 and PositionV2 at version 2,
//      at the same id.
//
// Usage: pnpm verify
import { readFileSync } from 'node:fs';
import { chargeFor, ratesFrom } from '../src/lib/charge.ts';
import { gql } from '../src/lib/graphql.ts';
import { inspect } from '../src/lib/inspect.ts';
import { NETWORKS } from '../src/lib/networks.ts';
import { fetchAll, fetchConfig, fetchHistory } from '../src/lib/protocol.ts';

type Run = { label: string; digest: string; status: string; gasBudget: string; computationCost: string; storageCost: string; storageRebate: string; charge: string };
const record = JSON.parse(readFileSync(new URL('./verified-run.json', import.meta.url), 'utf8')) as {
	package: { originalId: string; v2: string; upgradeCap: string };
	runs: Run[];
};

let failed = 0;
const check = (ok: boolean, label: string, detail = '') => {
	console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? `  ${detail}` : ''}`);
	if (!ok) failed++;
};

// 1
const configs = await fetchAll();
for (const n of NETWORKS) check(configs[n].version > 0 && Object.keys(configs[n].flags).length > 100, `${n} serves protocol ${configs[n].version}`, `${Object.keys(configs[n].flags).length} flags, ${Object.keys(configs[n].params).length} params`);

// 2
for (const n of NETWORKS) {
	const r = ratesFrom(configs[n]);
	const ok = r.ok && r.rates.enabled && r.rates.fixed === 1_000_000_000n && r.rates.perModule === 10_000_000n && r.rates.perDependency === 10_000_000n && r.rates.maxCommandsPerPtb === 5 && r.rates.maxModules === 64;
	check(ok, `${n}: publish charge on, 1 SUI + 0.01 per module + 0.01 per dependency, 5 per PTB, 64 modules`);
}

// 3
// Looks for the step anywhere in the history, not as the last one, so the check still passes after
// mainnet's next upgrade (mainnet-v1.85.3 carries 145).
const history = await fetchHistory('mainnet', 1);
const at144 = history.findIndex((h) => h.version === 144);
const step = at144 > 0 ? [history[at144 - 1].version, 144] : [];
check(JSON.stringify(step) === '[142,144]', 'mainnet went from 142 straight to 144', `${step.join(' -> ')} at ${history[at144]?.startedAt}; now ${history[history.length - 1]?.version}`);
check((await fetchConfig('mainnet', 143)) === null, 'mainnet has no config for 143 (never ran it)');
const m142 = await fetchConfig('mainnet', 142);
check(m142?.flags.package_publish_charge === false, 'mainnet 142 had the charge off');

// 4
for (const n of ['testnet', 'mainnet'] as const) {
	const d = await gql<{ package: { clock: { function: { name: string } | null }; derived: { function: { name: string } | null } } }>(
		n,
		'{ package(address: "0x2") { clock: module(name: "clock") { function(name: "borrow") { name } } derived: module(name: "derived_object") { function(name: "release") { name } } } }',
	);
	check(d.package.clock.function?.name === 'borrow' && d.package.derived.function?.name === 'release', `${n}: 0x2 has clock::borrow and derived_object::release`);
}

// 5
for (const run of record.runs) {
	const x = await inspect('testnet', run.digest);
	const same = x.status === run.status && x.computationCost === BigInt(run.computationCost) && x.storageCost === BigInt(run.storageCost) && x.storageRebate === BigInt(run.storageRebate) && String(x.gasBudget) === run.gasBudget;
	const rates = ratesFrom(configs.testnet);
	const computed = rates.ok ? x.commands.reduce((s, c) => s + chargeFor(rates.rates, c), 0n) : -1n;
	check(same && x.charge === BigInt(run.charge) && computed === x.charge, run.label, `${run.digest} charge ${x.charge} computation ${x.computationCost}`);
}

// 6
const pkg = await gql<{ v2: { version: number; asMovePackage: { module: { function: { name: string } | null } | null } | null } | null; cap: { asMoveObject: { contents: { json: { version: string; package: string } } } | null } | null }>(
	'testnet',
	`{ v2: object(address: "${record.package.v2}") { version asMovePackage { module(name: "stamp") { function(name: "age_ms") { name } } } }
	   cap: object(address: "${record.package.upgradeCap}") { asMoveObject { contents { json } } } }`,
);
check(pkg.v2?.asMovePackage?.module?.function?.name === 'age_ms', 'class package v2 has stamp::age_ms', record.package.v2);
const cap = pkg.cap?.asMoveObject?.contents.json;
check(cap?.version === '2' && cap.package === record.package.v2, 'UpgradeCap points at v2', JSON.stringify(cap));

// 7
// Mainnet's version on 4 September is the last one that started on or before that day.
const long = await fetchHistory('mainnet', 3);
const SEP4 = Date.parse('2026-09-04T23:59:59Z');
const onSep4 = long.filter((h) => Date.parse(h.startedAt) <= SEP4).at(-1);
check(onSep4?.version === 135 && !onSep4.truncated, 'mainnet ran protocol 135 on 4 September 2026', `since ${onSep4?.startedAt}`);
const since = long.filter((h) => Date.parse(h.startedAt) > SEP4).map((h) => `${h.version}@${h.startedAt.slice(0, 10)}`);
const UPGRADES = ['136@2026-09-11', '137@2026-09-25', '138@2026-10-09', '139@2026-10-23', '140@2026-11-06', '141@2026-11-07', '142@2026-11-20', '144@2026-12-04', '145@2026-12-09'];
check(UPGRADES.every((u, i) => since[i] === u), 'mainnet upgrades since then: 136, 137, 138, 139, 140, 141, 142, 144, 145', since.join(' '));
const [m135, m145] = await Promise.all([fetchConfig('mainnet', 135), fetchConfig('mainnet', 145)]);
if (!m135 || !m145) throw new Error('mainnet has no config for 135 or 145');
const value = (c: NonNullable<typeof m135>, key: string) => (key in c.flags ? c.flags[key] : key in c.params ? c.params[key] : undefined);
const SINCE_SEP: [string, unknown, unknown, string][] = [
	['mldsa65_auth', false, true, 'ML-DSA-65 accounts'],
	['allow_references_in_ptbs', false, true, 'references between PTB commands'],
	['max_ptb_live_references', null, '64', 'live references per command'],
	['max_ptb_returned_references', null, '16', 'references returned per command'],
	['max_ptb_total_returned_references', null, '256', 'references returned per transaction'],
	['ptb_tx_context_restrictions', false, true, 'TxContext rules in PTBs'],
	['disable_id_leak_verifier', false, true, 'ID leak verifier off'],
	['enable_allowances', false, true, 'allowances'],
	['check_object_funds_withdraw_in_execution', false, true, 'object withdrawals checked in execution'],
	['max_num_accumulator_events', undefined, '1024', 'accumulator events per transaction'],
	['storage_rebate_rate', '9900', '9999', 'storage rebate 99% -> 99.99%'],
	['obj_access_cost_read_per_package_kb', undefined, '154', 'package reads charged per KiB'],
	['package_publish_charge', undefined, true, 'publish charge'],
	['gas_model_version', '14', '15', 'gas model'],
	['execution_version', '4', '5', 'execution version'],
	['disable_effects_tx_dependencies', false, true, 'effects without dependencies'],
	['defer_owned_object_double_spend', false, true, 'double spends deferred'],
	['allowed_proposers', false, true, 'named proposers'],
	['staggered_submission_signal', undefined, true, 'staggered submission'],
	['secp256r1_ecrecover_checks_x_below_p', undefined, true, 'secp256r1_ecrecover aborts on overflow'],
	['check_groth16_pvk_length', undefined, true, 'groth16 aborts on a bad key'],
	['clock_borrow_cost_base', undefined, '52', 'clock::borrow priced'],
];
for (const [key, before, after, label] of SINCE_SEP) {
	const [b, a] = [value(m135, key), value(m145, key)];
	// Off, unset and not yet in the binary all mean the same thing at 135: the feature was not there.
	const off = (x: unknown) => x === undefined || x === false || x === null;
	const beforeOk = off(before) ? off(b) : b === before;
	check(beforeOk && a === after, `135 -> 145: ${label}`, `${key}: ${JSON.stringify(b)} -> ${JSON.stringify(a)}`);
}

// 8
type Fn = { function: { name: string } | null } | null;
const fw = await gql<{ std: { version: number; v: Fn; k: Fn; c: Fn; r: Fn; t: Fn } | null; sui: { version: number; a: Fn; b: Fn; d: Fn } | null }>(
	'mainnet',
	`{ std: package(address: "0x1") { version v: module(name: "vector") { function(name: "replace_range") { name } } k: module(name: "vector") { function(name: "keep_range") { name } }
	     c: module(name: "vector") { function(name: "copy_range") { name } } r: module(name: "vector") { function(name: "remove_range") { name } } t: module(name: "vector") { function(name: "truncate") { name } } }
	   sui: package(address: "0x2") { version a: module(name: "allowance") { function(name: "balance_spend") { name } } b: module(name: "clock") { function(name: "borrow") { name } } d: module(name: "derived_object") { function(name: "release") { name } } } }`,
);
const stdOk = !!(fw.std?.v?.function && fw.std.k?.function && fw.std.c?.function && fw.std.r?.function && fw.std.t?.function);
check(stdOk && (fw.std?.version ?? 0) >= 26, 'mainnet 0x1: vector replace_range, keep_range, copy_range, remove_range, truncate', `0x1 v${fw.std?.version}`);
const suiOk = !!(fw.sui?.a?.function && fw.sui.b?.function && fw.sui.d?.function);
check(suiOk && (fw.sui?.version ?? 0) >= 62, 'mainnet 0x2: allowance::balance_spend, clock::borrow, derived_object::release', `0x2 v${fw.sui?.version}`);
for (const n of NETWORKS) {
	const res = await fetch(`https://fullnode.${n}.sui.io:443`, {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'sui_getLatestCheckpointSequenceNumber', params: [] }),
	});
	const body = (await res.json().catch(() => null)) as { error?: { code: number; message: string } } | null;
	check(body?.error?.code === -32601 && /deprecated/i.test(body.error.message), `${n}: the public full node refuses JSON-RPC`, body?.error?.message.slice(0, 60) ?? `HTTP ${res.status}`);
}

// 9
const POSITION = '0x47db6eaa586a50d5533430fd89da0f96afc994424747e5cad2f51da9870ffd4a';
const PACKAGE = '0xe737d7d7be862110d1c480e0ae21ef419be40ba380e38328b8cc2acb1c0b24e0';
const pos = await gql<{ v1: { asMoveObject: { contents: { type: { repr: string } } } | null } | null; v2: { asMoveObject: { contents: { type: { repr: string } } } | null } | null }>(
	'testnet',
	`{ v1: object(address: "${POSITION}", version: 1) { asMoveObject { contents { type { repr } } } }
	   v2: object(address: "${POSITION}", version: 2) { asMoveObject { contents { type { repr } } } } }`,
);
const [t1, t2] = [pos.v1?.asMoveObject?.contents.type.repr, pos.v2?.asMoveObject?.contents.type.repr];
check(t1 === `${PACKAGE}::position::PositionV1` && t2 === `${PACKAGE}::position::PositionV2`, 'whats_new: same id, PositionV1 at version 1, PositionV2 at version 2', `${t1?.split('::').slice(1).join('::')} -> ${t2?.split('::').slice(1).join('::')}`);

console.log(failed ? `\n${failed} FAILED` : '\nPASS: all checks');
process.exit(failed ? 1 : 0);
