# Validation plan

Run python tools/check.py from the repository root. This checks documentation structure only. Future gates require synthetic malformed files, deterministic hashes, denied network tests, cancellation, keyboard navigation, MCP schema and authorization tests, regression fixtures and measured Windows peak RSS and wall time. No application tests yet.

## Frontend preview
Run python tests/ui/preview.py with Python Playwright and Chromium at /usr/bin/chromium. Linux Chromium passed case creation, file selection, filtering, byte display, safe text rendering, 4096-byte cap, JSON download and narrow dashboard width checks. The harness loads HTML into a test document. Direct file navigation was blocked by managed browser policy. Windows, macOS, assistive technologies and engine integrations remain untested.

The UI smoke test also checks the nine feature groups and expands the workspace section at 390px width.

The repository check validates architecture links and module README coverage. When adding a module, link its README from architecture/README.md.
