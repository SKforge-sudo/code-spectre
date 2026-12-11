# Contributing to CODE SPECTRE

Start with a small change that another person can reproduce. Documentation corrections, accessibility improvements, localization reviews and synthetic test cases are welcome. The current deliverable is the browser preview. Backend work awaits owner approval.

## Choose a change

1. Read the [roadmap](ROADMAP.md), [architecture map](architecture/README.md) and [feature matrix](FEATURE_MATRIX.md). Identify the affected requirement IDs.
2. Search [open issues](https://github.com/SKforge-sudo/code-spectre/issues) and pull requests. For a new dependency, data flow or permission, discuss the proposed boundary and alternatives before implementation.
3. Use [private reporting](SECURITY.md) for security concerns. Public examples must use synthetic data.

## Set up a checkout

Fork the repository on GitHub. The commands below use a POSIX shell. The tested environment used Git 2.56.1, Node.js 24.22.3, npm 11.19.1 and Python 3.12.14 on Linux. Other versions may also work.

```sh
git clone https://github.com/SKforge-sudo/code-spectre.git
cd code-spectre
git remote rename origin upstream
git switch -c docs/preview-guide
python3 tools/check.py
```

Clone directly so Git negotiates the repository's SHA-256 object format. Copy your fork's HTTPS clone URL from GitHub, then add it as the push remote.

```sh
printf 'Fork HTTPS URL: '
read -r fork_url
git remote add origin "$fork_url"
git remote -v
```

For UI work, follow the [preview build](INSTALLATION.md). Edit the [desktop sources](apps/desktop/README.md). The build also reads the nine feature briefs. If a brief changes, check the generated output.

## Coding and review standards

- Match the surrounding language and formatting. Use descriptive names, small functions and explicit error states. Keep new Python utilities portable and prefer the standard library.
- Treat filenames, text, metadata and model responses as untrusted input. Render literal text, bound reads, and preserve keyboard navigation and visible focus.
- Keep identifiers, versioned contracts and presentation separate. Explain any change to a trust boundary, offline behavior, stored data or permissions.
- Never commit real evidence, case exports, tokens, model weights, production logs or signing keys. Check staged files manually.
- Update the relevant guide, feature matrix and tests in the same change. A design document alone cannot establish runtime support.

## Validate before opening a pull request

|Change|Checks and evidence|
|---|---|
|Documentation or layout|Run `python3 tools/check.py` at the root. Review diagrams and links in GitHub's rendered view.|
|UI or feature briefs|Rebuild the HTML, refresh the checksum if it changed, run the [UI smoke test](TESTING.md) and describe keyboard and narrow-screen behavior.|
|Dependencies or icons|Review lockfile changes, upstream source, redistribution terms and notice text. Verify the generated HTML contains the notices.|
|Bug fix|Include a benign regression case, expected result and observed result. Identify any platforms left untested.|

Keep unrelated changes separate. Before pushing, inspect the staged diff and synchronize with the current base.

```sh
git fetch upstream
git rebase upstream/main
git add -p
git diff --cached --check
git diff --cached
git commit -m "Clarify offline preview setup"
git push -u origin HEAD
```

Stage new files explicitly. Rebase only your own unpublished work. Open a pull request against `SKforge-sudo/code-spectre:main`. Complete the [review template](.github/pull_request_template.md), link the issue, list test commands and disclose limitations. Resolve review comments and failing checks before merge.

## Rights and credit

Submit only work you have permission to distribute under the [project license](LICENSE). Identify adapted work, its authors, source URL, revision, license and modifications. Preserve upstream notices and update [third-party credits](THIRD_PARTY_NOTICES.md). Avoid copying code whose terms are unclear. Credit collaborators with their consent and preferred public identity. Never add prospective contributors as confirmed team members.
