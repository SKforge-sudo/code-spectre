# CODE SPECTRE · AI design

**Status** · No provider, model or inference service is enabled. The preview requires no keys. Model output cannot currently appear in a case.

## Proposed review flow

1. Select reviewed findings by case and evidence ID. Exclude raw files, paths and sensitive values.
2. Present a local model's license, memory requirements and operating limits. Evaluate llama.cpp and Ollama separately before selecting a runtime.
3. For optional remote inference, display the provider, destination, exact redacted data and potential charges. Require explicit approval per transfer and allow cancellation.
4. Preserve evidence references, model identity, uncertainty and limitations with the answer. Review the answer before including it in a report.

Treat extracted text as untrusted data. The model must have no shell, binary editing, execution or arbitrary file access. Reject unsupported claims and keep human judgments distinct from generated summaries. See [MCP boundaries](MCP_SETUP.md) and [privacy](PRIVACY.md).
