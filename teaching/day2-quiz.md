# Day 2 Quiz: What's New on Sui

For the end of class (slide 24). Every question tests one of the twelve tips on slides 22 and 23, so the answers are all in the deck. The baseline is 4 September 2026, when mainnet ran protocol 135. Facts were checked on 9 December 2026 (`pnpm verify`, sections 7 to 9).

There are 17 questions: 9 true or false (about 12 seconds each), then 8 with four choices (about 20 seconds each). Together they cover all twelve tips. After each reveal, read the "Say after" line out loud. It is the tip again.

## Round 1: True or false

**1. Publishing a package on testnet is still free.**

- True
- False

Answer: **False**
Say after: Testnet has charged 1 SUI plus 0.01 per module and 0.01 per dependency since 26 November. Mainnet has charged it since 4 December.
Tip 1

**2. If a transaction fails before its Publish command runs, you pay no publish charge.**

- True
- False

Answer: **False**
Say after: The charge is taken before the first command runs. Our PTB aborted in command 1 and still paid 1.041 SUI.
Tip 2

**3. Allowances are live on Sui mainnet.**

- True
- False

Answer: **True**
Say after: Since 9 October (protocol 138). Testnet had them from 16 September.
Tip 3

**4. Deleting an object gives you back 99% of its storage fee.**

- True
- False

Answer: **False**
Say after: Since 9 October you get 99.99% back. Only 0.01% is kept.
Tip 4

**5. An object can change its type and keep its ID.**

- True
- False

Answer: **True**
Say after: Since 6 November, if the module that defines it allows it. We turned PositionV1 into PositionV2 at the same ID on testnet.
Tip 8

**6. Public Sui full nodes still answer JSON-RPC calls.**

- True
- False

Answer: **False**
Say after: On mainnet, testnet and devnet they answer "Method not found". Use gRPC or GraphQL.
Tip 10

**7. Post-quantum accounts are live on Sui mainnet today.**

- True
- False

Answer: **True**
Say after: Since 00:05 UTC on 9 December, 25 hours after the release, while the headlines still said Q1 2027.
Tip 11

**8. To read the time in Move, you still have to pass the Clock in as a parameter.**

- True
- False

Answer: **False**
Say after: Since 20 November, clock::borrow() gives you the Clock without it being an input.
Tip 9

**9. Since 6 November, a PTB can pass a reference returned by one Move call into the next command.**

- True
- False

Answer: **True**
Say after: For example, coin::balance_mut hands a &mut Balance to balance::split in the same PTB. That means fewer wrapper functions to write and publish.
Tip 7

## Round 2: Four choices

**10. Since when has every package publish on mainnet cost at least 1 SUI?**

- A. 4 September
- B. 9 October
- C. 4 December
- D. It doesn't yet

Answer: **C. 4 December**
Say after: Mainnet went from 142 to 144 that day. Testnet started on 26 November.
Tip 1

**11. When did allowances go live on mainnet?**

- A. 4 September
- B. 9 October
- C. 20 November
- D. They aren't live yet

Answer: **B. 9 October**
Say after: Protocol 138. Testnet first, on 16 September.
Tip 3

**12. Your package has 12 modules and depends on std, sui and two other packages. What is the publish charge?**

- A. 0.16 SUI
- B. 1.04 SUI
- C. 1.16 SUI
- D. 12 SUI

Answer: **C. 1.16 SUI**
Say after: 1 + 12 × 0.01 + 4 × 0.01 = 1.16 SUI, before storage and computation.
Tip 1

**13. What can an allowance limit?**

- A. Only the total amount
- B. The spender, a cap, a rate per period and an expiry
- C. Only the expiry date
- D. Nothing: it is unlimited

Answer: **B**
Say after: An app can pull from your address balance within limits you set, for example 10 USDC a month until June. You can revoke it.
Tip 3

**14. Your bot sends many transactions at once, all paying gas with one coin. What stops the OwnedObjectConflict errors?**

- A. Raise the gas price
- B. One gas coin per transaction, or pay gas from the address balance
- C. Switch back to JSON-RPC
- D. Wait for the next epoch

Answer: **B**
Say after: Since release 1.85, validators keep one pending transaction per gas coin and refuse the cheaper one.
Tip 6

**15. Since 23 October, calling into a large package costs:**

- A. Twice as much
- B. About 1% of the old read price
- C. The same as before
- D. Nothing: packages over 100 KB are blocked

Answer: **B**
Say after: Package reads are charged at about 1% of the old price. One replayed mainnet transaction went from 1,702 to 137 gas units.
Tip 5

**16. A module turned PositionV1 into PositionV2 at the same ID. What can now be wrong?**

- A. The chain's own record
- B. Tools that cached the object's type by its ID
- C. The validators
- D. Nothing

Answer: **B**
Say after: The chain and GraphQL said PositionV2. The Sui CLI's JSON output still said PositionV1.
Tip 8

**17. Which network usually gets a change first?**

- A. Mainnet
- B. Testnet
- C. Both on the same day
- D. Neither: it is random

Answer: **B. Testnet**
Say after: Testnet got the publish charge 8 days before mainnet, and PTB references 7 days before. Not always: the storage rebate reached mainnet first. Protocol 146 is already released for testnet.
Tip 12

## Spare questions

Use these if a question is disputed or you want a tie-breaker.

**S1. Mainnet ran protocol 135 on 4 September. What does it run today?**

- A. 140
- B. 142
- C. 145
- D. 146

Answer: **C. 145**
Say after: Nine upgrades in three months. 143 was skipped.

**S2. Which TypeScript SDK version removed the JSON-RPC client?**

- A. @mysten/sui 2.0
- B. @mysten/sui 2.29
- C. @mysten/sui 3.0
- D. @mysten/sui 4.0

Answer: **C. 3.0**
Say after: Released 19 November. SuiJsonRpcClient now throws.

**S3. Your app can choose to stay on the old protocol version after an upgrade.**

- True
- False

Answer: **False**
Say after: Once validators holding 5/6 of the stake support a new version, everyone moves at the next epoch change.

**S4. A deploy script publishes with a 0.5 SUI gas budget. What happens?**

- A. It publishes fine
- B. The wallet refuses to sign
- C. It waits for more gas
- D. It runs out of gas and you lose the 0.5 SUI

Answer: **D**
Say after: The transaction signs, then fails with InsufficientGas. Nothing is published and the budget is gone.

## Answer key

| # | Answer | Tip |
|---|---|---|
| 1 | False | 1 |
| 2 | False | 2 |
| 3 | True | 3 |
| 4 | False | 4 |
| 5 | True | 8 |
| 6 | False | 10 |
| 7 | True | 11 |
| 8 | False | 9 |
| 9 | True | 7 |
| 10 | C | 1 |
| 11 | B | 3 |
| 12 | C | 1 |
| 13 | B | 3 |
| 14 | B | 6 |
| 15 | B | 5 |
| 16 | B | 8 |
| 17 | B | 12 |
| S1 | C | |
| S2 | C | |
| S3 | False | |
| S4 | D | |
