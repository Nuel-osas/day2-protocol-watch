// The snapshot the CLI keeps in snapshots/protocol.json, and the markdown report of what changed.
// The snapshot holds only versions and values (no timestamps), so it changes only when a network does.
import { CHANGE_ORDER, compareNetworks, diff, show, type Change, type ChangeType, type Config } from './protocol.ts';
import { NETWORKS, type NetworkName } from './networks.ts';
import { NOTES, WATCHED, prUrl } from './notes.ts';

export type NetworkSnapshot = { version: number; flags: Record<string, boolean>; params: Record<string, string | null> };
export type Snapshot = { networks: Record<NetworkName, NetworkSnapshot> };

const sorted = <T,>(o: Record<string, T>) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));

export function toSnapshot(configs: Record<NetworkName, Config>): Snapshot {
	const networks = {} as Snapshot['networks'];
	for (const n of NETWORKS) networks[n] = { version: configs[n].version, flags: sorted(configs[n].flags), params: sorted(configs[n].params) };
	return { networks };
}

export const serialize = (s: Snapshot) => JSON.stringify(s, null, '\t') + '\n';

const HEADINGS: Record<ChangeType, string> = {
	on: 'Switched on',
	off: 'Switched off',
	set: 'New values',
	changed: 'Changed values',
	unset: 'Values removed',
	removed: 'Keys removed',
	introduced: 'New keys, not switched on yet',
};

function line(c: Change): string {
	const note = NOTES[c.key];
	const value = c.type === 'introduced' || c.type === 'on' || c.type === 'off' ? '' : `: ${show(c.before)} -> ${show(c.after)}`;
	const meaning = note ? ` ${note.meaning}${note.pr ? ` ([#${note.pr}](${prUrl(note.pr)}))` : ''}` : '';
	return `- \`${c.key}\`${value}.${meaning}`;
}

export function networkReport(network: NetworkName, before: NetworkSnapshot, after: NetworkSnapshot): string | null {
	const changes = diff(before, after);
	if (!changes.length && before.version === after.version) return null;
	const out = [`## ${network}: protocol ${before.version} -> ${after.version}`, ''];
	for (const t of CHANGE_ORDER) {
		const group = changes.filter((c) => c.type === t);
		if (!group.length) continue;
		out.push(`### ${HEADINGS[t]} (${group.length})`, '', ...group.map(line), '');
	}
	return out.join('\n');
}

export function watchedTable(s: Snapshot): string {
	const rows = WATCHED.map(({ key }) => `| ${NOTES[key]?.label ?? key} | ${NETWORKS.map((n) => show(s.networks[n].flags[key])).join(' | ')} |`);
	return [`| Feature | ${NETWORKS.join(' | ')} |`, `|---|${NETWORKS.map(() => '---').join('|')}|`, `| Protocol version | ${NETWORKS.map((n) => s.networks[n].version).join(' | ')} |`, ...rows].join('\n');
}

export function report(before: Snapshot | null, after: Snapshot, takenAt: string): { changed: boolean; markdown: string; title: string } {
	const moved = before ? NETWORKS.filter((n) => networkReport(n, before.networks[n], after.networks[n])) : [];
	const sections = before ? moved.map((n) => networkReport(n, before.networks[n], after.networks[n]) as string) : [];
	const title = moved.length
		? `watch: ${moved.map((n) => (before!.networks[n].version === after.networks[n].version ? `${n} config changed at protocol ${after.networks[n].version}` : `${n} protocol ${before!.networks[n].version} -> ${after.networks[n].version}`)).join(', ')}`
		: 'watch: first snapshot';
	const differ = compareNetworks(after.networks);
	const head = before
		? sections.length
			? `${sections.length} network${sections.length > 1 ? 's' : ''} changed since the last snapshot.`
			: 'No network changed since the last snapshot.'
		: 'First snapshot.';
	const markdown = [
		'# Protocol Watch',
		'',
		`Read from Sui GraphQL at ${takenAt}. ${head}`,
		'',
		...sections,
		'## What each network runs now',
		'',
		watchedTable(after),
		'',
		`${differ.length} keys differ between the three networks. See them all at https://day2-protocol-watch.vercel.app.`,
		'',
	].join('\n');
	return { changed: before ? sections.length > 0 : true, markdown, title };
}
