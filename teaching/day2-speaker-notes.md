# Day 2 Speaker Notes: What Changed on Sui

The latest protocol upgrades and what they mean for your code, told as the week of 3 to 9 December 2026. SuiHub Lagos. Deck: teaching/Day2_What_Changed_on_Sui.pptx (21 slides, rebuilt with `pnpm slides`). Demo: https://day2-protocol-watch.vercel.app. Repo: https://github.com/Nuel-osas/day2-protocol-watch.

## Before class

- Open https://day2-protocol-watch.vercel.app. The three cards should read mainnet 145, testnet 144 (or 146 if it moved since), devnet 146. If a network moved, section 02 shows the new step: say so, it proves the point of the class.
- Run `pnpm verify` from the repo on the morning of class. Every line should end in PASS. A protocol version line fails if a network moved since the deck was built; that is news, not a bug.
- Open the release pages for slide 2: https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 and https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0.
- Open https://github.com/Nuel-osas/day2-protocol-watch/pull/12 and https://github.com/Nuel-osas/day2-protocol-watch/pull/17 for slide 4. Merge 17 live on slide 17 (close the older watch pull requests as superseded). If the workflow opened a newer one overnight, merge that instead.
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

- Publish, 1.2 SUI budget: EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj (computation_cost 1.041 SUI = 1.04 charge + 0.001)
- Publish, 0.5 SUI budget: EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ (InsufficientGas, 0.5 SUI lost)
- Abort before the Publish: ERF7B94a5fw6Nq49BbvpGjH9vU9pCxYoLijoZB6oDYSZ (charge paid, nothing published)
- Upgrade to v2: HAYUGs7dCio9VUi9d9KwWXWpb9DsVAbimNyF2mF5DoRa (same 1.04 SUI charge)
- v2 in use: 99H6MMvZ1KcXTTdoHaghzdSRdi6ZLiGivwpZravjJje8 (clock::borrow, claim, release, claim)

## Sources

- Sui release notes: mainnet-v1.84.1 (protocol 142) https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.84.1 ; mainnet-v1.85.2 (144) https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2 ; mainnet-v1.85.3 (145, published 7 Dec 23:21 UTC) https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 ; testnet-v1.86.0 (146, 8 Dec 19:19 UTC) https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0 ; devnet-v1.86.0 (7 Dec 18:42 UTC) https://github.com/MystenLabs/sui/releases/tag/devnet-v1.86.0.
- sui-protocol-config at mainnet-v1.85.3 and testnet-v1.86.0: the 145 block sets mldsa65_auth and reject_mldsa65_in_legacy_multisig; the 146 block sets the freeze list, coin regulation, strict secp256r1 keys, compressed validator keys, the 0.25 SUI charge on 0xcf and 0xfa, and early checkpoints. Neither turns on transaction expiry.
- Pull requests: ML-DSA-65 on mainnet in 145 https://github.com/MystenLabs/sui/pull/28830 (merged 3 Dec 19:57 UTC) ; legacy multisig https://github.com/MystenLabs/sui/pull/28829 ; 145 isolated https://github.com/MystenLabs/sui/pull/28836 ; system object input charge https://github.com/MystenLabs/sui/pull/28763 ; freeze list https://github.com/MystenLabs/sui/pull/28731 ; coin regulation https://github.com/MystenLabs/sui/pull/28745 https://github.com/MystenLabs/sui/pull/28759 https://github.com/MystenLabs/sui/pull/28765 ; strict secp256r1 https://github.com/MystenLabs/sui/pull/28652 ; early checkpoints https://github.com/MystenLabs/sui/pull/28697 ; expired error kind https://github.com/MystenLabs/sui/pull/28740 ; the publish charge https://github.com/MystenLabs/sui/pull/28637 ; clock::borrow https://github.com/MystenLabs/sui/pull/28241 ; derived_object::release https://github.com/MystenLabs/sui/pull/28418 ; Move.toml lints https://github.com/MystenLabs/sui/pull/28181 ; expiry https://github.com/MystenLabs/sui/pull/28542.
- Articles on slide 3, read 9 Dec: Crypto Briefing, 3 Dec 11:14 EST https://cryptobriefing.com/sui-quantum-safe-post-quantum-signatures/ ; TokenPost, 3 Dec 19:12 EST https://www.tokenpost.com/news/technology/67933 ; Phemex, 6 Dec https://phemex.com/news/article/sui-postquantum-signatures-coded-for-mainnet-activation-in-protocol-version-145-105829 ; Coin Insider, 7 Dec https://www.coininsider.org/news/sui-testnet-post-quantum-account-signatures-mainnet/ ; The Weekly Sui TLDR #102, 8 Dec https://suitldr.substack.com/p/the-weekly-sui-tldr-102.
- Protocol Watch pull requests: https://github.com/Nuel-osas/day2-protocol-watch/pull/5 , /pull/11 , /pull/12 , /pull/13.
- Sui GraphQL protocolConfigs and epochs on mainnet, testnet and devnet, read on 4 and 9 Dec 2026 (`pnpm verify`).


## 01. what changed: The latest Sui protocol upgrades and your code

EXPLAIN
Today is an upgrade briefing, told as the week we just had. On 3 December the headlines said post-quantum accounts reach Sui mainnet in the first quarter of 2027. The same evening the code to switch them on in protocol 145 was merged. On the 4th mainnet started charging at least 1 SUI for every publish. On the 7th a mainnet release carrying 145 went out, and on the 8th a testnet release carrying 146, with freeze lists and coin regulation. The tool we build today saw part of it before the release notes did. We go through each change, what it means for code you have already written, and the habit that keeps you ahead of the next one.

SHOW / DO
Open https://day2-protocol-watch.vercel.app on the projector. Point at the three cards: mainnet 145 since this morning, testnet 144, devnet 146.

ASK THE ROOM
Who read this week that post-quantum Sui is coming in 2027?

EXPECTED ANSWER
Some hands. Keep them in mind: in ten minutes we read the release that shipped it.

TRANSITION
The week, day by day.

REFERENCES
https://day2-protocol-watch.vercel.app ; https://github.com/Nuel-osas/day2-protocol-watch

## 02. Seven days on Sui

EXPLAIN
Read it left to right. 3 December, 11:14 New York time: Crypto Briefing reports Sui's roadmap, post-quantum accounts on mainnet targeted for the first quarter of 2027. That evening, 19:57 UTC, pull request 28830 is merged into Sui: "Enable ML-DSA-65 account signatures on mainnet in protocol version 145." 4 December, 00:05: mainnet jumps from 142 to 144 and every publish now pays at least 1 SUI. 7 December: devnet is wiped and restarted on 146 at 19:14. At 23:21 the mainnet-v1.85.3 release goes up: protocol 145, which does one thing, switch on ML-DSA-65 for mainnet. 8 December, 19:19: testnet-v1.86.0, protocol 146, with the freeze list, coin regulation and a new charge we will come back to.

SHOW / DO
Open the two release pages: https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 and https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0. Read the first line of each Protocol section.

ASK THE ROOM
Which of these six did you hear about before today?

EXPECTED ANSWER
Usually the first, from the press. Almost nobody heard about the release that made it out of date.

TRANSITION
The headline and the code, side by side.

REFERENCES
https://cryptobriefing.com/sui-quantum-safe-post-quantum-signatures/ ; https://github.com/MystenLabs/sui/pull/28830 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 ; https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0 ; https://github.com/MystenLabs/sui/releases/tag/devnet-v1.86.0

## 03. The headline said 2027. The release said 145.

EXPLAIN
Left: what people read. Crypto Briefing and TokenPost on 3 December, Coin Insider on the 7th, the Weekly Sui TLDR on the 8th: Q1 2027, the coming months, no activation date. Right: what the code says. Pull request 28830, merged on the 3rd, switches ML-DSA-65 on for mainnet in protocol 145. Pull request 28836, the same night, moved every other change from 145 to 146, so 145 could ship alone as a small patch. mainnet-v1.85.3 raised the highest version a mainnet node supports to 145. Nothing here says the roadmap was wrong: Mysten can ship the code first and still call Q1 the target. The lesson is narrower. Only one source tells you the day a feature is live for everyone, and it is not an article. One outlet, Phemex on 6 December, did read the release and wrote "set to activate on mainnet with protocol version 145".

SHOW / DO
https://github.com/MystenLabs/sui/pull/28830: the diff is two lines in the 145 block of sui-protocol-config.

ASK THE ROOM
If you ran a wallet, which side would you plan from?

EXPECTED ANSWER
The right, and you would check it every day. Plan from the release, confirm from the config.

TRANSITION
How we saw it: our own watch.

REFERENCES
https://cryptobriefing.com/sui-quantum-safe-post-quantum-signatures/ ; https://www.tokenpost.com/news/technology/67933 ; https://www.coininsider.org/news/sui-testnet-post-quantum-account-signatures-mainnet/ ; https://suitldr.substack.com/p/the-weekly-sui-tldr-102 ; https://phemex.com/news/article/sui-postquantum-signatures-coded-for-mainnet-activation-in-protocol-version-145-105829 ; https://github.com/MystenLabs/sui/pull/28830 ; https://github.com/MystenLabs/sui/pull/28836 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3

## 04. Our watch saw it before the release notes

EXPLAIN
This is the tool we build today, running on its own since Thursday. Pull request 5 was its first run: mainnet 142 to 144. On the 5th it noticed a new devnet key. On the 7th, at 19:53, it noticed that mainnet and testnet nodes suddenly knew a key called reject_mldsa65_in_legacy_multisig. Nothing was switched on, but a mainnet node only knows that key if it runs software newer than the 1.85.2 release. The mainnet-v1.85.3 release page went up three and a half hours later. On the 8th it saw devnet gain validator_pq_pubkeys, a key no release note mentions yet. Nobody told the bot anything. It read the public GraphQL server, which runs the new software as soon as Mysten deploys it. And at 00:06 UTC on 9 December, one minute after mainnet moved to 145, we ran the workflow by hand and it opened 17: mainnet 144 to 145, mldsa65_auth switched on.

SHOW / DO
https://github.com/Nuel-osas/day2-protocol-watch/pull/12: the report, and the times in the description.

ASK THE ROOM
Why would a node know a key before the release notes are posted?

EXPECTED ANSWER
Software is deployed first and announced after. The config is what the software knows; the release page is someone writing it up.

TRANSITION
Part two: how a release actually becomes the rules.

REFERENCES
https://github.com/Nuel-osas/day2-protocol-watch/pull/5 ; https://github.com/Nuel-osas/day2-protocol-watch/pull/11 ; https://github.com/Nuel-osas/day2-protocol-watch/pull/12 ; https://github.com/Nuel-osas/day2-protocol-watch/pull/13 ; https://github.com/Nuel-osas/day2-protocol-watch/pull/17 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3

## 05. How a release becomes the rules

EXPLAIN
Features are merged months ahead, switched off behind a flag in the protocol config. A release raises the highest protocol version a node supports. Validators install it and announce which versions they support. When validators holding five sixths of the stake support a new version (two thirds, plus half of the remaining third: buffer_stake_for_protocol_upgrade_bps is 5000 on mainnet), the network moves to it at the next epoch change. Mainnet changes epoch once a day, at about 00:05 UTC. Everyone moves at once. You do not opt in and you cannot stay behind. A version can be skipped: mainnet went from 142 straight to 144 on 4 December, and testnet will go from 144 to 146, because no testnet release stops at 145.

SHOW / DO
https://day2-protocol-watch.vercel.app: section 02, mainnet, the step 142 to 144 and "143 skipped".

ASK THE ROOM
mainnet-v1.85.3 shipped on Monday night. When is post-quantum live on mainnet?

EXPECTED ANSWER
Already: epoch 1336, 00:05 UTC on 9 December. The config says protocol 145 and mldsa65_auth true.

TRANSITION
The last month on each network.

REFERENCES
https://github.com/MystenLabs/sui/pull/28830 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 ; Sui GraphQL protocolConfigs (buffer_stake_for_protocol_upgrade_bps)

## 06. The last month on each network

EXPLAIN
Testnet went to 142 on 11 November and 144 on 26 November. Mainnet went to 142 on 20 November and 144 on 4 December, skipping 143. Mainnet moved to 145 this morning, 9 December, at 00:05 UTC: post-quantum accounts are live on mainnet. Testnet has 146 released since yesterday; it will skip 145. Devnet was wiped on 7 December and restarted on 146, so it has no older history. The pattern: what testnet runs today usually reaches mainnet in one to two weeks. That is your window to test.

SHOW / DO
Protocol Watch, section 01: the three cards, then section 02 with the testnet tab.

ASK THE ROOM
Testnet will get 146 within days. What should a team that issues a regulated coin do this week?

EXPECTED ANSWER
Read the coin_regulation module, test freezes on testnet as soon as 146 lands, and price the 0.25 SUI charge on the freeze list into their admin scripts.

TRANSITION
Part three: the change you feel first, the publish charge.

REFERENCES
https://day2-protocol-watch.vercel.app (sections 01 and 02) ; pnpm verify ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 ; https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0

## 07. Publishing now costs at least 1 SUI

EXPLAIN
Protocol 143 turned on a charge for every Publish or Upgrade command: 1 SUI fixed, plus 0.01 SUI per module, plus 0.01 SUI per dependency. A one-module package that depends on std and sui pays 1.03 SUI. Our two-module class package paid 1.04. It does not depend on the gas price, and it is taken before the first command of the transaction runs. Up to 5 Publish or Upgrade commands fit in one PTB and each pays. A dependency listed twice is charged twice. Why: publishing was nearly free, so the chain filled with throwaway packages that every node stores forever.

SHOW / DO
Protocol Watch, section 03: change modules and dependencies and watch the charge. The rates are read live from the network you pick.

ASK THE ROOM
Your package has 12 modules and depends on std, sui and two other packages. What does a publish cost?

EXPECTED ANSWER
1 + 12 x 0.01 + 4 x 0.01 = 1.16 SUI, before storage and computation.

TRANSITION
Where it shows up.

REFERENCES
https://github.com/MystenLabs/sui/pull/28637 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2

## 08. The charge hides inside computation_cost

EXPLAIN
There is no separate line for the charge in the gas summary. It is added to computation_cost. Our publish had computation_cost 1.041 SUI: 1.04 of charge and 0.001 of ordinary computation. Storage was separate, 0.0187 SUI. The upgrade to version 2 paid exactly the same charge. If you track gas per deploy in a dashboard, your computation numbers jumped by a thousand times this week, and nothing is wrong with your code.

SHOW / DO
Protocol Watch, "Check the charge on a real transaction": click "publish, 1.2 SUI budget" (EHfTHBHp...xjFj), then "upgrade" (HAYUGs7d...DoRa).

ASK THE ROOM
Your monitoring alerts when computation cost goes above 0.1 SUI. What happens on your next release?

EXPECTED ANSWER
It fires on every publish and upgrade from now on. Separate the charge out, the way the checker does.

TRANSITION
The two traps.

REFERENCES
https://day2-protocol-watch.vercel.app ; scripts/verified-run.json

## 09. Two ways to lose money on a publish

EXPLAIN
Trap one: a budget below the charge. The wallet or CLI signs it, validators accept it, then it runs out of gas before the first command and the whole budget is spent. We sent a 0.5 SUI budget: InsufficientGas, 0.5 SUI gone, nothing published. Many tutorials and deploy scripts hard-code 0.1 or 0.5 SUI. Trap two: the charge is taken before any command runs, so it is owed even if the publish never happens. Our PTB called a function that aborts, then a Publish. It aborted in command 1 and still paid 1.041 SUI. The PR says it plainly: a later change could reject low budgets at signing, but today it does not.

SHOW / DO
In the checker: "publish, 0.5 SUI budget" (EQjURyCB...XrhJ), then "abort before the publish" (ERF7B94a...DYSZ). Read the verdict lines.

ASK THE ROOM
How do you avoid trap one without hard-coding 2 SUI everywhere?

EXPECTED ANSWER
Let the CLI or SDK estimate (it dry-runs, and the dry run includes the charge), or price it first and set the budget from that.

TRANSITION
Pricing a release.

REFERENCES
https://github.com/MystenLabs/sui/pull/28637 ; scripts/verified-run.json

## 10. Price it before you send it

EXPLAIN
Three numbers make a safe budget. The charge, exact, from modules and dependencies. Storage, roughly (module bytes plus about 600) times 7,600 MIST, which is 100 storage units per byte at the storage price of 76; for our package object that came to 0.016074 SUI against 0.015732 measured, about 2 percent high. Objects your init creates are extra: our registry and UpgradeCap added 0.0029 SUI, so the calculator adds 0.005 for them. And a small allowance for computation, 0.01, where we measured 0.001. The calculator adds them and rounds up: 1.08 SUI suggested, 1.0597 SUI actually spent. Then type in the budget your deploy script uses: below the charge it tells you that you will lose it. Count dependencies the way the Publish command does: a dry run lists them.

SHOW / DO
https://day2-protocol-watch.vercel.app#publish: 2 modules, 2 deps, 1,515 bytes, budget 0.5. Then raise the budget to 1.2.

ASK THE ROOM
Where do you find your module bytes?

EXPECTED ANSWER
After sui move build: the .mv files under build/<package>/bytecode_modules. Add up their sizes.

TRANSITION
What else the framework gained.

REFERENCES
https://day2-protocol-watch.vercel.app ; src/lib/charge.ts

## 11. New functions you can use today

EXPLAIN
clock::borrow() returns the Clock without it being a transaction input, at the same timestamp as a Clock passed in. So a function that starts needing the time no longer changes its signature, and every caller and PTB built against the old one keeps working. Our version 2 upgrade added age_ms, which needs the time, without a Clock parameter. In tests, set the time on the context builder. derived_object::release gives back a derived address so it can be claimed again: before it, deleting a derived object left its address claimed forever. Anything sent to the old address comes back when it is re-claimed. And Move.toml now takes project-wide [warnings] and [lints].

SHOW / DO
Open move/upgrade_kit/sources/stamp.move and names.move. On testnet, 99H6MMvZ...Jje8 claims "suihub", releases it and claims it again: the same id twice.

ASK THE ROOM
You have a public function today that takes &Clock. Should you remove the parameter?

EXPECTED ANSWER
No: removing a parameter is not a compatible upgrade. Use borrow() in new functions, and callers of old ones can pass clock::borrow() themselves.

TRANSITION
New errors and API changes.

REFERENCES
https://github.com/MystenLabs/sui/pull/28241 ; https://github.com/MystenLabs/sui/pull/28418 ; https://github.com/MystenLabs/sui/pull/28181

## 12. New errors and API changes

EXPLAIN
One: validators keep one pending transaction per gas object version and reject the lower-priced one with OwnedObjectConflict. It is retriable, and full nodes retry it at another validator. If you send two transactions on one gas coin at once, expect it. Two: owned-object double spends are deferred, on since 141. Three: gRPC List calls reject cursors from servers older than 1.83; restart a scan from a ledger position. Four: AffectedAddress filters now include transactions the address sent. Five: verifySignature can check address aliases. Six: simulate keeps the mutability you state for a shared input, so sending mutable true for Clock or Random now fails simulation, as execution does.

SHOW / DO
Open the 1.85.2 release notes and search for "retriable".

ASK THE ROOM
Your bot sends many transactions from one address, in parallel, on one gas coin. Which change hits you?

EXPECTED ANSWER
OwnedObjectConflict. Use separate gas coins, or pay gas from the address balance, and retry on that error.

TRANSITION
What testnet gets next, with 146.

REFERENCES
https://github.com/MystenLabs/sui/pull/28519 ; https://github.com/MystenLabs/sui/pull/28136 ; https://github.com/MystenLabs/sui/pull/28541 ; https://github.com/MystenLabs/sui/pull/28535 ; https://github.com/MystenLabs/sui/pull/28470 ; https://github.com/MystenLabs/sui/pull/28721

## 13. What testnet gets next: protocol 146

EXPLAIN
Protocol 146 is the regulated-coin release. It creates the FreezeList system object at 0xcf, which transactions read implicitly, without anyone passing it in. It adds a coin_regulation module and a ComplianceCap, so an issuer can freeze an address or pause a coin type, and validators refuse to sign a transaction that touches a paused coin or a frozen address. Then the one that is in no release note: pull request 28763 charges 0.25 SUI for each mutable input of a listed system object, and 146 lists 0xcf, the freeze list, and 0xfa, the forwarding address registry. Most apps never take either as a mutable input; an issuer freezing addresses does, every time. The PR ticked no release-note box, so only the config shows it: mutable_system_object_input_charge, 250000000 MIST, on devnet today. Two more: secp256r1 keys in the rare compact encoding (prefix 0x05) can no longer sign; ordinary compressed keys, prefix 0x02 or 0x03, are not what the change names. And a validator closes a checkpoint early when its queue has not drained for one second, so when consensus is slow there are 33 to 50 percent more checkpoints, some holding only randomness transactions. Indexers that assume a checkpoint size will see more, smaller ones.

SHOW / DO
https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0, the Protocol section. Then https://day2-protocol-watch.vercel.app: devnet, mutable_system_object_input_charge.

ASK THE ROOM
You run a regulated stablecoin. Your freeze script has a 0.1 SUI budget. What happens on 146?

EXPECTED ANSWER
It needs at least 0.25 SUI more, per mutable freeze-list input. Below that it runs out of gas, like the publish trap.

TRANSITION
So what does each network run right now?

REFERENCES
https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0 ; https://github.com/MystenLabs/sui/pull/28731 ; https://github.com/MystenLabs/sui/pull/28742 ; https://github.com/MystenLabs/sui/pull/28745 ; https://github.com/MystenLabs/sui/pull/28759 ; https://github.com/MystenLabs/sui/pull/28765 ; https://github.com/MystenLabs/sui/pull/28763 ; https://github.com/MystenLabs/sui/pull/28652 ; https://github.com/MystenLabs/sui/pull/28697

## 14. What each network runs

EXPLAIN
The publish charge, deferred double spends and staggered submission are on everywhere. Post-quantum ML-DSA-65 accounts, the Day 1 class, are now on mainnet too, since this morning. Testnet also has Ristretto255 operations and Bulletproofs, for confidential amounts. The freeze list and coin regulation are on devnet and come to testnet with 146. Devnet keeps what is furthest out: transactions that expire and VDFs. "Not in this version" means the network's software does not even know the flag yet.

SHOW / DO
https://day2-protocol-watch.vercel.app#networks: the feature table. Then section 04, everything that differs.

ASK THE ROOM
Which of these would you build on today, and on which network?

EXPECTED ANSWER
Mainnet features for production. Testnet for what is next: confidential amounts, and regulated coins once 146 lands. Devnet only for experiments: it was wiped again on 7 December.

TRANSITION
One devnet feature in a minute: transactions that expire.

REFERENCES
https://day2-protocol-watch.vercel.app ; pnpm watch (the report ends with this table)

## 15. Transactions that expire

EXPLAIN
A transaction can now carry min_timestamp and max_timestamp, in whole Unix seconds. Before the window validators reject it with a retriable error, TransactionNotYetValid. After it, it aborts with TransactionExpired. That makes a quote that is valid for 60 seconds, or a payout that cannot run before Friday, a property of the transaction itself. It is on devnet only. Protocol 146 does not turn it on for testnet either, though testnet-v1.86.0 already reports an expired transaction as TRANSACTION_EXPIRED over gRPC instead of UNKNOWN (#28740). File it away and watch for the flag.

SHOW / DO
https://day2-protocol-watch.vercel.app#networks: enable_timestamp_transaction_expiration, off, off, on.

ASK THE ROOM
What would you use it for first?

EXPECTED ANSWER
Quotes and swaps that must not fill late, signed orders, scheduled payouts.

TRANSITION
Habits for upgrade weeks.

REFERENCES
https://github.com/MystenLabs/sui/pull/28542 ; https://github.com/MystenLabs/sui/pull/28740 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2 ; https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0

## 16. How to stay ahead of the next one

EXPLAIN
Price a release before you send it, and stop hard-coding budgets. Slim packages: every module and every dependency now costs 0.01 SUI per publish and per upgrade, so delete dead modules and unused dependencies. Upgrade or republish: both pay the charge; upgrading keeps the original package id and its types, so existing objects keep working, while republishing starts fresh. Use testnet as the rehearsal: it got 144 eight days before mainnet. And read what each network runs yourself, in CI, so the next change arrives as a pull request.

SHOW / DO
Ask two volunteers to read their own deploy scripts out loud: the gas budget line.

ASK THE ROOM
Which of these six would have saved your last incident?

EXPECTED ANSWER
Usually the testnet rehearsal or the CI watch. Both are cheap.

TRANSITION
The tool: Protocol Watch.

REFERENCES
https://github.com/Nuel-osas/day2-protocol-watch#gotchas

## 17. Protocol Watch

EXPLAIN
Protocol Watch is what we built for today. It reads the protocol config of all three networks, shows what each runs and what changed in every upgrade a network actually ran, prices a publish from the live rates, and splits a real transaction's cost into the charge and the rest. The same code runs as a CLI, pnpm watch, and as a daily GitHub workflow that opens a pull request when a network changes. Its first run, on 4 December, opened pull request 5: mainnet 142 to 144, with the charge switched on. Since then it opened 11, 12 and 13 on its own, and 12 is the one that saw the mainnet key before the release page. 17 is mainnet going to 145.

SHOW / DO
Walk the page top to bottom. Then open https://github.com/Nuel-osas/day2-protocol-watch/pull/17: the report the workflow wrote, and merge it live.

ASK THE ROOM
GraphQL has no config for mainnet version 143. Why?

EXPECTED ANSWER
Mainnet never ran 143: it went from 142 to 144. GraphQL serves the versions a network actually ran.

TRANSITION
Your turn.

REFERENCES
https://day2-protocol-watch.vercel.app ; https://github.com/Nuel-osas/day2-protocol-watch ; https://github.com/Nuel-osas/day2-protocol-watch/pull/5 ; https://github.com/Nuel-osas/day2-protocol-watch/pull/17

## 18. Run it on your own code

EXPLAIN
Steps 1 to 3 need no SUI. Step 4 uses your own package. Step 5 is optional and costs a little over 1 testnet SUI: publish your package with the budget the calculator suggests, then paste the digest into the checker and see the charge in your own transaction.

SHOW / DO
Do each step on the projector first, then give the room 25 minutes.

ASK THE ROOM
What did the calculator say about the budget in your deploy script?

EXPECTED ANSWER
Collect three answers. Anyone at 0.1 or 0.5 SUI has found a real bug in their pipeline.

TRANSITION
Two questions you will get.

REFERENCES
https://github.com/Nuel-osas/day2-protocol-watch#run-it

## 19. Two questions you will get

EXPLAIN
Question one: "Is post-quantum live on Sui mainnet now?" Yes, since epoch 1336, 00:05 UTC on 9 December: protocol 145, mldsa65_auth true. It is opt-in. Nothing changes for an account until it adds an ML-DSA-65 key, and the Day 1 Q-Wallet flow, add the key as an alias and retire the old one, is how you move without changing your address. One catch: from 145 a legacy-format multisig with an ML-DSA-65 member is refused. The current format, which the TypeScript SDK writes, works at the same address. Question two: "Does any of this break my app?" Three things might. A hard-coded publish budget below the charge, which starts at 1 SUI. An admin script that freezes addresses, once 146 adds 0.25 SUI per mutable freeze-list input. And a parallel sender reusing one gas coin, which now gets OwnedObjectConflict.

SHOW / DO
Ask the room the first question before you show the answers. Let someone check protocolConfigs live.

ASK THE ROOM
Where would you check question one yourself, tomorrow?

EXPECTED ANSWER
https://day2-protocol-watch.vercel.app, or the GraphQL query protocolConfigs { protocolVersion } on mainnet, and look for mldsa65_auth.

TRANSITION
The line to remember from today.

REFERENCES
https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 ; https://github.com/MystenLabs/sui/pull/28829 ; https://github.com/MystenLabs/sui/pull/28637 ; https://github.com/MystenLabs/sui/pull/28763 ; https://github.com/MystenLabs/sui/pull/28519

## 20. The headline said 2027. The config said this week.

EXPLAIN
Say it slowly: "The headline said 2027. The config said this week." Be fair to the press: the roadmap target is real, and Mysten may still call Q1 2027 the date for wallets and audits. The point is where you look for the day it happens to you. Not an article, not a tweet: the protocol config of the network you deploy to.

SHOW / DO
Leave it up for a beat.

ASK THE ROOM
What will you read first the next time you see an upgrade headline?

EXPECTED ANSWER
The release notes for what is coming, and protocolConfigs for what is live.

TRANSITION
Take home.

## 21. The protocol config is the truth. Read it before you ship.

EXPLAIN
Close on the habit, not the numbers: the numbers changed twice while this deck was being written, and the habit of reading what each network runs caught every change.

SHOW / DO
Leave the repo and the live page on screen for questions.

ASK THE ROOM
What will you check in your own pipeline tonight?

EXPECTED ANSWER
The gas budget in the deploy script, and whether anyone watches testnet.

TRANSITION
Questions.

REFERENCES
https://github.com/Nuel-osas/day2-protocol-watch ; https://day2-protocol-watch.vercel.app
