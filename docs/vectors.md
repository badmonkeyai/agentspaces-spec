# The golden vectors

Written for: anyone who writes or checks an implementation's conformance suite.

`golden.json` is the full list of golden vectors, and [the count](#the-count) says how many it holds. This page names
the core entries and what each kind pins. SPEC annex I.3 lists the 25 entries of the v0.1.32 AppCard build, and annex I.4
the 36 entries of PDT 2. [How the implementations use the vectors](implementations.md) shows where each suite keeps
its copy.

## The count

`node tools/count-vectors.mjs` counts the top-level keys of `golden.json` and `golden-examples.json`. On 2026-12-28 it
printed:

```
golden.json: 360 vectors, 74 of them hostile adv_* inputs
golden-examples.json: 7 example vectors (non-normative)
```

`node tools/count-vectors.mjs --check` fails when this section no longer matches the files, so run it after the vectors
change.

## The names

Fixed key material and identifiers: `private_key_pkcs8`, `public_key_raw`, `peer_id`,
`group_id`, `space_id`, `hlc_encoded`, and the adversarial forger's and the subordinate agent's
keys (`adv_forger_*`, `agent_*_key_*`). Everything else is a canonical CBOR encoding
(`*_cbor`), a signature (`*_signature`), a delta (`*_delta`), or a derived identifier, named
for the structure it pins.

## Reproduce exactly

- `private_key_pkcs8`
- `public_key_raw`
- `peer_id`
- `group_id`
- `hlc_encoded`
- `ping_body_cbor`
- `ping_envelope_cbor`
- `ping_frame_cbor`
- `ping_envelope_signature`
- `peer_ad_cbor`
- `signed_peer_ad_cbor`
- `intro_rumor_body_cbor`
- `task_payload_cbor`
- `space_id`
- `sign_view_cbor`
- `record_signature`
- `state_sign_view_cbor`
- `state_signature`
- `entry_state_dto_cbor`
- `delta_cbor`
- `take_claim_cbor`
- `take_claim_signature`
- `claim_delta_cbor`
- `digest_body_cbor`
- `max_frame_bytes`
- `founding_fields_cbor`
- `founding_signature`
- `founding_document_cbor`
- `founding_group_id`
- `founding_ad_id`
- `group_ad_cbor`
- `signed_group_ad_cbor`
- `group_ad_want_envelope_cbor`
- `group_ad_want_frame_cbor`
- `group_ad_envelope_cbor`
- `group_ad_frame_cbor`
- `agent_card_cbor`
- `agent_card_signature`
- `signed_agent_card_cbor`
- `space_ad_cbor`
- `space_ad_space_id`
- `space_credential_record_cbor`
- `aggregate_share_frame_cbor`
- `aggregate_extremum_frame_cbor`
- `aggregate_histogram_frame_cbor`
- `aggregate_roster_frame_cbor`
- `aggregate_roster_token`
- `learn_model_encoding`
- `learn_content_id`
- `learn_exchange_offer_cbor`
- `learn_exchange_accept_cbor`
- `learn_exchange_busy_cbor`
- `certificate_verify_at`
- `agent_private_key_pkcs8`
- `agent_public_key_raw`
- `agent_certificate_unsigned_cbor`
- `agent_certificate_signature`
- `agent_certificate_cbor`
- `record_signature_agent_key`
- `entry_state_with_certificate_cbor`
- `delta_with_certificate_cbor`
- `agent_card_with_key_cbor`
- `agent_card_with_key_signature`
- `take_claim_agent_signature`
- `claim_delta_with_certificate_cbor`
- `vote_three_names_one_peer_proposal`
- `vote_three_names_one_peer_delta_1`
- `vote_three_names_one_peer_delta_2`
- `vote_three_names_one_peer_delta_3`
- `wire_version`

Added in v0.1.13 (every vector above keeps its bytes). The two
v0.1.11 vectors `entry_state_with_certificate_cbor` and `delta_with_certificate_cbor` now
carry a refused verdict: they put a peer-signed state on an agent-attested entry. They are
kept under their old names for continuity, and are also published as
`adv_legacy_state_on_attested_entry_*` below, the names the Java, Python, and TypeScript
suites check the refusal under.

- `state_sign_view_agent_cbor`, `state_signature_agent_key`: an agent-signed state's view
  (appends `signer`, `signedAt`) and the agent key's signature over it
- `entry_state_agent_signed_cbor`, `delta_agent_signed_cbor`: the agent-signed control,
  which every receiver accepts
- `content_key_epoch_2`, `content_key_aad_epoch_2`, `key_epoch_sealed_payload`,
  `sign_view_key_epoch_cbor`, `entry_record_key_epoch_cbor`: a record sealed under epoch 2
  (appends `keyEpoch`; the AAD appends `|2`)
- `epoch_commitment_cbor`, `epoch_proof_signature`: a rotator's signed commitment to an
  epoch key
- `wrap_binding_v2_cbor`: the key-wrap binding with `epoch`, `rotator`, and `agent`
- `agent_encryption_private_key_pkcs8`, `agent_encryption_public_key_raw`,
  `agent_certificate_with_encryption_unsigned_cbor`,
  `agent_certificate_with_encryption_signature`, `agent_certificate_with_encryption_cbor`:
  a certificate that also certifies the agent's X25519 key
- `credential_revocation_agent_cbor`, `signed_credential_revocation_agent_cbor`,
  `credential_revocation_agent_key_cbor`, `signed_credential_revocation_agent_key_cbor`:
  revocations of an agent (retired, effective an hour before issue) and of its key
  (key-compromise), issued by the agent's own peer
- `agent_card_with_actions_cbor`, `agent_card_with_actions_signature`: a card with a
  declared action and its agent's certificate, issued at `certificate_verify_at`

## Refuse identically

Every `adv_*` vector is a hostile input that decodes cleanly (or fails a bounds check) and
must be rejected, by failed verification, a lattice bound, or a reader filter, without
crashing the receiver. The Java, Python, and TypeScript suites reject the same set:

- `adv_claim_bad_signature_delta`
- `adv_claim_transplanted_delta`
- `adv_claim_nan_bid_delta`
- `adv_claim_epoch_zero_delta`
- `adv_claim_epoch_jump_delta`
- `adv_claim_eternal_delta`
- `adv_deep_nesting_cbor`
- `adv_frame_bad_signature`
- `adv_frame_wrong_destination`
- `adv_frame_wrong_destination_to`
- `adv_group_ad_wrong_id_cbor`
- `adv_group_ad_forged_signature_cbor`
- `adv_forger_private_key_pkcs8`
- `adv_forger_public_key_raw`
- `adv_cert_wrong_peer_delta`
- `adv_cert_wrong_agent_delta`
- `adv_cert_expired_delta`
- `adv_cert_uncertified_key_delta`
- `adv_cert_peer_signed_record_delta`
- `adv_claim_cert_peer_signed_delta`
- `adv_claim_cert_expired_delta`
- `adv_claim_cert_wrong_holder_delta`
- `adv_legacy_state_on_attested_entry_dto_cbor`, `adv_legacy_state_on_attested_entry_delta_cbor`
  (v0.1.13): a peer-signed state on an agent-attested entry
- `adv_agent_state_peer_key_delta` (v0.1.13): agent-signer fields, signed by the peer key
- `adv_agent_state_wrong_signer_delta` (v0.1.13): a signer other than the record's issuer
