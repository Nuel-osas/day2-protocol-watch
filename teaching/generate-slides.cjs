// Day 2 deck: What Changed on Sui (21 slides) and speaker notes. Run: pnpm slides
// Told as the week (3 to 9 Dec 2026): the headline said Q1 2027 while the release put post-quantum
// signing on mainnet in protocol 145, then what is true (how a release becomes the rules, the last
// month per network), what it costs (the publish charge: calculation, where it shows, the two traps,
// pricing), what changes in your code (framework, errors and APIs, testnet's 146, what each network
// runs, expiry), staying ahead (habits, Protocol Watch, hands on), two questions, the line, take home.
// Facts: Sui GraphQL read on 4 and 9 Dec 2026 (pnpm verify), the release notes of mainnet-v1.84.1,
// mainnet-v1.85.2, mainnet-v1.85.3, testnet-v1.86.0 and devnet-v1.86.0, sui-protocol-config at those
// tags, the pull requests linked on each slide, the articles quoted on slide 3 (read 9 Dec), and our
// testnet runs (scripts/verified-run.json).
const path = require('node:path');
const { createDeck, assets } = require('./deck-kit.cjs');

const LIVE = 'https://day2-protocol-watch.vercel.app';
const REPO = 'https://github.com/Nuel-osas/day2-protocol-watch';
const PR = (n) => `https://github.com/MystenLabs/sui/pull/${n}`;
const REL_142 = 'https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.84.1';
const REL_144 = 'https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2';
const REL_145 = 'https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3';
const REL_146 = 'https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0';
const REL_DEV146 = 'https://github.com/MystenLabs/sui/releases/tag/devnet-v1.86.0';
const CRYPTOBRIEFING = 'https://cryptobriefing.com/sui-quantum-safe-post-quantum-signatures/';
const TOKENPOST = 'https://www.tokenpost.com/news/technology/67933';
const COININSIDER = 'https://www.coininsider.org/news/sui-testnet-post-quantum-account-signatures-mainnet/';
const SUITLDR = 'https://suitldr.substack.com/p/the-weekly-sui-tldr-102';
const PHEMEX = 'https://phemex.com/news/article/sui-postquantum-signatures-coded-for-mainnet-activation-in-protocol-version-145-105829';

// Mainnet on class day. mainnet-v1.85.3 (protocol 145) shipped 7 Dec 23:21 UTC; mainnet changes epoch
// at about 00:05 UTC. Set from Sui GraphQL after the 9 Dec epoch change, then rebuild the deck.
const LANDED = true;
// The newest pull request the watch workflow opened: merged live on slide 17.
const WATCH_PR = LANDED ? 17 : 13;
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
	total: 21,
	glow: path.join(assets, 'cover-glow.png'),
});

let img = 0;
const image = (s, file, x, y, w, h) => s.addImage({ path: path.join(assets, file), x, y, w, h, objectName: `img-${++img}` });

// 01 Cover
d.cover({
	glyph: '≠',
	name: 'what changed',
	subtitle: 'The latest Sui protocol upgrades and your code',
	blurb: LANDED
		? 'In one week mainnet began charging 1 SUI per publish, post-quantum signing went live on mainnet, and freeze lists headed to testnet. Here is how to see it coming.'
		: 'In one week mainnet began charging 1 SUI per publish, a release put post-quantum signing on mainnet, and freeze lists headed to testnet. Here is how to see it coming.',
	link: LIVE,
	label: '[ DAY 2 · SUIHUB LAGOS · DECEMBER 2026 ]',
	note: {
		explain: 'Today is an upgrade briefing, told as the week we just had. On 3 December the headlines said post-quantum accounts reach Sui mainnet in the first quarter of 2027. The same evening the code to switch them on in protocol 145 was merged. On the 4th mainnet started charging at least 1 SUI for every publish. On the 7th a mainnet release carrying 145 went out, and on the 8th a testnet release carrying 146, with freeze lists and coin regulation. The tool we build today saw part of it before the release notes did. We go through each change, what it means for code you have already written, and the habit that keeps you ahead of the next one.',
		show: `Open ${LIVE} on the projector. Point at the three cards: ${LANDED ? 'mainnet 145 since this morning' : 'mainnet 144'}, testnet 144, devnet 146.`,
		ask: 'Who read this week that post-quantum Sui is coming in 2027?',
		answer: 'Some hands. Keep them in mind: in ten minutes we read the release that shipped it.',
		next: 'The week, day by day.',
		refs: `${LIVE} ; ${REPO}`,
	},
});

// 02 The week
{
	const s = d.slide({
		eyebrow: 'PART 1 · THE WEEK',
		title: LANDED ? 'Seven days on Sui' : 'Six days on Sui',
		subtitle: 'Every date read at the source: GitHub releases and merges, Sui GraphQL epochs, the articles themselves. Times in UTC.',
		note: {
			explain: 'Read it left to right. 3 December, 11:14 New York time: Crypto Briefing reports Sui\'s roadmap, post-quantum accounts on mainnet targeted for the first quarter of 2027. That evening, 19:57 UTC, pull request 28830 is merged into Sui: "Enable ML-DSA-65 account signatures on mainnet in protocol version 145." 4 December, 00:05: mainnet jumps from 142 to 144 and every publish now pays at least 1 SUI. 7 December: devnet is wiped and restarted on 146 at 19:14. At 23:21 the mainnet-v1.85.3 release goes up: protocol 145, which does one thing, switch on ML-DSA-65 for mainnet. 8 December, 19:19: testnet-v1.86.0, protocol 146, with the freeze list, coin regulation and a new charge we will come back to.',
			show: `Open the two release pages: ${REL_145} and ${REL_146}. Read the first line of each Protocol section.`,
			ask: 'Which of these six did you hear about before today?',
			answer: 'Usually the first, from the press. Almost nobody heard about the release that made it out of date.',
			next: 'The headline and the code, side by side.',
			refs: `${CRYPTOBRIEFING} ; ${PR(28830)} ; ${REL_144} ; ${REL_145} ; ${REL_146} ; ${REL_DEV146}`,
		},
	});
	d.grid(s, [
		{ title: '3 Dec · The headline', body: 'Sui\'s roadmap: post-quantum accounts on mainnet in Q1 2027. Crypto Briefing, 11:14 EST.' },
		{ title: '3 Dec · The code', body: 'PR #28830 merged at 19:57: "Enable ML-DSA-65 account signatures on mainnet in protocol version 145."' },
		{ title: '4 Dec · Mainnet 142 → 144', body: '00:05, epoch 1331. Every publish and upgrade now pays at least 1 SUI.' },
		{ title: '7 Dec · Devnet 146', body: 'Wiped and restarted on 146 at 19:14. devnet-v1.86.0.' },
		{ title: '7 Dec · mainnet-v1.85.3', body: '23:21. Protocol 145, one job: ML-DSA-65 signatures on mainnet.' },
		{ title: '8 Dec · testnet-v1.86.0', body: '19:19. Protocol 146: freeze list, coin regulation, strict secp256r1 keys, a new 0.25 SUI charge.' },
	], { y: 2.6, h: 1.62, bodySize: 14 });
	d.bar(s, LANDED
		? '9 Dec, 00:05, epoch 1336: mainnet moved to 145. Post-quantum accounts are live on mainnet.'
		: 'Mainnet was on 144 when this deck was built. 145 switches on at the first epoch change after 5/6 of stake runs it.', 6.42);
}

// 03 The headline and the code
{
	const s = d.slide({
		eyebrow: 'PART 1 · THE WEEK',
		title: 'The headline said 2027. The release said 145.',
		subtitle: LANDED ? 'Both were real. The target said Q1 2027; the release was live on mainnet 25 hours after it shipped.' : 'Both are real. A target is a plan; a release is software validators can run tonight.',
		note: {
			explain: 'Left: what people read. Crypto Briefing and TokenPost on 3 December, Coin Insider on the 7th, the Weekly Sui TLDR on the 8th: Q1 2027, the coming months, no activation date. Right: what the code says. Pull request 28830, merged on the 3rd, switches ML-DSA-65 on for mainnet in protocol 145. Pull request 28836, the same night, moved every other change from 145 to 146, so 145 could ship alone as a small patch. mainnet-v1.85.3 raised the highest version a mainnet node supports to 145. Nothing here says the roadmap was wrong: Mysten can ship the code first and still call Q1 the target. The lesson is narrower. Only one source tells you the day a feature is live for everyone, and it is not an article. One outlet, Phemex on 6 December, did read the release and wrote "set to activate on mainnet with protocol version 145".',
			show: `${PR(28830)}: the diff is two lines in the 145 block of sui-protocol-config.`,
			ask: 'If you ran a wallet, which side would you plan from?',
			answer: 'The right, and you would check it every day. Plan from the release, confirm from the config.',
			next: 'How we saw it: our own watch.',
			refs: `${CRYPTOBRIEFING} ; ${TOKENPOST} ; ${COININSIDER} ; ${SUITLDR} ; ${PHEMEX} ; ${PR(28830)} ; ${PR(28836)} ; ${REL_145}`,
		},
	});
	d.compare(s,
		{ title: 'What the articles said', bullets: ['Crypto Briefing, 3 Dec: "targeted for Q1 2027"', 'TokenPost, 3 Dec: "planned for the coming months"', 'Coin Insider, 7 Dec: no activation date confirmed', 'Sui TLDR, 8 Dec: "mainnet planned for Q1 2027"'], step: 0.62 },
		{ title: 'What the code said', bullets: ['#28830, 3 Dec: protocol 145 turns ML-DSA-65 on for mainnet', '#28836: everything else moved to 146, so 145 ships alone', 'mainnet-v1.85.3, 7 Dec: nodes support up to 145', LANDED ? 'Live 9 Dec, 00:05 UTC: 25 hours after release' : 'Live at the first epoch change with 5/6 of stake on it'], step: 0.62 },
		{ y: 2.75, h: 3.95 },
	);
}

// 04 The watch saw it first
{
	const s = d.slide({
		eyebrow: 'PART 1 · THE WEEK',
		title: 'Our watch saw it before the release notes',
		subtitle: 'The Protocol Watch workflow runs once a day and opens a pull request when any network\'s config changes.',
		note: {
			explain: 'This is the tool we build today, running on its own since Thursday. Pull request 5 was its first run: mainnet 142 to 144. On the 5th it noticed a new devnet key. On the 7th, at 19:53, it noticed that mainnet and testnet nodes suddenly knew a key called reject_mldsa65_in_legacy_multisig. Nothing was switched on, but a mainnet node only knows that key if it runs software newer than the 1.85.2 release. The mainnet-v1.85.3 release page went up three and a half hours later. On the 8th it saw devnet gain validator_pq_pubkeys, a key no release note mentions yet. Nobody told the bot anything. It read the public GraphQL server, which runs the new software as soon as Mysten deploys it.' + (LANDED ? ' And at 00:06 UTC on 9 December, one minute after mainnet moved to 145, we ran the workflow by hand and it opened 17: mainnet 144 to 145, mldsa65_auth switched on.' : ''),
			show: `${REPO}/pull/12: the report, and the times in the description.`,
			ask: 'Why would a node know a key before the release notes are posted?',
			answer: 'Software is deployed first and announced after. The config is what the software knows; the release page is someone writing it up.',
			next: 'Part two: how a release actually becomes the rules.',
			refs: `${REPO}/pull/5 ; ${REPO}/pull/11 ; ${REPO}/pull/12 ; ${REPO}/pull/13${LANDED ? ` ; ${REPO}/pull/17` : ''} ; ${REL_145}`,
		},
	});
	d.table(s, [
		['Pull request', 'Opened (UTC)', 'What the bot saw', 'Release page'],
		['#5', '4 Dec', 'mainnet 142 → 144, publish charge on', 'mainnet-v1.85.2, 2 Dec'],
		['#11', '5 Dec, 15:45', 'devnet: new key max_freeze_list_type_reads', 'none'],
		['#12', '7 Dec, 19:53', 'mainnet nodes know reject_mldsa65_in_legacy_multisig', 'v1.85.3 at 23:21, 3.5 h later'],
		['#13', '8 Dec, 18:44', 'devnet: validator_pq_pubkeys', 'v1.86.0 at 19:19, silent on it'],
		...(LANDED ? [['#17', '9 Dec, 00:06', 'mainnet 144 → 145: mldsa65_auth switched on', 'mainnet-v1.85.3, 7 Dec']] : []),
	], { widths: [1.6, 1.85, 5.35, 2.75], rowH: LANDED ? 0.52 : 0.6, size: 13.5, y: 2.85 });
	d.bar(s, 'A node only knows a key if it runs software that has it. The config told us first.', LANDED ? 6.25 : 6.15);
}

// 05 How a release becomes the rules
{
	const s = d.slide({
		eyebrow: 'PART 2 · WHAT IS TRUE',
		title: 'How a release becomes the rules',
		subtitle: 'Nobody flips a switch. Five steps, and only the last one changes what your transactions can do.',
		note: {
			explain: 'Features are merged months ahead, switched off behind a flag in the protocol config. A release raises the highest protocol version a node supports. Validators install it and announce which versions they support. When validators holding five sixths of the stake support a new version (two thirds, plus half of the remaining third: buffer_stake_for_protocol_upgrade_bps is 5000 on mainnet), the network moves to it at the next epoch change. Mainnet changes epoch once a day, at about 00:05 UTC. Everyone moves at once. You do not opt in and you cannot stay behind. A version can be skipped: mainnet went from 142 straight to 144 on 4 December, and testnet will go from 144 to 146, because no testnet release stops at 145.',
			show: `${LIVE}: section 02, mainnet, the step 142 to 144 and "143 skipped".`,
			ask: 'mainnet-v1.85.3 shipped on Monday night. When is post-quantum live on mainnet?',
			answer: LANDED ? 'Already: epoch 1336, 00:05 UTC on 9 December. The config says protocol 145 and mldsa65_auth true.' : 'At the first epoch change after five sixths of stake runs it. Read protocolConfigs to know the day.',
			next: 'The last month on each network.',
			refs: `${PR(28830)} ; ${REL_145} ; Sui GraphQL protocolConfigs (buffer_stake_for_protocol_upgrade_bps)`,
		},
	});
	d.steps(s, [
		{ title: 'Merged, off', body: 'Code lands behind a flag. #28830 on 3 December.' },
		{ title: 'Released', body: 'Nodes can now run a higher version. v1.85.3: up to 145.' },
		{ title: 'Upgraded', body: 'Validators install it and announce the versions they support.' },
		{ title: '5/6 of stake', body: 'Two thirds plus half the rest: buffer_stake_for_protocol_upgrade_bps = 5000.' },
		{ title: 'New epoch', body: 'Everyone moves at once. Mainnet: about 00:05 UTC, daily.' },
	], { y: 2.85, h: 3.15, bodySize: 14.5 });
	d.bar(s, 'You do not opt in and you cannot stay behind. protocolConfigs tells you the day it happened.', 6.2);
}

// 06 The last month
{
	const s = d.slide({
		eyebrow: 'READ FROM SUI GRAPHQL AND GITHUB, 9 DEC 2026',
		title: 'The last month on each network',
		subtitle: 'When each network moved, read from its epochs, and what has been released but is not running yet.',
		note: {
			explain: `Testnet went to 142 on 11 November and 144 on 26 November. Mainnet went to 142 on 20 November and 144 on 4 December, skipping 143. ${LANDED ? 'Mainnet moved to 145 this morning, 9 December, at 00:05 UTC: post-quantum accounts are live on mainnet.' : 'Mainnet has 145 released and is waiting for validators.'} Testnet has 146 released since yesterday; it will skip 145. Devnet was wiped on 7 December and restarted on 146, so it has no older history. The pattern: what testnet runs today usually reaches mainnet in one to two weeks. That is your window to test.`,
			show: 'Protocol Watch, section 01: the three cards, then section 02 with the testnet tab.',
			ask: 'Testnet will get 146 within days. What should a team that issues a regulated coin do this week?',
			answer: 'Read the coin_regulation module, test freezes on testnet as soon as 146 lands, and price the 0.25 SUI charge on the freeze list into their admin scripts.',
			next: 'Part three: the change you feel first, the publish charge.',
			refs: `${LIVE} (sections 01 and 02) ; pnpm verify ; ${REL_145} ; ${REL_146}`,
		},
	});
	d.table(s, [
		['Network', 'Now', 'Since', 'Released, not running yet', 'Note'],
		LANDED
			? ['Mainnet', '145', '9 Dec, epoch 1336', 'none', '144 on 4 Dec; 143 skipped']
			: ['Mainnet', '144', '4 Dec, epoch 1331', '145 · v1.85.3, 7 Dec', '143 skipped; 145 is ML-DSA only'],
		['Testnet', '144', '26 Nov, epoch 1296', '146 · v1.86.0, 8 Dec', 'Will skip 145'],
		['Devnet', '146', '7 Dec, restart', 'none', 'Wiped, no older history'],
	], { widths: [1.6, 1.0, 2.6, 2.95, 3.4], rowH: 0.62, size: 14.5, y: 2.95 });
	d.bar(s, 'Whatever testnet runs today usually reaches mainnet within one or two weeks. That is your test window.', 5.85);
}

// 07 The charge: how it is calculated
{
	const s = d.slide({
		eyebrow: 'PART 3 · WHAT IT COSTS YOU · PR #28637',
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

// 08 Where it shows
{
	const s = d.slide({
		eyebrow: 'PART 3 · WHERE IT SHOWS · TESTNET, 4 DEC',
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

// 09 The two traps
{
	const s = d.slide({
		eyebrow: 'PART 3 · THE BUDGET TRAP · FAILED TRANSACTIONS PAY',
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

// 10 Price a release
{
	const s = d.slide({
		eyebrow: 'PART 3 · PRICING A RELEASE',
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

// 11 New framework functions
{
	const s = d.slide({
		tone: 'dark',
		eyebrow: 'PART 4 · YOUR CODE · PROTOCOL 141 AND 142',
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

// 12 New errors and API changes
{
	const s = d.slide({
		eyebrow: 'PART 4 · YOUR CODE · RELEASES 1.84 AND 1.85',
		title: 'New errors and API changes',
		subtitle: 'What your client code may now see. Each one is from the release notes, with its pull request.',
		note: {
			explain: 'One: validators keep one pending transaction per gas object version and reject the lower-priced one with OwnedObjectConflict. It is retriable, and full nodes retry it at another validator. If you send two transactions on one gas coin at once, expect it. Two: owned-object double spends are deferred, on since 141. Three: gRPC List calls reject cursors from servers older than 1.83; restart a scan from a ledger position. Four: AffectedAddress filters now include transactions the address sent. Five: verifySignature can check address aliases. Six: simulate keeps the mutability you state for a shared input, so sending mutable true for Clock or Random now fails simulation, as execution does.',
			show: 'Open the 1.85.2 release notes and search for "retriable".',
			ask: 'Your bot sends many transactions from one address, in parallel, on one gas coin. Which change hits you?',
			answer: 'OwnedObjectConflict. Use separate gas coins, or pay gas from the address balance, and retry on that error.',
			next: 'What testnet gets next, with 146.',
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

// 13 Coming to testnet with 146
{
	const s = d.slide({
		eyebrow: 'PART 4 · YOUR CODE · TESTNET-V1.86.0',
		title: 'What testnet gets next: protocol 146',
		subtitle: 'Released 8 December. From the release notes and the 146 block of sui-protocol-config.',
		note: {
			explain: 'Protocol 146 is the regulated-coin release. It creates the FreezeList system object at 0xcf, which transactions read implicitly, without anyone passing it in. It adds a coin_regulation module and a ComplianceCap, so an issuer can freeze an address or pause a coin type, and validators refuse to sign a transaction that touches a paused coin or a frozen address. Then the one that is in no release note: pull request 28763 charges 0.25 SUI for each mutable input of a listed system object, and 146 lists 0xcf, the freeze list, and 0xfa, the forwarding address registry. Most apps never take either as a mutable input; an issuer freezing addresses does, every time. The PR ticked no release-note box, so only the config shows it: mutable_system_object_input_charge, 250000000 MIST, on devnet today. Two more: secp256r1 keys in the rare compact encoding (prefix 0x05) can no longer sign; ordinary compressed keys, prefix 0x02 or 0x03, are not what the change names. And a validator closes a checkpoint early when its queue has not drained for one second, so when consensus is slow there are 33 to 50 percent more checkpoints, some holding only randomness transactions. Indexers that assume a checkpoint size will see more, smaller ones.',
			show: `${REL_146}, the Protocol section. Then ${LIVE}: devnet, mutable_system_object_input_charge.`,
			ask: 'You run a regulated stablecoin. Your freeze script has a 0.1 SUI budget. What happens on 146?',
			answer: 'It needs at least 0.25 SUI more, per mutable freeze-list input. Below that it runs out of gas, like the publish trap.',
			next: 'So what does each network run right now?',
			refs: `${REL_146} ; ${PR(28731)} ; ${PR(28742)} ; ${PR(28745)} ; ${PR(28759)} ; ${PR(28765)} ; ${PR(28763)} ; ${PR(28652)} ; ${PR(28697)}`,
		},
	});
	d.grid(s, [
		{ title: 'Freeze list at 0xcf', body: 'A system object for coin regulation, read implicitly: you never pass it in. #28731 #28742' },
		{ title: 'coin_regulation', body: 'A Move module and ComplianceCap: freeze an address, pause a coin type. #28745' },
		{ title: 'Refused at signing', body: 'A transaction touching a paused coin or a frozen address is never signed. #28765' },
		{ title: '0.25 SUI system input', body: 'Each mutable input of 0xcf or 0xfa pays 0.25 SUI. In no release note. #28763' },
		{ title: 'Strict secp256r1 keys', body: 'Keys in the compact 0x05 encoding can no longer sign or verify. #28652' },
		{ title: 'More checkpoints', body: 'A queue not drained for 1 s closes a checkpoint early: 33-50% more when commits are slow. #28697' },
	], { y: 2.75, h: 1.62, bodySize: 14 });
	d.bar(s, 'Testnet goes 144 → 146: no testnet release stops at 145. If the pattern holds, mainnet follows in one or two weeks.', 6.42);
}

// 14 What each network runs now
{
	const s = d.slide({
		eyebrow: 'PART 4 · RIGHT NOW · READ LIVE',
		title: 'What each network runs',
		subtitle: LANDED ? 'Feature flags read on 9 December 2026. Protocol Watch reads them live.' : 'Feature flags read on 9 December 2026. "in 145" and "in 146": released, waiting for validators.',
		note: {
			explain: `The publish charge, deferred double spends and staggered submission are on everywhere. ${LANDED ? 'Post-quantum ML-DSA-65 accounts, the Day 1 class, are now on mainnet too, since this morning.' : 'Post-quantum ML-DSA-65 accounts, the Day 1 class, are on testnet and devnet, and in 145 for mainnet.'} Testnet also has Ristretto255 operations and Bulletproofs, for confidential amounts. The freeze list and coin regulation are on devnet and come to testnet with 146. Devnet keeps what is furthest out: transactions that expire and VDFs. "Not in this version" means the network\'s software does not even know the flag yet.`,
			show: `${LIVE}#networks: the feature table. Then section 04, everything that differs.`,
			ask: 'Which of these would you build on today, and on which network?',
			answer: 'Mainnet features for production. Testnet for what is next: confidential amounts, and regulated coins once 146 lands. Devnet only for experiments: it was wiped again on 7 December.',
			next: 'One devnet feature in a minute: transactions that expire.',
			refs: `${LIVE} ; pnpm watch (the report ends with this table)`,
		},
	});
	d.table(s, [
		['Feature', 'Mainnet', 'Testnet', 'Devnet'],
		['Publish and upgrade charge', 'on', 'on', 'on'],
		['Owned-object double spends deferred', 'on', 'on', 'on'],
		['Post-quantum accounts (ML-DSA-65)', LANDED ? 'on' : 'off · in 145', 'on', 'on'],
		['Ristretto255 operations and Bulletproofs', 'off', 'on', 'on'],
		['Transactions that expire', 'off', 'off', 'on'],
		['Freeze list and coin regulation', 'not in this version', 'off · in 146', 'on'],
		['Verifiable delay functions', 'off', 'off', 'on'],
	], { widths: [4.9, 2.2, 2.2, 2.25], rowH: 0.5, size: 14, y: 2.75 });
}

// 15 Transaction expiry: one slide
{
	const s = d.slide({
		eyebrow: 'PART 4 · DEVNET ONLY · PR #28542',
		title: 'Transactions that expire',
		subtitle: 'A preview, off on testnet and mainnet. One fact to file away, not to build on yet.',
		note: {
			explain: 'A transaction can now carry min_timestamp and max_timestamp, in whole Unix seconds. Before the window validators reject it with a retriable error, TransactionNotYetValid. After it, it aborts with TransactionExpired. That makes a quote that is valid for 60 seconds, or a payout that cannot run before Friday, a property of the transaction itself. It is on devnet only. Protocol 146 does not turn it on for testnet either, though testnet-v1.86.0 already reports an expired transaction as TRANSACTION_EXPIRED over gRPC instead of UNKNOWN (#28740). File it away and watch for the flag.',
			show: `${LIVE}#networks: enable_timestamp_transaction_expiration, off, off, on.`,
			ask: 'What would you use it for first?',
			answer: 'Quotes and swaps that must not fill late, signed orders, scheduled payouts.',
			next: 'Habits for upgrade weeks.',
			refs: `${PR(28542)} ; ${PR(28740)} ; ${REL_144} ; ${REL_146}`,
		},
	});
	d.steps(s, [
		{ title: 'A window', body: 'min_timestamp and max_timestamp on the transaction, in whole Unix seconds.' },
		{ title: 'Too early', body: 'Rejected with a retriable error, TransactionNotYetValid. Send it again later.' },
		{ title: 'Too late', body: 'Aborts with TransactionExpired. A 60-second quote cannot be paid at minute five.' },
		{ title: 'Where', body: 'Devnet only. Not in testnet\'s 146 either. Watch for the flag.' },
	], { y: 2.95, h: 3.1, bodySize: 15 });
}

// 16 Habits
{
	const s = d.slide({
		eyebrow: 'PART 5 · STAYING AHEAD',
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
		{ title: 'Rehearse on testnet', body: 'Testnet ran 144 eight days before mainnet. 146 is next: deploy there with your real script.' },
		{ title: 'Read the config', body: 'Not the headline. protocolConfigs says what a network does today.' },
		{ title: 'Watch it in CI', body: 'A daily job that opens a pull request when a network changes.' },
	], { y: 2.6, h: 1.95, bodySize: 14.5 });
}

// 17 Protocol Watch
{
	const s = d.slide({
		eyebrow: 'PART 5 · THE DEMO',
		title: 'Protocol Watch',
		subtitle: `${LIVE.replace('https://', '')} · no server: the page reads Sui GraphQL from your browser.`,
		note: {
			explain: 'Protocol Watch is what we built for today. It reads the protocol config of all three networks, shows what each runs and what changed in every upgrade a network actually ran, prices a publish from the live rates, and splits a real transaction\'s cost into the charge and the rest. The same code runs as a CLI, pnpm watch, and as a daily GitHub workflow that opens a pull request when a network changes. Its first run, on 4 December, opened pull request 5: mainnet 142 to 144, with the charge switched on. Since then it opened 11, 12 and 13 on its own, and 12 is the one that saw the mainnet key before the release page.' + (LANDED ? ' 17 is mainnet going to 145.' : ''),
			show: `Walk the page top to bottom. Then open ${REPO}/pull/${WATCH_PR}: the report the workflow wrote, and merge it live.`,
			ask: 'GraphQL has no config for mainnet version 143. Why?',
			answer: 'Mainnet never ran 143: it went from 142 to 144. GraphQL serves the versions a network actually ran.',
			next: 'Your turn.',
			refs: `${LIVE} ; ${REPO} ; ${REPO}/pull/5 ; ${REPO}/pull/${WATCH_PR}`,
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

// 18 Hands on
{
	const s = d.slide({
		eyebrow: 'PART 5 · HANDS ON',
		title: 'Run it on your own code',
		subtitle: 'Laptop with Node 22, pnpm and the Sui CLI on testnet. At least 3 testnet SUI for step 5.',
		note: {
			explain: 'Steps 1 to 3 need no SUI. Step 4 uses your own package. Step 5 is optional and costs a little over 1 testnet SUI: publish your package with the budget the calculator suggests, then paste the digest into the checker and see the charge in your own transaction.',
			show: 'Do each step on the projector first, then give the room 25 minutes.',
			ask: 'What did the calculator say about the budget in your deploy script?',
			answer: 'Collect three answers. Anyone at 0.1 or 0.5 SUI has found a real bug in their pipeline.',
			next: 'Two questions you will get.',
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

// 19 Two questions you will get
{
	const s = d.slide({
		eyebrow: 'TWO QUESTIONS YOU WILL GET',
		title: 'Two questions you will get',
		subtitle: 'Both come straight out of this week. Have the answers ready.',
		note: {
			explain: `Question one: "Is post-quantum live on Sui mainnet now?" ${LANDED ? 'Yes, since epoch 1336, 00:05 UTC on 9 December: protocol 145, mldsa65_auth true. It is opt-in. Nothing changes for an account until it adds an ML-DSA-65 key, and the Day 1 Q-Wallet flow, add the key as an alias and retire the old one, is how you move without changing your address.' : 'Released, not live. mainnet-v1.85.3 carries protocol 145, and it switches on at the first epoch change after five sixths of stake runs it. When it does, it is opt-in: nothing changes for an account until it adds an ML-DSA-65 key.'} One catch: from 145 a legacy-format multisig with an ML-DSA-65 member is refused. The current format, which the TypeScript SDK writes, works at the same address. Question two: "Does any of this break my app?" Three things might. A hard-coded publish budget below the charge, which starts at 1 SUI. An admin script that freezes addresses, once 146 adds 0.25 SUI per mutable freeze-list input. And a parallel sender reusing one gas coin, which now gets OwnedObjectConflict.`,
			show: 'Ask the room the first question before you show the answers. Let someone check protocolConfigs live.',
			ask: 'Where would you check question one yourself, tomorrow?',
			answer: `${LIVE}, or the GraphQL query protocolConfigs { protocolVersion } on mainnet, and look for mldsa65_auth.`,
			next: 'The line to remember from today.',
			refs: `${REL_145} ; ${PR(28829)} ; ${PR(28637)} ; ${PR(28763)} ; ${PR(28519)}`,
		},
	});
	d.compare(s,
		{ title: '"Is post-quantum live on mainnet?"', bullets: LANDED
			? ['Yes: epoch 1336, 00:05 UTC on 9 December', 'Protocol 145: mldsa65_auth is true', 'Opt-in: add the key as an alias, keep the address', 'Legacy-format multisig with ML-DSA: refused']
			: ['Released in mainnet-v1.85.3, not live yet', 'Live at the first epoch change with 5/6 of stake', 'Opt-in: add the key as an alias, keep the address', 'Legacy-format multisig with ML-DSA: refused'], step: 0.62 },
		{ title: '"Does any of this break my app?"', bullets: ['A publish budget below the charge, 1 SUI+: lost', 'Freeze scripts on 146: +0.25 SUI per input', 'Parallel sends on one gas coin: OwnedObjectConflict', 'Check: pnpm verify, then price your release'], step: 0.62 },
		{ y: 2.75, h: 3.95 },
	);
}

// 20 The line
d.statement({
	eyebrow: 'THE LINE',
	line1: 'The headline said 2027. The config said this week.',
	line2: LANDED ? 'Post-quantum is on mainnet.\nThe config showed it first.' : 'Post-quantum is one epoch away.\nThe config will say which day.',
	body: 'Release notes say what is coming, articles give you a quarter, and protocolConfigs says what is true right now. Read it before you ship, and let a bot read it every day.',
	note: {
		explain: 'Say it slowly: "The headline said 2027. The config said this week." Be fair to the press: the roadmap target is real, and Mysten may still call Q1 2027 the date for wallets and audits. The point is where you look for the day it happens to you. Not an article, not a tweet: the protocol config of the network you deploy to.',
		show: 'Leave it up for a beat.',
		ask: 'What will you read first the next time you see an upgrade headline?',
		answer: 'The release notes for what is coming, and protocolConfigs for what is live.',
		next: 'Take home.',
	},
});

// 21 Take home
d.statement({
	eyebrow: 'TAKE HOME',
	line1: 'The protocol config is the truth. Read it before you ship.',
	line2: 'Publishing costs 1 SUI now.\nThe next change is already on testnet.',
	body: `Price every release, stop hard-coding budgets, rehearse on testnet, and let a daily job turn the next upgrade into a pull request. Code and the workflow: ${REPO.replace('https://', '')}.`,
	note: {
		explain: 'Close on the habit, not the numbers: the numbers changed twice while this deck was being written, and the habit of reading what each network runs caught every change.',
		show: 'Leave the repo and the live page on screen for questions.',
		ask: 'What will you check in your own pipeline tonight?',
		answer: 'The gas budget in the deploy script, and whether anyone watches testnet.',
		next: 'Questions.',
		refs: `${REPO} ; ${LIVE}`,
	},
});

const header = `# Day 2 Speaker Notes: What Changed on Sui

The latest protocol upgrades and what they mean for your code, told as the week of 3 to 9 December 2026. SuiHub Lagos. Deck: teaching/Day2_What_Changed_on_Sui.pptx (21 slides, rebuilt with \`pnpm slides\`). Demo: ${LIVE}. Repo: ${REPO}.

## Before class

- Open ${LIVE}. The three cards should read mainnet ${LANDED ? '145' : '144 (or 145 if it moved since)'}, testnet 144 (or 146 if it moved since), devnet 146. If a network moved, section 02 shows the new step: say so, it proves the point of the class.
- Run \`pnpm verify\` from the repo on the morning of class. Every line should end in PASS. A protocol version line fails if a network moved since the deck was built; that is news, not a bug.
- Open the release pages for slide 2: ${REL_145} and ${REL_146}.
- Open ${REPO}/pull/12 and ${REPO}/pull/${WATCH_PR} for slide 4. Merge ${WATCH_PR} live on slide 17 (close the older watch pull requests as superseded). If the workflow opened a newer one overnight, merge that instead.
- Have the checker ready on testnet with the four example runs (they are buttons under the digest field).
- Students need a laptop with Node 22+, pnpm and the Sui CLI on testnet, and 3 testnet SUI from faucet.sui.io only for the optional publish in the hands-on.

## Run of show (about two hours)

| Slides | Minutes | What happens |
|---|---|---|
| 1 to 4 | 15 | The week: the headline, the code, our watch |
| 5 to 6 | 10 | How a release becomes the rules, the last month on each network |
| 7 to 10 | 25 | The publish charge: calculation, where it shows, the two traps, pricing a release |
| 11 to 15 | 25 | Framework, errors and APIs, testnet's 146, what each network runs, expiry |
| 16 to 18 | 30 | Habits, Protocol Watch, hands on |
| 19 to 21 | 15 | Two questions, the line, take home, questions |

## Testnet runs used in class (4 Dec 2026)

- Publish, 1.2 SUI budget: ${RUN.publish} (computation_cost 1.041 SUI = 1.04 charge + 0.001)
- Publish, 0.5 SUI budget: ${RUN.trap} (InsufficientGas, 0.5 SUI lost)
- Abort before the Publish: ${RUN.aborted} (charge paid, nothing published)
- Upgrade to v2: ${RUN.upgrade} (same 1.04 SUI charge)
- v2 in use: ${RUN.use} (clock::borrow, claim, release, claim)

## Sources

- Sui release notes: mainnet-v1.84.1 (protocol 142) ${REL_142} ; mainnet-v1.85.2 (144) ${REL_144} ; mainnet-v1.85.3 (145, published 7 Dec 23:21 UTC) ${REL_145} ; testnet-v1.86.0 (146, 8 Dec 19:19 UTC) ${REL_146} ; devnet-v1.86.0 (7 Dec 18:42 UTC) ${REL_DEV146}.
- sui-protocol-config at mainnet-v1.85.3 and testnet-v1.86.0: the 145 block sets mldsa65_auth and reject_mldsa65_in_legacy_multisig; the 146 block sets the freeze list, coin regulation, strict secp256r1 keys, compressed validator keys, the 0.25 SUI charge on 0xcf and 0xfa, and early checkpoints. Neither turns on transaction expiry.
- Pull requests: ML-DSA-65 on mainnet in 145 ${PR(28830)} (merged 3 Dec 19:57 UTC) ; legacy multisig ${PR(28829)} ; 145 isolated ${PR(28836)} ; system object input charge ${PR(28763)} ; freeze list ${PR(28731)} ; coin regulation ${PR(28745)} ${PR(28759)} ${PR(28765)} ; strict secp256r1 ${PR(28652)} ; early checkpoints ${PR(28697)} ; expired error kind ${PR(28740)} ; the publish charge ${PR(28637)} ; clock::borrow ${PR(28241)} ; derived_object::release ${PR(28418)} ; Move.toml lints ${PR(28181)} ; expiry ${PR(28542)}.
- Articles on slide 3, read 9 Dec: Crypto Briefing, 3 Dec 11:14 EST ${CRYPTOBRIEFING} ; TokenPost, 3 Dec 19:12 EST ${TOKENPOST} ; Phemex, 6 Dec ${PHEMEX} ; Coin Insider, 7 Dec ${COININSIDER} ; The Weekly Sui TLDR #102, 8 Dec ${SUITLDR}.
- Protocol Watch pull requests: ${REPO}/pull/5 , /pull/11 , /pull/12 , /pull/13.
- Sui GraphQL protocolConfigs and epochs on mainnet, testnet and devnet, read on 4 and 9 Dec 2026 (\`pnpm verify\`).

`;

d.save(OUT, NOTES, header).then((r) => console.log(`wrote ${r.out} (${r.slides} slides) and ${r.notesOut}`));
