# Day 2 Quiz: What's New on Sui

This quiz is for the end of class (slide 13). Every question tests one of the twelve tips on slide 12, so all the answers are in the deck. It covers four months of Sui, August to December 2026. The facts were checked on 9 December 2026: network facts with `pnpm verify`, and announcements against the sources listed in the speaker notes.

There are 16 questions:

- 8 true or false, about 12 seconds each.
- 8 with four choices, about 20 seconds each.

Together they cover all twelve tips. After each reveal, read the "Say after" line out loud: it repeats the tip.

## Round 1: True or false

**1. Publishing an app on testnet is still free.**

- True
- False

Answer: **False**
Say after: Testnet has charged 1 SUI plus 0.01 per file and per library since 26 November. Mainnet started on 4 December.
Tip 1

**2. If your gas budget is below the publish charge, you get your money back.**

- True
- False

Answer: **False**
Say after: Nothing is published and the whole budget is lost. We lost 0.5 SUI this way on testnet.
Tip 2

**3. Allowances are live on Sui mainnet.**

- True
- False

Answer: **True**
Say after: Since 9 October. An allowance is like a standing order: an app can take up to a limit, until a date, and you can cancel it.
Tip 3

**4. Deleting data on Sui gives you back 99% of its storage fee.**

- True
- False

Answer: **False**
Say after: Since 9 October you get 99.99% back.
Tip 4

**5. Public Sui full nodes still answer JSON-RPC calls.**

- True
- False

Answer: **False**
Say after: They answer "Method not found". Use GraphQL or gRPC.
Tip 5

**6. Post-quantum accounts are live on Sui mainnet today.**

- True
- False

Answer: **True**
Say after: They went live at 00:05 UTC on 9 December. The keys are optional, and you keep your address.
Tip 7

**7. Samsung Wallet users in the US can send USDC on Sui without holding any SUI.**

- True
- False

Answer: **True**
Say after: Live since 23 November, with no fee, on about 82 million Galaxy phones.
Tip 8

**8. Suiet wallet is still supported.**

- True
- False

Answer: **False**
Say after: Its services ended after 14 November. If you still use it, import your recovery phrase into another wallet.
Tip 12

## Round 2: Four choices

**9. Since when has publishing an app on mainnet cost at least 1 SUI?**

- A. 4 September
- B. 9 October
- C. 4 December
- D. It doesn't yet

Answer: **C. 4 December**
Say after: Testnet started on 26 November.
Tip 1

**10. Your app has 12 files of code (modules) and uses std, sui and two other libraries. What is the publish charge?**

- A. 0.16 SUI
- B. 1.04 SUI
- C. 1.16 SUI
- D. 12 SUI

Answer: **C. 1.16 SUI**
Say after: 1 + 12 × 0.01 + 4 × 0.01 = 1.16 SUI, before the normal gas.
Tip 1

**11. An allowance on Sui is most like:**

- A. A loan
- B. A standing order with a limit, which you can cancel
- C. A gift card
- D. A savings account

Answer: **B**
Say after: An app can take up to a limit per month, until a date you choose. It has been live on mainnet since 9 October.
Tip 3

**12. Since 6 November, an app can upgrade an object from version 1 to version 2 and:**

- A. Keep the same ID
- B. Must create a new ID
- C. Must pay 1 SUI
- D. Loses its history

Answer: **A. Keep the same ID**
Say after: Links, listings and other apps that stored the ID keep working.
Tip 6

**13. What does Hashi let you do?**

- A. Mine Bitcoin on Sui
- B. Use your BTC on Sui while it stays on Bitcoin
- C. Buy SUI with BTC on an exchange
- D. Send BTC with no fee

Answer: **B**
Say after: Hashi went live on 19 November. More than 1,000 BTC came in during the first week.
Tip 9

**14. What did Daya, a licensed Nigerian payments company, launch on Sui on 17 September?**

- A. A game
- B. Gasless stablecoin payments across borders
- C. An NFT marketplace
- D. A Bitcoin mine

Answer: **B**
Say after: It started in Nigeria, with South Africa, Ghana and Kenya planned.
Tip 10

**15. What can you pay network fees with in the Slush wallet now?**

- A. SUI only
- B. Stablecoins
- C. Bitcoin
- D. A credit card

Answer: **B. Stablecoins**
Say after: Since 14 October, so a new user doesn't need SUI to start.
Tip 11

**16. What should a new app use to read data from Sui?**

- A. JSON-RPC
- B. GraphQL or gRPC
- C. Screenshots of the explorer
- D. WebSockets

Answer: **B. GraphQL or gRPC**
Say after: JSON-RPC was removed from full nodes on 21 October, and the TypeScript SDK 3.0 dropped it on 19 November.
Tip 5

## Spare questions

Use these for a tie-breaker or to replace a disputed question.

**S1. What speed record did Sui show at Basecamp in October?**

- A. 40 thousand TPS
- B. 4 million TPS
- C. 40.6 million TPS
- D. 400 million TPS

Answer: **C**
Say after: The record was set in tunnels that settle to Sui, on 7 October in Singapore.

**S2. Mainnet ran protocol 135 on 4 September. What does it run today?**

- A. 140
- B. 142
- C. 145
- D. 146

Answer: **C. 145**
Say after: There have been nine upgrades in three months. 146 is already released for testnet.

**S3. Your app can choose to stay on the old protocol version after an upgrade.**

- True
- False

Answer: **False**
Say after: Everyone switches at the same epoch change.

**S4. Which network usually gets a change first?**

- A. Mainnet
- B. Testnet
- C. Both on the same day
- D. Neither: it is random

Answer: **B. Testnet**
Say after: Usually one to two weeks earlier.

## Answer key

| # | Answer | Tip |
|---|---|---|
| 1 | False | 1 |
| 2 | False | 2 |
| 3 | True | 3 |
| 4 | False | 4 |
| 5 | False | 5 |
| 6 | True | 7 |
| 7 | True | 8 |
| 8 | False | 12 |
| 9 | C | 1 |
| 10 | C | 1 |
| 11 | B | 3 |
| 12 | A | 6 |
| 13 | B | 9 |
| 14 | B | 10 |
| 15 | B | 11 |
| 16 | B | 5 |
| S1 | C | |
| S2 | C | |
| S3 | False | |
| S4 | B | |
