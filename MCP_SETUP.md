# CODE SPECTRE · Model Context Protocol

**Availability** · No MCP server binary, package, endpoint or registration command is published. The HTML preview works independently. Do not configure a client to launch the preview as a server.

## Proposed contract

|Boundary|Review requirement|
|---|---|
|Session|Local stdio, explicit workspace selection and revocable access.|
|Read operations|Approved case summaries, metadata, digest records, inventories, compliance results and reviewed classifications.|
|Request handling|Opaque case IDs, strict schemas, bounded requests and responses, authorization on every read.|
|Response|Redacted JSON with evidence references and recorded access decisions.|
|Excluded operations|Commands, direct filesystem traversal, uploads, sample execution and mutations.|

Before publishing setup instructions, verify the packaged server, invalid inputs, denied case access, redaction, limits and audit events. Record the client version and OS for each compatibility claim. Codex, Claude Code, Claude Desktop, Cursor and VS Code are evaluation targets. No client has been certified.

See [architecture](ARCHITECTURE.md) and [test requirements](TESTING.md).
