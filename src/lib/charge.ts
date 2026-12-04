// The publish and upgrade charge (MystenLabs/sui#28637, protocol version 143 and later).
// Each Publish or Upgrade command in a PTB pays fixed + per_module x modules + per_dependency x
// dependencies, in MIST, whatever the gas price. It is taken before the first command runs and is
// reported inside computation_cost. Every rate is read from the live config, never hard-coded.
//
// Measured on testnet, 4 Dec 2026 (upgrade_kit, 2 modules, dependencies 0x1 and 0x2):
//   publish EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj   computation_cost 1,041,000,000 = charge 1,040,000,000 + 1,000,000
//   upgrade HAYUGs7dCio9VUi9d9KwWXWpb9DsVAbimNyF2mF5DoRa   computation_cost 1,041,000,000, the same charge
//   the package object's storage: 15,732,000 MIST = (1,515 module bytes + 555) x 100 x 76
import type { Config } from './protocol.ts';

export type Rates = {
	enabled: boolean;
	fixed: bigint;
	perModule: bigint;
	perDependency: bigint;
	maxCommandsPerPtb: number;
	maxModules: number;
	/** storage_gas_price x obj_data_cost_refundable: MIST of storage per byte stored. */
	storagePerByte: bigint;
};

export type RatesResult = { ok: true; rates: Rates } | { ok: false; reason: string };

const int = (params: Config['params'], key: string): bigint | null => {
	const v = params[key];
	return v != null && /^\d+$/.test(v) ? BigInt(v) : null;
};

/** Fails closed: a missing or malformed key gives a reason, never a default. */
export function ratesFrom(config: Pick<Config, 'flags' | 'params'>): RatesResult {
	const enabled = config.flags.package_publish_charge === true;
	const fixed = int(config.params, 'package_publish_charge_fixed');
	const perModule = int(config.params, 'package_publish_charge_per_module');
	const perDependency = int(config.params, 'package_publish_charge_per_dependency');
	const maxPtb = int(config.params, 'max_publish_or_upgrade_per_ptb');
	const maxModules = int(config.params, 'max_modules_in_publish');
	const price = int(config.params, 'storage_gas_price');
	const unitsPerByte = int(config.params, 'obj_data_cost_refundable');
	if (enabled && (fixed === null || perModule === null || perDependency === null)) {
		return { ok: false, reason: 'The publish charge is on, but its rates are missing from the config' };
	}
	if (maxPtb === null || maxModules === null || price === null || unitsPerByte === null) {
		return { ok: false, reason: 'The config is missing a publish limit or the storage price' };
	}
	return {
		ok: true,
		rates: {
			enabled,
			fixed: fixed ?? 0n,
			perModule: perModule ?? 0n,
			perDependency: perDependency ?? 0n,
			maxCommandsPerPtb: Number(maxPtb),
			maxModules: Number(maxModules),
			storagePerByte: price * unitsPerByte,
		},
	};
}

export type Command = { modules: number; dependencies: number };

/** The charge for one Publish or Upgrade command. Zero on a network where the charge is off. */
export function chargeFor(r: Rates, c: Command): bigint {
	if (!r.enabled) return 0n;
	return r.fixed + r.perModule * BigInt(c.modules) + r.perDependency * BigInt(c.dependencies);
}

/** A PTB pays the charge once per Publish or Upgrade command. */
export const chargeForPtb = (r: Rates, commands: Command[]) => commands.reduce((sum, c) => sum + chargeFor(r, c), 0n);

/** Bytes a package object stores beyond its modules (ids, linkage, type origins), rounded up from the 555 measured. */
export const PACKAGE_OVERHEAD_BYTES = 600;
/** Ordinary computation for a small publish was 1,000,000 MIST; ten times that leaves room. */
export const COMPUTATION_ALLOWANCE = 10_000_000n;
/** UpgradeCap plus a few small objects from init: measured 2,926,000 MIST for two. */
export const OBJECTS_ALLOWANCE = 5_000_000n;

export type Budget = { charge: bigint; storage: bigint; computation: bigint; total: bigint };

/** A budget that covers the charge, storage for the modules, and an allowance for computation and init objects. */
export function suggestedBudget(r: Rates, commands: Command[], moduleBytes: number): Budget {
	const charge = chargeForPtb(r, commands);
	const storage = (BigInt(Math.max(0, Math.ceil(moduleBytes))) + BigInt(PACKAGE_OVERHEAD_BYTES * commands.length)) * r.storagePerByte + OBJECTS_ALLOWANCE * BigInt(commands.length);
	const computation = COMPUTATION_ALLOWANCE;
	const raw = charge + storage + computation;
	const step = 10_000_000n; // round up to 0.01 SUI
	return { charge, storage, computation, total: ((raw + step - 1n) / step) * step };
}

export type Verdict = 'loses' | 'tight' | 'ok';

/** Below the charge the transaction signs, runs out of gas and loses the whole budget. */
export function verdict(budget: bigint, b: Budget): Verdict {
	if (budget < b.charge) return 'loses';
	if (budget < b.total) return 'tight';
	return 'ok';
}

const MIST = 1_000_000_000n;

export function formatSui(mist: bigint): string {
	const neg = mist < 0n;
	const v = neg ? -mist : mist;
	const whole = v / MIST;
	const frac = (v % MIST).toString().padStart(9, '0').replace(/0+$/, '');
	return `${neg ? '-' : ''}${whole.toLocaleString('en-US')}${frac ? '.' + frac : ''} SUI`;
}

/** "0.5", "1", "1.04" -> MIST. Anything else (empty, negative, more than 9 decimals) -> null. */
export function parseSui(text: string): bigint | null {
	const t = text.trim();
	const m = t.match(/^(\d+)(?:\.(\d{1,9}))?$/);
	if (!m) return null;
	return BigInt(m[1]) * MIST + BigInt((m[2] ?? '').padEnd(9, '0'));
}
