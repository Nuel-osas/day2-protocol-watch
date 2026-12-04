// Check the charge on a real transaction: read its Publish and Upgrade commands, the rates of the
// protocol version its epoch ran, and its computation_cost, then split the cost into the charge
// and ordinary computation.
import { chargeFor, ratesFrom, type Command } from './charge.ts';
import { gql } from './graphql.ts';
import type { NetworkName } from './networks.ts';

type Cmd = { __typename: string; modules?: string[] | null; dependencies?: string[] | null };
type KV = { value: string | null } | null;
type Flag = { value: boolean } | null;
type Tx = {
	transaction: {
		digest: string;
		gasInput: { gasBudget: string; gasPrice: string } | null;
		kind: { __typename: string; commands?: { nodes: Cmd[] } } | null;
		effects: {
			status: string;
			timestamp: string | null;
			executionError: { message: string } | null;
			gasEffects: { gasSummary: { computationCost: string; storageCost: string; storageRebate: string } } | null;
			epoch: {
				epochId: number;
				protocolConfigs: {
					protocolVersion: number;
					charge: Flag;
					fixed: KV; perModule: KV; perDependency: KV; maxPtb: KV; maxModules: KV; storagePrice: KV; unitsPerByte: KV;
				};
			} | null;
		} | null;
	} | null;
};

const QUERY = `query ($digest: String!) {
	transaction(digest: $digest) {
		digest
		gasInput { gasBudget gasPrice }
		kind { __typename ... on ProgrammableTransaction { commands(first: 50) { nodes { __typename ... on PublishCommand { modules dependencies } ... on UpgradeCommand { modules dependencies } } } } }
		effects {
			status timestamp executionError { message }
			gasEffects { gasSummary { computationCost storageCost storageRebate } }
			epoch { epochId protocolConfigs {
				protocolVersion
				charge: featureFlag(key: "package_publish_charge") { value }
				fixed: config(key: "package_publish_charge_fixed") { value }
				perModule: config(key: "package_publish_charge_per_module") { value }
				perDependency: config(key: "package_publish_charge_per_dependency") { value }
				maxPtb: config(key: "max_publish_or_upgrade_per_ptb") { value }
				maxModules: config(key: "max_modules_in_publish") { value }
				storagePrice: config(key: "storage_gas_price") { value }
				unitsPerByte: config(key: "obj_data_cost_refundable") { value }
			} }
		}
	}
}`;

export type Inspection = {
	digest: string;
	network: NetworkName;
	status: string;
	error: string | null;
	timestamp: string | null;
	protocolVersion: number;
	chargeOn: boolean;
	commands: (Command & { type: 'Publish' | 'Upgrade' })[];
	charge: bigint;
	computationCost: bigint;
	ordinaryComputation: bigint;
	storageCost: bigint;
	storageRebate: bigint;
	gasBudget: bigint | null;
	gasPrice: bigint | null;
};

export async function inspect(network: NetworkName, digest: string): Promise<Inspection> {
	const d = digest.trim();
	if (!/^[1-9A-HJ-NP-Za-km-z]{43,44}$/.test(d)) throw new Error('That is not a transaction digest (base58, 43 or 44 characters)');
	const data = await gql<Tx>(network, QUERY, { digest: d });
	const t = data.transaction;
	if (!t) throw new Error(`No transaction ${d} on ${network}`);
	const e = t.effects;
	if (!e?.gasEffects || !e.epoch) throw new Error('The transaction has no effects yet; try again in a few seconds');
	const pc = e.epoch.protocolConfigs;
	const v = (x: KV) => x?.value ?? null;
	const rates = ratesFrom({
		flags: { package_publish_charge: pc.charge?.value === true },
		params: {
			package_publish_charge_fixed: v(pc.fixed),
			package_publish_charge_per_module: v(pc.perModule),
			package_publish_charge_per_dependency: v(pc.perDependency),
			max_publish_or_upgrade_per_ptb: v(pc.maxPtb),
			max_modules_in_publish: v(pc.maxModules),
			storage_gas_price: v(pc.storagePrice),
			obj_data_cost_refundable: v(pc.unitsPerByte),
		},
	});
	if (!rates.ok) throw new Error(rates.reason);
	const commands = (t.kind?.commands?.nodes ?? [])
		.filter((c) => c.__typename === 'PublishCommand' || c.__typename === 'UpgradeCommand')
		.map((c) => ({
			type: c.__typename === 'PublishCommand' ? ('Publish' as const) : ('Upgrade' as const),
			modules: c.modules?.length ?? 0,
			dependencies: c.dependencies?.length ?? 0,
		}));
	const charge = commands.reduce((s, c) => s + chargeFor(rates.rates, c), 0n);
	const computationCost = BigInt(e.gasEffects.gasSummary.computationCost);
	return {
		digest: t.digest,
		network,
		status: e.status,
		error: e.executionError?.message ?? null,
		timestamp: e.timestamp,
		protocolVersion: pc.protocolVersion,
		chargeOn: rates.rates.enabled,
		commands,
		charge,
		computationCost,
		ordinaryComputation: computationCost - charge,
		storageCost: BigInt(e.gasEffects.gasSummary.storageCost),
		storageRebate: BigInt(e.gasEffects.gasSummary.storageRebate),
		gasBudget: t.gasInput ? BigInt(t.gasInput.gasBudget) : null,
		gasPrice: t.gasInput ? BigInt(t.gasInput.gasPrice) : null,
	};
}
