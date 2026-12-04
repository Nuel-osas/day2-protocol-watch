#[test_only]
module upgrade_kit::stamp_tests;

use sui::test_scenario;
use upgrade_kit::stamp;

const AT_MS: u64 = 1_764_806_400_000;

#[test]
fun stamp_reads_the_borrowed_clock() {
    // The scenario sets the time that clock::borrow() returns. No Clock object is passed anywhere.
    let builder = test_scenario::ctx_builder_from_sender(@0xA).set_clock_timestamp(AT_MS);
    let mut scenario = test_scenario::begin_with_context(builder);
    let s = stamp::new(b"release 1.2.0", scenario.ctx());
    assert!(s.at_ms() == AT_MS);
    s.destroy();
    scenario.end();
}

#[test, expected_failure(abort_code = stamp::EAlwaysAborts)]
fun fail_always_aborts() {
    stamp::fail();
}
