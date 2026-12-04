#[test_only]
module upgrade_kit::names_tests;

use upgrade_kit::names;

#[test]
fun claim_release_claim_again() {
    let ctx = &mut tx_context::dummy();
    let mut registry = names::new_for_testing(ctx);
    let first = registry.claim(b"ruru".to_string());
    let addr = object::id_address(&first);
    assert!(addr == registry.address_of(b"ruru".to_string()));
    assert!(registry.is_taken(b"ruru".to_string()));

    registry.release(first);
    assert!(!registry.is_taken(b"ruru".to_string()));

    // Same name, same address, claimed again.
    let second = registry.claim(b"ruru".to_string());
    assert!(object::id_address(&second) == addr);
    registry.release(second);
    registry.destroy_for_testing();
}

#[test, expected_failure(abort_code = names::ENameTaken)]
fun claim_twice_aborts() {
    let ctx = &mut tx_context::dummy();
    let mut registry = names::new_for_testing(ctx);
    let _a = registry.claim(b"ruru".to_string());
    let _b = registry.claim(b"ruru".to_string());
    abort
}
