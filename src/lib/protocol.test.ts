import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compareNetworks, diff } from './protocol.ts';

test('classifies flag and parameter changes, newest keys included', () => {
	const before = { flags: { a: false, b: true, gone: true }, params: { x: '1', y: null, z: '5' } };
	const after = { flags: { a: true, b: false, fresh: false, freshOn: true }, params: { x: '2', y: '3', z: null, w: null } };
	const byKey = Object.fromEntries(diff(before, after).map((c) => [c.key, c.type]));
	assert.deepEqual(byKey, {
		a: 'on', b: 'off', fresh: 'introduced', freshOn: 'on', gone: 'removed',
		x: 'changed', y: 'set', z: 'unset', w: 'introduced',
	});
});

test('no changes, no output', () => {
	const c = { flags: { a: true }, params: { x: '1' } };
	assert.deepEqual(diff(c, structuredClone(c)), []);
});

test('mainnet 142 -> 144 switches the publish charge on (real values, 4 Dec 2026)', () => {
	const v142 = { flags: { package_publish_charge: false }, params: { package_publish_charge_fixed: null } };
	const v144 = { flags: { package_publish_charge: true }, params: { package_publish_charge_fixed: '1000000000' } };
	const d = diff(v142, v144);
	assert.deepEqual(d.map((c) => [c.key, c.type]), [['package_publish_charge', 'on'], ['package_publish_charge_fixed', 'set']]);
});

test('compareNetworks lists only keys that differ, absent keys included', () => {
	const rows = compareNetworks({
		mainnet: { flags: { mldsa65_auth: false, same: true }, params: {} },
		testnet: { flags: { mldsa65_auth: true, same: true }, params: {} },
		devnet: { flags: { mldsa65_auth: true, same: true, create_freeze_list: true }, params: {} },
	});
	assert.deepEqual(rows.map((r) => r.key), ['create_freeze_list', 'mldsa65_auth']);
	assert.equal(rows[0].values.mainnet, undefined);
});
