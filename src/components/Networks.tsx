import { NETWORKS, type NetworkName } from '../lib/networks';
import type { Config, VersionStart } from '../lib/protocol';
import { NOTES, WATCHED } from '../lib/notes';
import { ago, day } from '../lib/format';
import { Chip, KeyName } from './Key';

type Histories = Partial<Record<NetworkName, VersionStart[] | Error>>;

export function NetworkCards({ configs, histories }: { configs: Record<NetworkName, Config>; histories: Histories }) {
	return (
		<div className="cards3">
			{NETWORKS.map((n) => {
				const h = histories[n];
				const list = Array.isArray(h) ? h : null;
				const current = list?.[list.length - 1];
				const previous = list && list.length > 1 ? list[list.length - 2] : null;
				const on = Object.values(configs[n].flags).filter(Boolean).length;
				return (
					<div className="card net-card" key={n} data-network={n}>
						<div className="eyebrow">{n}</div>
						<div className="big mono" data-testid={`version-${n}`}>{configs[n].version}</div>
						<div className="hint">protocol version</div>
						<div className="facts">
							{current && current.version === configs[n].version ? (
								<span>
									since {day(current.startedAt)} ({ago(current.startedAt)}), epoch {current.epoch}
									{current.truncated ? ' or earlier' : ''}
								</span>
							) : h instanceof Error ? (
								<span className="warn">history unknown: {h.message}</span>
							) : (
								<span className="hint">reading history...</span>
							)}
							{previous ? (
								<span>
									before that {previous.version}
									{previous.version !== configs[n].version - 1 ? ` (skipped ${range(previous.version + 1, configs[n].version - 1)})` : ''}
								</span>
							) : list && list.length === 1 && !list[0].truncated ? (
								<span>started at this version (network restarted)</span>
							) : null}
							<span>{on} feature flags on, {Object.keys(configs[n].params).length} parameters</span>
						</div>
					</div>
				);
			})}
		</div>
	);
}

const range = (a: number, b: number) => (a === b ? `${a}` : `${a} to ${b}`);

export function Watched({ configs }: { configs: Record<NetworkName, Config> }) {
	return (
		<div className="table-wrap">
			<table className="matrix">
				<thead>
					<tr>
						<th>Feature</th>
						{NETWORKS.map((n) => <th key={n}>{n}</th>)}
					</tr>
				</thead>
				<tbody>
					{WATCHED.map(({ key }) => (
						<tr key={key} data-key={key}>
							<td><KeyName k={key} /></td>
							{NETWORKS.map((n) => <td key={n} className="c"><Chip v={configs[n].flags[key]} /></td>)}
						</tr>
					))}
				</tbody>
			</table>
			<p className="hint small">
				"not in this version" means the network's software does not know the flag yet. Notes with a PR link come from that pull request or its release note ({Object.keys(NOTES).length} keys have notes).
			</p>
		</div>
	);
}
