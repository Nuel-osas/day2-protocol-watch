// Day 2 deck: What's New on Sui (13 slides) and speaker notes. Run: pnpm slides
// Four months of Sui (August to December 2026) in plain words, for students who do not know Move
// syntax yet. The four months on one page, how Sui changes, the big announcements, what it costs
// now (the 1 SUI publish charge stays), what got cheaper, wallets and money, what got easier to
// build, how apps read Sui now, what comes next, twelve tips, and the quiz (teaching/day2-quiz.md).
// Facts: Sui GraphQL epochs and protocol configs (pnpm verify, sections 7 to 9), the Sui release
// notes for mainnet-v1.79.1 to mainnet-v1.85.3 and testnet-v1.86.0, the announcements in news.cjs
// (each dated and linked there and in the speaker notes), docs.sui.io's JSON-RPC migration page,
// npm for @mysten/sui, and our testnet runs (scripts/verified-run.json, move/whats_new/README.md).
const path = require('node:path');
const { createDeck, assets } = require('./deck-kit.cjs');
const NEWS = require('./news.cjs');

const LIVE = 'https://day2-protocol-watch.vercel.app';
const REPO = 'https://github.com/Nuel-osas/day2-protocol-watch';
const PR = (n) => `https://github.com/MystenLabs/sui/pull/${n}`;
const REL = (tag) => `https://github.com/MystenLabs/sui/releases/tag/${tag}`;
const RPC_MIGRATION = 'https://docs.sui.io/develop/accessing-data/json-rpc-migration';
const OUT = process.env.SLIDES_OUT || path.join(__dirname, 'Day2_Whats_New_on_Sui.pptx');
const NOTES = path.join(__dirname, 'day2-speaker-notes.md');

// Testnet runs (scripts/verified-run.json, move/whats_new/README.md).
const RUN = {
	publish: 'EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj',
	trap: 'EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ',
	aborted: 'ERF7B94a5fw6Nq49BbvpGjH9vU9pCxYoLijoZB6oDYSZ',
	migrate: 'F5L2DsDjdndX2DvQTxNT81cPWfgBTiWMisuS3nSEBDGh',
	reference: 'HZm7VxTC7odV228oVTDLwTqmyyKwQCJpLHBQBKQ8WH11',
	position: '0x47db6eaa586a50d5533430fd89da0f96afc994424747e5cad2f51da9870ffd4a',
};
const scan = (kind, id) => `https://suiscan.xyz/testnet/${kind}/${id}`;

const TOTAL = 13;
const d = createDeck({
	title: "What's New on Sui: Four Months of Sui, in Plain Words",
	subject: 'Day 2, SuiHub Lagos, December 2026',
	footerLeft: "WHAT'S NEW ON SUI · SUIHUB LAGOS",
	footerRight: 'DAY 2 · AUGUST TO DECEMBER 2026',
	total: TOTAL,
	glow: path.join(assets, 'cover-glow.png'),
});

// 01 Cover
d.cover({
	glyph: 'Δ',
	name: "what's new on sui",
	subtitle: 'Four months of Sui, in plain words',
	blurb: 'August to December 2026: the big announcements, what got cheaper, what costs more, what got easier to build, and how to keep up. No Move syntax needed.',
	link: LIVE,
	label: '[ DAY 2 · SUIHUB LAGOS · DECEMBER 2026 ]',
	note: {
		explain: 'Today is a catch-up on Sui. A lot happened in four months: big partnerships, new products, and nine upgrades to the network itself. You do not need to know Move to follow this class. For every change we answer three questions: what is it, when did it happen, and why should you care. At the end there is a quiz on the tips, so pay attention.',
		show: `Open ${LIVE} on the projector: the mainnet card says protocol 145.`,
		ask: 'Who has built something on Sui before, even a small test?',
		answer: 'Some hands. Everything today affects what you build next, whether you have built before or not.',
		next: 'The four months on one page.',
		refs: `${LIVE} ; ${REPO}`,
	},
});

// 02 The four months
{
	const s = d.slide({
		eyebrow: 'PART 1 · FOUR MONTHS',
		title: 'Four months on one page',
		subtitle: 'The headlines and the upgrades, in date order. Each one is on a later slide.',
		note: {
			explain: NEWS.timelineNote,
			show: 'Read the table top to bottom. Stop on the rows the room reacts to.',
			ask: 'Which of these did you already hear about?',
			answer: 'Usually Samsung and Hashi, from the news. Almost nobody knows the publish charge or the JSON-RPC switch-off until it breaks their code.',
			next: 'How Sui changes, in four steps.',
			refs: NEWS.timelineRefs,
		},
	});
	d.table(s, [['Date', 'What happened'], ...NEWS.timeline], { widths: [1.4, 10.15], rowH: 0.305, headH: 0.38, size: 12.5, y: 2.5 });
}

// 03 How Sui changes
{
	const s = d.slide({
		eyebrow: 'PART 1 · HOW SUI CHANGES',
		title: 'Sui upgrades itself every few weeks',
		subtitle: 'Nine upgrades since September: protocol 135 then, 145 today. You do not install anything.',
		note: {
			explain: 'Sui is not one app you update. The rules of the network are numbered: the protocol version. On 4 September mainnet ran version 135; since this morning it runs 145. Here is how a change arrives. Testnet, the practice network, usually gets it first, about one or two weeks earlier. Then validators, the computers that run Sui, install new software: when validators holding five sixths of the stake are ready, the network switches. Everyone switches at the same moment, at the daily epoch change, about 00:05 UTC, which is 1:05 in the morning in Lagos. You cannot stay on the old rules. So the only question for you is whether you know what changed. That is what Protocol Watch, the app we built for this class, shows you.',
			show: `${LIVE}: the three network cards, then the list of upgrades for mainnet.`,
			ask: 'If Sui changes a rule tonight, do you need to update your app to get it?',
			answer: 'No. The network switches for everyone. You only update your app if the change breaks something you do.',
			next: 'The big announcements.',
			refs: `${LIVE} ; pnpm verify (section 7)`,
		},
	});
	d.steps(s, [
		{ title: 'Testnet first', body: 'The practice network usually gets a change one to two weeks before mainnet.' },
		{ title: 'Validators ready', body: 'When validators with 5/6 of the stake run the new software, it can switch.' },
		{ title: 'All at once', body: 'Everyone switches at the daily epoch change, about 00:05 UTC. Nobody stays behind.' },
		{ title: 'Check it', body: 'Protocol Watch shows what each network runs and what changed, live.' },
	], { y: 2.85, h: 3.1, bodySize: 15 });
	d.bar(s, 'Mainnet: protocol 135 on 4 September, 145 today. Testnet already has 146 waiting.', 6.2);
}

// 04 Big announcements, part 1
{
	const s = d.slide({ eyebrow: 'PART 2 · THE BIG ANNOUNCEMENTS', title: NEWS.part1.title, subtitle: NEWS.part1.subtitle, note: NEWS.part1.note });
	d.grid(s, NEWS.part1.cards, { y: 2.6, h: 1.95, bodySize: 14 });
}

// 05 Big announcements, part 2
{
	const s = d.slide({ eyebrow: 'PART 2 · THE BIG ANNOUNCEMENTS', title: NEWS.part2.title, subtitle: NEWS.part2.subtitle, note: NEWS.part2.note });
	d.grid(s, NEWS.part2.cards, { y: 2.6, h: 1.95, bodySize: 14, start: 7 });
}

// 06 Publishing costs 1 SUI
{
	const s = d.slide({
		eyebrow: 'PART 3 · WHAT IT COSTS NOW',
		title: 'Putting your app on Sui costs 1 SUI',
		subtitle: "Every publish and every upgrade of a package (your app's code) pays it. On testnet and on mainnet.",
		note: {
			explain: 'A package is the code of your app on Sui. Why the charge: before a new package can run, validators have to check it and link it to every package it uses, and that work happened before any gas was taken, so a publish that then failed got that work for free. The charge is taken up front to pay for it, which is why it grows with each module and each dependency. That is the only reason Sui has written down, in its own code changes (pull requests 28209 and 28248); no blog post or doc explains it, and nothing says why the fixed part is exactly 1 SUI. A side effect, our reading rather than Mysten\'s words: throwaway and spam publishes now cost real money. Now each publish or upgrade pays at least 1 SUI, plus 0.01 SUI for each module, a file of code, and 0.01 SUI for each package yours depends on. A small package pays about 1.03 SUI. Testnet started charging on 26 November, mainnet on 4 December. Two traps. If your gas budget is lower than the charge, the transaction is still signed and sent, runs out of gas, publishes nothing, and keeps your whole budget: we lost 0.5 SUI that way on testnet. And the charge is taken before anything runs, so even a transaction that fails before the publish step pays it. Many old tutorials set a budget of 0.1 or 0.5 SUI: those now lose money.',
			show: `${LIVE}#publish: the calculator. Then the two testnet runs in the checker: the 0.5 SUI budget lost, and the charge paid with nothing published.`,
			ask: 'Your package has 12 modules and uses std, sui and two other packages. What is the charge?',
			answer: '1 + 12 x 0.01 + 4 x 0.01 = 1.16 SUI, before the normal gas.',
			next: 'What got cheaper.',
			refs: `${PR(28637)} ; ${PR(28209)} (why: pay for checking and linking before execution) ; ${PR(28248)} ; ${REL('mainnet-v1.85.2')} ; ${scan('tx', RUN.trap)} ; ${scan('tx', RUN.aborted)}`,
		},
	});
	d.steps(s, [
		{ title: '1 SUI', body: 'For every publish or upgrade, whatever the size of the package.' },
		{ title: '+ 0.01 a file', body: 'For each module (file of code) in the package.' },
		{ title: '+ 0.01 a library', body: 'For each package yours uses. std and sui count as two.' },
		{ title: 'Budget trap', body: 'Gas budget below the charge: nothing is published and the budget is lost.' },
	], { y: 2.85, h: 3.1, bodySize: 15 });
	d.bar(s, 'Testnet since 26 November, mainnet since 4 December. A failed transaction still pays it.', 6.2);
}

// 07 What got cheaper
{
	const s = d.slide({
		eyebrow: 'PART 3 · WHAT GOT CHEAPER',
		title: 'Using Sui got cheaper',
		subtitle: 'Two quiet changes that lower what every user pays.',
		note: {
			explain: "When you store something on Sui you pay a storage fee, and when you delete it you get most of it back, like a deposit. Until 9 October you got 99 percent back. Now you get 99.99 percent: storage is almost a pure deposit, so cleaning up old objects is worth it. The second change, on 23 October: every time a transaction used an app, the network charged for loading that app's code, by its size, so big apps paid more on every single call. Now that charge is about 1 percent of what it was. The pull request replayed one real mainnet transaction: 1,702 gas units became 137.",
			show: `${scan('tx', RUN.migrate)}: our testnet transaction freed 1,390,800 MIST of storage and kept only 139.`,
			ask: 'You have 1,000 old objects you no longer need. Should you delete them?',
			answer: 'Yes: you get 99.99 percent of their storage fee back.',
			next: 'Wallets and money.',
			refs: `${PR(28233)} ; ${PR(28224)} ; pnpm verify (section 7)`,
		},
	});
	d.compare(s,
		{ title: 'Storage: a refundable deposit', bullets: ['Store data: you pay a storage fee', 'Delete it: until 9 Oct, 99% back', 'Since 9 Oct: 99.99% back', 'Clean up objects you no longer need'], step: 0.62 },
		{ title: 'Big apps: cheaper to use', bullets: ["Each call paid to load the app's code", 'Bigger app, bigger fee, every time', 'Since 23 Oct: about 1% of that', 'One real transaction: 1,702 → 137 units'], step: 0.62 },
		{ y: 2.6, h: 4.15 },
	);
}

// 08 Wallets and money
{
	const s = d.slide({
		eyebrow: 'PART 4 · WALLETS AND MONEY',
		title: 'New ways to hold and spend',
		subtitle: 'Three changes for anyone with a wallet, and anyone building payments.',
		note: {
			explain: "Allowances, live on mainnet since 9 October and on testnet since 16 September, work like a standing order at a bank. You let an app take money from your balance, but only up to a limit, for example 10 USDC a month, until a date you choose, and you can cancel it any time. That makes subscriptions and spending limits possible without handing an app your keys. Post-quantum accounts, live on mainnet since 00:05 UTC this morning: the signatures wallets use today could one day be broken by quantum computers. Sui accounts can now add a new kind of key, ML-DSA-65, built to resist them. It is optional, and you keep your address and everything in it: that was Day 1. The news said early 2027; it went live 25 hours after the release. And a tip for anyone sending many transactions at once from one wallet: since the 1.85 release, validators keep only one pending transaction per gas coin and refuse the cheaper one. Use a separate gas coin for each, or pay gas from your address balance.",
			show: "Day 1's Q-Wallet for post-quantum keys, and the allowances demo at mystenlabs.github.io/allowances-app. Housekeeping: Suiet wallet stopped after 14 November, so anyone still on it should import their recovery phrase into another wallet; and Suiball, the Sui hardware wallet, was cancelled on 11 November before it shipped.",
			ask: 'You want users to pay 5 USDC every month for your app. What do you use now?',
			answer: 'An allowance: a monthly limit on their balance that they can cancel.',
			next: 'What got easier to build.',
			refs: `${PR(27528)} ; ${PR(28830)} ; ${PR(28519)} ; ${REL('mainnet-v1.85.3')}`,
		},
	});
	d.grid(s, [
		{ title: 'Allowances', body: 'Like a standing order: an app may take up to a limit per month, until a date. Cancel any time. Mainnet since 9 Oct.' },
		{ title: 'Post-quantum keys', body: 'A new key type built to resist quantum computers. Optional, and you keep your address. Mainnet since today.' },
		{ title: 'One gas coin each', body: 'Sending many transactions at once? Give each its own gas coin, or the extras are refused. Since 2 Dec.' },
	], { y: 2.75, h: 2.7, bodySize: 17 });
}

// 09 What got easier to build
{
	const s = d.slide({
		eyebrow: 'PART 4 · WHAT GOT EASIER TO BUILD',
		title: 'Building got easier',
		subtitle: 'Three changes from November, explained without code. Each was tested on testnet this morning.',
		note: {
			explain: "One: a Sui transaction is like a recipe, a list of steps that all run or none do. Since 6 November one step can hand the next a pointer into an object, for example the balance inside a coin, not only whole values. So apps need fewer small custom functions, and every function you publish now costs money. Two: every object on Sui has an ID, like a passport number. Until 6 November an object could never change its type, so moving users from version 1 of an object to version 2 meant a new object with a new ID, and links, listings and other apps that stored the old ID broke. Now the app that created the object can upgrade it and keep the same ID. One warning: tools that remember an object's type by its ID can now show the old type; the Sui command line did, in our test. Three: since 20 November a smart contract can read the time without the caller passing the clock in, so an app can add a deadline later without breaking the apps that call it.",
			show: `${scan('object', RUN.position)}: the same ID, version 1 a PositionV1, version 2 a PositionV2. And ${scan('tx', RUN.reference)}: one step handing a balance to the next.`,
			ask: 'Why does keeping the same ID matter to a user?',
			answer: 'Everything that points at the object keeps working: marketplace listings, links, other apps that stored the ID.',
			next: 'How apps read Sui now.',
			refs: `${PR(28291)} ; ${PR(28265)} ; ${PR(28241)} ; move/whats_new/README.md`,
		},
	});
	d.grid(s, [
		{ title: 'Steps share more', body: 'One step of a transaction can hand the next a piece of an object. Fewer custom functions to write. 6 Nov.' },
		{ title: 'Upgrade, same ID', body: 'An app can turn version 1 of an object into version 2 and keep its ID, so links do not break. 6 Nov.' },
		{ title: 'Time made easy', body: 'Contracts read the time without an extra input, so adding a deadline later breaks nothing. 20 Nov.' },
	], { y: 2.75, h: 2.7, bodySize: 17 });
}

// 10 How apps read Sui
{
	const s = d.slide({
		eyebrow: 'PART 4 · READING THE CHAIN',
		title: 'The old way to read Sui is gone',
		subtitle: 'JSON-RPC, the API most tutorials used, is switched off. Apps now use GraphQL or gRPC.',
		note: {
			explain: 'Every app has to read the chain: balances, objects, transactions. For years most tutorials did it with JSON-RPC. That is gone. The public full nodes on mainnet, testnet and devnet now answer a JSON-RPC call with "Method not found". On 21 October Sui release 1.82 removed JSON-RPC from the full node software, and on 19 November version 3.0 of the TypeScript SDK, @mysten/sui, removed the JSON-RPC client. If you follow an old tutorial that uses SuiClient or JSON-RPC, it will fail. Use GraphQL for websites and scripts, and gRPC for backends. Both can stream live updates, so an app can show a payment the moment it lands.',
			show: 'Run the JSON-RPC call from pnpm verify on the projector: the error message is the slide.',
			ask: 'You copy a tutorial from last year and it fails with "Method not found". Why?',
			answer: 'It uses JSON-RPC. Switch it to GraphQL or gRPC.',
			next: 'What comes next.',
			refs: `${RPC_MIGRATION} ; ${PR(27907)} ; pnpm verify (section 8)`,
		},
	});
	d.compare(s,
		{ title: 'Before', bullets: ['JSON-RPC on fullnode.<network>.sui.io', 'Used by most tutorials and old SDKs', 'Now "Method not found" on all networks', 'Removed from the node on 21 Oct'], step: 0.62 },
		{ title: 'Now', bullets: ['GraphQL for websites and scripts', 'gRPC for backends', 'Both stream live updates', '@mysten/sui 3.0 (19 Nov): JSON-RPC gone'], step: 0.62 },
		{ y: 2.6, h: 4.15 },
	);
}

// 11 What comes next
{
	const s = d.slide({ eyebrow: 'PART 5 · WHAT COMES NEXT', title: NEWS.next.title, subtitle: NEWS.next.subtitle, note: NEWS.next.note });
	d.grid(s, NEWS.next.cards, { y: 2.6, h: 1.95, bodySize: 14 });
}

// 12 Twelve things to remember
{
	const s = d.slide({
		eyebrow: 'TAKE HOME · THE QUIZ IS ON THESE',
		title: 'Twelve things to remember',
		subtitle: 'What changed on Sui in four months, and when. Take a photo: the quiz is next.',
		note: {
			explain: 'Read the twelve out loud. Every quiz question comes from this slide.',
			show: 'Leave it up for a minute while people take photos.',
			ask: 'Which one surprised you most?',
			answer: 'Take two answers, then start the quiz.',
			next: 'The quiz.',
			refs: 'teaching/day2-quiz.md',
		},
	});
	d.table(s, [['', 'Remember', 'When'], ...NEWS.tips.map((t, i) => [String(i + 1), t[0], t[1]])], { widths: [0.55, 8.1, 2.9], rowH: 0.32, headH: 0.38, size: 12.5, y: 2.5 });
}

// 13 The quiz
d.statement({
	eyebrow: 'THE QUIZ',
	line1: 'What you know about Sui has a date on it.',
	line2: 'Twelve tips.\nNow the quiz.',
	body: 'Phones out. Every question is one of the twelve tips. Fast right answers win.',
	note: {
		explain: 'Close on the idea of the day: what anyone knows about Sui is true as of a date, because the network changes every few weeks. Then run the quiz. The questions, answers and the line to read after each are in teaching/day2-quiz.md.',
		show: 'Put the quiz on the projector.',
		ask: 'Who thinks they will get every one right?',
		answer: 'Nobody, usually. Start the quiz.',
		next: 'Winners, then questions.',
		refs: 'teaching/day2-quiz.md',
	},
});

const header = `# Day 2 Speaker Notes: What's New on Sui

Four months of Sui (August to December 2026) in plain words, for students who do not know Move yet. SuiHub Lagos. Deck: teaching/Day2_Whats_New_on_Sui.pptx (${TOTAL} slides, rebuilt with \`pnpm slides\`). Demo: ${LIVE}. Repo: ${REPO}. Quiz: teaching/day2-quiz.md.

## Before class

- Run \`pnpm verify\` from the repo. Every line should end in PASS. A current-version line can fail if a network moved since 9 December; that is news, not a bug.
- Open ${LIVE}. The cards should read mainnet 145, testnet 144 (or 146 if it moved), devnet 146. If testnet moved, say so on slide 11.
- Open ${scan('object', RUN.position)} and ${scan('tx', RUN.reference)} for slide 9.
- Build the quiz from teaching/day2-quiz.md and have it ready for slide 13.

## Run of show (about ninety minutes)

| Slides | Minutes | What happens |
|---|---|---|
| 1 to 3 | 15 | Four months on one page, how Sui changes |
| 4 to 5 | 15 | The big announcements |
| 6 to 7 | 15 | What costs more (the 1 SUI publish charge), what got cheaper |
| 8 to 10 | 20 | Wallets and money, building got easier, the old way to read Sui is gone |
| 11 to 12 | 10 | What comes next, twelve things to remember |
| 13 | 15 | The quiz, winners, questions |

## Testnet runs used in class

- Publish, 4 Dec: ${RUN.publish} (1.04 SUI charge inside computation_cost 1.041) ; 0.5 SUI budget lost: ${RUN.trap} ; charge paid with nothing published: ${RUN.aborted}
- Same ID, new type, 9 Dec: object ${RUN.position}, migrated in ${RUN.migrate} (storage rebate 1,390,661 MIST, kept 139)
- One step handing a balance to the next, 9 Dec: ${RUN.reference}

## Sources

${NEWS.sources}
- Protocol facts: Sui GraphQL protocol configs and epochs, read on 9 Dec 2026 (\`pnpm verify\`, sections 7 to 9). Release notes ${REL('mainnet-v1.79.1')} to ${REL('mainnet-v1.85.3')} and ${REL('testnet-v1.86.0')}.
- Pull requests: publish charge ${PR(28637)} ; storage rebate ${PR(28233)} ; package reads ${PR(28224)} ; allowances ${PR(27528)} ; post-quantum on mainnet ${PR(28830)} ; one pending transaction per gas coin ${PR(28519)} ; references in PTBs ${PR(28291)} ; ID leak verifier off ${PR(28265)} ; clock::borrow ${PR(28241)} ; JSON-RPC removed from the full node ${PR(27907)}.
- JSON-RPC: ${RPC_MIGRATION}, and the public full nodes' own answer, checked on 9 Dec.

`;

d.save(OUT, NOTES, header).then((r) => console.log(`wrote ${r.out} (${r.slides} slides) and ${r.notesOut}`));
