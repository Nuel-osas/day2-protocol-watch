# Protocol Watch · Day 2

The class app for **What's New on Sui: The Sui You Know, and What Changed Since 4 September** at SuiHub Lagos (December 2026).

Sui ships a protocol upgrade every few weeks. Protocol Watch reads the live protocol config of mainnet, testnet and devnet and shows:

- **What each network runs.** Protocol version, when it started, the version before it, and the features the class follows (publish charge, post-quantum accounts, Bulletproofs, transactions that expire, freeze lists) on or off per network.
- **What changed in each upgrade.** Pick a network and an upgrade; both versions are read from GraphQL and every flag and parameter that moved is listed, with what it means and the pull request behind it.
- **What publishing costs now.** A calculator for the publish and upgrade charge, read from the live rates, with a suggested gas budget and a verdict on the budget your deploy script sets. And a checker that splits any real transaction's computation_cost into the charge and ordinary computation.
- **Everything that differs between networks**, side by side.
- **A CLI and a GitHub workflow** that snapshot the three networks every day and open a pull request with the report when one of them changes.

Live: https://day2-protocol-watch.vercel.app

There is no server. The page calls Sui GraphQL from the browser.

Also in this repo:

- [`move/upgrade_kit`](move/upgrade_kit): a two-module package on the new framework functions (`sui::clock::borrow`, `sui::derived_object::release`) and the new `[warnings]` and `[lints]` sections in `Move.toml`. Published and upgraded on testnet on 4 December to measure the charge.
- [`teaching/`](teaching/README.md): the deck (pptx and pdf) and the speaker notes.

## Since 4 September 2026

Mainnet ran protocol 135 on 4 September. It runs 145 since 9 December, 00:05 UTC, after nine upgrades: 136 (11 Sep), 137 (25 Sep), 138 (9 Oct), 139 (23 Oct), 140 (6 Nov), 141 (7 Nov), 142 (20 Nov), 144 (4 Dec) and 145 (9 Dec). 66 config keys differ between 135 and 145; `pnpm watch --at mainnet=135` then `pnpm watch` lists them. The deck walks them as eight stops of a transaction:

| Stop | You knew at 135 | Now at 145 | Mainnet since |
|---|---|---|---|
| Sign | Six account schemes | Seven: ML-DSA-65 ([#28830](https://github.com/MystenLabs/sui/pull/28830)) | 145, 9 Dec |
| Submit | Any validator proposes it | Name the proposers, `TransactionExpiration::Validity` ([#27454](https://github.com/MystenLabs/sui/pull/27454)) | 137, 25 Sep |
| PTB | No returned references | References between commands, 64 live ([#28291](https://github.com/MystenLabs/sui/pull/28291)) | 140, 6 Nov |
| Move | An ID keeps its type for life | Its module can repack the UID into another type ([#28265](https://github.com/MystenLabs/sui/pull/28265), SIP 73) | 140, 6 Nov |
| Framework | Pass `&Clock` | `clock::borrow()`, `derived_object::release`, bulk vector natives | 140 and 142 |
| Balances | Only the owner spends | Allowances ([#27528](https://github.com/MystenLabs/sui/pull/27528)); overdraws abort in Move ([#28290](https://github.com/MystenLabs/sui/pull/28290)) | 138 and 140 |
| Gas | 99% storage rebate, full package read price | 99.99% ([#28233](https://github.com/MystenLabs/sui/pull/28233)), about 1% ([#28224](https://github.com/MystenLabs/sui/pull/28224)), publish charge 1 SUI+ | 138, 139, 144 |
| Read | JSON-RPC | Public full nodes refuse it; removed from the node in 1.82 ([#27907](https://github.com/MystenLabs/sui/pull/27907)); `@mysten/sui` 3.0 throws | 21 Oct, 19 Nov |

`move/whats_new` shows the Move side on testnet: `PositionV1` becomes `PositionV2` at the same id, with `clock::borrow` and `vector::keep_range` ([README](move/whats_new/README.md)).

## The 4 December upgrade (mainnet 142 to 144)

| | Mainnet | Testnet | Devnet |
|---|---|---|---|
| Protocol now | 144, since 4 Dec 2026 | 144, since 26 Nov 2026 | 145, since its restart on 30 Nov 2026 |
| Before that | 142, from 20 Nov (143 skipped) | 142, from 11 Nov (143 skipped) | none: devnet restarted at 145 |

Mainnet's step from 142 to 144 is the one most teams will feel:

- **The publish and upgrade charge is on** (`package_publish_charge`, [#28637](https://github.com/MystenLabs/sui/pull/28637)). Each Publish or Upgrade command pays 1 SUI + 0.01 SUI per module + 0.01 SUI per dependency, in MIST, whatever the gas price. It is taken before the first command and reported inside `computation_cost`. A budget below it signs, runs out of gas and loses the whole budget. It is owed even when an earlier command aborts and the publish never runs. A dependency listed twice is charged twice. At most 5 Publish or Upgrade commands per PTB, 64 modules per package.
- **A new execution version** (`execution_version` 4 to 5, [#28604](https://github.com/MystenLabs/sui/pull/28604)), a base charge for type layouts in natives ([#28678](https://github.com/MystenLabs/sui/pull/28678)), simpler Nitro attestation parsing for Nautilus ([#28599](https://github.com/MystenLabs/sui/pull/28599)), and staggered submission when consensus sees many duplicate transaction copies ([#28726](https://github.com/MystenLabs/sui/pull/28726)).

From the 141 and 142 upgrades and the 1.84 and 1.85 releases (mainnet since 7 and 20 November):

- `sui::clock::borrow(): &Clock` ([#28241](https://github.com/MystenLabs/sui/pull/28241)): read the time without a Clock parameter.
- `sui::derived_object::release` ([#28418](https://github.com/MystenLabs/sui/pull/28418)): give a derived address back so it can be claimed again.
- `defer_owned_object_double_spend` ([#28136](https://github.com/MystenLabs/sui/pull/28136)), and validators now keep one pending transaction per gas object version and reject the lower-priced one with a retriable `OwnedObjectConflict` ([#28519](https://github.com/MystenLabs/sui/pull/28519)).
- Groth16 verification aborts on a malformed key instead of returning false ([#28230](https://github.com/MystenLabs/sui/pull/28230)); accumulator writes count toward the effects size limit ([#28590](https://github.com/MystenLabs/sui/pull/28590)).
- APIs: gRPC `List*` calls reject cursors from servers older than 1.83 ([#28541](https://github.com/MystenLabs/sui/pull/28541)), `AffectedAddress` filters also match transactions sent by the address ([#28535](https://github.com/MystenLabs/sui/pull/28535)), `verifySignature` takes `checkAddressAliases` ([#28470](https://github.com/MystenLabs/sui/pull/28470)).
- CLI 1.85: `[warnings]` and `[lints]` in `Move.toml` ([#28181](https://github.com/MystenLabs/sui/pull/28181)).

ML-DSA-65 post-quantum accounts were on testnet and devnet then ([#28530](https://github.com/MystenLabs/sui/pull/28530)) and reached mainnet with 145 on 9 December ([#28830](https://github.com/MystenLabs/sui/pull/28830)). On testnet and devnet, not mainnet: Ristretto255 group operations and Bulletproofs. Devnet only: transactions that expire ([#28542](https://github.com/MystenLabs/sui/pull/28542)), freeze lists and coin regulation ([#28698](https://github.com/MystenLabs/sui/pull/28698)), VDFs. The app reads all of this live; the table above is the state on 4 December.

## Verified on testnet, 4 December 2026

From the CLI address `0x9a5b0ad3...022a3`, Sui CLI 1.85.1, package `upgrade_kit` (2 modules, 1,515 bytes of bytecode, dependencies `0x1` and `0x2`). The calculator says 1 + 2 × 0.01 + 2 × 0.01 = **1.04 SUI**.

| Run | Digest | Status | Budget | computation_cost |
|---|---|---|---|---|
| Publish | `EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj` | success | 1.2 SUI | 1.041 SUI = 1.04 charge + 0.001 |
| Same package, budget below the charge | `EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ` | InsufficientGas | 0.5 SUI | 0.5 SUI: the whole budget, nothing ran |
| `stamp::fail` aborts in command 1, Publish in command 2 | `ERF7B94a5fw6Nq49BbvpGjH9vU9pCxYoLijoZB6oDYSZ` | aborted | 1.2 SUI | 1.041 SUI: charge paid, nothing published |
| Upgrade to v2 (adds `stamp::age_ms`) | `HAYUGs7dCio9VUi9d9KwWXWpb9DsVAbimNyF2mF5DoRa` | success | 1.2 SUI | 1.041 SUI, the same charge |
| v2 in use: `stamp::new` (reads `clock::borrow`), `names::claim`, `release`, `claim` again | `99H6MMvZ1KcXTTdoHaghzdSRdi6ZLiGivwpZravjJje8` | success | 0.05 SUI | 0.001 SUI; both claims got the same id |

All five are in [`scripts/verified-run.json`](scripts/verified-run.json). Total spent: 3.66 testnet SUI.

`pnpm verify` re-reads all of it live and moves no money:

| Check | Result |
|---|---|
| All three networks serve their current config | PASS: 144, 144, 145 |
| Publish charge on, 1 SUI + 0.01 per module + 0.01 per dependency, 5 per PTB, 64 modules | PASS on all three |
| Mainnet went from 142 straight to 144, has no config for 143, and 142 had the charge off | PASS |
| `clock::borrow` and `derived_object::release` in `0x2` | PASS on testnet and mainnet |
| Each recorded transaction reads back the same, and its computation_cost holds exactly the calculated charge | PASS, 5 of 5 |
| The class package is at v2 with `age_ms`, and the UpgradeCap points at v2 | PASS |
| Mainnet ran 135 on 4 September; the nine upgrades since, with their dates; 22 keys from 135 to 145 with the values the deck quotes | PASS (added 9 Dec) |
| Mainnet `0x1` has the bulk vector functions and `0x2` has `allowance`, `clock::borrow`, `derived_object::release`; all three public full nodes refuse JSON-RPC | PASS (added 9 Dec) |
| The `whats_new` position is `PositionV1` at version 1 and `PositionV2` at version 2, same id | PASS (added 9 Dec) |

`pnpm e2e` runs the site in headless Chrome and compares it with GraphQL read by the script:

| Check | Result |
|---|---|
| Each network card shows the live protocol version | PASS |
| The feature table matches GraphQL for all 10 watched flags | PASS |
| The "differ" count equals the script's own comparison | PASS: 19 keys |
| The latest mainnet upgrade lists `package_publish_charge` switched on | PASS |
| Calculator: 2 modules and 2 deps give the live-rate charge, and 0.5 SUI is flagged as lost | PASS |
| Checker: the real publish splits into 1.04 SUI charge inside 1.041 SUI; the 0.5 SUI publish shows the budget ran out | PASS |
| No sideways scroll at phone width | PASS |

## Run it

Node 22+ and pnpm.

```sh
pnpm install
pnpm dev                 # http://localhost:5295
pnpm build               # typecheck, then production build
pnpm test                # unit tests: charge maths, diffs
pnpm verify              # live checks, no money moves
pnpm e2e                 # browser checks against localhost; APP_URL=https://day2-protocol-watch.vercel.app pnpm e2e for the live site
pnpm watch               # snapshot the three networks into snapshots/protocol.json and print what changed
pnpm watch --check       # exit 1 if anything changed, write nothing
pnpm watch --at mainnet=142   # rewind a network to a version it ran
pnpm slides              # rebuild the deck and speaker notes
(cd move/upgrade_kit && sui move test)
```

## The workflow

[`.github/workflows/protocol-watch.yml`](.github/workflows/protocol-watch.yml) runs `pnpm watch` every day at 06:17 UTC and on demand. When a network changed, it commits the new snapshot on `watch/protocol-<hash of the snapshot>` and opens a pull request whose body is the report. The hash in the branch name means the same change never opens two pull requests and nothing is force-pushed. The repo setting "Allow GitHub Actions to create and approve pull requests" must be on.

To use it in your own project, copy the workflow, `scripts/watch.ts` and `src/lib/`, and add a line per change to the pull request saying what it means for your package and deploy scripts.

## Gotchas

- **GraphQL serves only versions a network ran.** `protocolConfigs(version: 143)` on mainnet comes back empty, because mainnet went from 142 to 144. Testnet also skipped 141 and 143. Devnet restarted at 145 on 30 November and has no history before it. Compare the versions a network actually ran, which is what the app does.
- **A config lists only the keys the node knows.** A key missing from an older version is new, not "off". The app shows those as "not in this version".
- **Hard-coded budgets are the trap.** Many deploy scripts and tutorials set `--gas-budget 100000000` (0.1 SUI) or 0.5 SUI. Since the charge, those sign, fail with InsufficientGas and spend the whole budget. Let the CLI estimate (it dry-runs, and the dry run includes the charge), or price it here first.
- **The charge is per command.** Five packages in one PTB pay five charges. A failed transaction still pays for every Publish or Upgrade command in it, even ones that never ran.
- **Count dependencies the way the command does.** The CLI lists every transitive dependency in the Publish command. A package on `std` and `sui` only has 2. A dry run shows the list.
- **`clock::borrow` in tests.** Set the time with `test_scenario::ctx_builder_from_sender(addr).set_clock_timestamp(ms)` and `begin_with_context`, and move it in two steps, `let later = scenario.ctx_builder().set_clock_timestamp(ms);` then `scenario.next_with_context(later);`. Written as one call it fails to build (EC07001, `scenario` is still mutably borrowed). There is no `Clock` object to create or destroy.
- **`release` only works for owned UIDs.** `derived_object::release` aborts with `ESharedObjectRelease` on a shared object's UID, and with `EObjectNotClaimed` if the UID was not claimed under that parent.
- **Upgrades are charged too.** `sui client upgrade` paid the same 1.04 SUI as the publish. Budget it the same way.

## Ids

| What | Id | How it was checked |
|---|---|---|
| GraphQL endpoints | `https://graphql.{mainnet,testnet,devnet}.sui.io/graphql` | each answers `protocolConfigs` and `epochs` and sends `access-control-allow-origin: *` |
| `upgrade_kit` on testnet, original id | `0x782a8563947d3358d1701f9b9f3dfc2ed513d4c06ec755df43c5f27d8c1f484f` | publish effects, `Published.toml` |
| `upgrade_kit` v2 | `0x2ee090ff4b2bf69e166b9724252df163cd39d85bbff3fb09dc3a3d0a5b1cc491` | upgrade effects; `pnpm verify` finds `stamp::age_ms` in it |
| UpgradeCap | `0xd226d76811a75d4d66f2b45f8f9cf6b56c5e1e6f993a06edcf1ddceb4f051799` | `pnpm verify` reads `version: 2`, `package: <v2>` |
| `names::Registry` (shared) | `0xe104676e3b248992791ba2b960d129f36e1de6539471ab9f718560500016cebc` | created by `init` in the publish |
| `whats_new` on testnet | `0xe737d7d7be862110d1c480e0ae21ef419be40ba380e38328b8cc2acb1c0b24e0` | publish effects, `Published.toml` |
| `whats_new` position | `0x47db6eaa586a50d5533430fd89da0f96afc994424747e5cad2f51da9870ffd4a` | GraphQL: `PositionV1` at version 1, `PositionV2` at version 2 (`pnpm verify`) |

## Code map

- `src/lib/networks.ts`: the three networks and their GraphQL endpoints
- `src/lib/protocol.ts`: configs (current and by version), upgrade history from epochs, diffs between versions and between networks
- `src/lib/charge.ts`: the publish charge, the suggested budget and the verdict, from live rates
- `src/lib/inspect.ts`: split a real transaction's computation_cost into the charge and the rest
- `src/lib/notes.ts`: what each key means, with its pull request
- `src/lib/snapshot.ts`: the snapshot file and the markdown report
- `src/components/`: the network cards and feature table, upgrades, calculator and checker, side-by-side table
- `scripts/watch.ts`, `scripts/verify.ts`, `scripts/e2e.ts`: the CLI and the checks above
- `move/upgrade_kit/`: the package, its tests and `Published.toml`
- `move/whats_new/`: an object that changes type at the same id, with its tests and testnet runs
- `teaching/`: the deck generator, speaker notes and renderer
