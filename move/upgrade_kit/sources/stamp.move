/// Reads the time with `sui::clock::borrow`, added in protocol version 141 (MystenLabs/sui#28241).
///
/// `borrow()` returns the same Clock, at the same timestamp, as one passed into the transaction,
/// without the Clock being a transaction input. A function that starts to need the time no longer
/// changes its signature, so callers and PTBs built against the old one keep working.
module upgrade_kit::stamp;

use sui::clock;
use sui::event::emit;

// === Structs ===

/// A record of when it was made, read from the network clock.
public struct Stamp has key, store {
    id: UID,
    note: vector<u8>,
    at_ms: u64,
}

// === Events ===

public struct Stamped has copy, drop {
    stamp_id: ID,
    at_ms: u64,
}

// === Errors ===

#[error(code = 1)]
const EAlwaysAborts: vector<u8> = b"This function always aborts, to show that a later Publish still pays its charge.";

// === Public Functions ===

/// No `&Clock` parameter: the time comes from `clock::borrow()`.
public fun new(note: vector<u8>, ctx: &mut TxContext): Stamp {
    let at_ms = clock::borrow().timestamp_ms();
    let stamp = Stamp { id: object::new(ctx), note, at_ms };
    emit(Stamped { stamp_id: stamp.id.to_inner(), at_ms });
    stamp
}

/// Aborts every time. Used before a Publish command in the same PTB: the transaction fails,
/// the package is never published, and the publish charge is still paid.
public fun fail() {
    abort EAlwaysAborts
}

public fun destroy(stamp: Stamp) {
    let Stamp { id, .. } = stamp;
    id.delete();
}

// === View Functions ===

public fun at_ms(self: &Stamp): u64 { self.at_ms }

public fun note(self: &Stamp): &vector<u8> { &self.note }

/// Added in version 2 of the package (a compatible upgrade). It needs the time, and still takes
/// no Clock: callers did not change when it was added.
public fun age_ms(self: &Stamp): u64 { clock::borrow().timestamp_ms() - self.at_ms }
