import { useCallback, useEffect, useState } from 'react';
import { NETWORKS, type NetworkName } from './lib/networks';
import { fetchAll, fetchHistory, type Config, type VersionStart } from './lib/protocol';
import { NetworkCards, Watched } from './components/Networks';
import { Between } from './components/Between';
import { Upgrades } from './components/Upgrades';
import { Calculator, Inspector } from './components/Calculator';

const REPO = 'https://github.com/Nuel-osas/day2-protocol-watch';

export function App() {
	const [configs, setConfigs] = useState<Record<NetworkName, Config> | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [readAt, setReadAt] = useState<Date | null>(null);
	const [histories, setHistories] = useState<Partial<Record<NetworkName, VersionStart[] | Error>>>({});

	const load = useCallback(() => {
		setError(null);
		fetchAll()
			.then((c) => {
				setConfigs(c);
				setReadAt(new Date());
			})
			.catch((e: Error) => setError(e.message));
		for (const n of NETWORKS) {
			fetchHistory(n)
				.then((h) => setHistories((p) => ({ ...p, [n]: h })))
				.catch((e: Error) => setHistories((p) => ({ ...p, [n]: e })));
		}
	}, []);
	useEffect(load, [load]);

	return (
		<div className="page">
			<header className="top">
				<div className="brand">
					<img src="/favicon.svg" alt="" />
					<span>Protocol Watch</span>
				</div>
				<a className="net" href={REPO} target="_blank" rel="noreferrer">Day 2 · source</a>
			</header>

			<section className="hero">
				<div className="eyebrow">What changed on Sui</div>
				<h1 className="headline">
					Every network, every flag.
					<span className="soft">Read live, before your deploy finds out.</span>
				</h1>
				<p className="lede">
					Sui ships a protocol upgrade every few weeks. This page reads the live protocol config of mainnet, testnet and devnet, shows what each one runs, what changed in each upgrade, and what publishing a package costs now.
				</p>
				<div className="toolbar">
					<button className="btn ghost" onClick={load}>Read again</button>
					<span className="hint" data-testid="read-at">{readAt ? `Read from Sui GraphQL at ${readAt.toLocaleTimeString('en-GB')}` : error ? '' : 'Reading the three networks...'}</span>
				</div>
				{error ? <p className="warn">Could not read the networks: {error}. Nothing below is shown until all three answer.</p> : null}
			</section>

			{configs ? (
				<>
					<Section id="networks" eyebrow="01 · Right now" title="What each network runs">
						<NetworkCards configs={configs} histories={histories} />
						<Watched configs={configs} />
					</Section>

					<Section id="upgrades" eyebrow="02 · Upgrades" title="What changed in each upgrade" sub="Pick an upgrade. Both versions are read from GraphQL, which serves every version a network actually ran.">
						<Upgrades histories={histories} />
					</Section>

					<Section id="publish" eyebrow="03 · Publishing" title="Price a release before you publish" sub="Since protocol 143, every Publish or Upgrade command pays 1 SUI plus 0.01 SUI per module and per dependency. Mainnet turned it on with protocol 144 on 4 December 2026.">
						<Calculator configs={configs} />
						<h3 className="sub-h">Check the charge on a real transaction</h3>
						<Inspector />
					</Section>

					<Section id="between" eyebrow="04 · Side by side" title="Everything that differs between networks">
						<Between configs={configs} />
					</Section>

					<Section id="ci" eyebrow="05 · In your CI" title="Let the next upgrade arrive as a pull request">
						<div className="ci">
							<pre className="code">{`pnpm watch           # snapshot the three networks, print what changed
pnpm watch --check   # exit 1 if anything changed, write nothing
pnpm watch --at mainnet=142   # rewind a network to a version it ran`}</pre>
							<p className="hint">
								The repo's GitHub workflow runs <code>pnpm watch</code> every day and opens a pull request with the report when a network changes. Map each change to your own package and deploy scripts in that pull request. <a href={`${REPO}/blob/main/.github/workflows/protocol-watch.yml`} target="_blank" rel="noreferrer">The workflow</a> · <a href={`${REPO}/pulls?q=is%3Apr+watch`} target="_blank" rel="noreferrer">its pull requests</a>
							</p>
						</div>
					</Section>
				</>
			) : null}

			<footer className="foot hint">
				SuiHub Lagos · Day 2: What Changed on Sui. No server: the page calls Sui GraphQL from your browser. <a href={REPO} target="_blank" rel="noreferrer">Source</a>
			</footer>
		</div>
	);
}

function Section({ id, eyebrow, title, sub, children }: { id: string; eyebrow: string; title: string; sub?: string; children: React.ReactNode }) {
	return (
		<section className="section" id={id}>
			<div className="eyebrow">{eyebrow}</div>
			<h2>{title}</h2>
			{sub ? <p className="hint sub">{sub}</p> : null}
			<div className="stack">{children}</div>
		</section>
	);
}
