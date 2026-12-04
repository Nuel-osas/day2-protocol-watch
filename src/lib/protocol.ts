// Protocol configs from Sui GraphQL: the current one, any version a network has run, the history
// of upgrades from its epochs, and the differences between versions and between networks.
//
// What the API gives (checked on all three networks, 4 Dec 2026):
// - protocolConfigs(version: N) answers for the versions that network actually ran. For a version
//   it skipped (mainnet went from 142 straight to 144) or never ran (devnet restarted at 145 on
//   30 Nov), it answers with empty lists. fetchConfig turns that into null.
// - A config only lists the keys the serving node's binary knows. A key missing from an older
//   version is new in the newer one, not "false".
import { gql } from './graphql.ts';
import { NETWORKS, type NetworkName } from './networks.ts';

export type Config = {
	network: NetworkName;
	version: number;
	flags: Record<string, boolean>;
	/** Parameter values as GraphQL gives them: a decimal string, or null when unset at this version. */
	params: Record<string, string | null>;
};

type RawConfig = {
	protocolVersion: number;
	featureFlags: { key: string; value: boolean }[];
	configs: { key: string; value: string | null }[];
};

const FIELDS = 'protocolVersion featureFlags { key value } configs { key value }';

export async function fetchConfig(network: NetworkName, version?: number): Promise<Config | null> {
	const arg = version === undefined ? '' : `(version: ${Math.trunc(version)})`;
	const data = await gql<{ protocolConfigs: RawConfig | null }>(network, `{ protocolConfigs${arg} { ${FIELDS} } }`);
	const raw = data.protocolConfigs;
	if (!raw || (raw.featureFlags.length === 0 && raw.configs.length === 0)) return null;
	return {
		network,
		version: raw.protocolVersion,
		flags: Object.fromEntries(raw.featureFlags.map((f) => [f.key, f.value])),
		params: Object.fromEntries(raw.configs.map((c) => [c.key, c.value])),
	};
}

export async function fetchAll(): Promise<Record<NetworkName, Config>> {
	const configs = await Promise.all(NETWORKS.map((n) => fetchConfig(n)));
	const out = {} as Record<NetworkName, Config>;
	NETWORKS.forEach((n, i) => {
		const c = configs[i];
		if (!c) throw new Error(`${n} returned no current protocol config`);
		out[n] = c;
	});
	return out;
}

// === Upgrade history ===

export type VersionStart = {
	version: number;
	/** First epoch seen at this version. */
	epoch: number;
	startedAt: string;
	/** True when this is the oldest epoch we read, so the version may have started earlier. */
	truncated: boolean;
};

type EpochPage = {
	epochs: {
		pageInfo: { hasPreviousPage: boolean; startCursor: string | null };
		nodes: { epochId: number; startTimestamp: string; protocolConfigs: { protocolVersion: number } | null }[];
	};
};

/** Reads the last `pages` x 50 epochs and returns when each protocol version started, oldest first. */
export async function fetchHistory(network: NetworkName, pages = 3): Promise<VersionStart[]> {
	const epochs: { epochId: number; startTimestamp: string; version: number }[] = [];
	let before: string | null = null;
	let more = true;
	for (let i = 0; i < pages && more; i++) {
		const data: EpochPage = await gql<EpochPage>(
			network,
			`query ($before: String) { epochs(last: 50, before: $before) { pageInfo { hasPreviousPage startCursor } nodes { epochId startTimestamp protocolConfigs { protocolVersion } } } }`,
			{ before },
		);
		for (const e of data.epochs.nodes) {
			if (e.protocolConfigs) epochs.push({ epochId: e.epochId, startTimestamp: e.startTimestamp, version: e.protocolConfigs.protocolVersion });
		}
		more = data.epochs.pageInfo.hasPreviousPage;
		before = data.epochs.pageInfo.startCursor;
	}
	epochs.sort((a, b) => a.epochId - b.epochId);
	const out: VersionStart[] = [];
	for (const e of epochs) {
		if (out.length && out[out.length - 1].version === e.version) continue;
		out.push({ version: e.version, epoch: e.epochId, startedAt: e.startTimestamp, truncated: false });
	}
	if (out.length && more && out[0].epoch !== 0) out[0].truncated = true;
	return out;
}

// === Differences ===

export type Kind = 'flag' | 'param';
export type Value = boolean | string | null;

/**
 * on / off: a feature flag switched (a flag that is new and already on counts as on).
 * set: a parameter got a value. changed: a parameter's value changed. unset: it lost its value.
 * introduced: a new key that is still off or unset (code shipped, not switched on yet).
 * removed: a key the newer version no longer lists.
 */
export type ChangeType = 'on' | 'off' | 'set' | 'changed' | 'unset' | 'introduced' | 'removed';

export type Change = { kind: Kind; key: string; before: Value | undefined; after: Value | undefined; type: ChangeType };

export const CHANGE_ORDER: ChangeType[] = ['on', 'off', 'set', 'changed', 'unset', 'removed', 'introduced'];

function classify(kind: Kind, before: Value | undefined, after: Value | undefined): ChangeType | null {
	if (before === after) return null;
	if (after === undefined) return 'removed';
	if (kind === 'flag') {
		if (after === true) return 'on';
		return before === undefined ? 'introduced' : 'off';
	}
	if (after === null) return before === undefined ? 'introduced' : 'unset';
	return before === undefined || before === null ? 'set' : 'changed';
}

export function diff(a: Pick<Config, 'flags' | 'params'>, b: Pick<Config, 'flags' | 'params'>): Change[] {
	const out: Change[] = [];
	const add = (kind: Kind, x: Record<string, Value>, y: Record<string, Value>) => {
		for (const key of [...new Set([...Object.keys(x), ...Object.keys(y)])].sort()) {
			const before = key in x ? x[key] : undefined;
			const after = key in y ? y[key] : undefined;
			const type = classify(kind, before, after);
			if (type) out.push({ kind, key, before, after, type });
		}
	};
	add('flag', a.flags, b.flags);
	add('param', a.params, b.params);
	return out.sort((p, q) => CHANGE_ORDER.indexOf(p.type) - CHANGE_ORDER.indexOf(q.type) || p.key.localeCompare(q.key));
}

export type NetworkRow = { kind: Kind; key: string; values: Record<NetworkName, Value | undefined> };

/** Every key whose value is not the same on all three networks. */
export function compareNetworks(configs: Record<NetworkName, Pick<Config, 'flags' | 'params'>>): NetworkRow[] {
	const rows: NetworkRow[] = [];
	for (const kind of ['flag', 'param'] as Kind[]) {
		const pick = (n: NetworkName) => (kind === 'flag' ? configs[n].flags : configs[n].params) as Record<string, Value>;
		const keys = new Set(NETWORKS.flatMap((n) => Object.keys(pick(n))));
		for (const key of [...keys].sort()) {
			const values = Object.fromEntries(NETWORKS.map((n) => [n, key in pick(n) ? pick(n)[key] : undefined])) as NetworkRow['values'];
			const distinct = new Set(NETWORKS.map((n) => JSON.stringify(values[n] ?? '__absent__')));
			if (distinct.size > 1) rows.push({ kind, key, values });
		}
	}
	return rows;
}

export function show(v: Value | undefined): string {
	if (v === undefined) return 'not in this version';
	if (v === null) return 'unset';
	if (typeof v === 'boolean') return v ? 'on' : 'off';
	return v;
}
