import { NOTES, lookUp, prUrl } from '../lib/notes';
import { show, type Value } from '../lib/protocol';
import { num } from '../lib/format';

/** A config key with its plain-English note (when the class covers it) and links to its source. */
export function KeyName({ k, withMeaning = true }: { k: string; withMeaning?: boolean }) {
	const note = NOTES[k];
	return (
		<div className="key">
			<div className="key-head">
				{note ? <span className="key-label">{note.label}</span> : null}
				<code className="key-code">{k}</code>
			</div>
			{withMeaning && note ? <p className="key-meaning">{note.meaning}</p> : null}
			<div className="key-links">
				{note?.pr ? <a href={prUrl(note.pr)} target="_blank" rel="noreferrer">PR #{note.pr}</a> : null}
				<a href={lookUp(k)} target="_blank" rel="noreferrer">look it up</a>
			</div>
		</div>
	);
}

export function Chip({ v }: { v: Value | undefined }) {
	const cls = v === true ? 'chip on' : v === false ? 'chip off' : v === undefined ? 'chip absent' : v === null ? 'chip off' : 'chip val';
	const text = typeof v === 'string' ? num(v) : show(v);
	return <span className={cls}>{text}</span>;
}
