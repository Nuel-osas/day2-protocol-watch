# Day 2 Speaker Notes: What's New on Sui

The Sui you know, and what changed since 4 September 2026, when mainnet ran protocol 135. SuiHub Lagos. Deck: teaching/Day2_Whats_New_on_Sui.pptx (24 slides, rebuilt with `pnpm slides`). Demo: https://day2-protocol-watch.vercel.app. Repo: https://github.com/Nuel-osas/day2-protocol-watch.

## Before class

- Run `pnpm verify` from the repo on the morning of class. All 49 lines should end in PASS. A current-version line can fail if a network moved since 9 December; that is news, not a bug. Sections 7 to 9 check every since-September fact in the deck.
- Open https://day2-protocol-watch.vercel.app. The cards should read mainnet 145, testnet 144 (or 146 if it moved), devnet 146. If testnet moved to 146, slide 17 becomes "it landed": say so.
- Open https://github.com/Nuel-osas/day2-protocol-watch/pull/17 and merge it live on slide 18. Close #11, #12 and #13 as superseded. If the workflow opened a newer one overnight, merge that instead.
- Have a funded testnet address in the Sui CLI for the reference PTB on slide 9 (`--dry-run` spends nothing).
- Open https://suiscan.xyz/testnet/object/0x47db6eaa586a50d5533430fd89da0f96afc994424747e5cad2f51da9870ffd4a for slide 10.
- The closing quiz (slide 24): build it from teaching/day2-quiz.md, 17 questions covering all twelve tips, with answers and a line to read after each.
- Students need a laptop with Node 22+, pnpm and the Sui CLI. A funded testnet address only for step 4 of the hands-on.

## Run of show (about two hours twenty minutes)

| Slides | Minutes | What happens |
|---|---|---|
| 1 to 5 | 15 | Three months: the timeline, the numbers, this morning, how a release becomes the rules |
| 6 to 10 | 30 | The map; sign, submit, PTB (live reference PTB), Move (the migration on testnet) |
| 11 to 16 | 30 | Framework, balances, gas and the publish charge, reading the chain |
| 17 | 5 | What comes next with 146 |
| 18 to 19 | 30 | Protocol Watch, hands on |
| 20 to 23 | 15 | Two questions, the line, the twelve tips |
| 24 | 15 | The quiz, winners, questions |

## Testnet runs used in class

- whats_new publish, 9 Dec: BK6X6BuGofhqYYyLg8CTdgkGiFgpAzhALZwAgdKz7vML (computation_cost 1.031 SUI = 1.03 charge + 0.001)
- PositionV1 opened: FpkCqMT6kvp8geLUy9rekVD5WBWEf6D9id3Lij35gMP1 ; migrated to PositionV2 at the same id: F5L2DsDjdndX2DvQTxNT81cPWfgBTiWMisuS3nSEBDGh (storage rebate 1,390,661 MIST, non-refundable 139)
- A reference passed between PTB commands: HZm7VxTC7odV228oVTDLwTqmyyKwQCJpLHBQBKQ8WH11
- upgrade_kit, 4 Dec: publish EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj ; 0.5 SUI budget lost EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ ; abort before the Publish, charge paid ERF7B94a5fw6Nq49BbvpGjH9vU9pCxYoLijoZB6oDYSZ

## Sources

- Mainnet protocol history and configs: Sui GraphQL epochs and protocolConfigs, 135 against 145, read on 9 Dec 2026 (`pnpm verify`, section 7; `pnpm watch --at mainnet=135`).
- Release notes: mainnet-v1.78.1 (135) to mainnet-v1.85.3 (145), and testnet-v1.86.0 (146): https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.79.1 and the same path for each tag.
- Pull requests, by stop. Sign: https://github.com/MystenLabs/sui/pull/28830 https://github.com/MystenLabs/sui/pull/28829 https://github.com/MystenLabs/sui/pull/28460 https://github.com/MystenLabs/sui/pull/28230. Submit: https://github.com/MystenLabs/sui/pull/27454 https://github.com/MystenLabs/sui/pull/28726 https://github.com/MystenLabs/sui/pull/28519 https://github.com/MystenLabs/sui/pull/26886 https://github.com/MystenLabs/sui/pull/28136. PTB: https://github.com/MystenLabs/sui/pull/28291 https://github.com/MystenLabs/sui/pull/27451 https://github.com/MystenLabs/sui/pull/27938 https://github.com/MystenLabs/sui/pull/27351. Move: https://github.com/MystenLabs/sui/pull/28265 https://github.com/MystenLabs/sui/pull/28481 https://github.com/MystenLabs/sui/pull/27486 https://github.com/MystenLabs/sui/pull/28480, and SIP 73 https://github.com/sui-foundation/sips/pull/73 (still open on 9 Dec). Framework: https://github.com/MystenLabs/sui/pull/28241 https://github.com/MystenLabs/sui/pull/28418 https://github.com/MystenLabs/sui/pull/27829 https://github.com/MystenLabs/sui/pull/27528. Balances: https://github.com/MystenLabs/sui/pull/28290 https://github.com/MystenLabs/sui/pull/28562 https://github.com/MystenLabs/sui/pull/28213 https://github.com/MystenLabs/sui/pull/28048. Gas: https://github.com/MystenLabs/sui/pull/28223 https://github.com/MystenLabs/sui/pull/28233 https://github.com/MystenLabs/sui/pull/28224 https://github.com/MystenLabs/sui/pull/28637 https://github.com/MystenLabs/sui/pull/27930. Read: https://github.com/MystenLabs/sui/pull/27907 https://github.com/MystenLabs/sui/pull/27942 https://github.com/MystenLabs/sui/pull/28410.
- JSON-RPC: https://docs.sui.io/develop/accessing-data/json-rpc-migration (shutoff on Foundation mainnet full nodes the week of 27 July 2026; code removal mid-October) and the public full nodes' own answer, checked on 9 Dec. @mysten/sui 3.0.0 on npm, 19 Nov 2026; https://sdk.mystenlabs.com/sui/migrations/sui-3.0.
- Articles on slide 4, read 9 Dec: Crypto Briefing https://cryptobriefing.com/sui-quantum-safe-post-quantum-signatures/ ; TokenPost https://www.tokenpost.com/news/technology/67933 ; Phemex https://phemex.com/news/article/sui-postquantum-signatures-coded-for-mainnet-activation-in-protocol-version-145-105829 ; Coin Insider https://www.coininsider.org/news/sui-testnet-post-quantum-account-signatures-mainnet/ ; The Weekly Sui TLDR #102 https://suitldr.substack.com/p/the-weekly-sui-tldr-102.


## 01. what's new on sui: The Sui you know, and what changed since 4 September

EXPLAIN
Today is a briefing on what changed. Most of you learned Sui on a version of the protocol that no longer runs. On 4 September mainnet ran protocol 135. At 00:05 UTC this morning it moved to 145. In between there were nine upgrades and 66 changes to the rules, three upgrades of the Sui framework, and a major version of the TypeScript SDK. Some of what you know is still true. Some of it is now wrong, and some of what was impossible is now one line of code. We walk one transaction through every stop it makes, and at each stop we put what you knew next to what is true today.

SHOW / DO
Open https://day2-protocol-watch.vercel.app on the projector. Point at the mainnet card: 145.

ASK THE ROOM
Who has a Sui project they last touched before October?

EXPECTED ANSWER
Most hands. By the end you will know which parts of it to re-check.

TRANSITION
The three months, upgrade by upgrade.

REFERENCES
https://day2-protocol-watch.vercel.app ; https://github.com/Nuel-osas/day2-protocol-watch

## 02. 4 September to 9 December

EXPLAIN
Read it top to bottom. 4 September, mainnet runs 135, which came in on 28 August. Address balances, address aliases, passkeys and party objects were already live then: that is the Sui you know. Then an upgrade about every eleven days. 136 on 11 September: rules for TxContext in PTB calls. 138 on 9 October: allowances, and deleting an object now refunds 99.99 percent of its storage fee instead of 99. 140 on 6 November is the big one for Move developers: references between PTB commands, the ID leak verifier switched off, and native bulk vector operations. 142 on 20 November: clock::borrow and derived_object::release. 144 on 4 December: every publish costs at least 1 SUI. And 145, this morning: post-quantum accounts. 143 never ran on mainnet: it went from 142 straight to 144.

SHOW / DO
https://day2-protocol-watch.vercel.app, section 02, mainnet: the same steps, each one clickable.

ASK THE ROOM
Which row would break code you have already shipped?

EXPECTED ANSWER
Usually 144, the publish charge, for deploy scripts; and the JSON-RPC removal, which is not on this table because it is not a protocol change. We get to it at the last stop.

TRANSITION
The same three months, in numbers.

REFERENCES
https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.79.1 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.80.1 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.81.1 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.82.3 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.83.1 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.84.1 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 ; pnpm verify (section 7)

## 03. Three months, in numbers

EXPLAIN
Nine upgrades in 96 days. 66 keys in the protocol config differ between 135 and 145: switched on, set, or changed. The framework was upgraded three times: 0x2, the Sui framework, went from version 59 to 62, on 25 September, 6 November and 20 November; 0x1, the Move standard library, from 25 to 26 on 6 November. One new signature scheme. The public full nodes on all three networks now answer JSON-RPC with "Method not found", and the full node software lost JSON-RPC altogether in release 1.82 on 21 October. And @mysten/sui 3.0, on 19 November, removed the JSON-RPC client: SuiJsonRpcClient throws.

SHOW / DO
Run pnpm watch --at mainnet=135, then pnpm watch: the report lists all 66.

ASK THE ROOM
Which of these six would you have noticed if your app kept running?

EXPECTED ANSWER
Probably none until something failed: the JSON-RPC one fails loudly, the others change behaviour quietly.

TRANSITION
This morning: the newest one, and how the news got it wrong.

REFERENCES
pnpm watch ; pnpm verify (sections 7 and 8) ; https://docs.sui.io/develop/accessing-data/json-rpc-migration ; https://sdk.mystenlabs.com/sui/migrations/sui-3.0 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.82.3

## 04. The headline said 2027. The config said 145.

EXPLAIN
Left: what people read last week. Crypto Briefing and TokenPost on 3 December, Coin Insider on the 7th, the Weekly Sui TLDR on the 8th: Q1 2027, the coming months, no activation date. Right: what the code said. Pull request 28830, merged on the 3rd at 19:57 UTC, switches ML-DSA-65 on for mainnet in protocol 145. Pull request 28836, the same night, moved every other change to 146 so 145 could ship alone. mainnet-v1.85.3 went up on 7 December at 23:21. At 00:05 UTC today, epoch 1336, mainnet moved to 145 and mldsa65_auth is true. The roadmap was not wrong to aim at Q1; the lesson is where you look for the day a change reaches you. Every change in this class was in a protocol config before it was in an article.

SHOW / DO
https://github.com/MystenLabs/sui/pull/28830: the diff is two lines in the 145 block of sui-protocol-config.

ASK THE ROOM
If you ran a wallet, which side would you plan from?

EXPECTED ANSWER
The right, checked every day. Plan from the release notes, confirm from the config.

TRANSITION
How a release becomes the rules.

REFERENCES
https://cryptobriefing.com/sui-quantum-safe-post-quantum-signatures/ ; https://www.tokenpost.com/news/technology/67933 ; https://www.coininsider.org/news/sui-testnet-post-quantum-account-signatures-mainnet/ ; https://suitldr.substack.com/p/the-weekly-sui-tldr-102 ; https://phemex.com/news/article/sui-postquantum-signatures-coded-for-mainnet-activation-in-protocol-version-145-105829 ; https://github.com/MystenLabs/sui/pull/28830 ; https://github.com/MystenLabs/sui/pull/28836 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3

## 05. How a release becomes the rules

EXPLAIN
This is how every row of the timeline happened. Features are merged months ahead, switched off behind a flag in the protocol config. A release raises the highest protocol version a node supports. Validators install it and announce which versions they support. When validators holding five sixths of the stake support a new version (two thirds, plus half of the remaining third: buffer_stake_for_protocol_upgrade_bps is 5000), the network moves to it at the next epoch change, about 00:05 UTC on mainnet. Everyone moves at once: you do not opt in and you cannot stay behind. A version can be skipped: mainnet went from 142 straight to 144.

SHOW / DO
https://day2-protocol-watch.vercel.app: section 02, mainnet, the step 142 to 144 and "143 skipped".

ASK THE ROOM
When did a feature become usable: when it merged, when it was released, or when the epoch changed?

EXPECTED ANSWER
When the epoch changed and the config said so. Merged and released code can sit switched off for weeks.

TRANSITION
Part two: the Sui you know, stop by stop.

REFERENCES
https://github.com/MystenLabs/sui/pull/28830 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 ; Sui GraphQL protocolConfigs (buffer_stake_for_protocol_upgrade_bps)

## 06. One transaction, eight stops

EXPLAIN
This is the map for the next hour. A transaction is signed, submitted to validators, run as a programmable transaction block, executes Move code, calls the framework, moves balances, pays gas, and then you read the result. Every one of these stops changed since September. The cards say it in one line each; the next slides open each one up, with the old way on the left and the new way on the right, and the date it reached mainnet.

SHOW / DO
Leave the map up while you read the eight lines out loud.

ASK THE ROOM
Which stop do you think changed the most?

EXPECTED ANSWER
PTBs and Move, both on 6 November. Gas changed three times.

TRANSITION
Stop one: signing.

REFERENCES
pnpm verify, section 7: every change on the next slides, read from the 135 and 145 configs

## 07. Sign: a seventh scheme

EXPLAIN
In September an account could sign with six schemes: Ed25519, Secp256k1, Secp256r1, MultiSig, zkLogin and Passkey. Since this morning there is a seventh, ML-DSA-65, the NIST post-quantum standard FIPS 204, signature flag 7. It is opt-in: nothing changes for an account until it adds an ML-DSA-65 key, and with address aliases, which were already live in September, it can add one and keep its address: that was Day 1. One catch: a multisig in the legacy format with an ML-DSA-65 member is refused; the current format works at the same address. Two quieter changes on 20 November: secp256r1_ecrecover used to return a key that could never verify when a signature's recovered x overflowed; now it aborts. And groth16::verify_groth16_proof used to return false for a verifying key of the wrong length; now it aborts. If your code treats false as "invalid proof, carry on", a bad key now aborts the whole transaction instead.

SHOW / DO
Day 1's Q-Wallet: the ML-DSA-65 alias flow, now on mainnet.

ASK THE ROOM
Your verifier contract calls verify_groth16_proof with a key users can supply. What changed for you on 20 November?

EXPECTED ANSWER
A malformed key now aborts the transaction instead of returning false. Validate the key length before you call it, or accept the abort.

TRANSITION
Stop two: submitting.

REFERENCES
https://github.com/MystenLabs/sui/pull/28830 ; https://github.com/MystenLabs/sui/pull/28829 ; https://github.com/MystenLabs/sui/pull/28530 ; https://github.com/MystenLabs/sui/pull/28460 ; https://github.com/MystenLabs/sui/pull/28230 ; https://github.com/MystenLabs/sui/pull/28470

## 08. Submit: you can name the proposer

EXPLAIN
In September your full node sent a transaction to validators and whichever one received it could propose it to consensus. Since 25 September a transaction can carry TransactionExpiration::Validity, which names the validators allowed to propose it, and full nodes send it only to them. Since 4 December, staggered submission: when consensus commits fill up with duplicate copies of the same transactions, validators turn it on, and a transaction that names no proposers can wait up to about five seconds, or be refused, at validators outside its first slots. Full nodes already send to the first slots, so most of you will never see it; a bot blasting copies to every validator will. Two node changes: from release 1.85, a validator keeps only one pending transaction per gas object version, keeps the higher-priced one and answers the other with OwnedObjectConflict, which is retriable. And since 142, when two transactions in one commit try to spend the same owned object, the losers are still dropped and the winner is now deferred by one round instead of executing at once.

SHOW / DO
The 1.85.2 release notes: search for OwnedObjectConflict and "staggered".

ASK THE ROOM
Your bot sends 20 transactions in parallel from one address, all paying gas with one coin. What happens now?

EXPECTED ANSWER
Most get OwnedObjectConflict. Give each transaction its own gas coin, or pay gas from the address balance, which is exempt.

TRANSITION
Stop three: the PTB itself.

REFERENCES
https://github.com/MystenLabs/sui/pull/27454 ; https://github.com/MystenLabs/sui/pull/27939 ; https://github.com/MystenLabs/sui/pull/27599 ; https://github.com/MystenLabs/sui/pull/28726 ; https://github.com/MystenLabs/sui/pull/28519 ; https://github.com/MystenLabs/sui/pull/26886 ; https://github.com/MystenLabs/sui/pull/28136

## 09. PTB: references between commands

EXPLAIN
The biggest PTB change since PTBs. In September a PTB could pass values between commands, and pass an input or a result into a call by reference, but it could not call a Move function that returns a reference. So any API that hands out &mut to something inside an object (balance_mut, borrow_mut, config_mut) was off limits from a PTB, and packages wrote wrapper functions for every combination. Since 6 November it can: the reference comes back as a result and later commands use it, within limits: 64 live at once, 16 returned by one command, 256 in the transaction. On 11 September TxContext got rules: at most one &mut TxContext, any number of &TxContext, never by value and never returned; break them and you get InvalidTxContext before anything runs, instead of an odd borrow or arity error. On 25 September, argument indices that point nowhere are refused at signing. And the CLI learned withdrawal(amount), so sui client ptb can spend from an address balance.

SHOW / DO
Run the reference PTB from move/whats_new/README.md with --dry-run on the projector (it spends nothing), then open https://suiscan.xyz/testnet/tx/HZm7VxTC7odV228oVTDLwTqmyyKwQCJpLHBQBKQ8WH11.

ASK THE ROOM
Which wrapper functions in your package exist only because PTBs could not take references?

EXPECTED ANSWER
Typical ones: deposit_to_vault_balance, set_fee_on_config, anything that borrows a field and calls one function on it. New code can expose the reference and let the PTB compose.

TRANSITION
Stop four: Move.

REFERENCES
https://github.com/MystenLabs/sui/pull/28291 ; https://github.com/MystenLabs/sui/pull/27451 ; https://github.com/MystenLabs/sui/pull/27938 ; https://github.com/MystenLabs/sui/pull/27351 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.83.1

## 10. Move: an object can change its type

EXPLAIN
In September the bytecode verifier insisted that every object be packed with a fresh UID, straight from object::new. So an object ID had one type for life: to move users from PositionV1 to PositionV2 you deleted the old object and made a new one at a new ID, and everything pointing at the old ID broke. Since 6 November that check is gone. A module can unpack its own object and pack the same UID into another of its own types: same ID, new type. Only the defining module can unpack a struct, so this is opt-in per package: Coin's module never hands out its UID, so a Coin stays a Coin. The runtime still forbids the dangerous things: no new UID out of nothing, no resurrecting a deleted ID, no sharing an existing owned object. Two smaller Move changes: public(package) constants on the 2024.alpha edition, and acquires is no longer a reserved word. One fact worth saying out loud: SIP 73, the proposal, is still an open pull request asking for feedback. The protocol shipped it anyway.

SHOW / DO
https://suiscan.xyz/testnet/object/0x47db6eaa586a50d5533430fd89da0f96afc994424747e5cad2f51da9870ffd4a: version 1 and version 2 of the same object. Then https://github.com/sui-foundation/sips/pull/73, the "Request for Feedback" section.

ASK THE ROOM
Who off-chain assumed an object ID never changes type?

EXPECTED ANSWER
Indexers, explorers, wallets and caches keyed by ID. Even the Sui CLI: its JSON output still said PositionV1 after our migration this morning, while GraphQL said PositionV2.

TRANSITION
Stop five: the framework.

REFERENCES
https://github.com/MystenLabs/sui/pull/28265 ; https://github.com/MystenLabs/sui/pull/28481 ; https://github.com/sui-foundation/sips/pull/73 ; https://github.com/MystenLabs/sui/pull/27486 ; https://github.com/MystenLabs/sui/pull/28480

## 11. Framework: 0x2 v59 → v62

EXPLAIN
Four additions you can call today. clock::borrow returns the Clock without it being a transaction input, at the same timestamp as a Clock passed in: a function deep in your call stack that starts needing the time no longer forces every caller, up to the entry function and every PTB, to pass 0x6 down. derived_object::release gives a derived address back so it can be claimed again; in September a claimed derived address stayed claimed forever, even after you deleted the object. In the standard library, replace_range, keep_range, copy_range, remove_range and truncate are now native or built on natives, so trimming or splicing a vector is one call instead of a loop of remove(0), each of which shifted every element. And allowance, switched on 9 October: a funder lets a spender withdraw from the funder's address balance, with an optional app, a lifetime cap, a rate limit by period, a start and an expiry.

SHOW / DO
move/whats_new: record_fill uses keep_range; upgrade_kit's stamp.move uses clock::borrow.

ASK THE ROOM
You have a public function today that takes &Clock. Should you remove the parameter in your next upgrade?

EXPECTED ANSWER
No: removing a parameter is not a compatible upgrade. Use clock::borrow() in new functions.

TRANSITION
Stop six: balances.

REFERENCES
https://github.com/MystenLabs/sui/pull/28241 ; https://github.com/MystenLabs/sui/pull/28418 ; https://github.com/MystenLabs/sui/pull/27829 ; https://github.com/MystenLabs/sui/pull/27528 ; pnpm verify (section 8)

## 12. Balances: allowances arrive

EXPLAIN
Address balances, gas paid from them, and gasless transactions were all live on 4 September. Four things changed. Allowances, from 9 October: the funder issues an Allowance naming a spender, optionally an app, with a lifetime cap, a rate limit per month, quarter, year or custom period, a start and an expiry; the spender withdraws in their own transactions, and the funder can revoke it. From 6 November, withdrawing more from an object's balance than it has fails inside execution as a Move abort, EObjectFundsInsufficient in sui::funds_accumulator, instead of a post-execution InsufficientFundsForWithdraw found by re-running the transaction. From 7 November a transaction can emit at most 1,024 accumulator events. And on 21 October the CLI faucet started working on testnet, after a proof-of-work challenge, paying into your address balance rather than as a coin object.

SHOW / DO
sui client faucet on testnet, then sui client gas: the funds show as "address balance".

ASK THE ROOM
Your subscription app pulls 10 USDC a month from users. In September, how?

EXPECTED ANSWER
Users pre-deposited into an escrow object, or signed every month. Now: a monthly rate-limited allowance on their address balance.

TRANSITION
Stop seven: gas.

REFERENCES
https://github.com/MystenLabs/sui/pull/27528 ; https://github.com/MystenLabs/sui/pull/28290 ; https://github.com/MystenLabs/sui/pull/28562 ; https://github.com/MystenLabs/sui/pull/28213 ; https://github.com/MystenLabs/sui/pull/28048 ; https://github.com/MystenLabs/sui/pull/28096

## 13. Gas: get more back, pay to publish

EXPLAIN
The formula you know still holds: you pay computation plus storage, minus the rebate for storage you free. Three inputs moved. On 9 October the non-refundable part of the storage fee fell from 1 percent to 0.01 percent: delete or shrink an object and you get 99.99 percent of its storage fee back. Our migration this morning freed 1,390,800 MIST of storage and kept 139 of it. On 23 October calling into a package got cheaper: every non-system package a transaction touches used to be charged the full per-byte read price on its whole size, which made a call into a 100 KB package cost about 1,500 gas units before any code ran; now it is 154 per KiB, about 1 percent. The pull request replayed one mainnet transaction: 1,702 gas units down to 137. On 4 December every publish and upgrade started paying at least 1 SUI, which is the next two slides. Testnet charged it first, from 26 November, so faucet SUI no longer stretches across many publishes.

SHOW / DO
https://suiscan.xyz/testnet/tx/F5L2DsDjdndX2DvQTxNT81cPWfgBTiWMisuS3nSEBDGh: storage rebate 1,390,661, non-refundable fee 139.

ASK THE ROOM
Which of these lowers your users' costs, and which raises yours?

EXPECTED ANSWER
Rebates and package calls lower everyone's; the publish charge raises the developer's, once per release.

TRANSITION
The publish charge, worked out.

REFERENCES
https://github.com/MystenLabs/sui/pull/28223 ; https://github.com/MystenLabs/sui/pull/28233 ; https://github.com/MystenLabs/sui/pull/28224 ; https://github.com/MystenLabs/sui/pull/28637 ; https://github.com/MystenLabs/sui/pull/27930 ; https://github.com/MystenLabs/sui/pull/27049

## 14. Publishing now costs at least 1 SUI

EXPLAIN
Protocol 143 brought it and mainnet switched it on with 144 on 4 December: 1 SUI fixed, plus 0.01 SUI per module, plus 0.01 SUI per dependency, for every Publish or Upgrade command. A one-module package that depends on std and sui pays 1.03 SUI: our whats_new publish this morning had computation_cost 1.031 SUI, the charge plus 0.001. It does not depend on the gas price, and it is taken before the first command runs. Up to 5 Publish or Upgrade commands fit in one PTB and each pays. There is no separate line for it: it sits inside computation_cost, so deploy dashboards jumped a thousandfold on 4 December. Why: publishing was nearly free, so the chain filled with throwaway packages that every node keeps forever.

SHOW / DO
https://day2-protocol-watch.vercel.app#publish: change modules and dependencies and watch the charge.

ASK THE ROOM
Your package has 12 modules and depends on std, sui and two other packages. What does a publish cost?

EXPECTED ANSWER
1 + 12 x 0.01 + 4 x 0.01 = 1.16 SUI, before storage and computation.

TRANSITION
The two ways to lose money on it.

REFERENCES
https://github.com/MystenLabs/sui/pull/28637 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2 ; https://suiscan.xyz/testnet/tx/BK6X6BuGofhqYYyLg8CTdgkGiFgpAzhALZwAgdKz7vML

## 15. Two ways to lose money on a publish

EXPLAIN
Trap one: a budget below the charge. The wallet or CLI signs it, validators accept it, then it runs out of gas before the first command and the whole budget is spent. We sent a 0.5 SUI budget: InsufficientGas, 0.5 SUI gone, nothing published. Tutorials and deploy scripts from September hard-code 0.1 or 0.5 SUI. Trap two: the charge is taken before any command runs, so it is owed even if the publish never happens. Our PTB called a function that aborts, then a Publish: it aborted in command 1 and still paid 1.041 SUI.

SHOW / DO
In the checker on https://day2-protocol-watch.vercel.app: "publish, 0.5 SUI budget" (EQjURyCB...XrhJ), then "abort before the publish" (ERF7B94a...DYSZ).

ASK THE ROOM
How do you avoid trap one without hard-coding 2 SUI everywhere?

EXPECTED ANSWER
Let the CLI or SDK estimate the budget (the dry run includes the charge), or price it first and set the budget from that.

TRANSITION
Stop eight: reading the chain.

REFERENCES
https://github.com/MystenLabs/sui/pull/28637 ; scripts/verified-run.json

## 16. Read: JSON-RPC is gone

EXPLAIN
If you learned Sui with SuiClient and suix_getOwnedObjects, this is the stop that breaks first. The Sui Foundation turned JSON-RPC off on its mainnet full nodes the week of 27 July. On 21 October, release 1.82 removed the JSON-RPC service from the full node itself, and deletes its old database on start. This morning the public full nodes on mainnet, testnet and devnet all answer a JSON-RPC call with "Method not found. JSON-RPC on public fullnodes has been deprecated". On 19 November @mysten/sui 3.0 removed the JSON-RPC client: the import still loads, SuiJsonRpcClient throws. Use SuiGrpcClient for backends and execution, GraphQL for frontends and joined queries. Live updates: WebSocket subscriptions are long gone; gRPC streams transactions and checkpoints, and GraphQL subscriptions are in the production schema since 1.80. And one protocol change: since 6 November effects no longer list the transactions a transaction depended on. The field is still there, empty. Indexers that built a dependency graph from it get nothing.

SHOW / DO
Run the curl from pnpm verify, section 8, live: the error message is the slide.

ASK THE ROOM
Where in your code does JSON-RPC still hide?

EXPECTED ANSWER
SuiClient or SuiJsonRpcClient imports, getJsonRpcFullnodeUrl, the old @mysten/dapp-kit (it only takes the JSON-RPC client), and any curl to fullnode.<network>.sui.io with a JSON-RPC body.

TRANSITION
What comes next: protocol 146.

REFERENCES
https://docs.sui.io/develop/accessing-data/json-rpc-migration ; https://sdk.mystenlabs.com/sui/migrations/sui-3.0 ; https://github.com/MystenLabs/sui/pull/27907 ; https://github.com/MystenLabs/sui/pull/27942 ; https://github.com/MystenLabs/sui/pull/28410 ; pnpm verify (section 8)

## 17. Already on its way: protocol 146

EXPLAIN
This is the next row of the timeline, and you can read it today. Protocol 146 creates a FreezeList system object at 0xcf, which transactions read implicitly, and a coin_regulation module with a ComplianceCap, so an issuer can freeze an address or pause a coin type, and validators refuse to sign transactions that touch them. Pull request 28763, in no release note, charges 0.25 SUI for each mutable input of 0xcf or 0xfa: an issuer's freeze script pays it every time. secp256r1 keys in the rare compact 0x05 encoding can no longer sign. And a validator closes a checkpoint early when its queue has not drained for one second, so indexers see more, smaller checkpoints when consensus is slow. Still devnet only: transactions that expire by timestamp, and VDFs. Testnet goes from 144 straight to 146 at an epoch change soon, possibly tonight around 21:24 UTC.

SHOW / DO
https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0, the Protocol section. Then https://day2-protocol-watch.vercel.app: the testnet card.

ASK THE ROOM
You run a regulated stablecoin. Your freeze script has a 0.1 SUI budget. What happens on 146?

EXPECTED ANSWER
It needs at least 0.25 SUI more per mutable freeze-list input. Below that it runs out of gas and loses the budget, like the publish trap.

TRANSITION
Part four: the tool that showed us all of this.

REFERENCES
https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0 ; https://github.com/MystenLabs/sui/pull/28731 ; https://github.com/MystenLabs/sui/pull/28745 ; https://github.com/MystenLabs/sui/pull/28765 ; https://github.com/MystenLabs/sui/pull/28763 ; https://github.com/MystenLabs/sui/pull/28652 ; https://github.com/MystenLabs/sui/pull/28697 ; https://github.com/MystenLabs/sui/pull/28542

## 18. Protocol Watch

EXPLAIN
Protocol Watch is what we built for this class. It reads the protocol config of all three networks, shows what each runs and what changed in every upgrade a network actually ran, prices a publish from the live rates, and splits a real transaction's cost into the charge and the rest. The same code runs as a CLI, pnpm watch, and as a daily GitHub workflow that opens a pull request when a network changes. On 7 December it saw a new mainnet key three and a half hours before the release page went up. At 00:06 UTC this morning, one minute after mainnet moved to 145, it opened pull request 17: mainnet 144 to 145, mldsa65_auth switched on.

SHOW / DO
Walk the page top to bottom. Then open https://github.com/Nuel-osas/day2-protocol-watch/pull/17: the report the workflow wrote, and merge it live.

ASK THE ROOM
GraphQL has no config for mainnet version 143. Why?

EXPECTED ANSWER
Mainnet never ran 143: it went from 142 to 144. GraphQL serves the versions a network actually ran.

TRANSITION
Your turn.

REFERENCES
https://day2-protocol-watch.vercel.app ; https://github.com/Nuel-osas/day2-protocol-watch ; https://github.com/Nuel-osas/day2-protocol-watch/pull/12 ; https://github.com/Nuel-osas/day2-protocol-watch/pull/17

## 19. Check your own Sui against 145

EXPLAIN
Step 2 is the class in one command: rewind mainnet to 135 and diff it against today, all 66 changes. Step 3 re-checks every fact on these slides against the live networks, 49 checks, no money moved. Step 4: run the whats_new tests, then the reference PTB with --dry-run, which spends nothing. Step 5 is the point of the day: take your own project and look for the September assumptions. A JSON-RPC client, a publish budget under 1.1 SUI, &Clock threaded through functions that do not need it in their signature, an indexer that trusts effects dependencies or the type it cached for an ID.

SHOW / DO
Do steps 1 to 3 on the projector first, then give the room 25 minutes.

ASK THE ROOM
What did step 5 find in your code?

EXPECTED ANSWER
Collect three answers. Anyone with SuiJsonRpcClient or a 0.5 SUI publish budget has found a real bug.

TRANSITION
Two questions you will get.

REFERENCES
https://github.com/Nuel-osas/day2-protocol-watch#run-it ; move/whats_new/README.md

## 20. Two questions you will get

EXPLAIN
Question one: "Does my September code still work?" On chain, yes: published packages keep running, and nothing you published was changed under you. Off chain, maybe not. A JSON-RPC client fails against public full nodes and in @mysten/sui 3.0. A deploy script with a publish budget under the charge loses the budget. A bot reusing one gas coin gets OwnedObjectConflict. An indexer that reads dependencies from effects gets an empty list, and one that caches the type of an object by ID can now be wrong. Question two: "What can I build now that I could not in September?" PTBs that pass a &mut from one call to the next, instead of a wrapper function for every combination. Type migrations that keep object IDs. Spending limits on someone else's balance, with allowances. Functions that read the time without a Clock parameter. And post-quantum accounts on mainnet, since this morning.

SHOW / DO
Ask the room both questions before you show the answers.

ASK THE ROOM
Which answer to question one applies to your project?

EXPECTED ANSWER
Let two or three people answer from what step 5 of the hands-on found.

TRANSITION
The line to remember.

REFERENCES
https://docs.sui.io/develop/accessing-data/json-rpc-migration ; https://github.com/MystenLabs/sui/pull/28637 ; https://github.com/MystenLabs/sui/pull/28519 ; https://github.com/MystenLabs/sui/pull/28410 ; https://github.com/sui-foundation/sips/pull/73

## 21. You learned Sui on 135. Mainnet runs 145.

EXPLAIN
Say it slowly. The point is not that you should memorise 66 changes. It is that what you know about Sui has a version number, and the network does not wait for you to update it.

SHOW / DO
Leave it up for a beat.

ASK THE ROOM
What version did you learn Sui on?

EXPECTED ANSWER
Nobody knows, which is the point. From today: check protocolConfigs.

TRANSITION
Twelve tips to take home, then the quiz.

## 22. Twelve tips since 4 September

EXPLAIN
This is what to remember, and it is what the quiz asks. One: publishing costs at least 1 SUI, plus 0.01 per module and per dependency, on testnet since 26 November and on mainnet since 4 December. Two: a budget below the charge signs, runs out of gas and loses the whole budget, and a PTB that fails before its Publish still pays the charge. Three: allowances are live, testnet since 16 September and mainnet since 9 October: an app can spend from your address balance within a cap, a limit per month or other period, and an expiry, and you can revoke it. Four: storage is now almost a pure deposit: since 9 October deleting an object returns 99.99 percent of its storage fee. Five: since 23 October calling into a package costs about 1 percent of the old read price, so big packages are no longer penalised on every call. Six: since the 1.85 release, validators keep one pending transaction per gas coin and refuse the cheaper one with OwnedObjectConflict; give each transaction its own coin or pay gas from the address balance.

SHOW / DO
Read each card out loud. Ask the room to photograph both tip slides: the quiz is next.

ASK THE ROOM
Which of these six would have saved you money this year?

EXPECTED ANSWER
Usually one or two: hard-coded publish budgets, or objects never deleted.

TRANSITION
Tips seven to twelve.

REFERENCES
https://github.com/MystenLabs/sui/pull/28637 ; https://github.com/MystenLabs/sui/pull/27528 ; https://github.com/MystenLabs/sui/pull/28233 ; https://github.com/MystenLabs/sui/pull/28224 ; https://github.com/MystenLabs/sui/pull/28519 ; pnpm verify (section 7)

## 23. Twelve tips since 4 September

EXPLAIN
Seven: since 6 November a PTB can call functions that return references, like balance_mut, and pass the reference on, so you write and publish fewer wrapper functions. Eight: since 6 November a module can turn its object into another of its types and keep the ID, so migrations keep links working; tools that cache the type by ID can be wrong, and the Sui CLI was this morning. Nine: since 20 November clock::borrow() reads the time without a Clock parameter, so an upgrade can add a time rule without changing a function signature. Ten: JSON-RPC is gone: public full nodes refuse it on all three networks, and @mysten/sui 3.0 on 19 November dropped the client; use gRPC or GraphQL. Eleven: post-quantum ML-DSA-65 accounts went live on mainnet at 00:05 UTC today, 25 hours after the release, while the press still said Q1 2027; it is opt-in and you keep your address. Twelve: testnet usually gets a change first, the publish charge 8 days and PTB references 7 days before mainnet, and 146 is already released for it.

SHOW / DO
Leave it up while the room opens the quiz on their phones.

ASK THE ROOM
Which tip will you act on first?

EXPECTED ANSWER
Take two answers, then start the quiz.

TRANSITION
The quiz.

REFERENCES
https://github.com/MystenLabs/sui/pull/28291 ; https://github.com/MystenLabs/sui/pull/28265 ; https://github.com/MystenLabs/sui/pull/28241 ; https://docs.sui.io/develop/accessing-data/json-rpc-migration ; https://github.com/MystenLabs/sui/pull/28830 ; https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0

## 24. Twelve tips. Now prove it.

EXPLAIN
End the class on the quiz. Every question comes from the twelve tips and the eight stops; the questions, answers and the line to read after each reveal are in teaching/day2-quiz.md. Read the explanation out after each answer: it is the tip again.

SHOW / DO
Put the quiz on the projector and leave the two tip slides one click back in case someone asks.

ASK THE ROOM
Before you start: who thinks they will get every one right?

EXPECTED ANSWER
Nobody, usually. Start the quiz.

TRANSITION
Winners, then questions.

REFERENCES
teaching/day2-quiz.md
