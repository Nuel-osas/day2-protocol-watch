// Day 2 deck: What Changed on Sui (15 slides) and speaker notes. Run: pnpm slides
// Rhythm: what changed and why it matters, the publish charge (calculation, where it shows, the
// budget trap, failed transactions still pay, pricing a release), new framework functions, new
// errors and API changes, what each network runs now, transaction expiry (one slide), habits for
// upgrade weeks, the Protocol Watch demo, hands on, take home.
// Facts: Sui GraphQL read on 4 Dec 2026 (pnpm verify), the release notes of mainnet-v1.84.1 and
// mainnet-v1.85.2, the pull requests linked on each slide, and our testnet runs (scripts/verified-run.json).
const path = require('node:path');
const { createDeck, assets } = require('./deck-kit.cjs');

const LIVE = 'https://day2-protocol-watch.vercel.app';
const REPO = 'https://github.com/Nuel-osas/day2-protocol-watch';
const PR = (n) => `https://github.com/MystenLabs/sui/pull/${n}`;
const REL_142 = 'https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.84.1';
const REL_144 = 'https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2';
const OUT = process.env.SLIDES_OUT || path.join(__dirname, 'Day2_What_Changed_on_Sui.pptx');
const NOTES = path.join(__dirname, 'day2-speaker-notes.md');

const RUN = {
	publish: 'EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj',
	trap: 'EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ',
	aborted: 'ERF7B94a5fw6Nq49BbvpGjH9vU9pCxYoLijoZB6oDYSZ',
	upgrade: 'HAYUGs7dCio9VUi9d9KwWXWpb9DsVAbimNyF2mF5DoRa',
	use: '99H6MMvZ1KcXTTdoHaghzdSRdi6ZLiGivwpZravjJje8',
};
const short = (d) => `${d.slice(0, 8)}...${d.slice(-4)}`;

const d = createDeck({
	title: 'What Changed on Sui: The Latest Protocol Upgrades and What They Mean for Your Code',
	subject: 'Day 2, SuiHub Lagos, December 2026',
	footerLeft: 'WHAT CHANGED ON SUI · SUIHUB LAGOS',
	footerRight: 'DAY 2 · PROTOCOL UPGRADES',
	total: 15,
	glow: path.join(assets, 'cover-glow.png'),
});

let img = 0;
const image = (s, file, x, y, w, h) => s.addImage({ path: path.join(assets, file), x, y, w, h, objectName: `img-${++img}` });

// 01 Cover
d.cover({
	glyph: '≠',
	name: 'what changed',
	subtitle: 'The latest Sui protocol upgrades and your code',
	blurb: 'Mainnet moved from protocol 142 to 144 this week. What changed, what it costs, what it breaks, and a tool that tells you before your deploy does.',
	link: LIVE,
	label: '[ DAY 2 · SUIHUB LAGOS · DECEMBER 2026 ]',
	note: {
		explain: 'Today is an upgrade briefing. Sui changed a lot in the last month: publishing now costs money, the framework got new functions, validators return new errors, and two networks are previewing features mainnet does not have. We go through each change, what it means for code you have already written, and the habits that keep you ahead of the next one.',
		show: `Open ${LIVE} on the projector. Point at the three cards: mainnet 144 since 4 December, testnet 144 since 26 November, devnet 145.`,
		ask: 'Who has a deploy script with a hard-coded gas budget in it?',
		answer: 'Most hands go up. Keep them in mind: by slide 6 some of those scripts are losing money.',
		next: 'Why this matters.',
		refs: `${LIVE} ; ${REPO}`,
	},
});

// 02 Why it matters
d.statement({
	eyebrow: 'WHAT CHANGED AND WHY IT MATTERS',
	line1: 'Sui upgrades every few weeks. Most teams find out from a failed deploy.',
	line2: 'On 4 December mainnet\nwent from 142 to 144.',
	body: 'It skipped 143, so two upgrades landed at once. The biggest one for builders: every package publish and upgrade now pays at least 1 SUI. Testnet got the same version eight days earlier. Devnet is already on 145.',
	note: {
		explain: 'A protocol upgrade changes the rules every validator follows, at an epoch boundary, for everyone at once. You do not opt in. The features are written months ahead behind flags, and each protocol version switches some on. That is why reading the protocol config tells you exactly what a network does today. Mainnet went straight from 142 to 144 at epoch 1331, 00:05 UTC on 4 December, so it got the 143 changes (the publish charge, a new execution version) and the 144 changes (staggered submission) in one step.',
		show: 'In Protocol Watch, section 02, mainnet: the step 142 to 144, and the note that 143 was skipped.',
		ask: 'Where would you have read about this before today?',
		answer: 'Release notes on GitHub, if you watch them. Most people do not. That is the gap today closes.',
		next: 'The last month on each network.',
		refs: `${REL_144} ; Sui GraphQL epochs(last: 50) on mainnet`,
	},
});

// 03 The last month
{
	const s = d.slide({
		eyebrow: 'READ FROM SUI GRAPHQL, 4 DEC 2026',
		title: 'The last month on each network',
		subtitle: 'When each network moved, read from its epochs. Testnet runs a version first, then mainnet, usually one or two weeks later.',
		note: {
			explain: 'Testnet went to 142 on 11 November and 144 on 26 November. Mainnet went to 141 on 7 November, 142 on 20 November and 144 today, the 4th. Both skipped 143. Devnet was restarted on 30 November directly at 145, so it has no history before that. The pattern to remember: anything on testnet today is usually on mainnet in one to two weeks, which is your window to test.',
			show: 'Protocol Watch, section 01: the three cards, then section 02 with the testnet tab.',
			ask: 'Testnet got 144 on 26 November. What should a team have done that week?',
			answer: 'Publish their package on testnet with their real deploy script, and find the budget problem there instead of on mainnet today.',
			next: 'The change you will feel first: the publish charge.',
			refs: `${LIVE} (section 01 and 02) ; pnpm verify`,
		},
	});
	d.table(s, [
		['Network', 'Now', 'Since', 'Before that', 'Note'],
		['Mainnet', '144', '4 Dec 2026, epoch 1331', '142, from 20 Nov', '143 skipped: two upgrades at once'],
		['Testnet', '144', '26 Nov 2026, epoch 1296', '142, from 11 Nov', '143 skipped too'],
		['Devnet', '145', '30 Nov 2026, restart', 'none', 'Restarted at 145, no older history'],
	], { widths: [1.7, 1.1, 3.0, 2.4, 3.35], rowH: 0.62, size: 15, y: 2.95 });
	d.bar(s, 'Whatever testnet runs today usually reaches mainnet within one or two weeks. That is your test window.', 5.85);
}

// 04 The charge: how it is calculated
{
	const s = d.slide({
		eyebrow: 'THE PUBLISH CHARGE · PR #28637',
		title: 'Publishing now costs at least 1 SUI',
		subtitle: 'Each Publish or Upgrade command in a transaction pays the charge, in MIST, whatever the gas price.',
		note: {
			explain: 'Protocol 143 turned on a charge for every Publish or Upgrade command: 1 SUI fixed, plus 0.01 SUI per module, plus 0.01 SUI per dependency. A one-module package that depends on std and sui pays 1.03 SUI. Our two-module class package paid 1.04. It does not depend on the gas price, and it is taken before the first command of the transaction runs. Up to 5 Publish or Upgrade commands fit in one PTB and each pays. A dependency listed twice is charged twice. Why: publishing was nearly free, so the chain filled with throwaway packages that every node stores forever.',
			show: 'Protocol Watch, section 03: change modules and dependencies and watch the charge. The rates are read live from the network you pick.',
			ask: 'Your package has 12 modules and depends on std, sui and two other packages. What does a publish cost?',
			answer: '1 + 12 x 0.01 + 4 x 0.01 = 1.16 SUI, before storage and computation.',
			next: 'Where it shows up.',
			refs: `${PR(28637)} ; ${REL_144}`,
		},
	});
	d.steps(s, [
		{ title: '1 SUI', body: 'Fixed, for every Publish or Upgrade command, whatever the package size.' },
		{ title: '+ 0.01 × modules', body: 'For each module in the package. Up to 64 modules per package.' },
		{ title: '+ 0.01 × deps', body: 'For each package in the dependency list. std and sui count: 2. Listed twice, charged twice.' },
		{ title: '× commands', body: 'Up to 5 Publish or Upgrade commands per PTB, each charged. 1 module on std and sui: 1.03 SUI.' },
	], { y: 2.95, h: 3.0, bodySize: 15 });
	d.bar(s, 'Mainnet, testnet and devnet all charge it today. Mainnet since 4 December.', 6.2);
}

// 05 Where it shows
{
	const s = d.slide({
		eyebrow: 'WHERE IT SHOWS · TESTNET, 4 DEC',
		title: 'The charge hides inside computation_cost',
		subtitle: 'Our class package, upgrade_kit: 2 modules, dependencies 0x1 and 0x2. The calculator said 1.04 SUI.',
		note: {
			explain: 'There is no separate line for the charge in the gas summary. It is added to computation_cost. Our publish had computation_cost 1.041 SUI: 1.04 of charge and 0.001 of ordinary computation. Storage was separate, 0.0187 SUI. The upgrade to version 2 paid exactly the same charge. If you track gas per deploy in a dashboard, your computation numbers jumped by a thousand times this week, and nothing is wrong with your code.',
			show: `Protocol Watch, "Check the charge on a real transaction": click "publish, 1.2 SUI budget" (${short(RUN.publish)}), then "upgrade" (${short(RUN.upgrade)}).`,
			ask: 'Your monitoring alerts when computation cost goes above 0.1 SUI. What happens on your next release?',
			answer: 'It fires on every publish and upgrade from now on. Separate the charge out, the way the checker does.',
			next: 'The two traps.',
			refs: `${LIVE} ; scripts/verified-run.json`,
		},
	});
	d.table(s, [
		['Testnet run', 'Budget', 'computation_cost', 'of which charge', 'Storage'],
		[`Publish  ${short(RUN.publish)}`, '1.2 SUI', '1.041 SUI', '1.04 SUI', '0.018658 SUI'],
		[`Upgrade to v2  ${short(RUN.upgrade)}`, '1.2 SUI', '1.041 SUI', '1.04 SUI', '0.017594 SUI'],
		[`Using v2  ${short(RUN.use)}`, '0.05 SUI', '0.001 SUI', 'none', '0.006468 SUI'],
	], { widths: [3.75, 1.55, 2.25, 2.1, 1.9], rowH: 0.62, size: 14.5, y: 2.95, monoCols: [] });
	d.bar(s, 'computation_cost = charge + ordinary computation. Subtract the charge before you compare releases.', 5.85);
}

// 06 The two traps
{
	const s = d.slide({
		eyebrow: 'THE BUDGET TRAP · FAILED TRANSACTIONS PAY',
		title: 'Two ways to lose money on a publish',
		subtitle: 'Both run on testnet with the same package. Signing does not check that a budget covers the charge.',
		note: {
			explain: 'Trap one: a budget below the charge. The wallet or CLI signs it, validators accept it, then it runs out of gas before the first command and the whole budget is spent. We sent a 0.5 SUI budget: InsufficientGas, 0.5 SUI gone, nothing published. Many tutorials and deploy scripts hard-code 0.1 or 0.5 SUI. Trap two: the charge is taken before any command runs, so it is owed even if the publish never happens. Our PTB called a function that aborts, then a Publish. It aborted in command 1 and still paid 1.041 SUI. The PR says it plainly: a later change could reject low budgets at signing, but today it does not.',
			show: `In the checker: "publish, 0.5 SUI budget" (${short(RUN.trap)}), then "abort before the publish" (${short(RUN.aborted)}). Read the verdict lines.`,
			ask: 'How do you avoid trap one without hard-coding 2 SUI everywhere?',
			answer: 'Let the CLI or SDK estimate (it dry-runs, and the dry run includes the charge), or price it first and set the budget from that.',
			next: 'Pricing a release.',
			refs: `${PR(28637)} ; scripts/verified-run.json`,
		},
	});
	d.compare(s,
		{ title: 'Budget below the charge', bullets: ['sui client publish --gas-budget 500000000', 'Signs, runs out of gas before command 1', 'InsufficientGas: all 0.5 SUI spent', short(RUN.trap)], step: 0.62 },
		{ title: 'Abort before the Publish', bullets: ['PTB: stamp::fail, then Publish', 'Aborts in command 1, Publish never runs', 'computation_cost 1.041 SUI: charge paid', short(RUN.aborted)], step: 0.62 },
		{ y: 2.75, h: 3.95 },
	);
}

// 07 Price a release
{
	const s = d.slide({
		eyebrow: 'PRICING A RELEASE',
		title: 'Price it before you send it',
		subtitle: 'Charge from the live rates, storage from your bytecode size, a margin for computation. Then check your script\'s budget.',
		note: {
			explain: 'Three numbers make a safe budget. The charge, exact, from modules and dependencies. Storage, roughly (module bytes plus about 600) times 7,600 MIST, which is 100 storage units per byte at the storage price of 76; for our package object that came to 0.016074 SUI against 0.015732 measured, about 2 percent high. Objects your init creates are extra: our registry and UpgradeCap added 0.0029 SUI, so the calculator adds 0.005 for them. And a small allowance for computation, 0.01, where we measured 0.001. The calculator adds them and rounds up: 1.08 SUI suggested, 1.0597 SUI actually spent. Then type in the budget your deploy script uses: below the charge it tells you that you will lose it. Count dependencies the way the Publish command does: a dry run lists them.',
			show: `${LIVE}#publish: 2 modules, 2 deps, 1,515 bytes, budget 0.5. Then raise the budget to 1.2.`,
			ask: 'Where do you find your module bytes?',
			answer: 'After sui move build: the .mv files under build/<package>/bytecode_modules. Add up their sizes.',
			next: 'What else the framework gained.',
			refs: `${LIVE} ; src/lib/charge.ts`,
		},
	});
	image(s, 'shot-calculator.png', 0.89, 2.72, 7.55, 4.11);
	d.bullets(s, [
		'Charge: exact, per command',
		'Storage: (bytes + 600) × 7,600 MIST',
		'Computation: 0.001 measured, 0.01 allowed',
		'Round up to 0.01 SUI',
		'Below the charge: budget lost',
	], 8.75, 2.85, 3.7, { size: 15.5, step: 0.72 });
}

// 08 New framework functions
{
	const s = d.slide({
		tone: 'dark',
		eyebrow: 'FRAMEWORK · PROTOCOL 141 AND 142',
		title: 'New functions you can use today',
		subtitle: 'On testnet and mainnet. Both are in move/upgrade_kit, published and tested on testnet.',
		note: {
			explain: 'clock::borrow() returns the Clock without it being a transaction input, at the same timestamp as a Clock passed in. So a function that starts needing the time no longer changes its signature, and every caller and PTB built against the old one keeps working. Our version 2 upgrade added age_ms, which needs the time, without a Clock parameter. In tests, set the time on the context builder. derived_object::release gives back a derived address so it can be claimed again: before it, deleting a derived object left its address claimed forever. Anything sent to the old address comes back when it is re-claimed. And Move.toml now takes project-wide [warnings] and [lints].',
			show: `Open move/upgrade_kit/sources/stamp.move and names.move. On testnet, ${short(RUN.use)} claims "suihub", releases it and claims it again: the same id twice.`,
			ask: 'You have a public function today that takes &Clock. Should you remove the parameter?',
			answer: 'No: removing a parameter is not a compatible upgrade. Use borrow() in new functions, and callers of old ones can pass clock::borrow() themselves.',
			next: 'New errors and API changes.',
			refs: `${PR(28241)} ; ${PR(28418)} ; ${PR(28181)}`,
		},
	});
	d.code(s, [
		'// clock::borrow (#28241): read the time, no Clock parameter',
		'public fun new(note: vector<u8>, ctx: &mut TxContext): Stamp {',
		'    let at_ms = clock::borrow().timestamp_ms();',
		'    Stamp { id: object::new(ctx), note, at_ms }',
		'}',
		'',
		'// derived_object::release (#28418): the name can be claimed again, same address',
		'public fun release(registry: &mut Registry, name: Name) {',
		'    let Name { id, .. } = name;',
		'    derived_object::release(&mut registry.id, id);',
		'}',
		'',
		'// Move.toml (#28181): [warnings] unused_variable = "deny"   [lints] public_entry = "deny"',
	].join('\n'), { size: 11.5, y: 2.72, h: 4.12, lang: 'MOVE' });
}

// 09 New errors and API changes
{
	const s = d.slide({
		eyebrow: 'ERRORS AND APIS · RELEASES 1.84 AND 1.85',
		title: 'New errors and API changes',
		subtitle: 'What your client code may now see. Each one is from the release notes, with its pull request.',
		note: {
			explain: 'One: validators keep one pending transaction per gas object version and reject the lower-priced one with OwnedObjectConflict. It is retriable, and full nodes retry it at another validator. If you send two transactions on one gas coin at once, expect it. Two: owned-object double spends are deferred, on since 141. Three: gRPC List calls reject cursors from servers older than 1.83; restart a scan from a ledger position. Four: AffectedAddress filters now include transactions the address sent. Five: verifySignature can check address aliases. Six: simulate keeps the mutability you state for a shared input, so sending mutable true for Clock or Random now fails simulation, as execution does.',
			show: 'Open the 1.85.2 release notes and search for "retriable".',
			ask: 'Your bot sends many transactions from one address, in parallel, on one gas coin. Which change hits you?',
			answer: 'OwnedObjectConflict. Use separate gas coins, or pay gas from the address balance, and retry on that error.',
			next: 'What each network runs right now.',
			refs: `${PR(28519)} ; ${PR(28136)} ; ${PR(28541)} ; ${PR(28535)} ; ${PR(28470)} ; ${PR(28721)}`,
		},
	});
	d.grid(s, [
		{ title: 'OwnedObjectConflict', body: 'Two pending transactions on one gas object: the cheaper is rejected. Retriable. #28519' },
		{ title: 'Double spends deferred', body: 'Owned-object double spends are deferred. On testnet and mainnet since protocol 141. #28136' },
		{ title: 'Old cursors rejected', body: 'gRPC List calls refuse cursors from servers before 1.83. Restart from a ledger position. #28541' },
		{ title: 'AffectedAddress', body: 'Filters now also match transactions sent by the address, sponsored ones too. #28535' },
		{ title: 'Alias-aware signatures', body: 'verifySignature takes checkAddressAliases for accounts that rotated keys. #28470' },
		{ title: 'Simulate is stricter', body: 'Stated mutability of shared inputs is kept. mutable: true for Clock now fails. #28721' },
	], { y: 2.6, h: 1.95, bodySize: 14 });
}

// 10 What each network runs now
{
	const s = d.slide({
		eyebrow: 'RIGHT NOW · READ LIVE',
		title: 'What each network runs',
		subtitle: 'Feature flags, 4 December 2026. Protocol Watch reads them live; this is the class-day snapshot.',
		note: {
			explain: 'The publish charge, deferred double spends and staggered submission are on everywhere. Testnet adds post-quantum ML-DSA-65 accounts (the Day 1 class), Ristretto255 operations and Bulletproofs (confidential amounts). Devnet adds what is furthest out: transactions that expire, the freeze list and coin regulation for regulated stablecoins, and VDFs. "Not in this version" means the network\'s software does not even know the flag yet.',
			show: `${LIVE}#networks: the feature table. Then section 04, everything that differs: 19 keys.`,
			ask: 'Which of these would you build on today, and on which network?',
			answer: 'Mainnet features for production. Testnet for post-quantum and confidential amounts, which are next. Devnet only for experiments: it restarts.',
			next: 'One devnet feature in a minute: transactions that expire.',
			refs: `${LIVE} ; pnpm watch (the report ends with this table)`,
		},
	});
	d.table(s, [
		['Feature', 'Mainnet', 'Testnet', 'Devnet'],
		['Publish and upgrade charge', 'on', 'on', 'on'],
		['Owned-object double spends deferred', 'on', 'on', 'on'],
		['Post-quantum accounts (ML-DSA-65)', 'off', 'on', 'on'],
		['Ristretto255 operations and Bulletproofs', 'off', 'on', 'on'],
		['Transactions that expire', 'off', 'off', 'on'],
		['Freeze list and coin regulation', 'not in this version', 'not in this version', 'on'],
		['Verifiable delay functions', 'off', 'off', 'on'],
	], { widths: [4.9, 2.2, 2.2, 2.25], rowH: 0.5, size: 14, y: 2.75 });
}

// 11 Transaction expiry: one slide
{
	const s = d.slide({
		eyebrow: 'DEVNET ONLY · PR #28542',
		title: 'Transactions that expire',
		subtitle: 'A preview, off on testnet and mainnet. One fact to file away, not to build on yet.',
		note: {
			explain: 'A transaction can now carry min_timestamp and max_timestamp, in whole Unix seconds. Before the window validators reject it with a retriable error, TransactionNotYetValid. After it, it aborts with TransactionExpired. That makes a quote that is valid for 60 seconds, or a payout that cannot run before Friday, a property of the transaction itself. It is on devnet only, and the SDK support is still settling, so file it away and watch for the flag on testnet.',
			show: `${LIVE}#networks: enable_timestamp_transaction_expiration, off, off, on.`,
			ask: 'What would you use it for first?',
			answer: 'Quotes and swaps that must not fill late, signed orders, scheduled payouts.',
			next: 'Habits for upgrade weeks.',
			refs: `${PR(28542)} ; ${REL_144}`,
		},
	});
	d.steps(s, [
		{ title: 'A window', body: 'min_timestamp and max_timestamp on the transaction, in whole Unix seconds.' },
		{ title: 'Too early', body: 'Rejected with a retriable error, TransactionNotYetValid. Send it again later.' },
		{ title: 'Too late', body: 'Aborts with TransactionExpired. A 60-second quote cannot be paid at minute five.' },
		{ title: 'Where', body: 'Devnet only, behind a feature flag. Watch for it on testnet.' },
	], { y: 2.95, h: 3.1, bodySize: 15 });
}

// 12 Habits
{
	const s = d.slide({
		eyebrow: 'HABITS FOR UPGRADE WEEKS',
		title: 'How to stay ahead of the next one',
		subtitle: 'What a team that was not surprised this week did differently.',
		note: {
			explain: 'Price a release before you send it, and stop hard-coding budgets. Slim packages: every module and every dependency now costs 0.01 SUI per publish and per upgrade, so delete dead modules and unused dependencies. Upgrade or republish: both pay the charge; upgrading keeps the original package id and its types, so existing objects keep working, while republishing starts fresh. Use testnet as the rehearsal: it got 144 eight days before mainnet. And read what each network runs yourself, in CI, so the next change arrives as a pull request.',
			show: 'Ask two volunteers to read their own deploy scripts out loud: the gas budget line.',
			ask: 'Which of these six would have saved your last incident?',
			answer: 'Usually the testnet rehearsal or the CI watch. Both are cheap.',
			next: 'The tool: Protocol Watch.',
			refs: `${REPO}#gotchas`,
		},
	});
	d.grid(s, [
		{ title: 'Price before you publish', body: 'Charge + storage + a margin. Never a hard-coded 0.1 or 0.5 SUI budget.' },
		{ title: 'Slim the package', body: 'Each module and dependency costs 0.01 SUI on every publish and upgrade.' },
		{ title: 'Upgrade or republish', body: 'Both pay the charge. Upgrading keeps the original id and types; republishing starts over.' },
		{ title: 'Rehearse on testnet', body: 'Testnet ran 144 eight days before mainnet. Deploy there with your real script.' },
		{ title: 'Read the config', body: 'protocolConfigs on GraphQL is the truth for what a network does today.' },
		{ title: 'Watch it in CI', body: 'A daily job that opens a pull request when a network changes.' },
	], { y: 2.6, h: 1.95, bodySize: 14.5 });
}

// 13 Protocol Watch
{
	const s = d.slide({
		eyebrow: 'THE DEMO',
		title: 'Protocol Watch',
		subtitle: `${LIVE.replace('https://', '')} · no server: the page reads Sui GraphQL from your browser.`,
		note: {
			explain: 'Protocol Watch is what we built for today. It reads the protocol config of all three networks, shows what each runs and what changed in every upgrade a network actually ran, prices a publish from the live rates, and splits a real transaction\'s cost into the charge and the rest. The same code runs as a CLI, pnpm watch, and as a daily GitHub workflow that opens a pull request when a network changes. Its first run, on 4 December, opened pull request 5: mainnet 142 to 144, with the charge switched on.',
			show: `Walk the page top to bottom. Then open ${REPO}/pull/5: the report the workflow wrote.`,
			ask: 'GraphQL has no config for mainnet version 143. Why?',
			answer: 'Mainnet never ran 143: it went from 142 to 144. GraphQL serves the versions a network actually ran.',
			next: 'Your turn.',
			refs: `${LIVE} ; ${REPO} ; ${REPO}/pull/5`,
		},
	});
	image(s, 'shot-upgrades.png', 0.89, 2.72, 7.5, 4.14);
	d.bullets(s, [
		'What each network runs, live',
		'Every upgrade a network ran, diffed',
		'The charge, from the live rates',
		'The charge inside any transaction',
		'pnpm watch and a daily workflow',
	], 8.7, 2.85, 3.75, { size: 15.5, step: 0.72 });
}

// 14 Hands on
{
	const s = d.slide({
		eyebrow: 'HANDS ON',
		title: 'Run it on your own code',
		subtitle: 'Laptop with Node 22, pnpm and the Sui CLI on testnet. At least 3 testnet SUI for step 5.',
		note: {
			explain: 'Steps 1 to 3 need no SUI. Step 4 uses your own package. Step 5 is optional and costs a little over 1 testnet SUI: publish your package with the budget the calculator suggests, then paste the digest into the checker and see the charge in your own transaction.',
			show: 'Do each step on the projector first, then give the room 25 minutes.',
			ask: 'What did the calculator say about the budget in your deploy script?',
			answer: 'Collect three answers. Anyone at 0.1 or 0.5 SUI has found a real bug in their pipeline.',
			next: 'Take home.',
			refs: `${REPO}#run-it`,
		},
	});
	d.steps(s, [
		{ title: 'Clone', body: 'git clone the repo, pnpm install, pnpm dev. Same page, on your laptop.' },
		{ title: 'Rewind', body: 'pnpm watch --at mainnet=142, then pnpm watch: the 4 December report.' },
		{ title: 'Verify', body: 'pnpm verify: every claim from today, re-checked live, no money moved.' },
		{ title: 'Price yours', body: 'sui move build, add up the .mv sizes, price it, check your script\'s budget.' },
		{ title: 'Publish', body: 'Publish it on testnet with that budget. Paste the digest into the checker.' },
	], { y: 2.95, h: 3.3, bodySize: 14.5 });
}

// 15 Take home
d.statement({
	eyebrow: 'TAKE HOME',
	line1: 'The protocol config is the truth. Read it before you ship.',
	line2: 'Publishing costs 1 SUI now.\nThe next change is already on testnet.',
	body: `Price every release, stop hard-coding budgets, rehearse on testnet, and let a daily job turn the next upgrade into a pull request. Code and the workflow: ${REPO.replace('https://', '')}.`,
	note: {
		explain: 'Close on the habit, not the numbers: the numbers will change again, and the habit of reading what each network runs catches every change.',
		show: 'Leave the repo and the live page on screen for questions.',
		ask: 'What will you check in your own pipeline tonight?',
		answer: 'The gas budget in the deploy script, and whether anyone watches testnet.',
		next: 'Questions.',
		refs: `${REPO} ; ${LIVE}`,
	},
});

const header = `# Day 2 Speaker Notes: What Changed on Sui

The latest protocol upgrades and what they mean for your code. SuiHub Lagos, December 2026. Deck: teaching/Day2_What_Changed_on_Sui.pptx (15 slides, rebuilt with \`pnpm slides\`). Demo: ${LIVE}. Repo: ${REPO}.

## Before class

- Open ${LIVE}. The three cards should read mainnet 144, testnet 144, devnet 145 (or newer: if a network moved, section 02 shows the new step, and that is a better class).
- Run \`pnpm verify\` from the repo on the morning of class. Every line should end in PASS. If a network upgraded since 4 December, the rate checks still pass unless the charge itself changed.
- Have the checker ready on testnet with the four example runs (they are buttons under the digest field).
- Students need a laptop with Node 22+, pnpm and the Sui CLI on testnet, and 3 testnet SUI from faucet.sui.io only for the optional publish in the hands-on.

## Run of show (about two hours)

| Slides | Minutes | What happens |
|---|---|---|
| 1 to 3 | 15 | Why upgrades matter, the last month on each network |
| 4 to 7 | 30 | The publish charge: calculation, where it shows, the two traps, pricing a release |
| 8 to 11 | 30 | New framework functions, new errors and APIs, what each network runs, expiry |
| 12 to 13 | 15 | Habits, Protocol Watch |
| 14 to 15 | 30 | Hands on, take home, questions |

## Testnet runs used in class (4 Dec 2026)

- Publish, 1.2 SUI budget: ${RUN.publish} (computation_cost 1.041 SUI = 1.04 charge + 0.001)
- Publish, 0.5 SUI budget: ${RUN.trap} (InsufficientGas, 0.5 SUI lost)
- Abort before the Publish: ${RUN.aborted} (charge paid, nothing published)
- Upgrade to v2: ${RUN.upgrade} (same 1.04 SUI charge)
- v2 in use: ${RUN.use} (clock::borrow, claim, release, claim)

## Sources

- Sui release notes, mainnet-v1.84.1 (protocol 142): ${REL_142}
- Sui release notes, mainnet-v1.85.2 (protocol 144): ${REL_144}
- The publish charge: ${PR(28637)}. clock::borrow: ${PR(28241)}. derived_object::release: ${PR(28418)}. Move.toml lints: ${PR(28181)}. Expiry: ${PR(28542)}.
- Sui GraphQL protocolConfigs and epochs on mainnet, testnet and devnet, read on 4 Dec 2026 (\`pnpm verify\`).

`;

d.save(OUT, NOTES, header).then((r) => console.log(`wrote ${r.out} (${r.slides} slides) and ${r.notesOut}`));
