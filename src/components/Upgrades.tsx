import { useEffect, useState } from 'react';
import { NETWORKS, type NetworkName } from '../lib/networks';
import { CHANGE_ORDER, diff, fetchConfig, type Change, type ChangeType, type VersionStart } from '../lib/protocol';
import { day } from '../lib/format';
import { Chip, KeyName } from './Key';

const HEADINGS: Record<ChangeType, string> = {
	on: 'Switched on',
	off: 'Switched off',
	set: 'New values',
	changed: 'Changed values',
	unset: 'Values removed',
	removed: 'Keys removed',
	introduced: 'New keys, not switched on yet',
};

type Step = { from: VersionStart; to: VersionStart };
type Loaded = { key: string; changes: Change[] } | { key: string; error: string };

export function Upgrades({ histories }: { histories: Partial<Record<NetworkName, VersionStart[] | Error>> }) {
	const [network, setNetwork] = useState<NetworkName>('mainnet');
	const h = histories[network];
	const steps: Step[] = Array.isArray(h) ? h.slice(1).map((to, i) => ({ from: h[i], to })).reverse() : [];
	const [picked, setPicked] = useState<number>(0);
	const step = steps[Math.min(picked, Math.max(0, steps.length - 1))];
	const stepKey = step ? `${network}:${step.from.version}:${step.to.version}` : '';
	const [loaded, setLoaded] = useState<Loaded | null>(null);

	useEffect(() => {
		if (!step) return;
		let live = true;
		setLoaded(null);
		Promise.all([fetchConfig(network, step.from.version), fetchConfig(network, step.to.version)])
			.then(([a, b]) => {
				if (!live) return;
				if (!a || !b) setLoaded({ key: stepKey, error: `${network} GraphQL has no config for protocol ${!a ? step.from.version : step.to.version}` });
				else setLoaded({ key: stepKey, changes: diff(a, b) });
			})
			.catch((e: Error) => live && setLoaded({ key: stepKey, error: e.message }));
		return () => {
			live = false;
		};
	}, [stepKey]);

	return (
		<div>
			<div className="tabs" role="tablist">
				{NETWORKS.map((n) => (
					<button key={n} role="tab" aria-selected={n === network} className={n === network ? 'tab active' : 'tab'} onClick={() => { setNetwork(n); setPicked(0); }}>
						{n}
					</button>
				))}
			</div>
			{h instanceof Error ? <p className="warn">Could not read {network}'s epochs: {h.message}</p> : null}
			{!h ? <p className="hint">Reading {network}'s epochs...</p> : null}
			{Array.isArray(h) && steps.length === 0 ? (
				<p className="hint">{network} has run only protocol {h[0]?.version} in the epochs GraphQL serves (it restarted on {h[0] ? day(h[0].startedAt) : '?'}), so there is no earlier version to compare with. Compare it with the other networks above.</p>
			) : null}
			{steps.length ? (
				<div className="upgrades">
					<ol className="steps-list">
						{steps.map((s, i) => (
							<li key={s.to.version}>
								<button className={i === picked ? 'step active' : 'step'} onClick={() => setPicked(i)} data-testid={`step-${network}-${s.to.version}`}>
									<span className="mono">{s.from.version} → {s.to.version}</span>
									<span className="hint">{day(s.to.startedAt)}</span>
								</button>
							</li>
						))}
					</ol>
					<div className="changes" data-testid="changes">
						{step ? (
							<p className="hint">
								{network} moved from protocol {step.from.version} to {step.to.version} at epoch {step.to.epoch}, {day(step.to.startedAt)}.
								{step.to.version - step.from.version > 1 ? ` It skipped ${step.to.version - step.from.version - 1 === 1 ? `version ${step.from.version + 1}` : `versions ${step.from.version + 1} to ${step.to.version - 1}`}, so this shows both upgrades at once.` : ''}
							</p>
						) : null}
						{!loaded || loaded.key !== stepKey ? <p className="hint">Reading both configs...</p> : 'error' in loaded ? <p className="warn">{loaded.error}</p> : <ChangeList changes={loaded.changes} />}
					</div>
				</div>
			) : null}
		</div>
	);
}

function ChangeList({ changes }: { changes: Change[] }) {
	if (!changes.length) return <p className="hint">No flag or parameter changed between these versions.</p>;
	return (
		<>
			{CHANGE_ORDER.map((t) => {
				const group = changes.filter((c) => c.type === t);
				if (!group.length) return null;
				return (
					<div key={t} className="change-group">
						<div className="eyebrow muted">{HEADINGS[t]} ({group.length})</div>
						{group.map((c) => (
							<div className="change" key={c.kind + c.key} data-key={c.key}>
								<KeyName k={c.key} />
								<div className="change-values">
									<Chip v={c.before} />
									<span className="arrow">→</span>
									<Chip v={c.after} />
								</div>
							</div>
						))}
					</div>
				);
			})}
		</>
	);
}
