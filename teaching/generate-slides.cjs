// Day 2 deck: What's New on Sui (25 slides) and speaker notes. Run: pnpm slides
// The Sui the class knows, and what changed since 4 September 2026, when mainnet ran protocol 135.
// Told as three months (nine upgrades to 145 this morning), then one transaction walked through
// eight stops (sign, submit, PTB, Move, framework, balances, gas, read): what you knew at 135 and
// what it is at 145, with the date each change reached mainnet. Then the recap, what comes next,
// the build (Protocol Watch, hands on), two questions, the line, take home.
// Facts: Sui GraphQL epochs and protocolConfigs on mainnet, 135 against 145 (pnpm verify, sections
// 7 to 9), the release notes of mainnet-v1.78.1 to mainnet-v1.85.3 and testnet-v1.86.0, the pull
// requests and SIP named on each slide, the JSON-RPC migration page on docs.sui.io, npm for
// @mysten/sui, our testnet runs (scripts/verified-run.json and move/whats_new/README.md).
const path = require('node:path');
const { createDeck, assets } = require('./deck-kit.cjs');

const LIVE = 'https://day2-protocol-watch.vercel.app';
const REPO = 'https://github.com/Nuel-osas/day2-protocol-watch';
const PR = (n) => `https://github.com/MystenLabs/sui/pull/${n}`;
const REL = (tag) => `https://github.com/MystenLabs/sui/releases/tag/${tag}`;
const SIP73 = 'https://github.com/sui-foundation/sips/pull/73';
const RPC_MIGRATION = 'https://docs.sui.io/develop/accessing-data/json-rpc-migration';
const SDK3 = 'https://sdk.mystenlabs.com/sui/migrations/sui-3.0';
const CRYPTOBRIEFING = 'https://cryptobriefing.com/sui-quantum-safe-post-quantum-signatures/';
const TOKENPOST = 'https://www.tokenpost.com/news/technology/67933';
const COININSIDER = 'https://www.coininsider.org/news/sui-testnet-post-quantum-account-signatures-mainnet/';
const SUITLDR = 'https://suitldr.substack.com/p/the-weekly-sui-tldr-102';
const PHEMEX = 'https://phemex.com/news/article/sui-postquantum-signatures-coded-for-mainnet-activation-in-protocol-version-145-105829';

// The newest pull request the watch workflow opened: merged live on slide 21.
const WATCH_PR = 17;
const OUT = process.env.SLIDES_OUT || path.join(__dirname, 'Day2_Whats_New_on_Sui.pptx');
const NOTES = path.join(__dirname, 'day2-speaker-notes.md');

// upgrade_kit on testnet, 4 Dec (scripts/verified-run.json).
const RUN = {
	publish: 'EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj',
	trap: 'EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ',
	aborted: 'ERF7B94a5fw6Nq49BbvpGjH9vU9pCxYoLijoZB6oDYSZ',
};
// whats_new on testnet, 9 Dec (move/whats_new/README.md).
const WN = {
	pkg: '0xe737d7d7be862110d1c480e0ae21ef419be40ba380e38328b8cc2acb1c0b24e0',
	position: '0x47db6eaa586a50d5533430fd89da0f96afc994424747e5cad2f51da9870ffd4a',
	publish: 'BK6X6BuGofhqYYyLg8CTdgkGiFgpAzhALZwAgdKz7vML',
	open: 'FpkCqMT6kvp8geLUy9rekVD5WBWEf6D9id3Lij35gMP1',
	migrate: 'F5L2DsDjdndX2DvQTxNT81cPWfgBTiWMisuS3nSEBDGh',
	reference: 'HZm7VxTC7odV228oVTDLwTqmyyKwQCJpLHBQBKQ8WH11',
};
const short = (d) => `${d.slice(0, 8)}...${d.slice(-4)}`;
const shortId = (id) => `${id.slice(0, 6)}...${id.slice(-4)}`;
const scan = (kind, id) => `https://suiscan.xyz/testnet/${kind}/${id}`;

const TOTAL = 25;
const d = createDeck({
	title: "What's New on Sui: The Sui You Know, and What Changed Since 4 September",
	subject: 'Day 2, SuiHub Lagos, December 2026',
	footerLeft: "WHAT'S NEW ON SUI · SUIHUB LAGOS",
	footerRight: 'DAY 2 · SINCE 4 SEPTEMBER',
	total: TOTAL,
	glow: path.join(assets, 'cover-glow.png'),
});

let img = 0;
const image = (s, file, x, y, w, h) => s.addImage({ path: path.join(assets, file), x, y, w, h, objectName: `img-${++img}` });

// One stop on the path: what you knew at 135, what it is at 145, and when it reached mainnet.
function stop(s, rows, { y = 2.72, rowH = 0.74, size = 13, bar, barY, when = 'Mainnet since' } = {}) {
	const end = d.table(s, [['', 'You knew · 135, 4 Sep', 'Now · 145, 9 Dec', when], ...rows], {
		widths: [2.05, 3.75, 4.15, 1.6],
		rowH,
		headH: 0.44,
		size,
		y,
	});
	if (bar) d.bar(s, bar, barY ?? Math.min(end + 0.18, 6.45));
}

// 01 Cover
d.cover({
	glyph: 'Δ',
	name: "what's new on sui",
	subtitle: 'The Sui you know, and what changed since 4 September',
	blurb: 'On 4 September mainnet ran protocol 135. Since this morning it runs 145. Nine upgrades changed how you sign, build PTBs, write Move, pay gas and read the chain.',
	link: LIVE,
	label: '[ DAY 2 · SUIHUB LAGOS · DECEMBER 2026 ]',
	note: {
		explain: 'Today is a briefing on what changed. Most of you learned Sui on a version of the protocol that no longer runs. On 4 September mainnet ran protocol 135. At 00:05 UTC this morning it moved to 145. In between there were nine upgrades and 66 changes to the rules, three upgrades of the Sui framework, and a major version of the TypeScript SDK. Some of what you know is still true. Some of it is now wrong, and some of what was impossible is now one line of code. We walk one transaction through every stop it makes, and at each stop we put what you knew next to what is true today.',
		show: `Open ${LIVE} on the projector. Point at the mainnet card: 145.`,
		ask: 'Who has a Sui project they last touched before October?',
		answer: 'Most hands. By the end you will know which parts of it to re-check.',
		next: 'The three months, upgrade by upgrade.',
		refs: `${LIVE} ; ${REPO}`,
	},
});

// 02 The timeline
{
	const s = d.slide({
		eyebrow: 'PART 1 · THREE MONTHS',
		title: '4 September to 9 December',
		subtitle: "Mainnet's protocol version, read from its epochs on Sui GraphQL. Each upgrade landed at about 00:05 UTC.",
		note: {
			explain: 'Read it top to bottom. 4 September, mainnet runs 135, which came in on 28 August. Address balances, address aliases, passkeys and party objects were already live then: that is the Sui you know. Then an upgrade about every eleven days. 136 on 11 September: rules for TxContext in PTB calls. 138 on 9 October: allowances, and deleting an object now refunds 99.99 percent of its storage fee instead of 99. 140 on 6 November is the big one for Move developers: references between PTB commands, the ID leak verifier switched off, and native bulk vector operations. 142 on 20 November: clock::borrow and derived_object::release. 144 on 4 December: every publish costs at least 1 SUI. And 145, this morning: post-quantum accounts. 143 never ran on mainnet: it went from 142 straight to 144.',
			show: `${LIVE}, section 02, mainnet: the same steps, each one clickable.`,
			ask: 'Which row would break code you have already shipped?',
			answer: 'Usually 144, the publish charge, for deploy scripts; and the JSON-RPC removal, which is not on this table because it is not a protocol change. We get to it at the last stop.',
			next: 'The same three months, in numbers.',
			refs: `${REL('mainnet-v1.79.1')} ; ${REL('mainnet-v1.80.1')} ; ${REL('mainnet-v1.81.1')} ; ${REL('mainnet-v1.82.3')} ; ${REL('mainnet-v1.83.1')} ; ${REL('mainnet-v1.84.1')} ; ${REL('mainnet-v1.85.2')} ; ${REL('mainnet-v1.85.3')} ; pnpm verify (section 7)`,
		},
	});
	d.table(s, [
		['Mainnet', 'Protocol', 'Release', 'What changed for you'],
		['4 Sep', '135', 'v1.78.1', 'Where we start: address balances, aliases, passkeys, party objects'],
		['11 Sep', '136', 'v1.79.1', 'Rules for TxContext in PTB calls; limits for PTB references'],
		['25 Sep', '137', 'v1.80.1', 'Named proposers; constants priced by size; framework 0x2 v60'],
		['9 Oct', '138', 'v1.81.1', 'Allowances on; storage rebate 99% → 99.99%; gas model 15'],
		['23 Oct', '139', 'v1.82.3', 'Calling into packages: about 1% of the old read price'],
		['6 Nov', '140', 'v1.83.1', 'References in PTBs; ID leak verifier off; vector natives'],
		['7 Nov', '141', 'v1.83.1', 'At most 1,024 accumulator events per transaction'],
		['20 Nov', '142', 'v1.84.1', 'clock::borrow, derived_object::release; double spends deferred'],
		['4 Dec', '144', 'v1.85.2', 'Publish and upgrade charge, 1 SUI and up; execution version 5'],
		['9 Dec', '145', 'v1.85.3', 'ML-DSA-65: post-quantum accounts'],
	], { widths: [1.35, 1.3, 1.6, 7.3], rowH: 0.37, headH: 0.4, size: 13, y: 2.62, monoCols: [2] });
}

// 03 In numbers
{
	const s = d.slide({
		eyebrow: 'PART 1 · THREE MONTHS',
		title: 'Three months, in numbers',
		subtitle: 'Every number read on 9 December: Sui GraphQL, the public full nodes, npm.',
		note: {
			explain: 'Nine upgrades in 96 days. 66 keys in the protocol config differ between 135 and 145: switched on, set, or changed. The framework was upgraded three times: 0x2, the Sui framework, went from version 59 to 62, on 25 September, 6 November and 20 November; 0x1, the Move standard library, from 25 to 26 on 6 November. One new signature scheme. The public full nodes on all three networks now answer JSON-RPC with "Method not found", and the full node software lost JSON-RPC altogether in release 1.82 on 21 October. And @mysten/sui 3.0, on 19 November, removed the JSON-RPC client: SuiJsonRpcClient throws.',
			show: 'Run pnpm watch --at mainnet=135, then pnpm watch: the report lists all 66.',
			ask: 'Which of these six would you have noticed if your app kept running?',
			answer: 'Probably none until something failed: the JSON-RPC one fails loudly, the others change behaviour quietly.',
			next: 'This morning: the newest one, and how the news got it wrong.',
			refs: `pnpm watch ; pnpm verify (sections 7 and 8) ; ${RPC_MIGRATION} ; ${SDK3} ; ${REL('mainnet-v1.82.3')}`,
		},
	});
	d.grid(s, [
		{ title: '9 upgrades', body: '135 → 145 on mainnet, about one every 11 days. 143 was skipped.' },
		{ title: '66 rule changes', body: 'Config keys switched on, set or changed between 135 and 145.' },
		{ title: '3 framework upgrades', body: '0x2: v59 → v62 (25 Sep, 6 Nov, 20 Nov). 0x1: v25 → v26 (6 Nov).' },
		{ title: '1 new signature', body: 'ML-DSA-65, post-quantum. Live on mainnet since 00:05 UTC today.' },
		{ title: '0 JSON-RPC', body: 'Public full nodes refuse it. v1.82 (21 Oct) removed it from the node.' },
		{ title: '1 SDK major', body: '@mysten/sui 3.0, 19 Nov: the JSON-RPC client throws.' },
	], { y: 2.65, h: 1.75, bodySize: 15 });
}

// 04 This morning
{
	const s = d.slide({
		eyebrow: 'PART 1 · THIS MORNING',
		title: 'The headline said 2027. The config said 145.',
		subtitle: 'Post-quantum accounts reached mainnet 25 hours after the release shipped, while the press still said Q1 2027.',
		note: {
			explain: 'Left: what people read last week. Crypto Briefing and TokenPost on 3 December, Coin Insider on the 7th, the Weekly Sui TLDR on the 8th: Q1 2027, the coming months, no activation date. Right: what the code said. Pull request 28830, merged on the 3rd at 19:57 UTC, switches ML-DSA-65 on for mainnet in protocol 145. Pull request 28836, the same night, moved every other change to 146 so 145 could ship alone. mainnet-v1.85.3 went up on 7 December at 23:21. At 00:05 UTC today, epoch 1336, mainnet moved to 145 and mldsa65_auth is true. The roadmap was not wrong to aim at Q1; the lesson is where you look for the day a change reaches you. Every change in this class was in a protocol config before it was in an article.',
			show: `${PR(28830)}: the diff is two lines in the 145 block of sui-protocol-config.`,
			ask: 'If you ran a wallet, which side would you plan from?',
			answer: 'The right, checked every day. Plan from the release notes, confirm from the config.',
			next: 'How a release becomes the rules.',
			refs: `${CRYPTOBRIEFING} ; ${TOKENPOST} ; ${COININSIDER} ; ${SUITLDR} ; ${PHEMEX} ; ${PR(28830)} ; ${PR(28836)} ; ${REL('mainnet-v1.85.3')}`,
		},
	});
	d.compare(s,
		{ title: 'What the articles said', bullets: ['Crypto Briefing, 3 Dec: "targeted for Q1 2027"', 'TokenPost, 3 Dec: "planned for the coming months"', 'Coin Insider, 7 Dec: no activation date', 'Sui TLDR, 8 Dec: "mainnet planned for Q1 2027"'], step: 0.62 },
		{ title: 'What the code said', bullets: ['#28830, 3 Dec: 145 turns ML-DSA-65 on', 'mainnet-v1.85.3, 7 Dec 23:21: nodes support 145', '9 Dec 00:05, epoch 1336: mainnet on 145', 'mldsa65_auth is true: live, 25 hours later'], step: 0.62 },
		{ y: 2.75, h: 3.95 },
	);
}

// 05 How a release becomes the rules
{
	const s = d.slide({
		eyebrow: 'PART 1 · HOW IT HAPPENS',
		title: 'How a release becomes the rules',
		subtitle: 'Nobody flips a switch. Five steps, and only the last one changes what your transactions can do.',
		note: {
			explain: 'This is how every row of the timeline happened. Features are merged months ahead, switched off behind a flag in the protocol config. A release raises the highest protocol version a node supports. Validators install it and announce which versions they support. When validators holding five sixths of the stake support a new version (two thirds, plus half of the remaining third: buffer_stake_for_protocol_upgrade_bps is 5000), the network moves to it at the next epoch change, about 00:05 UTC on mainnet. Everyone moves at once: you do not opt in and you cannot stay behind. A version can be skipped: mainnet went from 142 straight to 144.',
			show: `${LIVE}: section 02, mainnet, the step 142 to 144 and "143 skipped".`,
			ask: 'When did a feature become usable: when it merged, when it was released, or when the epoch changed?',
			answer: 'When the epoch changed and the config said so. Merged and released code can sit switched off for weeks.',
			next: 'Part two: the Sui you know, stop by stop.',
			refs: `${PR(28830)} ; ${REL('mainnet-v1.85.3')} ; Sui GraphQL protocolConfigs (buffer_stake_for_protocol_upgrade_bps)`,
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

// 06 The map
{
	const s = d.slide({
		eyebrow: 'PART 2 · THE SUI YOU KNOW',
		title: 'One transaction, eight stops',
		subtitle: 'The path every transaction takes. At each stop: what you knew on 4 September, and what is true today.',
		note: {
			explain: 'This is the map for the next hour. A transaction is signed, submitted to validators, run as a programmable transaction block, executes Move code, calls the framework, moves balances, pays gas, and then you read the result. Every one of these stops changed since September. The cards say it in one line each; the next slides open each one up, with the old way on the left and the new way on the right, and the date it reached mainnet.',
			show: 'Leave the map up while you read the eight lines out loud.',
			ask: 'Which stop do you think changed the most?',
			answer: 'PTBs and Move, both on 6 November. Gas changed three times.',
			next: 'Stop one: signing.',
			refs: 'pnpm verify, section 7: every change on the next slides, read from the 135 and 145 configs',
		},
	});
	d.grid(s, [
		{ title: 'Sign', body: 'Six account schemes → seven. ML-DSA-65, post-quantum, since today.' },
		{ title: 'Submit', body: 'Any validator proposed it → you can name the proposers.' },
		{ title: 'PTB', body: 'No references between commands → references flow between them.' },
		{ title: 'Move', body: 'An ID kept its type for life → its module can change it.' },
		{ title: 'Framework', body: 'Pass a Clock everywhere → clock::borrow(). Vector natives.' },
		{ title: 'Balances', body: 'Only the owner spent → allowances. Overdraws abort in Move.' },
		{ title: 'Gas', body: '99% rebate → 99.99%. Package calls cheaper. Publish 1 SUI+.' },
		{ title: 'Read', body: 'JSON-RPC → gRPC and GraphQL. Effects drop dependencies.' },
	], { y: 2.65, h: 1.88, cols: 4, bodySize: 14 });
}

// 07 Stop 1: Sign
{
	const s = d.slide({
		eyebrow: 'STOP 1 OF 8 · SIGN',
		title: 'Sign: a seventh scheme',
		subtitle: 'Account signature schemes, and two crypto functions that now abort instead of answering wrong.',
		note: {
			explain: 'In September an account could sign with six schemes: Ed25519, Secp256k1, Secp256r1, MultiSig, zkLogin and Passkey. Since this morning there is a seventh, ML-DSA-65, the NIST post-quantum standard FIPS 204, signature flag 7. It is opt-in: nothing changes for an account until it adds an ML-DSA-65 key, and with address aliases, which were already live in September, it can add one and keep its address: that was Day 1. One catch: a multisig in the legacy format with an ML-DSA-65 member is refused; the current format works at the same address. Two quieter changes on 20 November: secp256r1_ecrecover used to return a key that could never verify when a signature\'s recovered x overflowed; now it aborts. And groth16::verify_groth16_proof used to return false for a verifying key of the wrong length; now it aborts. If your code treats false as "invalid proof, carry on", a bad key now aborts the whole transaction instead.',
			show: 'Day 1\'s Q-Wallet: the ML-DSA-65 alias flow, now on mainnet.',
			ask: 'Your verifier contract calls verify_groth16_proof with a key users can supply. What changed for you on 20 November?',
			answer: 'A malformed key now aborts the transaction instead of returning false. Validate the key length before you call it, or accept the abort.',
			next: 'Stop two: submitting.',
			refs: `${PR(28830)} ; ${PR(28829)} ; ${PR(28530)} ; ${PR(28460)} ; ${PR(28230)} ; ${PR(28470)}`,
		},
	});
	stop(s, [
		['Schemes', 'Six: Ed25519, Secp256k1, Secp256r1, MultiSig, zkLogin, Passkey', 'Seven: + ML-DSA-65, flag 7, FIPS 204, post-quantum', '145 · 9 Dec'],
		['Multisig', 'Legacy and current formats both accepted', 'Legacy format with an ML-DSA-65 member is refused', '145 · 9 Dec'],
		['secp256r1_ecrecover', 'An overflowing x returned a key that never verifies', 'Aborts with EFailToRecoverPubKey', '142 · 20 Nov'],
		['groth16 verify', 'A verifying key of the wrong length returned false', 'Aborts with EInvalidVerifyingKey', '142 · 20 Nov'],
	], { bar: 'Opt-in: add an ML-DSA-65 key as an alias and keep your address (Day 1). Nothing changes until you do.' });
}

// 08 Stop 2: Submit
{
	const s = d.slide({
		eyebrow: 'STOP 2 OF 8 · SUBMIT',
		title: 'Submit: you can name the proposer',
		subtitle: 'How a signed transaction gets into consensus. The gas-coin row is a node release, not a protocol version.',
		note: {
			explain: 'In September your full node sent a transaction to validators and whichever one received it could propose it to consensus. Since 25 September a transaction can carry TransactionExpiration::Validity, which names the validators allowed to propose it, and full nodes send it only to them. Since 4 December, staggered submission: when consensus commits fill up with duplicate copies of the same transactions, validators turn it on, and a transaction that names no proposers can wait up to about five seconds, or be refused, at validators outside its first slots. Full nodes already send to the first slots, so most of you will never see it; a bot blasting copies to every validator will. Two node changes: from release 1.85, a validator keeps only one pending transaction per gas object version, keeps the higher-priced one and answers the other with OwnedObjectConflict, which is retriable. And since 142, when two transactions in one commit try to spend the same owned object, the losers are still dropped and the winner is now deferred by one round instead of executing at once.',
			show: 'The 1.85.2 release notes: search for OwnedObjectConflict and "staggered".',
			ask: 'Your bot sends 20 transactions in parallel from one address, all paying gas with one coin. What happens now?',
			answer: 'Most get OwnedObjectConflict. Give each transaction its own gas coin, or pay gas from the address balance, which is exempt.',
			next: 'Stop three: the PTB itself.',
			refs: `${PR(27454)} ; ${PR(27939)} ; ${PR(27599)} ; ${PR(28726)} ; ${PR(28519)} ; ${PR(26886)} ; ${PR(28136)}`,
		},
	});
	stop(s, [
		['Who proposes it', 'Whichever validator your full node reached', 'You can name them: TransactionExpiration::Validity', '137 · 25 Sep'],
		['Duplicate floods', 'Every copy proposed as it arrived', 'Unnamed copies wait up to ~5 s, or are refused, outside the first slots', '144 · 4 Dec'],
		['One gas coin, twice', 'Both queued; only one could ever execute', 'Higher price kept; the other gets OwnedObjectConflict, retriable', 'node v1.85'],
		['Double spend in a commit', 'Losers dropped, the winner executed at once', 'Losers dropped, the winner deferred one round', '142 · 20 Nov'],
	], { bar: 'Parallel senders: one gas coin per transaction, or pay gas from the address balance (exempt from the gas-coin rule).' });
}

// 09 Stop 3: PTB
{
	const s = d.slide({
		eyebrow: 'STOP 3 OF 8 · PTB',
		title: 'PTB: references between commands',
		subtitle: 'What a programmable transaction block may pass from one command to the next.',
		note: {
			explain: 'The biggest PTB change since PTBs. In September a PTB could pass values between commands, and pass an input or a result into a call by reference, but it could not call a Move function that returns a reference. So any API that hands out &mut to something inside an object (balance_mut, borrow_mut, config_mut) was off limits from a PTB, and packages wrote wrapper functions for every combination. Since 6 November it can: the reference comes back as a result and later commands use it, within limits: 64 live at once, 16 returned by one command, 256 in the transaction. On 11 September TxContext got rules: at most one &mut TxContext, any number of &TxContext, never by value and never returned; break them and you get InvalidTxContext before anything runs, instead of an odd borrow or arity error. On 25 September, argument indices that point nowhere are refused at signing. And the CLI learned withdrawal(amount), so sui client ptb can spend from an address balance.',
			show: 'Next slide: the reference PTB we ran on testnet this morning.',
			ask: 'Which wrapper functions in your package exist only because PTBs could not take references?',
			answer: 'Typical ones: deposit_to_vault_balance, set_fee_on_config, anything that borrows a field and calls one function on it. New code can expose the reference and let the PTB compose.',
			next: 'The PTB itself.',
			refs: `${PR(28291)} ; ${PR(27451)} ; ${PR(27938)} ; ${PR(27351)} ; ${REL('mainnet-v1.83.1')}`,
		},
	});
	stop(s, [
		['Returned references', 'A function returning &T or &mut T could not be called from a PTB', 'It can. Later commands use the reference: 64 live, 16 per command, 256 per PTB', '140 · 6 Nov'],
		['TxContext', 'Any form; bad shapes failed late with odd errors', 'One &mut or any number of &, never by value or returned: else InvalidTxContext', '136 · 11 Sep'],
		['Argument indices', 'An index pointing nowhere failed at execution', 'Refused at signing', '137 · 25 Sep'],
		['Withdrawals', 'sui client ptb had no syntax for them', 'withdrawal(amount) and withdrawal<T>(amount) inputs', 'CLI v1.81'],
	], { rowH: 0.78 });
}

// 10 PTB code
{
	const s = d.slide({
		tone: 'dark',
		eyebrow: 'STOP 3 OF 8 · PTB · RUN ON TESTNET, 9 DEC',
		title: 'A reference, passed between commands',
		subtitle: `${short(WN.reference)}: success. Before 6 November this PTB could not run on mainnet.`,
		note: {
			explain: 'coin::balance_mut is an ordinary public function in the framework that returns &mut Balance<SUI> from a coin. Here it takes the gas coin. Its result, a mutable reference, goes straight into balance::split, which takes 1,000 MIST out of it, and the split balance becomes a new coin. The reference never leaves the transaction: it is gone when the PTB ends. In September this needed a Move function written for it. Now three calls to the framework do it, and the TypeScript is the same shape: tx.moveCall returns the reference as a result, and you pass it on.',
			show: `Run it with --dry-run on the projector: it needs a funded testnet address and spends nothing. Then open ${scan('tx', WN.reference)}.`,
			ask: 'Can you return the reference from the PTB, or store it?',
			answer: 'No. A reference lives only inside the transaction. Only values leave it: transferred, shared or stored in an object.',
			next: 'Stop four: Move.',
			refs: `${PR(28291)} ; ${scan('tx', WN.reference)} ; move/whats_new/README.md`,
		},
	});
	d.code(s, [
		'# coin::balance_mut returns &mut Balance<SUI>; split takes it as Result 0',
		'sui client ptb \\',
		'  --move-call 0x2::coin::balance_mut "<0x2::sui::SUI>" gas --assign bal \\',
		'  --move-call 0x2::balance::split "<0x2::sui::SUI>" bal 1000 --assign part \\',
		'  --move-call 0x2::coin::from_balance "<0x2::sui::SUI>" part --assign c \\',
		'  --transfer-objects "[c]" @$ME --gas-budget 10000000',
		'',
		'# TypeScript: the same shape',
		"# const [bal] = tx.moveCall({ target: '0x2::coin::balance_mut', typeArguments: [SUI], arguments: [tx.gas] });",
		"# const [part] = tx.moveCall({ target: '0x2::balance::split', typeArguments: [SUI],",
		'#   arguments: [bal, tx.pure.u64(1000)] });   // bal: the &mut from the line above',
	].join('\n'), { size: 11.5, y: 2.72, h: 3.45, lang: 'SHELL' });
	d.bar(s, 'Limits: 64 live references per command, 16 returned by one command, 256 returned in the transaction.', 6.4);
}

// 11 Stop 4: Move
{
	const s = d.slide({
		eyebrow: 'STOP 4 OF 8 · MOVE',
		title: 'Move: an object can change its type',
		subtitle: 'The ID leak verifier is off (SIP 73). The module that defines a type decides whether its objects can become another type.',
		note: {
			explain: 'In September the bytecode verifier insisted that every object be packed with a fresh UID, straight from object::new. So an object ID had one type for life: to move users from PositionV1 to PositionV2 you deleted the old object and made a new one at a new ID, and everything pointing at the old ID broke. Since 6 November that check is gone. A module can unpack its own object and pack the same UID into another of its own types: same ID, new type. Only the defining module can unpack a struct, so this is opt-in per package: Coin\'s module never hands out its UID, so a Coin stays a Coin. The runtime still forbids the dangerous things: no new UID out of nothing, no resurrecting a deleted ID, no sharing an existing owned object. Two smaller Move changes: public(package) constants on the 2024.alpha edition, and acquires is no longer a reserved word. One fact worth saying out loud: SIP 73, the proposal, is still an open pull request asking for feedback. The protocol shipped it anyway.',
			show: `${SIP73}: the "Request for Feedback" section.`,
			ask: 'Who off-chain assumed an object ID never changes type?',
			answer: 'Indexers, explorers, wallets and caches keyed by ID. Next slide: even the Sui CLI.',
			next: 'The migration, on testnet.',
			refs: `${PR(28265)} ; ${PR(28481)} ; ${SIP73} ; ${PR(27486)} ; ${PR(28480)}`,
		},
	});
	stop(s, [
		['Packing an object', 'id had to be a fresh UID from object::new', 'Any UID the module holds: unpack V1, pack V2, same ID', '140 · 6 Nov'],
		["An ID's type", 'Fixed for life (only dynamic field children could change)', 'Can change, if its module allows it. Coin never will', '140 · 6 Nov'],
		['The compiler', 'Reported ID leak errors', 'No longer does', 'CLI v1.84'],
		['Constants', 'Private to their module', 'public(package) constants on the 2024.alpha edition', 'CLI v1.80'],
	], { bar: 'SIP 73 is still an open proposal. Mainnet shipped it on 6 November. Off-chain code that caches type by ID is now wrong.' });
}

// 12 Move code
{
	const s = d.slide({
		tone: 'dark',
		eyebrow: 'STOP 4 OF 8 · MOVE · MOVE/WHATS_NEW ON TESTNET',
		title: 'PositionV1 → PositionV2, same ID',
		subtitle: `Package ${shortId(WN.pkg)}, published on testnet this morning. 5 unit tests in move/whats_new.`,
		note: {
			explain: 'migrate takes a PositionV1, unpacks it, keeps the UID and packs a PositionV2 with it. Before 6 November the verifier refused this function at publish: id does not come from object::new. It also reads the time with clock::borrow, which is stop five. We published it on testnet and ran it: object 0x47db is a PositionV1 at version 1 and a PositionV2 at version 2. Same ID, new type. Then the catch SIP 73 warned about: the Sui CLI 1.85.1, asked for JSON output, lists version 2 of that object as PositionV1. GraphQL gets it right. If the official CLI caches the type by ID, check what your indexer does.',
			show: `${scan('object', WN.position)}: the object's history, version 1 and version 2. Then run sui move test in move/whats_new.`,
			ask: 'You need users\' positions to survive a struct change. In September, what would you have done?',
			answer: 'A new object at a new ID, plus a mapping from old IDs to new ones, or a dynamic field wrapper. Now: one migrate function.',
			next: 'Stop five: the framework.',
			refs: `${scan('tx', WN.open)} ; ${scan('tx', WN.migrate)} ; move/whats_new/sources/position.move ; pnpm verify (section 9)`,
		},
	});
	d.code(s, [
		'public fun migrate(position: PositionV1): PositionV2 {',
		'    let PositionV1 { id, amount } = position;           // keep the UID',
		'    let migrated_ms = clock::borrow().timestamp_ms();   // no Clock input (142)',
		'    let v2 = PositionV2 { id, amount, migrated_ms, fills: vector[] };',
		'    emit(Migrated { position_id: v2.id.to_inner(), amount, migrated_ms });',
		'    v2',
		'}',
		'// Before 140 the verifier refused this at publish: id did not come from object::new.',
		'',
		`// ${shortId(WN.position)}  version 1  PositionV1   open     ${short(WN.open)}`,
		`// ${shortId(WN.position)}  version 2  PositionV2   migrate  ${short(WN.migrate)}`,
		'// GraphQL reads version 2 as PositionV2. Sui CLI 1.85.1 --json still says PositionV1.',
	].join('\n'), { size: 11.5, y: 2.72, h: 4.12, lang: 'MOVE' });
}

// 13 Stop 5: Framework
{
	const s = d.slide({
		eyebrow: 'STOP 5 OF 8 · FRAMEWORK',
		title: 'Framework: 0x2 v59 → v62',
		subtitle: 'New functions in the Sui framework and the Move standard library, all on mainnet today.',
		note: {
			explain: 'Four additions you can call today. clock::borrow returns the Clock without it being a transaction input, at the same timestamp as a Clock passed in: a function deep in your call stack that starts needing the time no longer forces every caller, up to the entry function and every PTB, to pass 0x6 down. derived_object::release gives a derived address back so it can be claimed again; in September a claimed derived address stayed claimed forever, even after you deleted the object. In the standard library, replace_range, keep_range, copy_range, remove_range and truncate are now native or built on natives, so trimming or splicing a vector is one call instead of a loop of remove(0), each of which shifted every element. And allowance, switched on 9 October: a funder lets a spender withdraw from the funder\'s address balance, with an optional app, a lifetime cap, a rate limit by period, a start and an expiry.',
			show: 'move/whats_new: record_fill uses keep_range; upgrade_kit\'s stamp.move uses clock::borrow.',
			ask: 'You have a public function today that takes &Clock. Should you remove the parameter in your next upgrade?',
			answer: 'No: removing a parameter is not a compatible upgrade. Use clock::borrow() in new functions.',
			next: 'Stop six: balances.',
			refs: `${PR(28241)} ; ${PR(28418)} ; ${PR(27829)} ; ${PR(27528)} ; pnpm verify (section 8)`,
		},
	});
	stop(s, [
		['The time', 'Take &Clock (0x6) as a parameter, all the way down', 'clock::borrow(): the same Clock, no transaction input', '142 · 20 Nov'],
		['Derived objects', 'A claimed derived address stayed claimed forever', 'derived_object::release frees it to be claimed again', '142 · 20 Nov'],
		['Bulk vector edits', 'Loops in bytecode, one element at a time', '0x1 v26: replace_range, keep_range, copy_range, remove_range, truncate', '140 · 6 Nov'],
		['Allowances', 'No way to let someone spend from your balance', '0x2::allowance: capped, rate-limited, expiring spending by another address', '138 · 9 Oct'],
	], { bar: 'Published functions keep their signatures: call clock::borrow() in new code, do not drop a &Clock parameter in an upgrade.' });
}

// 14 Stop 6: Balances
{
	const s = d.slide({
		eyebrow: 'STOP 6 OF 8 · BALANCES',
		title: 'Balances: allowances arrive',
		subtitle: 'Address balances were live in September. What changed is who can spend them, and how an overdraw fails.',
		note: {
			explain: 'Address balances, gas paid from them, and gasless transactions were all live on 4 September. Four things changed. Allowances, from 9 October: the funder issues an Allowance naming a spender, optionally an app, with a lifetime cap, a rate limit per month, quarter, year or custom period, a start and an expiry; the spender withdraws in their own transactions, and the funder can revoke it. From 6 November, withdrawing more from an object\'s balance than it has fails inside execution as a Move abort, EObjectFundsInsufficient in sui::funds_accumulator, instead of a post-execution InsufficientFundsForWithdraw found by re-running the transaction. From 7 November a transaction can emit at most 1,024 accumulator events. And on 21 October the CLI faucet started working on testnet, after a proof-of-work challenge, paying into your address balance rather than as a coin object.',
			show: 'sui client faucet on testnet, then sui client gas: the funds show as "address balance".',
			ask: 'Your subscription app pulls 10 USDC a month from users. In September, how?',
			answer: 'Users pre-deposited into an escrow object, or signed every month. Now: a monthly rate-limited allowance on their address balance.',
			next: 'Stop seven: gas.',
			refs: `${PR(27528)} ; ${PR(28290)} ; ${PR(28562)} ; ${PR(28213)} ; ${PR(28048)} ; ${PR(28096)}`,
		},
	});
	stop(s, [
		["Someone else's balance", 'Only the owner could withdraw from it', 'Allowance: spender, app, lifetime cap, rate limit, start, expiry', '138 · 9 Oct'],
		['Overdrawing an object', 'Failed after execution: InsufficientFundsForWithdraw', 'Move abort in execution: EObjectFundsInsufficient', '140 · 6 Nov'],
		['Accumulator events', 'No limit per transaction', 'At most 1,024 per transaction', '141 · 7 Nov'],
		['CLI faucet', 'Devnet only', 'Testnet too, after proof of work; pays to the address balance', 'CLI v1.82'],
	], { bar: 'Unit tests changed with it: test_scenario tracks funds, and an unbacked withdrawal aborts (EUnbackedWithdrawal).' });
}

// 15 Stop 7: Gas
{
	const s = d.slide({
		eyebrow: 'STOP 7 OF 8 · GAS',
		title: 'Gas: get more back, pay to publish',
		subtitle: 'computation + storage - rebate is still the formula. What goes into it changed four times.',
		note: {
			explain: 'The formula you know still holds: you pay computation plus storage, minus the rebate for storage you free. Three inputs moved. On 9 October the non-refundable part of the storage fee fell from 1 percent to 0.01 percent: delete or shrink an object and you get 99.99 percent of its storage fee back. Our migration this morning freed 1,390,800 MIST of storage and kept 139 of it. On 23 October calling into a package got cheaper: every non-system package a transaction touches used to be charged the full per-byte read price on its whole size, which made a call into a 100 KB package cost about 1,500 gas units before any code ran; now it is 154 per KiB, about 1 percent. The pull request replayed one mainnet transaction: 1,702 gas units down to 137. On 4 December every publish and upgrade started paying at least 1 SUI, which is the next two slides. And constants are now priced by their size in memory, slightly more for code heavy with constants.',
			show: `${scan('tx', WN.migrate)}: storage rebate 1,390,661, non-refundable fee 139.`,
			ask: 'Which of these lowers your users\' costs, and which raises yours?',
			answer: 'Rebates and package calls lower everyone\'s; the publish charge raises the developer\'s, once per release.',
			next: 'The publish charge, worked out.',
			refs: `${PR(28223)} ; ${PR(28233)} ; ${PR(28224)} ; ${PR(28637)} ; ${PR(27930)} ; ${PR(27049)}`,
		},
	});
	stop(s, [
		['Storage rebate', 'Free storage: 99% of its fee back, 1% kept', '99.99% back. Our migration: 139 MIST kept of 1,390,800', '138 · 9 Oct'],
		['Calling a package', 'Full per-byte read price on its whole size', '154 per KiB, about 1%. One replay: 1,702 → 137 units', '139 · 23 Oct'],
		['Publish, upgrade', 'Storage and computation only', '+ 1 SUI + 0.01 per module + 0.01 per dependency', '144 · 4 Dec'],
		['Constants', 'LdConst priced by serialized bytes', 'Priced by size in memory: slightly more', '137 · 25 Sep'],
	], { bar: 'Your gas charts moved three times: rebates up on 9 Oct, package calls down on 23 Oct, publishing up on 4 Dec.' });
}

// 16 The publish charge
{
	const s = d.slide({
		eyebrow: 'STOP 7 OF 8 · GAS · PR #28637',
		title: 'Publishing now costs at least 1 SUI',
		subtitle: 'Each Publish or Upgrade command in a transaction pays the charge, in MIST, whatever the gas price.',
		note: {
			explain: 'Protocol 143 brought it and mainnet switched it on with 144 on 4 December: 1 SUI fixed, plus 0.01 SUI per module, plus 0.01 SUI per dependency, for every Publish or Upgrade command. A one-module package that depends on std and sui pays 1.03 SUI: our whats_new publish this morning had computation_cost 1.031 SUI, the charge plus 0.001. It does not depend on the gas price, and it is taken before the first command runs. Up to 5 Publish or Upgrade commands fit in one PTB and each pays. There is no separate line for it: it sits inside computation_cost, so deploy dashboards jumped a thousandfold on 4 December. Why: publishing was nearly free, so the chain filled with throwaway packages that every node keeps forever.',
			show: `${LIVE}#publish: change modules and dependencies and watch the charge.`,
			ask: 'Your package has 12 modules and depends on std, sui and two other packages. What does a publish cost?',
			answer: '1 + 12 x 0.01 + 4 x 0.01 = 1.16 SUI, before storage and computation.',
			next: 'The two ways to lose money on it.',
			refs: `${PR(28637)} ; ${REL('mainnet-v1.85.2')} ; ${scan('tx', WN.publish)}`,
		},
	});
	d.steps(s, [
		{ title: '1 SUI', body: 'Fixed, for every Publish or Upgrade command, whatever the package size.' },
		{ title: '+ 0.01 × modules', body: 'For each module in the package. Up to 64 modules per package.' },
		{ title: '+ 0.01 × deps', body: 'For each package in the dependency list. std and sui count: 2.' },
		{ title: 'In computation', body: `No separate line. whats_new this morning: computation_cost 1.031 SUI.` },
	], { y: 2.95, h: 3.0, bodySize: 15 });
	d.bar(s, 'Mainnet, testnet and devnet all charge it. Mainnet since 4 December.', 6.2);
}

// 17 The two traps
{
	const s = d.slide({
		eyebrow: 'STOP 7 OF 8 · GAS · FAILED TRANSACTIONS PAY',
		title: 'Two ways to lose money on a publish',
		subtitle: 'Both run on testnet with our class package. Signing does not check that a budget covers the charge.',
		note: {
			explain: 'Trap one: a budget below the charge. The wallet or CLI signs it, validators accept it, then it runs out of gas before the first command and the whole budget is spent. We sent a 0.5 SUI budget: InsufficientGas, 0.5 SUI gone, nothing published. Tutorials and deploy scripts from September hard-code 0.1 or 0.5 SUI. Trap two: the charge is taken before any command runs, so it is owed even if the publish never happens. Our PTB called a function that aborts, then a Publish: it aborted in command 1 and still paid 1.041 SUI.',
			show: `In the checker on ${LIVE}: "publish, 0.5 SUI budget" (${short(RUN.trap)}), then "abort before the publish" (${short(RUN.aborted)}).`,
			ask: 'How do you avoid trap one without hard-coding 2 SUI everywhere?',
			answer: 'Let the CLI or SDK estimate the budget (the dry run includes the charge), or price it first and set the budget from that.',
			next: 'Stop eight: reading the chain.',
			refs: `${PR(28637)} ; scripts/verified-run.json`,
		},
	});
	d.compare(s,
		{ title: 'Budget below the charge', bullets: ['sui client publish --gas-budget 500000000', 'Signs, runs out of gas before command 1', 'InsufficientGas: all 0.5 SUI spent', short(RUN.trap)], step: 0.62 },
		{ title: 'Abort before the Publish', bullets: ['PTB: stamp::fail, then Publish', 'Aborts in command 1, Publish never runs', 'computation_cost 1.041 SUI: charge paid', short(RUN.aborted)], step: 0.62 },
		{ y: 2.75, h: 3.95 },
	);
}

// 18 Stop 8: Read
{
	const s = d.slide({
		eyebrow: 'STOP 8 OF 8 · READ',
		title: 'Read: JSON-RPC is gone',
		subtitle: 'How you read state, follow transactions, and what effects tell you. Tested on all three networks this morning.',
		note: {
			explain: `If you learned Sui with SuiClient and suix_getOwnedObjects, this is the stop that breaks first. The Sui Foundation turned JSON-RPC off on its mainnet full nodes the week of 27 July. On 21 October, release 1.82 removed the JSON-RPC service from the full node itself, and deletes its old database on start. This morning the public full nodes on mainnet, testnet and devnet all answer a JSON-RPC call with "Method not found. JSON-RPC on public fullnodes has been deprecated". On 19 November @mysten/sui 3.0 removed the JSON-RPC client: the import still loads, SuiJsonRpcClient throws. Use SuiGrpcClient for backends and execution, GraphQL for frontends and joined queries. Live updates: WebSocket subscriptions are long gone; gRPC streams transactions and checkpoints, and GraphQL subscriptions are in the production schema since 1.80. And one protocol change: since 6 November effects no longer list the transactions a transaction depended on. The field is still there, empty. Indexers that built a dependency graph from it get nothing.`,
			show: 'Run the curl from pnpm verify, section 8, live: the error message is the slide.',
			ask: 'Where in your code does JSON-RPC still hide?',
			answer: 'SuiClient or SuiJsonRpcClient imports, getJsonRpcFullnodeUrl, the old @mysten/dapp-kit (it only takes the JSON-RPC client), and any curl to fullnode.<network>.sui.io with a JSON-RPC body.',
			next: 'All eight stops on one slide.',
			refs: `${RPC_MIGRATION} ; ${SDK3} ; ${PR(27907)} ; ${PR(27942)} ; ${PR(28410)} ; pnpm verify (section 8)`,
		},
	});
	stop(s, [
		['Public full nodes', 'JSON-RPC: sui_getObject, suix_getOwnedObjects', '"Method not found": mainnet, testnet and devnet', 'checked 9 Dec'],
		['Full node software', 'Could still serve JSON-RPC', 'JSON-RPC service removed, its database deleted', 'node v1.82'],
		['TypeScript SDK', '@mysten/sui 2.x: SuiJsonRpcClient', '3.0: it throws. SuiGrpcClient, or GraphQL', '19 Nov'],
		['Live updates', 'WebSocket subscriptions, long deprecated', 'gRPC streams; GraphQL subscriptions in production', 'v1.80'],
		['Effects', 'Listed the transactions this one depended on', 'Empty list: same format, no dependencies', '140 · 6 Nov'],
	], { rowH: 0.62, size: 12.5, when: 'When' });
}

// 19 Recap
{
	const s = d.slide({
		eyebrow: 'PART 3 · THE SUI NOW',
		title: 'The Sui you knew, and the Sui now',
		subtitle: 'Ten facts from September that are no longer true on mainnet.',
		note: {
			explain: 'Read the left column as "things you may have taught someone in September". Each is now false on mainnet. If you remember one slide from today, take a photo of this one.',
			show: 'Ask the room to call out which row surprised them most.',
			ask: 'Which row touches code you wrote this year?',
			answer: 'Most rooms say JSON-RPC, then publish budgets, then &Clock parameters.',
			next: 'What comes next, already on testnet.',
			refs: 'pnpm verify, sections 7 to 9',
		},
	});
	d.table(s, [
		['You knew, 4 September', 'True now, 9 December', 'Since'],
		['Six signature schemes for accounts', 'Seven: ML-DSA-65, post-quantum', '9 Dec'],
		['Any validator proposes your transaction', 'You can name the proposers', '25 Sep'],
		['A PTB cannot use a returned reference', 'It can: 64 live per command', '6 Nov'],
		['An object ID keeps its type for life', 'Its module can change the type', '6 Nov'],
		['To read the time, take &Clock', 'clock::borrow()', '20 Nov'],
		['Only the owner spends an address balance', 'Allowances', '9 Oct'],
		['Freeing storage refunds 99%', '99.99%', '9 Oct'],
		['Calling a package pays to read all of it', 'About 1% of that', '23 Oct'],
		['Publishing costs storage and computation', '+ 1 SUI + 0.01 per module and dependency', '4 Dec'],
		['Read the chain with JSON-RPC', 'gRPC and GraphQL', '21 Oct'],
	], { widths: [5.1, 5.0, 1.45], rowH: 0.37, headH: 0.4, size: 13, y: 2.62 });
}

// 20 Next
{
	const s = d.slide({
		eyebrow: 'PART 3 · WHAT COMES NEXT · TESTNET-V1.86.0',
		title: 'Already on its way: protocol 146',
		subtitle: 'Released for testnet on 8 December. If the pattern holds, mainnet follows in one or two weeks.',
		note: {
			explain: 'This is the next row of the timeline, and you can read it today. Protocol 146 creates a FreezeList system object at 0xcf, which transactions read implicitly, and a coin_regulation module with a ComplianceCap, so an issuer can freeze an address or pause a coin type, and validators refuse to sign transactions that touch them. Pull request 28763, in no release note, charges 0.25 SUI for each mutable input of 0xcf or 0xfa: an issuer\'s freeze script pays it every time. secp256r1 keys in the rare compact 0x05 encoding can no longer sign. And a validator closes a checkpoint early when its queue has not drained for one second, so indexers see more, smaller checkpoints when consensus is slow. Still devnet only: transactions that expire by timestamp, and VDFs. Testnet goes from 144 straight to 146 at an epoch change soon, possibly tonight around 21:24 UTC.',
			show: `${REL('testnet-v1.86.0')}, the Protocol section. Then ${LIVE}: the testnet card.`,
			ask: 'You run a regulated stablecoin. Your freeze script has a 0.1 SUI budget. What happens on 146?',
			answer: 'It needs at least 0.25 SUI more per mutable freeze-list input. Below that it runs out of gas and loses the budget, like the publish trap.',
			next: 'Part four: the tool that showed us all of this.',
			refs: `${REL('testnet-v1.86.0')} ; ${PR(28731)} ; ${PR(28745)} ; ${PR(28765)} ; ${PR(28763)} ; ${PR(28652)} ; ${PR(28697)} ; ${PR(28542)}`,
		},
	});
	d.grid(s, [
		{ title: 'Freeze list at 0xcf', body: 'A system object for coin regulation, read implicitly: you never pass it in. #28731' },
		{ title: 'coin_regulation', body: 'A Move module and ComplianceCap: freeze an address, pause a coin type. #28745' },
		{ title: 'Refused at signing', body: 'A transaction touching a paused coin or a frozen address is never signed. #28765' },
		{ title: '0.25 SUI system input', body: 'Each mutable input of 0xcf or 0xfa pays 0.25 SUI. In no release note. #28763' },
		{ title: 'Strict secp256r1 keys', body: 'Keys in the compact 0x05 encoding can no longer sign or verify. #28652' },
		{ title: 'More checkpoints', body: 'A queue not drained for 1 s closes a checkpoint early. #28697' },
	], { y: 2.65, h: 1.62, bodySize: 14 });
	d.bar(s, 'Still devnet only: transactions that expire by timestamp, and VDFs. Testnet goes 144 → 146.', 6.42);
}

// 21 Protocol Watch
{
	const s = d.slide({
		eyebrow: 'PART 4 · THE BUILD',
		title: 'Protocol Watch',
		subtitle: `${LIVE.replace('https://', '')} · no server: the page reads Sui GraphQL from your browser.`,
		note: {
			explain: `Protocol Watch is what we built for this class. It reads the protocol config of all three networks, shows what each runs and what changed in every upgrade a network actually ran, prices a publish from the live rates, and splits a real transaction's cost into the charge and the rest. The same code runs as a CLI, pnpm watch, and as a daily GitHub workflow that opens a pull request when a network changes. On 7 December it saw a new mainnet key three and a half hours before the release page went up. At 00:06 UTC this morning, one minute after mainnet moved to 145, it opened pull request ${WATCH_PR}: mainnet 144 to 145, mldsa65_auth switched on.`,
			show: `Walk the page top to bottom. Then open ${REPO}/pull/${WATCH_PR}: the report the workflow wrote, and merge it live.`,
			ask: 'GraphQL has no config for mainnet version 143. Why?',
			answer: 'Mainnet never ran 143: it went from 142 to 144. GraphQL serves the versions a network actually ran.',
			next: 'Your turn.',
			refs: `${LIVE} ; ${REPO} ; ${REPO}/pull/12 ; ${REPO}/pull/${WATCH_PR}`,
		},
	});
	image(s, 'shot-upgrades.png', 0.89, 2.72, 7.5, 4.14);
	d.bullets(s, [
		'What each network runs, live',
		'Every upgrade a network ran, diffed',
		'pnpm watch --at mainnet=135',
		'The publish charge, live rates',
		'A daily workflow that opens PRs',
	], 8.7, 2.85, 3.75, { size: 15.5, step: 0.72 });
}

// 22 Hands on
{
	const s = d.slide({
		eyebrow: 'PART 4 · HANDS ON',
		title: 'Check your own Sui against 145',
		subtitle: 'Laptop with Node 22, pnpm and the Sui CLI on testnet. A funded testnet address only for step 4.',
		note: {
			explain: 'Step 2 is the class in one command: rewind mainnet to 135 and diff it against today, all 66 changes. Step 3 re-checks every fact on these slides against the live networks, 49 checks, no money moved. Step 4: run the whats_new tests, then the reference PTB with --dry-run, which spends nothing. Step 5 is the point of the day: take your own project and look for the September assumptions. A JSON-RPC client, a publish budget under 1.1 SUI, &Clock threaded through functions that do not need it in their signature, an indexer that trusts effects dependencies or the type it cached for an ID.',
			show: 'Do steps 1 to 3 on the projector first, then give the room 25 minutes.',
			ask: 'What did step 5 find in your code?',
			answer: 'Collect three answers. Anyone with SuiJsonRpcClient or a 0.5 SUI publish budget has found a real bug.',
			next: 'Two questions you will get.',
			refs: `${REPO}#run-it ; move/whats_new/README.md`,
		},
	});
	d.steps(s, [
		{ title: 'Clone', body: 'git clone the repo, pnpm install, pnpm dev. Same page, on your laptop.' },
		{ title: 'Rewind', body: 'pnpm watch --at mainnet=135, then pnpm watch: all 66 changes since 4 September.' },
		{ title: 'Verify', body: 'pnpm verify: 49 checks, every fact on these slides, live, no money moved.' },
		{ title: 'Try it', body: 'sui move test in move/whats_new, then a dry run of the reference PTB.' },
		{ title: 'Audit yours', body: 'JSON-RPC clients, publish budgets under 1.1 SUI, &Clock threading, ID → type caches.' },
	], { y: 2.95, h: 3.3, bodySize: 14.5 });
}

// 23 Two questions
{
	const s = d.slide({
		eyebrow: 'TWO QUESTIONS YOU WILL GET',
		title: 'Two questions you will get',
		subtitle: 'From anyone who built on Sui before October. Have the answers ready.',
		note: {
			explain: 'Question one: "Does my September code still work?" On chain, yes: published packages keep running, and nothing you published was changed under you. Off chain, maybe not. A JSON-RPC client fails against public full nodes and in @mysten/sui 3.0. A deploy script with a publish budget under the charge loses the budget. A bot reusing one gas coin gets OwnedObjectConflict. An indexer that reads dependencies from effects gets an empty list, and one that caches the type of an object by ID can now be wrong. Question two: "What can I build now that I could not in September?" PTBs that pass a &mut from one call to the next, instead of a wrapper function for every combination. Type migrations that keep object IDs. Spending limits on someone else\'s balance, with allowances. Functions that read the time without a Clock parameter. And post-quantum accounts on mainnet, since this morning.',
			show: 'Ask the room both questions before you show the answers.',
			ask: 'Which answer to question one applies to your project?',
			answer: 'Let two or three people answer from what step 5 of the hands-on found.',
			next: 'The line to remember.',
			refs: `${RPC_MIGRATION} ; ${PR(28637)} ; ${PR(28519)} ; ${PR(28410)} ; ${SIP73}`,
		},
	});
	d.compare(s,
		{ title: '"Does my old code still work?"', bullets: ['On chain, yes: published packages keep running', 'JSON-RPC clients: fail, nodes and SDK 3.0', 'Publish budgets under 1 SUI: budget lost', 'Indexers: no dependencies, ID types can change'], step: 0.62 },
		{ title: '"What can I build now?"', bullets: ['PTBs that pass &mut between calls', 'Type migrations that keep object IDs', 'Spending limits with allowances', 'Post-quantum accounts on mainnet'], step: 0.62 },
		{ y: 2.75, h: 3.95 },
	);
}

// 24 The line
d.statement({
	eyebrow: 'THE LINE',
	line1: 'You learned Sui on 135. Mainnet runs 145.',
	line2: 'Nine upgrades in three months.\nRead the config, not your notes.',
	body: 'Every change today was in a protocol config before it was in a tutorial or an article. Check what each network runs before you build on what you remember.',
	note: {
		explain: 'Say it slowly. The point is not that you should memorise 66 changes. It is that what you know about Sui has a version number, and the network does not wait for you to update it.',
		show: 'Leave it up for a beat.',
		ask: 'What version did you learn Sui on?',
		answer: 'Nobody knows, which is the point. From today: check protocolConfigs.',
		next: 'Take home.',
	},
});

// 25 Take home
d.statement({
	eyebrow: 'TAKE HOME',
	line1: 'What you know about Sui has a version number.',
	line2: '135 in September. 145 today.\n146 is already out for testnet.',
	body: `Re-check your code at the eight stops, run pnpm verify before class demos, and let a daily job turn the next upgrade into a pull request. Code, examples and the workflow: ${REPO.replace('https://', '')}.`,
	note: {
		explain: 'Close on the habit. The numbers on these slides will be out of date within weeks; the habit of reading what each network runs will not.',
		show: 'Leave the repo and the live page on screen for questions.',
		ask: 'What will you check in your own project tonight?',
		answer: 'JSON-RPC, publish budgets, and whether anyone watches testnet.',
		next: 'Questions.',
		refs: `${REPO} ; ${LIVE}`,
	},
});

const header = `# Day 2 Speaker Notes: What's New on Sui

The Sui you know, and what changed since 4 September 2026, when mainnet ran protocol 135. SuiHub Lagos. Deck: teaching/Day2_Whats_New_on_Sui.pptx (${TOTAL} slides, rebuilt with \`pnpm slides\`). Demo: ${LIVE}. Repo: ${REPO}.

## Before class

- Run \`pnpm verify\` from the repo on the morning of class. All 49 lines should end in PASS. A current-version line can fail if a network moved since 9 December; that is news, not a bug. Sections 7 to 9 check every since-September fact in the deck.
- Open ${LIVE}. The cards should read mainnet 145, testnet 144 (or 146 if it moved), devnet 146. If testnet moved to 146, slide 20 becomes "it landed": say so.
- Open ${REPO}/pull/${WATCH_PR} and merge it live on slide 21. Close #11, #12 and #13 as superseded. If the workflow opened a newer one overnight, merge that instead.
- Have a funded testnet address in the Sui CLI for the reference PTB on slide 10 (\`--dry-run\` spends nothing).
- Open ${scan('object', WN.position)} for slide 12.
- Students need a laptop with Node 22+, pnpm and the Sui CLI. A funded testnet address only for step 4 of the hands-on.

## Run of show (about two hours ten minutes)

| Slides | Minutes | What happens |
|---|---|---|
| 1 to 5 | 15 | Three months: the timeline, the numbers, this morning, how a release becomes the rules |
| 6 to 12 | 35 | The map; sign, submit, PTB (live reference PTB), Move (the migration on testnet) |
| 13 to 18 | 30 | Framework, balances, gas and the publish charge, reading the chain |
| 19 to 20 | 10 | The recap, what comes next with 146 |
| 21 to 22 | 30 | Protocol Watch, hands on |
| 23 to 25 | 10 | Two questions, the line, take home, questions |

## Testnet runs used in class

- whats_new publish, 9 Dec: ${WN.publish} (computation_cost 1.031 SUI = 1.03 charge + 0.001)
- PositionV1 opened: ${WN.open} ; migrated to PositionV2 at the same id: ${WN.migrate} (storage rebate 1,390,661 MIST, non-refundable 139)
- A reference passed between PTB commands: ${WN.reference}
- upgrade_kit, 4 Dec: publish ${RUN.publish} ; 0.5 SUI budget lost ${RUN.trap} ; abort before the Publish, charge paid ${RUN.aborted}

## Sources

- Mainnet protocol history and configs: Sui GraphQL epochs and protocolConfigs, 135 against 145, read on 9 Dec 2026 (\`pnpm verify\`, section 7; \`pnpm watch --at mainnet=135\`).
- Release notes: mainnet-v1.78.1 (135) to mainnet-v1.85.3 (145), and testnet-v1.86.0 (146): ${REL('mainnet-v1.79.1')} and the same path for each tag.
- Pull requests, by stop. Sign: ${PR(28830)} ${PR(28829)} ${PR(28460)} ${PR(28230)}. Submit: ${PR(27454)} ${PR(28726)} ${PR(28519)} ${PR(26886)} ${PR(28136)}. PTB: ${PR(28291)} ${PR(27451)} ${PR(27938)} ${PR(27351)}. Move: ${PR(28265)} ${PR(28481)} ${PR(27486)} ${PR(28480)}, and SIP 73 ${SIP73} (still open on 9 Dec). Framework: ${PR(28241)} ${PR(28418)} ${PR(27829)} ${PR(27528)}. Balances: ${PR(28290)} ${PR(28562)} ${PR(28213)} ${PR(28048)}. Gas: ${PR(28223)} ${PR(28233)} ${PR(28224)} ${PR(28637)} ${PR(27930)}. Read: ${PR(27907)} ${PR(27942)} ${PR(28410)}.
- JSON-RPC: ${RPC_MIGRATION} (shutoff on Foundation mainnet full nodes the week of 27 July 2026; code removal mid-October) and the public full nodes' own answer, checked on 9 Dec. @mysten/sui 3.0.0 on npm, 19 Nov 2026; ${SDK3}.
- Articles on slide 4, read 9 Dec: Crypto Briefing ${CRYPTOBRIEFING} ; TokenPost ${TOKENPOST} ; Phemex ${PHEMEX} ; Coin Insider ${COININSIDER} ; The Weekly Sui TLDR #102 ${SUITLDR}.

`;

d.save(OUT, NOTES, header).then((r) => console.log(`wrote ${r.out} (${r.slides} slides) and ${r.notesOut}`));
