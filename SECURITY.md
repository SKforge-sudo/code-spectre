# CODE SPECTRE security policy

## Report a concern privately

Email [skforge.support@gmail.com](mailto:skforge.support@gmail.com), the support address published on the [studio contact page](https://skforgestudio.com/#contact). Use the subject **CODE SPECTRE security report**. This is a general support inbox. Ask for a private handling arrangement before sharing sensitive details. GitHub private vulnerability reporting was disabled at the December 11, 2026 review.

Include only the following in the initial message.

- Affected commit or preview checksum, operating system and browser version.
- Component, expected behavior, observed behavior and potential impact.
- A minimal description using synthetic data, plus a safe way to contact you.
- Any timing constraints and your preference for public credit or anonymity.

Keep details out of public issues, pull requests, Discord and screenshots. Do not send live samples, personal data, credentials, private keys, raw evidence or full case inventories. If material was accidentally exposed, contact the studio promptly with its location and approximate time. Avoid repeating the content.

## Supported versions

|Version|Security handling|
|---|---|
|Current `main` browser preview|Reports accepted for triage. Development changes may land on `main`.|
|Older snapshots, forks and local modifications|No maintenance branch or backport commitment. Identify upstream impact where known.|
|Native desktop releases|None published. No production support window or service-level guarantee.|

## Security architecture

The browser preview reads files selected or dropped by the operator. It holds references in session memory, limits each case to 100 files and reads up to 4 KiB per viewer request. The page's content security policy denies network connections and external resources. It permits embedded scripts and styles. The preview has no upload feature or automatic sample execution.

**Use benign files for evaluation.** The browser, extensions, operating system and download directory remain part of the trust boundary. The preview provides no malware sandbox, verified acquisition, tamper-evident custody or secure deletion guarantee. A matching checksum detects differences relative to the chosen checksum file. It cannot establish publisher identity.

The [proposed architecture](ARCHITECTURE.md) calls for isolated parser workers, scoped read-only access, resource limits and approved result projections. These controls require implementation and independent testing before use.

## Evidence protection and authorized research

Work only on systems and artifacts you own or have explicit permission to inspect. Respect agreed scope, privacy laws, license conditions and data retention rules. Stop if an activity exposes unrelated data or risks disrupting a service. This policy grants no access to third-party systems.

Use synthetic reproductions. Keep originals outside the repository. The JSON export includes case and file names, sizes, source labels and a timestamp. Protect downloads under the same policy as their source material. See [privacy and retention](PRIVACY.md).

## Incident handling

1. **Intake** — Limit access to the report, confirm a contact route and request only the minimum additional information.
2. **Assessment** — Establish the affected revisions, data exposure and impact using isolated, benign reproductions.
3. **Containment** — Pause affected distribution when warranted, preserve relevant records and coordinate any credential revocation with the responsible owner.
4. **Correction** — Review the change, add regression coverage, verify rebuilt artifacts and document remaining risk.
5. **Communication** — Coordinate disclosure with the reporter and affected maintainers. Publish affected versions, mitigations and update instructions when appropriate. Credit the reporter only with permission.

These are handling guidelines. Response times and publication dates depend on severity and available evidence.
