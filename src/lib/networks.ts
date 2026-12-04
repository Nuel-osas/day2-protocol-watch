// The three public Sui networks and where Protocol Watch reads them.
// Each endpoint was checked on 4 Dec 2026: it answers protocolConfigs and epochs, and sends
// `access-control-allow-origin: *`, so the browser can call it with no server in between.
export type NetworkName = 'mainnet' | 'testnet' | 'devnet';

export const NETWORKS: NetworkName[] = ['mainnet', 'testnet', 'devnet'];

export const GRAPHQL: Record<NetworkName, string> = {
	mainnet: 'https://graphql.mainnet.sui.io/graphql',
	testnet: 'https://graphql.testnet.sui.io/graphql',
	devnet: 'https://graphql.devnet.sui.io/graphql',
};

export const explorerTx = (network: NetworkName, digest: string) => `https://suiscan.xyz/${network}/tx/${digest}`;
export const explorerObject = (network: NetworkName, id: string) => `https://suiscan.xyz/${network}/object/${id}`;

export const isNetwork = (s: string): s is NetworkName => (NETWORKS as string[]).includes(s);
