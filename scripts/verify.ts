// Checks every claim the class and the app make, against the live networks. Moves no money.
//
//   1. All three networks serve their current protocol config over GraphQL.
//   2. The publish charge is on where the class says, with the rates the class quotes.
//   3. GraphQL serves only versions a network ran: mainnet went 142 -> 144 and has no config for 143.
//   4. sui::clock::borrow and sui::derived_object::release are in the framework on testnet and mainnet.
//   5. Each recorded testnet transaction (scripts/verified-run.json) still reads back with the same
//      status and gas, and its computation_cost contains exactly the charge the calculator computes.
//   6. The class package on testnet is at version 2 with stamp::age_ms, and its UpgradeCap says so.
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

console.log(failed ? `\n${failed} FAILED` : '\nPASS: all checks');
process.exit(failed ? 1 : 0);
