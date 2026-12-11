# CODE SPECTRE · Release review

Use this checklist for each candidate. Attach evidence to the review and explain exclusions. An unchecked item requires a decision before publication.

- [ ] Identify the proposed tag, source commit, included features and excluded platforms.
- [ ] Obtain owner review of the preview and proposed scope.
- [ ] Rebuild from a clean checkout. Record tool versions, test results, platform coverage and known failures.
- [ ] Review the locked dependency graph, SBOM, GPL obligations, third-party notices and corresponding source.
- [ ] Confirm private reporting contacts and review [security](SECURITY.md), retention and consent controls.
- [ ] Test installation, offline operation, updates and removal on each advertised platform. Verify restoration for persistent data.
- [ ] Record unresolved risks, resource limits, accessibility results and rollback instructions.
- [ ] Prepare artifact names, sizes, SHA-256 checksums and signing status. Verify downloaded artifacts independently.
- [ ] Reconcile the changelog, feature matrix, setup guide and support policy with the candidate.
- [ ] Record final owner approval before publishing.

The existing workflow checks the preview. It does not publish or sign releases.
