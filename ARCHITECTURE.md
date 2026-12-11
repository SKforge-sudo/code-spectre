# CODE SPECTRE · Proposed architecture

[Architecture map and folder index](architecture/README.md)

Windows 11 first. The browser preview uses local session state, explicit file selection and bounded views. No server, real case persistence or privileged bridge in the preview. Later evaluate Tauri with WebView2 and Rust against Linux WebKitGTK and macOS WKWebView. No platform certified.

|Boundary|Contract and failure handling|
|---|---|
|Desktop UI|Render plain text only. Display unavailable, queued, active, cancelled, failed and completed distinctly. Never infer a verdict from absence of findings.|
|Coordinator|Validate a case-scoped opaque ID. Broker read-only handles. One worker at a time by default. Cancel via worker termination. Never dispatch a shell string.|
|Adapters|Separate restricted process per parser with denied network and no inherited workspace access. Proposed initial budgets of 30 s, 256 MiB and 4 MiB output. Disable if confinement unavailable. Reject traversal, links and nested extraction.|
|Evidence store|SQLite transaction per import. Preserve original separately. Cache derived results by case, SHA-256, adapter build and configuration. Record actor, UTC, event and previous event digest. Verify backups by restoration.|
|Reports|Use immutable result snapshots with evidence ID, engine version, UTC, confidence, limitations and review state. Escape HTML and neutralize spreadsheet formulas.|
|AI and MCP|Read only redacted approved projections. No direct path, execution, mutation or upload capability. Reject unknown fields. Treat evidence as data.|
|Behavioral data|Accept schema-validated imported reports only. Any future VM requires separate operator approval, disposable snapshots, denied network and shared folders, resource limits and teardown review.|

A partial job retains error provenance and cannot mark a case clean. Never overwrite source evidence. Require explicit review before expanding access.

Frontend review build uses plain JavaScript and CSS to allow single-file distribution. No Tauri, React or backend installed. Case state lives in tab memory. Treat exports as sensitive. Neither CSP nor a byte limit constitutes parser sandboxing.
