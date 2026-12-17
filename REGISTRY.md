# AgentSpaces registry of open values

**Written for:** implementers who write or read an `AppCard`'s `origin` and `formats`, a schema card's `form` and `renderings`, or an AssetCard's query `parameters`, and anyone who wants to add a value.

| | |
|---|---|
| Document | `agentspaces-spec/REGISTRY.md`, revision 10, 2026-12-16 |
| Status | The registry starts with SPEC v0.1.32. Revision 1 (2026-11-09) opens it. Revision 2 (2026-11-09) states that no origin system fixes a kind, and registers the system `console` for the apps a console drafts. Revision 3 (2026-11-10) points each protocol citation at `SPEC.md` and changes no value. Revision 4 (2026-11-11), with SPEC v0.1.33 and `REALM.md` revision 4, registers the `realm` keys `realm.commit` and `realm.digest` in place of the proposed `realm.bundle`. Revision 5 (2026-12-14), with SPEC v0.1.39, adds the renderings of a data card (§5) and the query parameter convention (§6). Revision 6 (2026-12-14) adds the approval-threshold access keys `hitl-over.<op>` (§7). Revision 7 (2026-12-14), with SPEC v0.1.39's schema cards and data cards, renames §5 to the forms of a schema card, adds `access.form` and the Malli form `application/edn;profile=malli`, and adds `format=edn` to §6. Revision 8 (2026-12-14), with SPEC v0.1.39's schema card forms, says in §5 which forms can be canonical and how each is digested, and adds the Iceberg, CSVW and Parquet forms. Revision 9 (2026-12-15) keeps Avro's logical types, and a decimal's precision and scale, in its canonical bytes (§5). Revision 10 (2026-12-16) says in §6 that one field may carry several comparison operators at once, so a range is bounded on both sides. |
| Scope | `AppCard.origin.system`, the `origin.attrs` keys of each system, and the well-known entries of `AppCard.formats` (SPEC §6.1a.2); the forms a schema card names in `access.form` and `access.renderings`, the query parameters an AssetCard lists in `access.parameters`, and its approval-threshold keys `hitl-over.<op>` (SPEC §6.1a) |

## 1. The lists are open

A reader never refuses a card because it names a system, an attribute, or a format this registry lacks, as long as the value meets the grammar of SPEC §6.1a.2. The registry exists so that two parties who mean the same thing write the same string, and so that discovery by origin or by format finds what it should. Registering a value changes no schema, no wire version, and no golden vector. The closed fields of the card (`kind`, `shape`, `ui.transport`, `ui.components[].role`, `host.signOn`, `host.status`) stay in `SPEC.md` and change only with a SPEC revision.

No origin system fixes a card's `kind` (SPEC §6.1a.2). A row names what the system is and how its `ref` and `attrs` read, and it never names a kind: the publisher chooses the kind from how the app connects (SPEC §6.1a.2), and a reader never refuses or reinterprets a card for its pair of kind and origin. Where a row says which kind a known importer writes, it describes that importer's behaviour today. Neither `origin` nor `formats` ever moves into a card's spill (SPEC §6.1a.5), so discovery by origin and by format reads a stub as it reads a full card.

The registry keeps its values apart from `SPEC.md` on purpose. A value joins here without a SPEC revision, as an IANA registry grows apart from the RFC that created it (RFC 8126).

## 2. Origin systems

`origin.system` holds 1 to 64 UTF-16 code units of `[a-z0-9]`, `.`, and `-`, starting and ending with a letter or digit. A registered system is a short token with no `.`. An unregistered system uses a reverse-DNS name its owner controls, with at least one `.` (`com.example.catalog`), so a private name never collides with a registered one.

| System | Status | What it names | `origin.ref` | `origin.attrs` keys |
|---|---|---|---|---|
| `realm` | registered | an app of an Embabel realm that a console imported (`REALM.md` §5); the reference console's importer writes kind `fed` today | `<realm>/<app>`, each part `[A-Za-z0-9._-]+` | `realm.format`, `realm.namespace` (both required), `realm.digest` (recommended), `realm.reads`, `realm.commit` |
| `console` | registered | an app a console drafted for a group from its agents' `ui` declarations (SPEC §6.1a.3), which the console's agents feed; the console that drafted it issues the card, and writes kind `fed` today | `<console>/<app>`, each part `[A-Za-z0-9._-]+`: the name the console publishes under, then the app's name in that console | none |
| `embabel` | candidate | an app in an Embabel-side app catalogue, outside any realm. An Embabel agent that joins as a member is kind `peer` and needs no origin. | not yet defined; the contact defines it with the Embabel team | none yet |
| `a2a-registry` | candidate | an agent application found in an A2A registry through its Agent Card | the Agent Card's URL | `a2a-registry.registry` (the registry's base URL) |
| `mcp-registry` | candidate | an MCP server's application listed in an MCP registry | the server's name in the registry | `mcp-registry.registry` (the registry's base URL) |

For `realm`, `origin.version` holds the realm's own semver, and `REALM.md` §5 gives the value of each key and the card's app link `app://<realm>/<app>`.

For `console`, `origin.version` holds `""`, since the card's own `version` already carries the drafted app's version. A console writes its own name into `ref` as data, so the row names no product.

A *candidate* is a value the maintainers expect and have not yet defined. A writer may use a candidate only with the `ref` grammar this table gives, and a writer does not use a candidate whose row gives no `ref` grammar (today `embabel`). The AgentSpaces maintainers promote a candidate to *registered* when its row is complete (§4).

Every `origin.attrs` key starts with the value of `origin.system` and a `.`, so two systems never share a key. A key is at most 128 code units long.

## 3. Formats

A `formats` entry without `:` is a media type, lower-case `type/subtype` under RFC 6838, with no parameters. An entry with `:` is the IRI (RFC 3987) of a vocabulary: a JSON-LD context, a profile, or an ontology namespace. A media type with a profile, such as JSON-LD with a profile, becomes two entries: `application/ld+json` and the profile's IRI.

IANA registers the media types below under the cited specifications. This registry adds no media type; it lists the ones AgentSpaces apps commonly name.

| Entry | Meaning |
|---|---|
| `text/html` | an HTML page a person opens (the WHATWG HTML Living Standard) |
| `application/json` | JSON documents (RFC 8259) |
| `application/ld+json` | JSON-LD 1.1 documents (W3C Recommendation) |
| `application/geo+json` | GeoJSON features and geometries (RFC 7946) |
| `text/csv` | comma-separated values (RFC 4180) |
| `text/markdown` | Markdown text (RFC 7763) |
| `text/calendar` | iCalendar data (RFC 5545) |
| `application/pdf` | PDF documents (RFC 8118) |
| `image/svg+xml` | SVG drawings (W3C SVG) |
| `application/cbor` | CBOR documents (RFC 8949) |

Vocabulary identifiers:

| Entry | Meaning |
|---|---|
| `https://schema.org/` | the schema.org vocabulary, also its JSON-LD context |
| `https://www.w3.org/ns/activitystreams` | the Activity Streams 2.0 JSON-LD context |
| `http://www.w3.org/ns/dcat#` | the DCAT data catalogue vocabulary |
| `http://www.w3.org/ns/prov#` | the PROV-O provenance ontology |
| a realm's `realm.namespace` | the types of one realm, `urn:realm:<name>#` by default (`REALM.md` §5) |

An app's A2UI catalogs belong in `ui.catalogIds` (SPEC §6.1a.2). A writer does not repeat them in `formats`.

## 4. How a value joins

1. The proposer opens a pull request against this file that adds one row. An origin system row gives the system token, what it names, the `ref` grammar, the `attrs` keys with their grammar, and a public definition of the source system. A format row gives the entry and its public specification.
2. The proposer names a *contact*, a person or project who answers questions about the value.
3. The AgentSpaces maintainers review the row on its merits (the Expert Review policy of RFC 8126 §4.5). They check that the value is distinct from every existing row, that it fits the grammar of §2 or §3, and, for a format, that IANA lists the media type or that the IRI resolves to a published vocabulary.
4. Once the maintainers merge the row, the value counts as registered. No implementation changes, because readers already accept it.

The maintainers never delete a row. They mark a row *deprecated* and name its replacement, so a reader keeps understanding old cards.

## 5. Schema card forms

A schema card (SPEC §6.1a) names its canonical form in `access.form` and lists every form it serves in `access.renderings`, a comma list with the canonical form first. A form is asked for by its entry in the query parameter `format`, and a bundle holds each listed form under its entry. Every form is a rendering derived from JSON Schema 2020-12, so adding a form never changes the type. The forms marked canonical may also be a card's canonical form: the card's digest is then `sha256:` and the hex SHA-256 of that form's canonical bytes (SPEC §6.1a), and its items are checked through the JSON Schema the form maps to, except for a form that only describes data. A card whose canonical form is not JSON Schema is read by query; a bundle carries a JSON Schema canonical form only. A reader that does not know a form ignores it, and a card whose canonical form it does not know stands unresolved.

| Entry | Form | Canonical | Canonical bytes | Items checked |
|---|---|---|---|---|
| `application/schema+json` | JSON Schema 2020-12 (draft-bhutton-json-schema-01) | yes | canonical JSON (RFC 8785) | against it |
| `application/ld+json` | JSON-LD 1.1: the schema's class and its properties under the schema's IRI, with a SHACL shape | no | | |
| `application/edn;profile=malli` | a Malli schema in EDN, the schema of Clojure programs: `[:map ...]` with required and optional keys, scalars, enums, vectors and nested maps; a publisher leaves it out for a document it cannot map | yes | canonical EDN (SPEC §6.1a) | through the JSON Schema it maps to |
| `application/vnd.apache.avro+json` | an Avro record schema in JSON | yes | the Avro Parsing Canonical Form with each `logicalType`, and a decimal's `precision` and `scale`, kept (SPEC §6.1a) | through the JSON Schema it maps to, logical types read from the document |
| `application/vnd.apache.iceberg.schema+json` | an Iceberg table schema in its JSON serialization (a `struct` with field ids) | yes | canonical JSON | through the JSON Schema it maps to |
| `application/csvm+json` | CSVW metadata: a table description whose `tableSchema` lists the columns | yes | canonical JSON | through the JSON Schema it maps to |
| `application/vnd.apache.parquet.schema` | a Parquet message type in Parquet's schema text | yes | the message type parsed and printed again by Parquet | through the JSON Schema it maps to |
| `text/turtle` | RDF/OWL classes and properties with SHACL shapes, in Turtle; a rendering names every node, so it holds no blank nodes | yes | RDFC-1.0 canonical N-Quads, lines sorted | none: it describes data |
| `xsd` | an XML Schema 1.1 document | no | | |
| `java` | Java source: one record per object type | no | | |
| `typescript` | TypeScript source: one type per object type | no | | |

A rendering from JSON Schema reads the subset of JSON Schema the Malli form maps, plus `contentEncoding` (binary text) and two extension keywords, `x-precision` and `x-scale`, a decimal's precision and scale, which Avro, Iceberg and Parquet decimals need and JSON Schema does not say. A form that cannot carry a part of the schema (a nested object in CSVW, a decimal without `x-precision` in Avro, Iceberg or Parquet, a free value in Avro) refuses it, and the card leaves the form out of `access.renderings`. Structural forms (Avro, Iceberg, Parquet) carry types and structure and leave value constraints (lengths, patterns, bounds, a Parquet enum's choices) out; CSVW, Turtle and XSD carry them.

A form joins as §4 describes. A media type is preferred where IANA lists one; a short token names a programming language's source. A media type with parameters is written without spaces, so the comma list stays unambiguous.

## 6. The query parameter convention

An AssetCard declares the query parameters its provider supports in `access.parameters`, a comma list. A provider declares only the subset it supports, and an asker sends only parameters the card declares. Values are text. A list is comma separated, and `\,` stands for a comma inside an item. The convention adds nothing to the wire: the parameters travel in `DataQuery.parameters` as any parameters do.

| Parameter | Meaning |
|---|---|
| `where.<field>` | equality |
| `where.<field>.in` | the field equals one of the listed values |
| `where.<field>.ne` | inequality |
| `where.<field>.gt`, `.gte`, `.lt`, `.lte` | comparison, by the field's schema type |
| `where.<field>.contains` | case-insensitive substring, on text fields |
| `sort` | a comma list of fields; a leading `-` sorts that field descending |
| `limit` | the page size, capped by the provider |
| `after` | the keyset from the previous result's `page.after` |
| `groupBy` | a comma list of fields |
| `metrics` | a comma list of `<op>:<field>`, where `op` is `sum`, `avg`, `min` or `max`, or `count` for the number of items |
| `includeDeleted` | `true` returns tombstones |
| `format` | `csv` for an export stream; `edn` for an export stream of EDN maps, one per line (`application/edn`), where a provider declares `application/edn` in its data card's `formats`; on a schema card, the form wanted (§5) |

One field may carry several operators at once, and an item matches only when it meets them all: `where.inspectionDate.gte` beside `where.inspectionDate.lte` reads the items whose date falls in that range, both ends included. A provider that declares an operator of a field serves it beside the field's other declared operators.

A field is a property name of the asset's schema (a schema its data card names in `conformsTo`, SPEC §6.1a). A comparison reads the text as the schema type: a number as a number, a `date` or `date-time` by time, and a `decimal` by value. A provider refuses a parameter it does not support, or a value it cannot read, with the `errorCode` `unknown-parameter` or `invalid-filter`. A parameter joins this table as §4 describes.

## 7. Approval past a threshold

An AssetCard names the desk where a person approves an operation in `access.hitl.<op>`, and the connector holds every call of that operation for the desk. Some operations need approval only for large values, such as a claim's payout past an amount. For those, a card writes `hitl-over.<op>` in place of `hitl.<op>`:

| Key | Value |
|---|---|
| `hitl-over.<op>` | the desk that approves the operation past a threshold, as in `hitl.<op>` |
| `hitl-over.<op>.<field>` | the threshold: a decimal number in plain notation. The operation needs approval when the field's value after the call is greater than it |

A card writes at least one threshold beside `hitl-over.<op>`, and never writes `hitl.<op>` for the same operation. With several thresholds, any one exceeded is enough. A value that is not a number exceeds no threshold.

The provider checks the thresholds itself, under the record's lock, against the values the call would write. Past a threshold it answers with the `errorCode` `approval-required` and the result keys `rule` (`hitl-over.<op>`), `desk` and `detail`. The asker then asks the desk once for the person, and calls again with the desk's approval of these same arguments. Below every threshold the call runs at once.

A reader that does not know these keys sees an operation with no `hitl.<op>`, and learns of the approval from the `approval-required` answer. An approval-aware client, such as an app feed, reads the keys to tell a person in advance which calls will wait. A key joins this section as §4 describes.
