# Day 2 Speaker Notes: What Changed on Sui

The latest protocol upgrades and what they mean for your code. SuiHub Lagos, December 2026. Deck: teaching/Day2_What_Changed_on_Sui.pptx (15 slides, rebuilt with `pnpm slides`). Demo: https://day2-protocol-watch.vercel.app. Repo: https://github.com/Nuel-osas/day2-protocol-watch.

## Before class

- Open https://day2-protocol-watch.vercel.app. The three cards should read mainnet 144, testnet 144, devnet 145 (or newer: if a network moved, section 02 shows the new step, and that is a better class).
- Run `pnpm verify` from the repo on the morning of class. Every line should end in PASS. If a network upgraded since 4 December, the rate checks still pass unless the charge itself changed.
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

- Publish, 1.2 SUI budget: EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj (computation_cost 1.041 SUI = 1.04 charge + 0.001)
- Publish, 0.5 SUI budget: EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ (InsufficientGas, 0.5 SUI lost)
- Abort before the Publish: ERF7B94a5fw6Nq49BbvpGjH9vU9pCxYoLijoZB6oDYSZ (charge paid, nothing published)
- Upgrade to v2: HAYUGs7dCio9VUi9d9KwWXWpb9DsVAbimNyF2mF5DoRa (same 1.04 SUI charge)
- v2 in use: 99H6MMvZ1KcXTTdoHaghzdSRdi6ZLiGivwpZravjJje8 (clock::borrow, claim, release, claim)

## Sources

- Sui release notes, mainnet-v1.84.1 (protocol 142): https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.84.1
- Sui release notes, mainnet-v1.85.2 (protocol 144): https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2
- The publish charge: https://github.com/MystenLabs/sui/pull/28637. clock::borrow: https://github.com/MystenLabs/sui/pull/28241. derived_object::release: https://github.com/MystenLabs/sui/pull/28418. Move.toml lints: https://github.com/MystenLabs/sui/pull/28181. Expiry: https://github.com/MystenLabs/sui/pull/28542.
- Sui GraphQL protocolConfigs and epochs on mainnet, testnet and devnet, read on 4 Dec 2026 (`pnpm verify`).


## 01. what changed: The latest Sui protocol upgrades and your code

EXPLAIN
Today is an upgrade briefing. Sui changed a lot in the last month: publishing now costs money, the framework got new functions, validators return new errors, and two networks are previewing features mainnet does not have. We go through each change, what it means for code you have already written, and the habits that keep you ahead of the next one.

SHOW / DO
Open https://day2-protocol-watch.vercel.app on the projector. Point at the three cards: mainnet 144 since 4 December, testnet 144 since 26 November, devnet 145.

ASK THE ROOM
Who has a deploy script with a hard-coded gas budget in it?

EXPECTED ANSWER
Most hands go up. Keep them in mind: by slide 6 some of those scripts are losing money.

TRANSITION
Why this matters.

REFERENCES
https://day2-protocol-watch.vercel.app ; https://github.com/Nuel-osas/day2-protocol-watch

## 02. Sui upgrades every few weeks. Most teams find out from a failed deploy.

EXPLAIN
A protocol upgrade changes the rules every validator follows, at an epoch boundary, for everyone at once. You do not opt in. The features are written months ahead behind flags, and each protocol version switches some on. That is why reading the protocol config tells you exactly what a network does today. Mainnet went straight from 142 to 144 at epoch 1331, 00:05 UTC on 4 December, so it got the 143 changes (the publish charge, a new execution version) and the 144 changes (staggered submission) in one step.

SHOW / DO
In Protocol Watch, section 02, mainnet: the step 142 to 144, and the note that 143 was skipped.

ASK THE ROOM
Where would you have read about this before today?

EXPECTED ANSWER
Release notes on GitHub, if you watch them. Most people do not. That is the gap today closes.

TRANSITION
The last month on each network.

REFERENCES
https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2 ; Sui GraphQL epochs(last: 50) on mainnet

## 03. The last month on each network

EXPLAIN
Testnet went to 142 on 11 November and 144 on 26 November. Mainnet went to 141 on 7 November, 142 on 20 November and 144 today, the 4th. Both skipped 143. Devnet was restarted on 30 November directly at 145, so it has no history before that. The pattern to remember: anything on testnet today is usually on mainnet in one to two weeks, which is your window to test.

SHOW / DO
Protocol Watch, section 01: the three cards, then section 02 with the testnet tab.

ASK THE ROOM
Testnet got 144 on 26 November. What should a team have done that week?

EXPECTED ANSWER
Publish their package on testnet with their real deploy script, and find the budget problem there instead of on mainnet today.

TRANSITION
The change you will feel first: the publish charge.

REFERENCES
https://day2-protocol-watch.vercel.app (section 01 and 02) ; pnpm verify

## 04. Publishing now costs at least 1 SUI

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

## 05. The charge hides inside computation_cost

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

## 06. Two ways to lose money on a publish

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

## 07. Price it before you send it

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

## 08. New functions you can use today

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

## 09. New errors and API changes

EXPLAIN
One: validators keep one pending transaction per gas object version and reject the lower-priced one with OwnedObjectConflict. It is retriable, and full nodes retry it at another validator. If you send two transactions on one gas coin at once, expect it. Two: owned-object double spends are deferred, on since 141. Three: gRPC List calls reject cursors from servers older than 1.83; restart a scan from a ledger position. Four: AffectedAddress filters now include transactions the address sent. Five: verifySignature can check address aliases. Six: simulate keeps the mutability you state for a shared input, so sending mutable true for Clock or Random now fails simulation, as execution does.

SHOW / DO
Open the 1.85.2 release notes and search for "retriable".

ASK THE ROOM
Your bot sends many transactions from one address, in parallel, on one gas coin. Which change hits you?

EXPECTED ANSWER
OwnedObjectConflict. Use separate gas coins, or pay gas from the address balance, and retry on that error.

TRANSITION
What each network runs right now.

REFERENCES
https://github.com/MystenLabs/sui/pull/28519 ; https://github.com/MystenLabs/sui/pull/28136 ; https://github.com/MystenLabs/sui/pull/28541 ; https://github.com/MystenLabs/sui/pull/28535 ; https://github.com/MystenLabs/sui/pull/28470 ; https://github.com/MystenLabs/sui/pull/28721

## 10. What each network runs

EXPLAIN
The publish charge, deferred double spends and staggered submission are on everywhere. Testnet adds post-quantum ML-DSA-65 accounts (the Day 1 class), Ristretto255 operations and Bulletproofs (confidential amounts). Devnet adds what is furthest out: transactions that expire, the freeze list and coin regulation for regulated stablecoins, and VDFs. "Not in this version" means the network's software does not even know the flag yet.

SHOW / DO
https://day2-protocol-watch.vercel.app#networks: the feature table. Then section 04, everything that differs: 19 keys.

ASK THE ROOM
Which of these would you build on today, and on which network?

EXPECTED ANSWER
Mainnet features for production. Testnet for post-quantum and confidential amounts, which are next. Devnet only for experiments: it restarts.

TRANSITION
One devnet feature in a minute: transactions that expire.

REFERENCES
https://day2-protocol-watch.vercel.app ; pnpm watch (the report ends with this table)

## 11. Transactions that expire

EXPLAIN
A transaction can now carry min_timestamp and max_timestamp, in whole Unix seconds. Before the window validators reject it with a retriable error, TransactionNotYetValid. After it, it aborts with TransactionExpired. That makes a quote that is valid for 60 seconds, or a payout that cannot run before Friday, a property of the transaction itself. It is on devnet only, and the SDK support is still settling, so file it away and watch for the flag on testnet.

SHOW / DO
https://day2-protocol-watch.vercel.app#networks: enable_timestamp_transaction_expiration, off, off, on.

ASK THE ROOM
What would you use it for first?

EXPECTED ANSWER
Quotes and swaps that must not fill late, signed orders, scheduled payouts.

TRANSITION
Habits for upgrade weeks.

REFERENCES
https://github.com/MystenLabs/sui/pull/28542 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2

## 12. How to stay ahead of the next one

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

## 13. Protocol Watch

EXPLAIN
Protocol Watch is what we built for today. It reads the protocol config of all three networks, shows what each runs and what changed in every upgrade a network actually ran, prices a publish from the live rates, and splits a real transaction's cost into the charge and the rest. The same code runs as a CLI, pnpm watch, and as a daily GitHub workflow that opens a pull request when a network changes. Its first run, on 4 December, opened pull request 5: mainnet 142 to 144, with the charge switched on.

SHOW / DO
Walk the page top to bottom. Then open https://github.com/Nuel-osas/day2-protocol-watch/pull/5: the report the workflow wrote.

ASK THE ROOM
GraphQL has no config for mainnet version 143. Why?

EXPECTED ANSWER
Mainnet never ran 143: it went from 142 to 144. GraphQL serves the versions a network actually ran.

TRANSITION
Your turn.

REFERENCES
https://day2-protocol-watch.vercel.app ; https://github.com/Nuel-osas/day2-protocol-watch ; https://github.com/Nuel-osas/day2-protocol-watch/pull/5

## 14. Run it on your own code

EXPLAIN
Steps 1 to 3 need no SUI. Step 4 uses your own package. Step 5 is optional and costs a little over 1 testnet SUI: publish your package with the budget the calculator suggests, then paste the digest into the checker and see the charge in your own transaction.

SHOW / DO
Do each step on the projector first, then give the room 25 minutes.

ASK THE ROOM
What did the calculator say about the budget in your deploy script?

EXPECTED ANSWER
Collect three answers. Anyone at 0.1 or 0.5 SUI has found a real bug in their pipeline.

TRANSITION
Take home.

REFERENCES
https://github.com/Nuel-osas/day2-protocol-watch#run-it

## 15. The protocol config is the truth. Read it before you ship.

EXPLAIN
Close on the habit, not the numbers: the numbers will change again, and the habit of reading what each network runs catches every change.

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
