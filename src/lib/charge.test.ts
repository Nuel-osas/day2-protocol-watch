import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chargeFor, chargeForPtb, formatSui, parseSui, ratesFrom, suggestedBudget, verdict, type Rates } from './charge.ts';

// The live testnet and mainnet values on 4 Dec 2026.
const config = {
	flags: { package_publish_charge: true },
	params: {
		package_publish_charge_fixed: '1000000000',
		package_publish_charge_per_module: '10000000',
		package_publish_charge_per_dependency: '10000000',
		max_publish_or_upgrade_per_ptb: '5',
		max_modules_in_publish: '64',
		storage_gas_price: '76',
		obj_data_cost_refundable: '100',
	},
};
const rates = (() => {
	const r = ratesFrom(config);
	assert.ok(r.ok);
	return r.rates;
})();

test('matches the real testnet publish and upgrade: 2 modules, 2 dependencies = 1.04 SUI', () => {
	// EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj and HAYUGs7dCio9VUi9d9KwWXWpb9DsVAbimNyF2mF5DoRa:
	// computation_cost 1,041,000,000 = this charge + 1,000,000 of ordinary computation.
	assert.equal(chargeFor(rates, { modules: 2, dependencies: 2 }), 1_040_000_000n);
});

test('matches the PR: one module on std and sui = 1.03 SUI', () => {
	assert.equal(chargeFor(rates, { modules: 1, dependencies: 2 }), 1_030_000_000n);
});

test('a PTB pays once per Publish or Upgrade command', () => {
	assert.equal(chargeForPtb(rates, [{ modules: 1, dependencies: 2 }, { modules: 3, dependencies: 2 }]), 1_030_000_000n + 1_050_000_000n);
});

test('zero where the charge is off', () => {
	const off: Rates = { ...rates, enabled: false };
	assert.equal(chargeFor(off, { modules: 10, dependencies: 5 }), 0n);
});

test('fails closed when a rate is missing', () => {
	const r = ratesFrom({ flags: { package_publish_charge: true }, params: { ...config.params, package_publish_charge_per_module: null } });
	assert.equal(r.ok, false);
});

test('budget verdicts: below the charge loses everything', () => {
	const b = suggestedBudget(rates, [{ modules: 2, dependencies: 2 }], 1515);
	assert.equal(b.charge, 1_040_000_000n);
	// The real run: 0.5 SUI signed and lost (EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ).
	assert.equal(verdict(500_000_000n, b), 'loses');
	// The real run that worked used 1.2 SUI; its total gas was 1.0597 SUI.
	assert.equal(verdict(1_200_000_000n, b), 'ok');
	assert.ok(b.total >= 1_059_658_000n, 'the suggestion covers the real total gas');
	assert.equal(b.total % 10_000_000n, 0n);
});

test('storage estimate is close to the measured package object', () => {
	// The package object of upgrade_kit v1 stores 15,732,000 MIST; the estimate must not be below it.
	const b = suggestedBudget(rates, [{ modules: 2, dependencies: 2 }], 1515);
	const packageOnly = b.storage - 5_000_000n;
	assert.ok(packageOnly >= 15_732_000n && packageOnly < 15_732_000n * 11n / 10n);
});

test('SUI parsing and formatting stay in MIST', () => {
	assert.equal(parseSui('1.04'), 1_040_000_000n);
	assert.equal(parseSui('0.5'), 500_000_000n);
	assert.equal(parseSui('-1'), null);
	assert.equal(parseSui('1.0000000001'), null);
	assert.equal(parseSui(''), null);
	assert.equal(formatSui(1_041_000_000n), '1.041 SUI');
	assert.equal(formatSui(1_000_000_000n), '1 SUI');
});
