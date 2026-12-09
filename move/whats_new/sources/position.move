/// An object that changes its type and keeps its ID. Allowed since protocol 140 (mainnet,
/// 6 Nov 2026), when the ID leak verifier was switched off (MystenLabs/sui#28265, SIP 73).
///
/// Before 140, every object had to be packed with a fresh `UID` from `object::new`, so an ID kept
/// its type for life: moving users from `PositionV1` to `PositionV2` meant a new object at a new
/// ID. Now the module that defines a type can unpack it and pack the same `UID` into another of
/// its own types. Only this module can do that: no other package can unpack a `PositionV1`.
///
/// `PositionV2` also uses two other changes since September: it records when it was migrated with
/// `clock::borrow` (protocol 142, MystenLabs/sui#28241), and trims its fill history with the
/// native `vector::keep_range` (protocol 140, MystenLabs/sui#27829).
module whats_new::position;

use sui::clock;
use sui::event::emit;

// === Structs ===

public struct PositionV1 has key, store {
    id: UID,
    amount: u64,
}

public struct PositionV2 has key, store {
    id: UID,
    amount: u64,
    migrated_ms: u64,
    fills: vector<u64>,
}

// === Events ===

public struct Migrated has copy, drop {
    position_id: ID,
    amount: u64,
    migrated_ms: u64,
}

// === Constants ===

/// Fills kept per position. Older ones are dropped.
const MAX_FILLS: u64 = 8;

// === Errors ===

#[error(code = 1)]
const EZeroAmount: vector<u8> = b"A position needs a non-zero amount.";

// === Public Functions ===

public fun open(amount: u64, ctx: &mut TxContext): PositionV1 {
    assert!(amount > 0, EZeroAmount);
    PositionV1 { id: object::new(ctx), amount }
}

/// Same `UID` in, same ID out, new type. Before protocol 140 the bytecode verifier refused this
/// function at publish (an "ID leak"): `id` does not come from `object::new`.
public fun migrate(position: PositionV1): PositionV2 {
    let PositionV1 { id, amount } = position;
    let migrated_ms = clock::borrow().timestamp_ms();
    let v2 = PositionV2 { id, amount, migrated_ms, fills: vector[] };
    emit(Migrated { position_id: v2.id.to_inner(), amount, migrated_ms });
    v2
}

/// Keeps the last `MAX_FILLS` fills. One native call replaces a loop of `remove(0)`, each of
/// which shifted every element left.
public fun record_fill(position: &mut PositionV2, fill: u64) {
    position.fills.push_back(fill);
    let len = position.fills.length();
    if (len > MAX_FILLS) position.fills.keep_range(len - MAX_FILLS, len);
}

public fun close(position: PositionV2) {
    let PositionV2 { id, .. } = position;
    id.delete();
}

// === View Functions ===

public fun v1_amount(position: &PositionV1): u64 { position.amount }

public fun amount(position: &PositionV2): u64 { position.amount }

public fun migrated_ms(position: &PositionV2): u64 { position.migrated_ms }

public fun fills(position: &PositionV2): &vector<u64> { &position.fills }

public fun max_fills(): u64 { MAX_FILLS }
