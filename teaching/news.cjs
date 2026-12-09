// The announcements and dates the Day 2 deck uses: the four-month timeline, the two
// announcement slides, what comes next, and the twelve tips. Each item is dated and sourced in
// `sources` (printed into the speaker notes). Protocol dates are read from Sui GraphQL
// (pnpm verify, section 7); announcement dates from the posts linked below.
const PR = (n) => `https://github.com/MystenLabs/sui/pull/${n}`;
const REL = (tag) => `https://github.com/MystenLabs/sui/releases/tag/${tag}`;

const SRC = {
	pq: 'https://www.sui.io/blog/suis-post-quantum-signature-schemes',
	pqRoadmap: 'https://www.sui.io/blog/making-sui-quantum-ready',
	daya: 'https://www.sui.io/blog/daya-partners-with-sui-for-gasless-stablecoin-payments-in-africa',
	subscriptions: 'https://www.sui.io/blog/graphql-on-sui-now-supports-real-time-subscriptions',
	deepbook: 'https://www.sui.io/blog/deepbook-app-is-live-onchain-power-for-serious-traders',
	deepbookBeta: 'https://deepbook.xyz/blog/deepbook-app-beta/',
	usdsui: 'https://cryptobriefing.com/bullish-lists-sui-dollar-usdsui-stablecoin/',
	tps: 'https://www.sui.io/blog/sui-sets-record-for-highest-verified-throughput-settled-to-a-blockchain',
	walrusConsole: 'https://www.walrus.xyz/blog/introducing-walrus-console',
	agents: 'https://www.sui.io/blog/give-agents-authority-keep-control',
	evals: 'https://suievals.com/',
	cctp: 'https://suitldr.substack.com/p/the-weekly-sui-tldr-094',
	slush: 'https://cryptobriefing.com/slush-wallet-stablecoin-network-fees-sui/',
	hashi: 'https://www.sui.io/blog/hashi-mainnet-is-live',
	hashiBlock: 'https://www.theblock.co/news/defi/2026-11-19-bitcoin-finance-protocol-hashi-goes-live-on-sui-mainnet-443608',
	sdk3: 'https://www.npmjs.com/package/@mysten/sui',
	samsung: 'https://cryptobriefing.com/samsung-wallet-usdc-sui-galaxy-devices-2/',
	samsungTldr: 'https://suitldr.substack.com/p/the-weekly-sui-tldr-101',
	suiet: 'https://suiet.app/',
	gcash: 'https://www.sui.io/blog/sui-x-gcash',
	privacy: 'https://www.sui.io/blog/building-foundation-for-confidential-finance',
	rpc: 'https://docs.sui.io/develop/accessing-data/json-rpc-migration',
	allowancesDemo: 'https://mystenlabs.github.io/allowances-app',
};

const timeline = [
	['18 Aug', 'Sui explains its post-quantum keys plan'],
	['17 Sep', 'Daya, a Nigerian payments company, goes live on Sui: gasless stablecoin payments'],
	['21 Sep', 'Live updates: apps can get transactions the moment they happen'],
	['7-8 Oct', 'Sui Basecamp, Singapore: a 40.6M TPS record, Walrus Console, AI agents'],
	['8 Oct', 'Circle CCTP V2 on Sui: real USDC moves between Sui and 29 chains'],
	['9 Oct', 'Allowances go live on mainnet; deleting data refunds 99.99%'],
	['14 Oct', 'Slush wallet: pay network fees in stablecoins, no SUI needed'],
	['21 Oct', 'JSON-RPC, the old way to read Sui, is removed from full nodes'],
	['6 Nov', 'Smarter transactions; objects can be upgraded and keep their ID'],
	['19 Nov', 'Hashi goes live: use your Bitcoin on Sui while it stays on Bitcoin'],
	['23 Nov', 'Samsung Wallet: send USDC on Sui with no fee, live in the US'],
	['4 Dec', 'Publishing an app on mainnet now costs at least 1 SUI'],
	['9 Dec', 'Post-quantum accounts go live on mainnet'],
];

const timelineNote =
	'Four months in one table. Some rows are announcements from Sui, Mysten Labs and partners; others are upgrades to the network itself, which arrive every few weeks. Two dates to know: Samsung announced USDC on Sui on 8 October and it went live in the US on 23 November; Hashi had validators registering in October and launched publicly on 19 November. We take each row in turn: the announcements on slides 4 and 5, then what costs more, what got cheaper, what changed for wallets, for building, and for reading the chain.';

const part1 = {
	title: 'Money and payments',
	subtitle: 'The four months of headlines that bring real users and real money to Sui.',
	note: {
		explain:
			'Six money stories. Samsung Wallet: announced 8 October, live in the US since 23 November: about 82 million Galaxy phones can send USDC on Sui to each other with no fee and without holding SUI. Daya, a payments company licensed in Nigeria, went live on Sui on 17 September for gasless stablecoin payments across borders, with South Africa, Ghana and Kenya planned: this one is from home. Hashi launched on 19 November: Bitcoin stays on the Bitcoin network, Sui validators secure it, and hBTC, one for one, can be lent and borrowed on Sui; over 1,000 BTC came in during the first week. Circle CCTP V2, from 8 October: real USDC moves between Sui and 29 other chains, burned on one and minted on the other, no wrapped copies. Sui Dollar, USDsui, Sui\'s own dollar issued by Stripe\'s Bridge, was listed on Bullish and Kraken on 5 October and in GCash in the Philippines on 8 December, so workers abroad can send it home. And Slush wallet, from 14 October: pay network fees in stablecoins, so a new user does not need SUI to start.',
		show: 'Open the Samsung and Daya posts (links in the sources).',
		ask: 'Which of these could you build on in Lagos next month?',
		answer: 'Daya-style payments and USDsui remittances: gasless stablecoin transfers are live today.',
		next: 'Builders, AI and records.',
		refs: `${SRC.samsung} ; ${SRC.daya} ; ${SRC.hashi} ; ${SRC.cctp} ; ${SRC.usdsui} ; ${SRC.gcash} ; ${SRC.slush}`,
	},
	cards: [
		{ title: 'Samsung Wallet', body: 'Live in the US since 23 Nov: send USDC on Sui with no fee and no SUI. About 82M Galaxy phones.' },
		{ title: 'Daya, Nigeria', body: '17 Sep: a licensed Nigerian payments company moving stablecoins across borders on Sui, gasless.' },
		{ title: 'Hashi: Bitcoin on Sui', body: 'Live 19 Nov: BTC stays on Bitcoin, hBTC on Sui for lending. Over 1,000 BTC in week one.' },
		{ title: 'Circle CCTP V2', body: '8 Oct: move real USDC between Sui and 29 other chains. No wrapped tokens.' },
		{ title: 'Sui Dollar (USDsui)', body: "Sui's own dollar: on Bullish and Kraken (5 Oct), in GCash for Filipinos (8 Dec)." },
		{ title: 'Slush: no SUI needed', body: 'Since 14 Oct, Slush users can pay network fees in stablecoins.' },
	],
};

const part2 = {
	title: 'Builders, AI and a record',
	subtitle: 'What a developer can use today, and what is announced. The status is in each card.',
	note: {
		explain:
			'Six for builders. At Sui Basecamp in Singapore on 7 October, Sui ran 40.6 million transactions per second inside tunnels, payment channels that settle back to the main chain; CertiK later measured the peak at 40.68 million. Live updates, since 21 September: an app can subscribe and get new transactions and events the moment they happen, no polling. Walrus Console, from 7 October: store files and AI agent memory on Walrus from a website or an API, with 5 GB free at launch and an MCP server for coding agents. DeepBook App: trading and one-minute Bitcoin price prediction markets on an open order book, alpha on mainnet 24 September, beta 24 November. AI agents: Sui Agent Payments lets an agent pay for services, Alibaba Cloud first, within a budget you set, and is on testnet; Agent Pass, which limits what an agent may do with your assets, is announced and still in development. And Sui Evals, launched at Basecamp: a public scoreboard of how well AI models know Sui, so you can pick a coding assistant that writes correct Sui code. Mysten Labs also changed leadership: Kevin Boon became CEO, and Evan Cheng, now CTO, leads a new AI unit.',
		show: `${SRC.walrusConsole} and ${SRC.evals}.`,
		ask: 'Which one would you try tonight?',
		answer: 'Walrus Console or Sui Evals: both are live and free to look at.',
		next: 'What it costs now: the 1 SUI publish charge.',
		refs: `${SRC.tps} ; ${SRC.subscriptions} ; ${SRC.walrusConsole} ; ${SRC.deepbook} ; ${SRC.deepbookBeta} ; ${SRC.agents} ; ${SRC.evals}`,
	},
	cards: [
		{ title: '40.6M TPS record', body: '7 Oct, Basecamp: 40.6 million transactions per second in tunnels that settle to Sui.' },
		{ title: 'Live updates', body: 'Since 21 Sep, apps get transactions and events the moment they happen. No polling.' },
		{ title: 'Walrus Console', body: '7 Oct: store files and AI agent memory on Walrus from a website or API. 5 GB free at launch.' },
		{ title: 'DeepBook App', body: 'Trading and 1-minute price prediction markets on mainnet. Alpha 24 Sep, beta 24 Nov.' },
		{ title: 'AI agents', body: 'Agent Payments: agents pay within a budget you set (testnet). Agent Pass: in development.' },
		{ title: 'Sui Evals', body: 'A public scoreboard of how well AI models write Sui code. Launched at Basecamp.' },
	],
};

const next = {
	title: 'What comes next',
	subtitle: 'Protocol 146 is already released for testnet. The rest is announced or in testing.',
	note: {
		explain:
			'Protocol 146 is the next upgrade, released for testnet on 8 December; testnet is still on 144 and jumps straight to 146 at an epoch change, possibly tonight around 21:24 UTC, and mainnet usually follows in one to two weeks. Its theme is regulated coins: a freeze list, so the issuer of a coin like a regulated stablecoin can freeze an address or pause the coin, and validators refuse transactions that touch them. Each change to the freeze list costs 0.25 SUI, a fee that is in no release note, only in the protocol config. Private payments: Sui set out its plan on 18 September for confidential transfers, which hide amounts; it is in public beta, not on mainnet. Agent Pass, Warrant and Rooms, the rules for AI agents announced at Basecamp, are still in development. And on devnet only: transactions that expire after a set time.',
		show: `${REL('testnet-v1.86.0')}, then the testnet card on Protocol Watch.`,
		ask: 'Who needs a freeze list?',
		answer: 'Issuers of regulated coins, such as stablecoins that must follow the law. Most apps never touch it.',
		next: 'Twelve things to remember.',
		refs: `${REL('testnet-v1.86.0')} ; ${PR(28731)} ; ${PR(28745)} ; ${PR(28763)} ; ${SRC.privacy} ; ${SRC.agents} ; ${PR(28542)}`,
	},
	cards: [
		{ title: 'Freeze lists', body: 'Protocol 146: issuers of regulated coins can freeze an address or pause a coin.' },
		{ title: '0.25 SUI per change', body: 'Each change to the freeze list costs 0.25 SUI. In no release note: only the config shows it.' },
		{ title: 'Testnet first', body: 'Testnet jumps from 144 to 146, maybe tonight. Mainnet usually one to two weeks later.' },
		{ title: 'Private payments', body: 'Confidential transfers that hide amounts. Plan out 18 Sep; public beta, not on mainnet.' },
		{ title: 'Rules for AI agents', body: 'Agent Pass, Warrant and Rooms: announced at Basecamp, still in development.' },
		{ title: 'Expiring transactions', body: 'Devnet only: a transaction that stops being valid after a set time.' },
	],
};

// [tip, when]. The quiz (teaching/day2-quiz.md) asks about each one.
const tips = [
	['Publishing an app costs 1 SUI + 0.01 per file and per library', 'testnet 26 Nov, mainnet 4 Dec'],
	['A gas budget below that charge publishes nothing and is lost', 'with the charge'],
	['Allowances: spending limits, like a standing order you can cancel', 'mainnet 9 Oct'],
	['Deleting data refunds 99.99% of its storage fee (was 99%)', 'mainnet 9 Oct'],
	['JSON-RPC is switched off: read Sui with GraphQL or gRPC', '21 Oct, SDK 3.0 19 Nov'],
	['An object can be upgraded and keep the same ID', 'mainnet 6 Nov'],
	['Post-quantum keys are live: optional, and you keep your address', 'mainnet 9 Dec'],
	['Samsung Wallet: send USDC on Sui with no fee and no SUI', 'live in the US 23 Nov'],
	['Hashi: use your Bitcoin on Sui while it stays on Bitcoin', 'live 19 Nov'],
	['Daya: gasless stablecoin payments from Nigeria, on Sui', 'live 17 Sep'],
	['Slush: pay network fees in stablecoins, no SUI needed', 'since 14 Oct'],
	['Suiet wallet has shut down: move your recovery phrase', 'after 14 Nov'],
];

const sources = [
	`- Post-quantum: roadmap 6 Aug ${SRC.pqRoadmap} ; schemes 18 Aug ${SRC.pq} ; live on mainnet 9 Dec ${REL('mainnet-v1.85.3')} (the blog and TLDR #102 still said Q1 2027)`,
	`- Daya, 17 Sep: ${SRC.daya}`,
	`- Live updates (GraphQL subscriptions), 21 Sep: ${SRC.subscriptions}`,
	`- DeepBook App: alpha 24 Sep ${SRC.deepbook} ; beta 24 Nov ${SRC.deepbookBeta}`,
	`- Sui Dollar on Bullish and Kraken, 5 Oct: ${SRC.usdsui} ; GCash, 8 Dec: ${SRC.gcash}`,
	`- 40.6M TPS, 7 Oct: ${SRC.tps} ; Walrus Console, 7 Oct: ${SRC.walrusConsole} ; agents: ${SRC.agents} ; Sui Evals: ${SRC.evals}`,
	`- Circle CCTP V2 on Sui, 8 Oct: ${SRC.cctp}`,
	`- Slush fees in stablecoins, 14 Oct: ${SRC.slush}`,
	`- Private payments plan, 18 Sep: ${SRC.privacy}`,
	`- Hashi live, 19 Nov: ${SRC.hashi} ; ${SRC.hashiBlock}`,
	`- @mysten/sui 3.0.0, 19 Nov: ${SRC.sdk3}`,
	`- Samsung Wallet USDC on Sui, announced 8 Oct, live in the US 23 Nov: ${SRC.samsung} ; ${SRC.samsungTldr}`,
	`- Suiet wallet services ended after 14 Nov: ${SRC.suiet}`,
	'- Not used because they could not be confirmed: $10M of hBTC on Suilend on day one; "20 billion transactions" (mainnet GraphQL showed about 7.0 billion on 9 Dec); Sui Threat Intelligence being live.',
].join('\n');

const timelineRefs = `${SRC.pq} ; ${SRC.daya} ; ${SRC.subscriptions} ; ${SRC.tps} ; ${SRC.cctp} ; ${SRC.slush} ; ${SRC.hashi} ; ${SRC.samsung} ; ${SRC.rpc} ; pnpm verify (section 7)`;

module.exports = { timeline, timelineNote, timelineRefs, part1, part2, next, tips, sources };
