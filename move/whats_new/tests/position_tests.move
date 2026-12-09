#[test_only]
module whats_new::position_tests;

use std::unit_test::assert_eq;
use sui::test_scenario;
use whats_new::position;

const AT_MS: u64 = 1_765_238_400_000;

#[test]
fun migrate_keeps_the_id() {
    let builder = test_scenario::ctx_builder_from_sender(@0xA).set_clock_timestamp(AT_MS);
    let mut scenario = test_scenario::begin_with_context(builder);
    let v1 = position::open(500, scenario.ctx());
    let id = object::id(&v1);

    let v2 = v1.migrate();
    assert_eq!(object::id(&v2), id);
    assert_eq!(v2.amount(), 500);
    assert_eq!(v2.migrated_ms(), AT_MS);
    assert!(v2.fills().is_empty());

    v2.close();
    scenario.end();
}

#[test]
fun migrated_object_is_stored_at_the_same_id() {
    let mut scenario = test_scenario::begin(@0xA);
    let v1 = position::open(500, scenario.ctx());
    let id = object::id(&v1);
    transfer::public_transfer(v1, @0xA);

    scenario.next_tx(@0xA);
    let v1 = scenario.take_from_sender_by_id<position::PositionV1>(id);
    transfer::public_transfer(v1.migrate(), @0xA);

    scenario.next_tx(@0xA);
    assert!(!scenario.has_most_recent_for_sender<position::PositionV1>());
    let v2 = scenario.take_from_sender_by_id<position::PositionV2>(id);
    assert_eq!(v2.amount(), 500);
    v2.close();
    scenario.end();
}

#[test]
fun record_fill_keeps_the_last_max_fills() {
    let ctx = &mut tx_context::dummy();
    let mut v2 = position::open(1, ctx).migrate();
    let total = position::max_fills() + 2;
    total.do!(|i| v2.record_fill(i + 1));
    assert_eq!(*v2.fills(), vector[3, 4, 5, 6, 7, 8, 9, 10]);
    v2.close();
}

#[test]
fun record_fill_at_max_keeps_everything() {
    let ctx = &mut tx_context::dummy();
    let mut v2 = position::open(1, ctx).migrate();
    position::max_fills().do!(|i| v2.record_fill(i + 1));
    assert_eq!(v2.fills().length(), position::max_fills());
    assert_eq!(v2.fills()[0], 1);
    v2.close();
}

#[test, expected_failure(abort_code = position::EZeroAmount)]
fun open_zero_aborts() {
    let ctx = &mut tx_context::dummy();
    let _v1 = position::open(0, ctx);
    abort
}
