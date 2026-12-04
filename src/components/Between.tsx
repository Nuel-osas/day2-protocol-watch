import { useMemo, useState } from 'react';
import { NETWORKS, type NetworkName } from '../lib/networks';
import { compareNetworks, type Config } from '../lib/protocol';
import { Chip, KeyName } from './Key';

/** Every flag and parameter that is not the same on mainnet, testnet and devnet. */
export function Between({ configs }: { configs: Record<NetworkName, Config> }) {
	const rows = useMemo(() => compareNetworks(configs), [configs]);
	const [q, setQ] = useState('');
	const shown = rows.filter((r) => r.key.toLowerCase().includes(q.trim().toLowerCase()));
	return (
		<div>
			<div className="toolbar">
				<span className="hint" data-testid="differ-count">{rows.length} keys differ ({rows.filter((r) => r.kind === 'flag').length} flags, {rows.filter((r) => r.kind === 'param').length} parameters)</span>
				<input className="input" placeholder="Filter keys" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Filter keys" />
			</div>
			<div className="table-wrap">
				<table className="matrix">
					<thead>
						<tr>
							<th>Key</th>
							<th>Kind</th>
							{NETWORKS.map((n) => <th key={n}>{n}</th>)}
						</tr>
					</thead>
					<tbody>
						{shown.map((r) => (
							<tr key={r.kind + r.key} data-key={r.key}>
								<td><KeyName k={r.key} withMeaning={false} /></td>
								<td className="hint">{r.kind}</td>
								{NETWORKS.map((n) => <td key={n} className="c"><Chip v={r.values[n]} /></td>)}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
