# whats_new

Three changes from protocol 140 to 142, in one small package. Mainnet ran protocol 135 on 4 September 2026 and none of this was possible on it.

| Change | Protocol, mainnet date | Where in `position.move` |
|---|---|---|
| The ID leak verifier is off (MystenLabs/sui#28265, SIP 73): a module can repack an object's `UID` into another of its types | 140, 6 Nov 2026 | `migrate`: `PositionV1` becomes `PositionV2` at the same ID |
| `clock::borrow()` reads the time without a Clock input (MystenLabs/sui#28241) | 142, 20 Nov 2026 | `migrate` records `migrated_ms` |
| Native bulk vector operations (MystenLabs/sui#27829) | 140, 6 Nov 2026 | `record_fill` keeps the last 8 fills with `keep_range` |

```sh
sui move test --path /Users/emmanuelosadebe/Documents/SUI-HUB-CLASSES/next-week-dec-2026/day2-protocol-watch/move/whats_new
```

## On testnet, 9 December 2026

Published with Sui CLI 1.85.1, testnet on protocol 144.

| Step | Digest | What it shows |
|---|---|---|
| Publish | `BK6X6BuGofhqYYyLg8CTdgkGiFgpAzhALZwAgdKz7vML` | The verifier accepts `migrate`. computation_cost 1.031 SUI: the 1.03 SUI publish charge plus 0.001 |
| `open(500)` | `FpkCqMT6kvp8geLUy9rekVD5WBWEf6D9id3Lij35gMP1` | `0x47db6eaa586a50d5533430fd89da0f96afc994424747e5cad2f51da9870ffd4a`, version 1, `PositionV1` |
| `migrate`, then `record_fill(250)` | `F5L2DsDjdndX2DvQTxNT81cPWfgBTiWMisuS3nSEBDGh` | The same ID, version 2, `PositionV2`. Storage rebate 1,390,661 MIST, non-refundable fee 139 MIST: the 0.01% rule from protocol 138 |

- Package: `0xe737d7d7be862110d1c480e0ae21ef419be40ba380e38328b8cc2acb1c0b24e0`
- UpgradeCap: `0x87dd2c2323985b88081e4a53d8baefad2275d70cd2a163e20389247ac2fcecf5`

Sui GraphQL reads version 1 as `PositionV1` and version 2 as `PositionV2`. The CLI's `--json` output for the migration lists version 2 as `PositionV1`. SIP 73 warned about this: tools that assume an object ID keeps its type now show the wrong type.

## A reference passed between PTB commands (protocol 140)

Before 140, a PTB could not call a Move function that returns a reference. Now it can, and later commands can use that reference: up to 64 live, 16 returned per command and 256 per transaction.

```sh
sui client ptb \
  --move-call 0x2::coin::balance_mut "<0x2::sui::SUI>" gas --assign bal \
  --move-call 0x2::balance::split "<0x2::sui::SUI>" bal 1000 --assign part \
  --move-call 0x2::coin::from_balance "<0x2::sui::SUI>" part --assign c \
  --transfer-objects "[c]" @<your address> \
  --gas-budget 10000000 --dry-run
```

`coin::balance_mut` returns `&mut Balance<SUI>` and `balance::split` takes it as `Result 0`. On testnet it ran as `HZm7VxTC7odV228oVTDLwTqmyyKwQCJpLHBQBKQ8WH11`.
