export function day(iso: string): string {
	return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export function ago(iso: string, now = Date.now()): string {
	const days = Math.floor((now - new Date(iso).getTime()) / 86_400_000);
	if (days <= 0) return 'today';
	if (days === 1) return 'yesterday';
	return `${days} days ago`;
}

/** Large MIST-like integers with thousands separators; anything else unchanged. */
export function num(v: string): string {
	return /^\d{4,}$/.test(v) ? BigInt(v).toLocaleString('en-US') : v;
}
