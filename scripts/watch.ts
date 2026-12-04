// pnpm watch                    read all three networks, write snapshots/protocol.json, print what changed
// pnpm watch --check            the same, but write nothing and exit 1 if anything changed (for CI gates)
// pnpm watch --at mainnet=142   take a network at an older version it ran (to rewind the snapshot)
//
// The markdown report is printed and also written to scripts/.out/report.md (and a one-line
// title to scripts/.out/title.txt), which the GitHub workflow uses for its pull request.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchConfig, type Config } from '../src/lib/protocol.ts';
import { NETWORKS, isNetwork, type NetworkName } from '../src/lib/networks.ts';
import { report, serialize, toSnapshot, type Snapshot } from '../src/lib/snapshot.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SNAPSHOT = join(root, 'snapshots', 'protocol.json');
const REPORT = join(root, 'scripts', '.out', 'report.md');
const TITLE = join(root, 'scripts', '.out', 'title.txt');

const args = process.argv.slice(2);
const check = args.includes('--check');
const at: Partial<Record<NetworkName, number>> = {};
for (let i = 0; i < args.length; i++) {
	if (args[i] !== '--at') continue;
	const m = (args[i + 1] ?? '').match(/^(\w+)=(\d+)$/);
	if (!m || !isNetwork(m[1])) throw new Error('--at takes network=version, for example --at mainnet=142');
	at[m[1]] = Number(m[2]);
}

const configs = {} as Record<NetworkName, Config>;
for (const n of NETWORKS) {
	const c = await fetchConfig(n, at[n]);
	if (!c) throw new Error(at[n] !== undefined ? `${n} never ran protocol ${at[n]}, so GraphQL has no config for it` : `${n} returned no protocol config`);
	configs[n] = c;
}

const after = toSnapshot(configs);
const before: Snapshot | null = existsSync(SNAPSHOT) ? JSON.parse(readFileSync(SNAPSHOT, 'utf8')) : null;
const { changed, markdown, title } = report(before, after, new Date().toISOString());

mkdirSync(dirname(REPORT), { recursive: true });
writeFileSync(REPORT, markdown);
writeFileSync(TITLE, title + '\n');
console.log(markdown);

if (check) process.exit(changed ? 1 : 0);
if (changed || !before) writeFileSync(SNAPSHOT, serialize(after));
console.error(changed ? `Wrote ${SNAPSHOT}` : 'Snapshot unchanged');
