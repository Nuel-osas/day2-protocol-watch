/// A name registry on derived objects, using `sui::derived_object::release` (MystenLabs/sui#28418).
///
/// Each name is an object at an address derived from the registry and the name, so anyone can find
/// it without an index. Before `release`, deleting a derived object left its address claimed
/// forever. `release` removes the claim, so the name can be taken again, and anything sent to the
/// old address (dynamic fields, objects, address balances) is reachable again when it is.
module upgrade_kit::names;

use std::string::String;
use sui::derived_object;
use sui::event::emit;

// === Structs ===

public struct Registry has key {
    id: UID,
}

/// One claimed name. Its address is `derived_object::derive_address(registry, NameKey(name))`.
public struct Name has key, store {
    id: UID,
    name: String,
}

public struct NameKey(String) has copy, drop, store;

// === Events ===

public struct NameClaimed has copy, drop {
    name_id: ID,
    name: String,
}

public struct NameReleased has copy, drop {
    name_id: ID,
    name: String,
}

// === Errors ===

#[error(code = 10)]
const ENameTaken: vector<u8> = b"This name is already claimed.";

fun init(ctx: &mut TxContext) {
    transfer::share_object(Registry { id: object::new(ctx) });
}

// === Public Functions ===

public fun claim(registry: &mut Registry, name: String): Name {
    assert!(!derived_object::exists(&registry.id, NameKey(name)), ENameTaken);
    let id = derived_object::claim(&mut registry.id, NameKey(name));
    emit(NameClaimed { name_id: id.to_inner(), name });
    Name { id, name }
}

/// Gives the name back. Its address can be claimed again.
public fun release(registry: &mut Registry, name: Name) {
    let Name { id, name } = name;
    emit(NameReleased { name_id: id.to_inner(), name });
    derived_object::release(&mut registry.id, id);
}

// === View Functions ===

public fun is_taken(registry: &Registry, name: String): bool {
    derived_object::exists(&registry.id, NameKey(name))
}

public fun address_of(registry: &Registry, name: String): address {
    derived_object::derive_address(registry.id.to_inner(), NameKey(name))
}

public fun name(self: &Name): &String { &self.name }

// === Test Only ===

#[test_only]
public fun new_for_testing(ctx: &mut TxContext): Registry {
    Registry { id: object::new(ctx) }
}

#[test_only]
public fun destroy_for_testing(registry: Registry) {
    let Registry { id } = registry;
    id.delete();
}
