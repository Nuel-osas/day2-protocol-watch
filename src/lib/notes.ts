// What a config key means for someone writing Sui code, for the keys the class covers. A note with
// a pull request number is taken from that PR or its release note; the others describe the
// feature the flag gates. A key with no note is still shown everywhere; "look it up" searches the
// Sui repo for it.
export type Note = { label: string; meaning: string; pr?: number };

export const NOTES: Record<string, Note> = {
	package_publish_charge: {
		label: 'Publish and upgrade charge',
		meaning: 'Every Publish or Upgrade command pays 1 SUI plus 0.01 SUI per module and per dependency, inside computation_cost. A budget below it signs, then loses the whole budget. It is owed even if an earlier command aborts.',
		pr: 28637,
	},
	package_publish_charge_fixed: { label: 'Charge per Publish or Upgrade', meaning: 'Fixed part of the publish charge, in MIST.', pr: 28637 },
	package_publish_charge_per_module: { label: 'Charge per module', meaning: 'Added to the publish charge for each module in the package, in MIST.', pr: 28637 },
	package_publish_charge_per_dependency: { label: 'Charge per dependency', meaning: 'Added for each package in the command\'s dependency list, in MIST. A dependency listed twice is charged twice.', pr: 28637 },
	max_publish_or_upgrade_per_ptb: { label: 'Publishes per PTB', meaning: 'At most this many Publish or Upgrade commands in one transaction. Each one pays the charge.' },
	max_modules_in_publish: { label: 'Modules per package', meaning: 'The most modules one Publish command can carry.' },
	mldsa65_auth: {
		label: 'Post-quantum accounts (ML-DSA-65)',
		meaning: 'ML-DSA-65 (FIPS 204) account signatures, standalone and as multisig members. On testnet since protocol 143. Protocol 145 (mainnet-v1.85.3, 7 Dec 2026) switches it on for mainnet when validators adopt it.',
		pr: 28530,
	},
	enable_timestamp_transaction_expiration: {
		label: 'Transactions that expire',
		meaning: 'A transaction can carry min_timestamp and max_timestamp in whole Unix seconds. Before the window validators reject it with a retriable error; after it, it aborts with TransactionExpired.',
		pr: 28542,
	},
	defer_owned_object_double_spend: {
		label: 'Owned-object double spends deferred',
		meaning: 'Enabled on testnet and mainnet in protocol 141. Pairs with the new retriable OwnedObjectConflict: validators keep one pending transaction per gas object version and reject the lower-priced one.',
		pr: 28136,
	},
	clock_borrow_cost_base: {
		label: 'sui::clock::borrow',
		meaning: 'Gas cost of the new clock::borrow(), which returns the Clock without it being a transaction input. Functions can read the time without callers passing a Clock.',
		pr: 28241,
	},
	check_groth16_pvk_length: {
		label: 'Groth16 key check',
		meaning: 'verify_groth16_proof aborts with EInvalidVerifyingKey on a malformed prepared key instead of returning false.',
		pr: 28230,
	},
	secp256r1_ecrecover_checks_x_below_p: {
		label: 'secp256r1 recovery check',
		meaning: 'secp256r1_ecrecover aborts with EFailToRecoverPubKey on a signature whose recovered x-coordinate overflows, instead of returning a key that does not verify it.',
		pr: 28460,
	},
	execution_version: { label: 'Execution version', meaning: 'Which version of the execution engine runs transactions. Protocol 143 enabled a new one.', pr: 28604 },
	simplify_nitro_header_validation: { label: 'Nitro attestation parsing', meaning: 'Simpler parsing of AWS Nitro attestations, the documents Nautilus enclaves send on chain.', pr: 28599 },
	staggered_submission_signal: {
		label: 'Staggered submission',
		meaning: 'On all networks from protocol 144. When consensus sees many duplicate copies of transactions at high volume, validators delay a transaction that names no allowed proposers by up to about 5 seconds. Full nodes route around it.',
		pr: 28726,
	},
	layout_node_cost: { label: 'Type layout charge', meaning: 'A base gas charge for generating type layouts in native functions.', pr: 28678 },
	layout_node_cost_large_layout_threshold: { label: 'Type layout charge threshold', meaning: 'Layouts above this many nodes cost more.', pr: 28678 },
	create_freeze_list: {
		label: 'Freeze list',
		meaning: 'Creates the coin regulation freeze list at an epoch change. With it, a regulated issuer can freeze an address and seize from its address balance (the new FROZEN_ADDRESS withdrawal source). Protocol 146 creates it as the system object 0xcf.',
		pr: 28698,
	},
	enable_coin_regulation: { label: 'Coin regulation', meaning: 'Freezing addresses and seizing funds from frozen address balances under a seize authorization. From protocol 146, validators refuse at signing a transaction that touches a paused coin or a frozen address.', pr: 28759 },
	max_freeze_list_address_reads: { label: 'Freeze list reads', meaning: 'How many freeze-list addresses a transaction may check.', pr: 28698 },
	enable_ristretto255_group_ops: { label: 'Ristretto255 group operations', meaning: 'Elliptic-curve operations on Ristretto255 in Move, the base for confidential amounts.' },
	enable_verify_bulletproofs_ristretto255: { label: 'Bulletproofs', meaning: 'Verify Bulletproofs range proofs over Ristretto255 in Move: prove an amount is in range without revealing it.' },
	enable_vdf: { label: 'Verifiable delay functions', meaning: 'Native VDF verification in Move.' },
	reject_mldsa65_in_legacy_multisig: {
		label: 'ML-DSA-65 in legacy multisig',
		meaning: 'From protocol 145, a new transaction signed by a legacy-format multisig with an ML-DSA-65 member is rejected as Unsupported. The current format works, at the same address.',
		pr: 28829,
	},
	max_freeze_list_type_reads: { label: 'Freeze list coin reads', meaning: 'How many coin types a transaction may check against the freeze list.' },
	secp256r1_strict_public_keys: {
		label: 'Strict secp256r1 keys',
		meaning: 'secp256r1 keys in the SEC1 compact encoding (prefix 0x05) are refused in transaction signatures and by ecdsa_r1::secp256r1_verify. An address made from such a key can no longer sign.',
		pr: 28652,
	},
	checkpoint_queue_max_undrained_ms: {
		label: 'Early checkpoints',
		meaning: 'A validator closes a checkpoint early when its queue has not emptied for this long. With commits 500 ms or more apart, 33-50% more checkpoints, some holding only randomness transactions.',
		pr: 28697,
	},
	validator_pq_pubkeys: { label: 'Validator post-quantum keys', meaning: 'Post-quantum public keys for validators. No release note describes it yet.' },
	address_aliases: { label: 'Address aliases', meaning: 'An account can approve other keys to sign as it, and retire its own key, without changing its address.' },
};

export const lookUp = (key: string) => `https://github.com/search?q=repo%3AMystenLabs%2Fsui+%22${encodeURIComponent(key)}%22&type=code`;
export const prUrl = (pr: number) => `https://github.com/MystenLabs/sui/pull/${pr}`;

/** The features the class follows across networks, in the order the deck covers them. */
export const WATCHED: { key: string; kind: 'flag' }[] = [
	'package_publish_charge',
	'defer_owned_object_double_spend',
	'staggered_submission_signal',
	'mldsa65_auth',
	'enable_ristretto255_group_ops',
	'enable_verify_bulletproofs_ristretto255',
	'enable_timestamp_transaction_expiration',
	'create_freeze_list',
	'enable_coin_regulation',
	'enable_vdf',
].map((key) => ({ key, kind: 'flag' as const }));
