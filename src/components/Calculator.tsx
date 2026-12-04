import { useState } from 'react';
import { NETWORKS, explorerTx, type NetworkName } from '../lib/networks';
import type { Config } from '../lib/protocol';
import { formatSui, parseSui, ratesFrom, suggestedBudget, verdict } from '../lib/charge';
import { inspect, type Inspection } from '../lib/inspect';

const clampInt = (s: string, lo: number, hi: number) => {
	const n = Number(s);
	return Number.isInteger(n) && n >= lo && n <= hi ? n : null;
};

export function Calculator({ configs }: { configs: Record<NetworkName, Config> }) {
	const [network, setNetwork] = useState<NetworkName>('mainnet');
	const [modules, setModules] = useState('2');
	const [deps, setDeps] = useState('2');
	const [commands, setCommands] = useState('1');
	const [bytes, setBytes] = useState('1515');
	const [budgetText, setBudgetText] = useState('0.5');

	const rates = ratesFrom(configs[network]);
	if (!rates.ok) return <p className="warn">{network}: {rates.reason}</p>;
	const r = rates.rates;
	const m = clampInt(modules, 1, r.maxModules);
	const d = clampInt(deps, 0, 1000);
	const c = clampInt(commands, 1, r.maxCommandsPerPtb);
	const b = clampInt(bytes, 0, 100_000_000);
	const budget = parseSui(budgetText);
	const valid = m !== null && d !== null && c !== null && b !== null;
	const result = valid ? suggestedBudget(r, Array.from({ length: c }, () => ({ modules: m, dependencies: d })), b) : null;
	const v = result && budget !== null ? verdict(budget, result) : null;

	return (
		<div className="calc">
			<div className="calc-form">
				<label>
					<span>Network (rates read live)</span>
					<select className="input" value={network} onChange={(e) => setNetwork(e.target.value as NetworkName)}>
						{NETWORKS.map((n) => <option key={n} value={n}>{n} (protocol {configs[n].version})</option>)}
					</select>
				</label>
				<label>
					<span>Modules in the package (1 to {r.maxModules})</span>
					<input className="input" inputMode="numeric" value={modules} onChange={(e) => setModules(e.target.value)} data-testid="modules" />
				</label>
				<label>
					<span>Dependencies in the Publish command</span>
					<input className="input" inputMode="numeric" value={deps} onChange={(e) => setDeps(e.target.value)} data-testid="deps" />
					<small className="hint">A package that only uses std and sui has 2 (0x1 and 0x2). A dry run lists them all.</small>
				</label>
				<label>
					<span>Publish or Upgrade commands in the PTB (1 to {r.maxCommandsPerPtb})</span>
					<input className="input" inputMode="numeric" value={commands} onChange={(e) => setCommands(e.target.value)} data-testid="commands" />
				</label>
				<label>
					<span>Module bytes (sum of build/&lt;pkg&gt;/bytecode_modules/*.mv)</span>
					<input className="input" inputMode="numeric" value={bytes} onChange={(e) => setBytes(e.target.value)} data-testid="bytes" />
				</label>
				<label>
					<span>The gas budget your deploy script sets, in SUI</span>
					<input className="input" inputMode="decimal" value={budgetText} onChange={(e) => setBudgetText(e.target.value)} data-testid="budget" />
				</label>
			</div>
			<div className="calc-out">
				{!valid ? <p className="warn">Enter whole numbers in range.</p> : null}
				{result ? (
					<>
						<div className="eyebrow">The charge</div>
						<div className="big mono" data-testid="charge">{formatSui(result.charge)}</div>
						<p className="hint">
							{r.enabled
								? `${c} × (${formatSui(r.fixed)} + ${m} × ${formatSui(r.perModule)} + ${d} × ${formatSui(r.perDependency)}), taken before the first command runs and shown inside computation_cost.`
								: `The charge is off on ${network}.`}
						</p>
						<div className="rows">
							<div><span>Storage for the package, estimated</span><span className="mono">{formatSui(result.storage)}</span></div>
							<div><span>Computation allowance</span><span className="mono">{formatSui(result.computation)}</span></div>
							<div className="total"><span>Suggested budget</span><span className="mono" data-testid="suggested">{formatSui(result.total)}</span></div>
						</div>
						{budget === null ? (
							<p className="warn">The budget must be a number of SUI, like 0.5 or 1.2.</p>
						) : v === 'loses' ? (
							<div className="verdict bad" data-testid="verdict">
								{formatSui(budget)} is below the charge. The transaction signs, runs out of gas before the first command, fails with InsufficientGas and you lose all {formatSui(budget)}.
							</div>
						) : v === 'tight' ? (
							<div className="verdict warnbox" data-testid="verdict">
								{formatSui(budget)} covers the charge but not the estimate. If storage or computation runs past it, the transaction fails and the whole budget is still spent.
							</div>
						) : (
							<div className="verdict good" data-testid="verdict">{formatSui(budget)} covers the charge and the estimate. Unused budget is not charged.</div>
						)}
					</>
				) : null}
			</div>
		</div>
	);
}

const EXAMPLES: { label: string; digest: string }[] = [
	{ label: 'publish, 1.2 SUI budget', digest: 'EHfTHBHp3jSLUDdnTRAsTmKNZF75oiFDsuqYFt7WxjFj' },
	{ label: 'publish, 0.5 SUI budget', digest: 'EQjURyCBpZXjTQ8hfxqayNwbwgyZ73dQPCjfkiY4XrhJ' },
	{ label: 'abort before the publish', digest: 'ERF7B94a5fw6Nq49BbvpGjH9vU9pCxYoLijoZB6oDYSZ' },
	{ label: 'upgrade', digest: 'HAYUGs7dCio9VUi9d9KwWXWpb9DsVAbimNyF2mF5DoRa' },
];

export function Inspector() {
	const [network, setNetwork] = useState<NetworkName>('testnet');
	const [digest, setDigest] = useState(EXAMPLES[0].digest);
	const [state, setState] = useState<{ busy: boolean; result?: Inspection; error?: string }>({ busy: false });

	const run = async (n = network, dg = digest) => {
		setState({ busy: true });
		try {
			setState({ busy: false, result: await inspect(n, dg) });
		} catch (e) {
			setState({ busy: false, error: (e as Error).message });
		}
	};
	const x = state.result;
	return (
		<div className="inspector">
			<div className="toolbar wrap">
				<select className="input narrow" value={network} onChange={(e) => setNetwork(e.target.value as NetworkName)} aria-label="Network">
					{NETWORKS.map((n) => <option key={n} value={n}>{n}</option>)}
				</select>
				<input className="input grow mono" value={digest} onChange={(e) => setDigest(e.target.value)} aria-label="Transaction digest" data-testid="digest" />
				<button className="btn" onClick={() => run()} disabled={state.busy} data-testid="inspect">{state.busy ? 'Reading...' : 'Check'}</button>
			</div>
			<div className="examples">
				<span className="hint">Our testnet runs, 4 Dec:</span>
				{EXAMPLES.map((e) => (
					<button key={e.digest} className="link" onClick={() => { setNetwork('testnet'); setDigest(e.digest); run('testnet', e.digest); }}>{e.label}</button>
				))}
			</div>
			{state.error ? <p className="warn">{state.error}</p> : null}
			{x ? (
				<div className="card inner" data-testid="inspection">
					<div className="toolbar wrap">
						<span className={x.status === 'SUCCESS' ? 'chip on' : 'chip bad'}>{x.status === 'SUCCESS' ? 'success' : 'failed'}</span>
						<span className="hint">protocol {x.protocolVersion}, charge {x.chargeOn ? 'on' : 'off'}</span>
						<a href={explorerTx(x.network, x.digest)} target="_blank" rel="noreferrer">explorer</a>
					</div>
					{x.error ? <p className="hint">{x.error}</p> : null}
					<div className="rows">
						<div><span>Publish and Upgrade commands</span><span className="mono">{x.commands.length ? x.commands.map((c) => `${c.type} (${c.modules} modules, ${c.dependencies} deps)`).join(', ') : 'none'}</span></div>
						<div><span>Gas budget</span><span className="mono">{x.gasBudget !== null ? formatSui(x.gasBudget) : 'unknown'}</span></div>
						<div><span>computation_cost</span><span className="mono" data-testid="computation">{formatSui(x.computationCost)}</span></div>
						<div><span>of which the charge</span><span className="mono" data-testid="inspected-charge">{formatSui(x.charge)}</span></div>
						<div>
							<span>ordinary computation</span>
							<span className="mono">{x.ordinaryComputation >= 0n ? formatSui(x.ordinaryComputation) : 'none: the budget ran out before the first command'}</span>
						</div>
						<div><span>storage cost, rebate</span><span className="mono">{formatSui(x.storageCost)}, {formatSui(x.storageRebate)}</span></div>
					</div>
					{x.ordinaryComputation < 0n && x.gasBudget !== null ? (
						<div className="verdict bad">The budget ({formatSui(x.gasBudget)}) was below the charge ({formatSui(x.charge)}). The whole budget was spent and nothing ran.</div>
					) : x.status !== 'SUCCESS' && x.commands.length ? (
						<div className="verdict warnbox">The transaction failed and the charge was still paid in full.</div>
					) : null}
				</div>
			) : null}
		</div>
	);
}
