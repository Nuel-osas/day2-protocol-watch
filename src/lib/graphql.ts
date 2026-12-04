import { GRAPHQL, type NetworkName } from './networks.ts';

/** One GraphQL request. A failed request throws: callers show "unknown", never a default value. */
export async function gql<T>(network: NetworkName, query: string, variables?: Record<string, unknown>): Promise<T> {
	const res = await fetch(GRAPHQL[network], {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({ query, variables }),
	});
	if (!res.ok) throw new Error(`${network} GraphQL answered HTTP ${res.status}`);
	const body = (await res.json()) as { data?: T; errors?: { message: string }[] };
	if (body.errors?.length) throw new Error(`${network} GraphQL: ${body.errors[0].message}`);
	if (!body.data) throw new Error(`${network} GraphQL returned no data`);
	return body.data;
}
