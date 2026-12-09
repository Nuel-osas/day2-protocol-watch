# Day 2 Speaker Notes: What's New on Sui

Four months of Sui (August to December 2026) in plain words, for students who do not know Move yet. SuiHub Lagos. Deck: teaching/Day2_Whats_New_on_Sui.pptx (13 slides, rebuilt with `pnpm slides`). Demo: https://day2-protocol-watch.vercel.app. Repo: https://github.com/Nuel-osas/day2-protocol-watch. Quiz: teaching/day2-quiz.md.

## Before class

- Run `pnpm verify` from the repo. Every line should end in PASS. A current-version line can fail if a network moved since 9 December; that is news, not a bug.
- Open https://day2-protocol-watch.vercel.app. The cards should read mainnet 145, testnet 144 (or 146 if it moved), devnet 146. If testnet moved, say so on slide 11.
- Open https://suiscan.xyz/testnet/object/0x47db6eaa586a50d5533430fd89da0f96afc994424747e5cad2f51da9870ffd4a and https://suiscan.xyz/testnet/tx/HZm7VxTC7odV228oVTDLwTqmyyKwQCJpLHBQBKQ8WH11 for slide 9.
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

- Publish, 4 Dec: EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj (1.04 SUI charge inside computation_cost 1.041) ; 0.5 SUI budget lost: EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ ; charge paid with nothing published: ERF7B94a5fw6Nq49BbvpGjH9vU9pCxYoLijoZB6oDYSZ
- Same ID, new type, 9 Dec: object 0x47db6eaa586a50d5533430fd89da0f96afc994424747e5cad2f51da9870ffd4a, migrated in F5L2DsDjdndX2DvQTxNT81cPWfgBTiWMisuS3nSEBDGh (storage rebate 1,390,661 MIST, kept 139)
- One step handing a balance to the next, 9 Dec: HZm7VxTC7odV228oVTDLwTqmyyKwQCJpLHBQBKQ8WH11

## Sources

- Post-quantum: roadmap 6 Aug https://www.sui.io/blog/making-sui-quantum-ready ; schemes 18 Aug https://www.sui.io/blog/suis-post-quantum-signature-schemes ; live on mainnet 9 Dec https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 (the blog and TLDR #102 still said Q1 2027)
- Daya, 17 Sep: https://www.sui.io/blog/daya-partners-with-sui-for-gasless-stablecoin-payments-in-africa
- Live updates (GraphQL subscriptions), 21 Sep: https://www.sui.io/blog/graphql-on-sui-now-supports-real-time-subscriptions
- DeepBook App: alpha 24 Sep https://www.sui.io/blog/deepbook-app-is-live-onchain-power-for-serious-traders ; beta 24 Nov https://deepbook.xyz/blog/deepbook-app-beta/
- Sui Dollar on Bullish and Kraken, 5 Oct: https://cryptobriefing.com/bullish-lists-sui-dollar-usdsui-stablecoin/ ; GCash, 8 Dec: https://www.sui.io/blog/sui-x-gcash
- 40.6M TPS, 7 Oct: https://www.sui.io/blog/sui-sets-record-for-highest-verified-throughput-settled-to-a-blockchain ; Walrus Console, 7 Oct: https://www.walrus.xyz/blog/introducing-walrus-console ; agents: https://www.sui.io/blog/give-agents-authority-keep-control ; Sui Evals: https://suievals.com/
- Circle CCTP V2 on Sui, 8 Oct: https://suitldr.substack.com/p/the-weekly-sui-tldr-094
- Slush fees in stablecoins, 14 Oct: https://cryptobriefing.com/slush-wallet-stablecoin-network-fees-sui/
- Private payments plan, 18 Sep: https://www.sui.io/blog/building-foundation-for-confidential-finance
- Hashi live, 19 Nov: https://www.sui.io/blog/hashi-mainnet-is-live ; https://www.theblock.co/news/defi/2026-11-19-bitcoin-finance-protocol-hashi-goes-live-on-sui-mainnet-443608
- @mysten/sui 3.0.0, 19 Nov: https://www.npmjs.com/package/@mysten/sui
- Samsung Wallet USDC on Sui, announced 8 Oct, live in the US 23 Nov: https://cryptobriefing.com/samsung-wallet-usdc-sui-galaxy-devices-2/ ; https://suitldr.substack.com/p/the-weekly-sui-tldr-101
- Suiet wallet services ended after 14 Nov: https://suiet.app/
- Not used because they could not be confirmed: $10M of hBTC on Suilend on day one; "20 billion transactions" (mainnet GraphQL showed about 7.0 billion on 9 Dec); Sui Threat Intelligence being live.
- Protocol facts: Sui GraphQL protocol configs and epochs, read on 9 Dec 2026 (`pnpm verify`, sections 7 to 9). Release notes https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.79.1 to https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3 and https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0.
- Pull requests: publish charge https://github.com/MystenLabs/sui/pull/28637 ; storage rebate https://github.com/MystenLabs/sui/pull/28233 ; package reads https://github.com/MystenLabs/sui/pull/28224 ; allowances https://github.com/MystenLabs/sui/pull/27528 ; post-quantum on mainnet https://github.com/MystenLabs/sui/pull/28830 ; one pending transaction per gas coin https://github.com/MystenLabs/sui/pull/28519 ; references in PTBs https://github.com/MystenLabs/sui/pull/28291 ; ID leak verifier off https://github.com/MystenLabs/sui/pull/28265 ; clock::borrow https://github.com/MystenLabs/sui/pull/28241 ; JSON-RPC removed from the full node https://github.com/MystenLabs/sui/pull/27907.
- JSON-RPC: https://docs.sui.io/develop/accessing-data/json-rpc-migration, and the public full nodes' own answer, checked on 9 Dec.


## 01. what's new on sui: Four months of Sui, in plain words

EXPLAIN
Today is a catch-up on Sui. A lot happened in four months: big partnerships, new products, and nine upgrades to the network itself. You do not need to know Move to follow this class. For every change we answer three questions: what is it, when did it happen, and why should you care. At the end there is a quiz on the tips, so pay attention.

SHOW / DO
Open https://day2-protocol-watch.vercel.app on the projector: the mainnet card says protocol 145.

ASK THE ROOM
Who has built something on Sui before, even a small test?

EXPECTED ANSWER
Some hands. Everything today affects what you build next, whether you have built before or not.

TRANSITION
The four months on one page.

REFERENCES
https://day2-protocol-watch.vercel.app ; https://github.com/Nuel-osas/day2-protocol-watch

## 02. Four months on one page

EXPLAIN
Four months in one table. Some rows are announcements from Sui, Mysten Labs and partners; others are upgrades to the network itself, which arrive every few weeks. Two dates to know: Samsung announced USDC on Sui on 8 October and it went live in the US on 23 November; Hashi had validators registering in October and launched publicly on 19 November. We take each row in turn: the announcements on slides 4 and 5, then what costs more, what got cheaper, what changed for wallets, for building, and for reading the chain.

SHOW / DO
Read the table top to bottom. Stop on the rows the room reacts to.

ASK THE ROOM
Which of these did you already hear about?

EXPECTED ANSWER
Usually Samsung and Hashi, from the news. Almost nobody knows the publish charge or the JSON-RPC switch-off until it breaks their code.

TRANSITION
How Sui changes, in four steps.

REFERENCES
https://www.sui.io/blog/suis-post-quantum-signature-schemes ; https://www.sui.io/blog/daya-partners-with-sui-for-gasless-stablecoin-payments-in-africa ; https://www.sui.io/blog/graphql-on-sui-now-supports-real-time-subscriptions ; https://www.sui.io/blog/sui-sets-record-for-highest-verified-throughput-settled-to-a-blockchain ; https://suitldr.substack.com/p/the-weekly-sui-tldr-094 ; https://cryptobriefing.com/slush-wallet-stablecoin-network-fees-sui/ ; https://www.sui.io/blog/hashi-mainnet-is-live ; https://cryptobriefing.com/samsung-wallet-usdc-sui-galaxy-devices-2/ ; https://docs.sui.io/develop/accessing-data/json-rpc-migration ; pnpm verify (section 7)

## 03. Sui upgrades itself every few weeks

EXPLAIN
Sui is not one app you update. The rules of the network are numbered: the protocol version. On 4 September mainnet ran version 135; since this morning it runs 145. Here is how a change arrives. Testnet, the practice network, usually gets it first, about one or two weeks earlier. Then validators, the computers that run Sui, install new software: when validators holding five sixths of the stake are ready, the network switches. Everyone switches at the same moment, at the daily epoch change, about 00:05 UTC, which is 1:05 in the morning in Lagos. You cannot stay on the old rules. So the only question for you is whether you know what changed. That is what Protocol Watch, the app we built for this class, shows you.

SHOW / DO
https://day2-protocol-watch.vercel.app: the three network cards, then the list of upgrades for mainnet.

ASK THE ROOM
If Sui changes a rule tonight, do you need to update your app to get it?

EXPECTED ANSWER
No. The network switches for everyone. You only update your app if the change breaks something you do.

TRANSITION
The big announcements.

REFERENCES
https://day2-protocol-watch.vercel.app ; pnpm verify (section 7)

## 04. Money and payments

EXPLAIN
Six money stories. Samsung Wallet: announced 8 October, live in the US since 23 November: about 82 million Galaxy phones can send USDC on Sui to each other with no fee and without holding SUI. Daya, a payments company licensed in Nigeria, went live on Sui on 17 September for gasless stablecoin payments across borders, with South Africa, Ghana and Kenya planned: this one is from home. Hashi launched on 19 November: Bitcoin stays on the Bitcoin network, Sui validators secure it, and hBTC, one for one, can be lent and borrowed on Sui; over 1,000 BTC came in during the first week. Circle CCTP V2, from 8 October: real USDC moves between Sui and 29 other chains, burned on one and minted on the other, no wrapped copies. Sui Dollar, USDsui, Sui's own dollar issued by Stripe's Bridge, was listed on Bullish and Kraken on 5 October and in GCash in the Philippines on 8 December, so workers abroad can send it home. And Slush wallet, from 14 October: pay network fees in stablecoins, so a new user does not need SUI to start.

SHOW / DO
Open the Samsung and Daya posts (links in the sources).

ASK THE ROOM
Which of these could you build on in Lagos next month?

EXPECTED ANSWER
Daya-style payments and USDsui remittances: gasless stablecoin transfers are live today.

TRANSITION
Builders, AI and records.

REFERENCES
https://cryptobriefing.com/samsung-wallet-usdc-sui-galaxy-devices-2/ ; https://www.sui.io/blog/daya-partners-with-sui-for-gasless-stablecoin-payments-in-africa ; https://www.sui.io/blog/hashi-mainnet-is-live ; https://suitldr.substack.com/p/the-weekly-sui-tldr-094 ; https://cryptobriefing.com/bullish-lists-sui-dollar-usdsui-stablecoin/ ; https://www.sui.io/blog/sui-x-gcash ; https://cryptobriefing.com/slush-wallet-stablecoin-network-fees-sui/

## 05. Builders, AI and a record

EXPLAIN
Six for builders. At Sui Basecamp in Singapore on 7 October, Sui ran 40.6 million transactions per second inside tunnels, payment channels that settle back to the main chain; CertiK later measured the peak at 40.68 million. Live updates, since 21 September: an app can subscribe and get new transactions and events the moment they happen, no polling. Walrus Console, from 7 October: store files and AI agent memory on Walrus from a website or an API, with 5 GB free at launch and an MCP server for coding agents. DeepBook App: trading and one-minute Bitcoin price prediction markets on an open order book, alpha on mainnet 24 September, beta 24 November. AI agents: Sui Agent Payments lets an agent pay for services, Alibaba Cloud first, within a budget you set, and is on testnet; Agent Pass, which limits what an agent may do with your assets, is announced and still in development. And Sui Evals, launched at Basecamp: a public scoreboard of how well AI models know Sui, so you can pick a coding assistant that writes correct Sui code. Mysten Labs also changed leadership: Kevin Boon became CEO, and Evan Cheng, now CTO, leads a new AI unit.

SHOW / DO
https://www.walrus.xyz/blog/introducing-walrus-console and https://suievals.com/.

ASK THE ROOM
Which one would you try tonight?

EXPECTED ANSWER
Walrus Console or Sui Evals: both are live and free to look at.

TRANSITION
What it costs now: the 1 SUI publish charge.

REFERENCES
https://www.sui.io/blog/sui-sets-record-for-highest-verified-throughput-settled-to-a-blockchain ; https://www.sui.io/blog/graphql-on-sui-now-supports-real-time-subscriptions ; https://www.walrus.xyz/blog/introducing-walrus-console ; https://www.sui.io/blog/deepbook-app-is-live-onchain-power-for-serious-traders ; https://deepbook.xyz/blog/deepbook-app-beta/ ; https://www.sui.io/blog/give-agents-authority-keep-control ; https://suievals.com/

## 06. Putting your app on Sui costs 1 SUI

EXPLAIN
A package is the code of your app on Sui. Why the charge: before a new package can run, validators have to check it and link it to every package it uses, and that work happened before any gas was taken, so a publish that then failed got that work for free. The charge is taken up front to pay for it, which is why it grows with each module and each dependency. That is the only reason Sui has written down, in its own code changes (pull requests 28209 and 28248); no blog post or doc explains it, and nothing says why the fixed part is exactly 1 SUI. A side effect, our reading rather than Mysten's words: throwaway and spam publishes now cost real money. Now each publish or upgrade pays at least 1 SUI, plus 0.01 SUI for each module, a file of code, and 0.01 SUI for each package yours depends on. A small package pays about 1.03 SUI. Testnet started charging on 26 November, mainnet on 4 December. Two traps. If your gas budget is lower than the charge, the transaction is still signed and sent, runs out of gas, publishes nothing, and keeps your whole budget: we lost 0.5 SUI that way on testnet. And the charge is taken before anything runs, so even a transaction that fails before the publish step pays it. Many old tutorials set a budget of 0.1 or 0.5 SUI: those now lose money.

SHOW / DO
https://day2-protocol-watch.vercel.app#publish: the calculator. Then the two testnet runs in the checker: the 0.5 SUI budget lost, and the charge paid with nothing published.

ASK THE ROOM
Your package has 12 modules and uses std, sui and two other packages. What is the charge?

EXPECTED ANSWER
1 + 12 x 0.01 + 4 x 0.01 = 1.16 SUI, before the normal gas.

TRANSITION
What got cheaper.

REFERENCES
https://github.com/MystenLabs/sui/pull/28637 ; https://github.com/MystenLabs/sui/pull/28209 (why: pay for checking and linking before execution) ; https://github.com/MystenLabs/sui/pull/28248 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.2 ; https://suiscan.xyz/testnet/tx/EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ ; https://suiscan.xyz/testnet/tx/ERF7B94a5fw6Nq49BbvpGjH9vU9pCxYoLijoZB6oDYSZ

## 07. Using Sui got cheaper

EXPLAIN
When you store something on Sui you pay a storage fee, and when you delete it you get most of it back, like a deposit. Until 9 October you got 99 percent back. Now you get 99.99 percent: storage is almost a pure deposit, so cleaning up old objects is worth it. The second change, on 23 October: every time a transaction used an app, the network charged for loading that app's code, by its size, so big apps paid more on every single call. Now that charge is about 1 percent of what it was. The pull request replayed one real mainnet transaction: 1,702 gas units became 137.

SHOW / DO
https://suiscan.xyz/testnet/tx/F5L2DsDjdndX2DvQTxNT81cPWfgBTiWMisuS3nSEBDGh: our testnet transaction freed 1,390,800 MIST of storage and kept only 139.

ASK THE ROOM
You have 1,000 old objects you no longer need. Should you delete them?

EXPECTED ANSWER
Yes: you get 99.99 percent of their storage fee back.

TRANSITION
Wallets and money.

REFERENCES
https://github.com/MystenLabs/sui/pull/28233 ; https://github.com/MystenLabs/sui/pull/28224 ; pnpm verify (section 7)

## 08. New ways to hold and spend

EXPLAIN
Allowances, live on mainnet since 9 October and on testnet since 16 September, work like a standing order at a bank. You let an app take money from your balance, but only up to a limit, for example 10 USDC a month, until a date you choose, and you can cancel it any time. That makes subscriptions and spending limits possible without handing an app your keys. Post-quantum accounts, live on mainnet since 00:05 UTC this morning: the signatures wallets use today could one day be broken by quantum computers. Sui accounts can now add a new kind of key, ML-DSA-65, built to resist them. It is optional, and you keep your address and everything in it: that was Day 1. The news said early 2027; it went live 25 hours after the release. And a tip for anyone sending many transactions at once from one wallet: since the 1.85 release, validators keep only one pending transaction per gas coin and refuse the cheaper one. Use a separate gas coin for each, or pay gas from your address balance.

SHOW / DO
Day 1's Q-Wallet for post-quantum keys, and the allowances demo at mystenlabs.github.io/allowances-app. Housekeeping: Suiet wallet stopped after 14 November, so anyone still on it should import their recovery phrase into another wallet; and Suiball, the Sui hardware wallet, was cancelled on 11 November before it shipped.

ASK THE ROOM
You want users to pay 5 USDC every month for your app. What do you use now?

EXPECTED ANSWER
An allowance: a monthly limit on their balance that they can cancel.

TRANSITION
What got easier to build.

REFERENCES
https://github.com/MystenLabs/sui/pull/27528 ; https://github.com/MystenLabs/sui/pull/28830 ; https://github.com/MystenLabs/sui/pull/28519 ; https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3

## 09. Building got easier

EXPLAIN
One: a Sui transaction is like a recipe, a list of steps that all run or none do. Since 6 November one step can hand the next a pointer into an object, for example the balance inside a coin, not only whole values. So apps need fewer small custom functions, and every function you publish now costs money. Two: every object on Sui has an ID, like a passport number. Until 6 November an object could never change its type, so moving users from version 1 of an object to version 2 meant a new object with a new ID, and links, listings and other apps that stored the old ID broke. Now the app that created the object can upgrade it and keep the same ID. One warning: tools that remember an object's type by its ID can now show the old type; the Sui command line did, in our test. Three: since 20 November a smart contract can read the time without the caller passing the clock in, so an app can add a deadline later without breaking the apps that call it.

SHOW / DO
https://suiscan.xyz/testnet/object/0x47db6eaa586a50d5533430fd89da0f96afc994424747e5cad2f51da9870ffd4a: the same ID, version 1 a PositionV1, version 2 a PositionV2. And https://suiscan.xyz/testnet/tx/HZm7VxTC7odV228oVTDLwTqmyyKwQCJpLHBQBKQ8WH11: one step handing a balance to the next.

ASK THE ROOM
Why does keeping the same ID matter to a user?

EXPECTED ANSWER
Everything that points at the object keeps working: marketplace listings, links, other apps that stored the ID.

TRANSITION
How apps read Sui now.

REFERENCES
https://github.com/MystenLabs/sui/pull/28291 ; https://github.com/MystenLabs/sui/pull/28265 ; https://github.com/MystenLabs/sui/pull/28241 ; move/whats_new/README.md

## 10. The old way to read Sui is gone

EXPLAIN
Every app has to read the chain: balances, objects, transactions. For years most tutorials did it with JSON-RPC. That is gone. The public full nodes on mainnet, testnet and devnet now answer a JSON-RPC call with "Method not found". On 21 October Sui release 1.82 removed JSON-RPC from the full node software, and on 19 November version 3.0 of the TypeScript SDK, @mysten/sui, removed the JSON-RPC client. If you follow an old tutorial that uses SuiClient or JSON-RPC, it will fail. Use GraphQL for websites and scripts, and gRPC for backends. Both can stream live updates, so an app can show a payment the moment it lands.

SHOW / DO
Run the JSON-RPC call from pnpm verify on the projector: the error message is the slide.

ASK THE ROOM
You copy a tutorial from last year and it fails with "Method not found". Why?

EXPECTED ANSWER
It uses JSON-RPC. Switch it to GraphQL or gRPC.

TRANSITION
What comes next.

REFERENCES
https://docs.sui.io/develop/accessing-data/json-rpc-migration ; https://github.com/MystenLabs/sui/pull/27907 ; pnpm verify (section 8)

## 11. What comes next

EXPLAIN
Protocol 146 is the next upgrade, released for testnet on 8 December; testnet is still on 144 and jumps straight to 146 at an epoch change, possibly tonight around 21:24 UTC, and mainnet usually follows in one to two weeks. Its theme is regulated coins: a freeze list, so the issuer of a coin like a regulated stablecoin can freeze an address or pause the coin, and validators refuse transactions that touch them. Each change to the freeze list costs 0.25 SUI, a fee that is in no release note, only in the protocol config. Private payments: Sui set out its plan on 18 September for confidential transfers, which hide amounts; it is in public beta, not on mainnet. Agent Pass, Warrant and Rooms, the rules for AI agents announced at Basecamp, are still in development. And on devnet only: transactions that expire after a set time.

SHOW / DO
https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0, then the testnet card on Protocol Watch.

ASK THE ROOM
Who needs a freeze list?

EXPECTED ANSWER
Issuers of regulated coins, such as stablecoins that must follow the law. Most apps never touch it.

TRANSITION
Twelve things to remember.

REFERENCES
https://github.com/MystenLabs/sui/releases/tag/testnet-v1.86.0 ; https://github.com/MystenLabs/sui/pull/28731 ; https://github.com/MystenLabs/sui/pull/28745 ; https://github.com/MystenLabs/sui/pull/28763 ; https://www.sui.io/blog/building-foundation-for-confidential-finance ; https://www.sui.io/blog/give-agents-authority-keep-control ; https://github.com/MystenLabs/sui/pull/28542

## 12. Twelve things to remember

EXPLAIN
Read the twelve out loud. Every quiz question comes from this slide.

SHOW / DO
Leave it up for a minute while people take photos.

ASK THE ROOM
Which one surprised you most?

EXPECTED ANSWER
Take two answers, then start the quiz.

TRANSITION
The quiz.

REFERENCES
teaching/day2-quiz.md

## 13. What you know about Sui has a date on it.

EXPLAIN
Close on the idea of the day: what anyone knows about Sui is true as of a date, because the network changes every few weeks. Then run the quiz. The questions, answers and the line to read after each are in teaching/day2-quiz.md.

SHOW / DO
Put the quiz on the projector.

ASK THE ROOM
Who thinks they will get every one right?

EXPECTED ANSWER
Nobody, usually. Start the quiz.

TRANSITION
Winners, then questions.

REFERENCES
teaching/day2-quiz.md
