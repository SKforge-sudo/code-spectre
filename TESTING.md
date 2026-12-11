# CODE SPECTRE · Verification

Run commands from the repository root unless a step specifies another directory.

## Checks performed in GitHub Actions

The [workflow](.github/workflows/docs.yml) runs on pushes and pull requests. Its validation job runs `python3 tools/check.py`. This checks register IDs, local Markdown targets, architecture coverage and preserved license notices. The preview job installs locked dependencies with install scripts disabled, checks JavaScript syntax, rebuilds the HTML, compares it to Git and verifies SHA-256. See the [local build instructions](INSTALLATION.md).

## Browser smoke test

The separate [UI test](tests/ui/preview.py) needs Python Playwright and a system Chromium executable at `/usr/bin/chromium`. On Linux with Python 3.12 and that browser installed, use an isolated environment outside the checkout.

```sh
python3 -m venv ../spectre-test-env
../spectre-test-env/bin/python -m pip install playwright==1.62.0
../spectre-test-env/bin/python tests/ui/preview.py
```

The test loads the built HTML into an in-memory page and saves a synthetic dashboard image to `/tmp/desktop.png`. It checks case creation, filtering, literal text rendering, the 4 KiB limit, hex bytes, JSON inventory download, case switching and the nine feature groups at 390 px. The expected final line is `Preview checks passed`.

The documentation review used Linux Chromium 156 and Playwright 1.62.0. Direct file navigation was restricted by browser policy in that environment. The smoke test does not establish Windows or macOS compatibility, accessibility conformance, parser safety or forensic integrity.

## Before release

Record the revision, platform, commands, expected result and actual result for each claim. Add keyboard navigation, offline checks, accessibility review and platform installation tests. Future adapters need deterministic fixtures, resource measurements, error-path tests and isolation checks. Use [synthetic data only](tests/fixtures/README.md).
