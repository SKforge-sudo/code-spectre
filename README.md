<div align="center">

**SK FORGE STUDIO**

# CODE SPECTRE

**A local workspace for authorized file inspection and forensic review**

[Open the preview guide](INSTALLATION.md) · [Explore the architecture](architecture/README.md) · [Contribute](CONTRIBUTING.md) · [Report a security concern](SECURITY.md)

</div>

CODE SPECTRE helps you organize files into temporary cases, inspect their first bytes and export a file list without uploading the files. The longer-term goal is to bring reverse engineering, software licensing and digital forensics into one workspace where every finding can be traced to its source.

**Current stage · Browser preview** — The preview works offline without an account, subscription, license key or hardware binding. It contains no analysis engines. A file appearing in the workspace says nothing about its safety.

![CODE SPECTRE dashboard with the local import panel and three synthetic demo files](docs/design/dashboard.png)

## Try it in a minute

1. Open [code-spectre.html](apps/desktop/code-spectre.html) on GitHub, select **Download raw file**, then open the saved HTML in a modern browser. [Installation](INSTALLATION.md) covers checksums and local hosting.
2. Choose **workspace.json** in the demo case. Switch between **Hex viewer** and **Text viewer** to compare the same bytes.
3. Select **New case** before importing your own benign test files. Use **File explorer** to filter by name.
4. Open **Reports → Export JSON**. Review the names before sharing the inventory. Reloading clears the session. Downloaded reports remain on disk.

Each case holds up to **100 files**. Each viewer reads the first **4,096 bytes**. The preview exports names, sizes and source labels. It does not calculate file hashes or maintain a chain of custody.

## Nine areas of development

Each linked brief lists the intended scope. The [feature register](FEATURE_MATRIX.md) records individual requirements, evidence and limitations.

|Area|Available today|Planned work|
|---|---|---|
|01 · [Advanced reverse engineering](features/01-advanced-reverse-engineering/README.md)|Design only|Inspect PE, ELF and Mach-O structure across x86 and ARM families. Connect disassembly, pseudocode, symbols, imports and cross-references to their offsets.|
|02 · [Source code recovery](features/02-source-code-recovery/README.md)|Design only|Review authorized native, managed and mobile artifacts. Label reconstructed output, missing context and confidence so readers can distinguish it from original source.|
|03 · [License and authentication intelligence](features/03-license-authentication/README.md)|Design only|Review licensing models, SDK disclosures, signature evidence and privacy practices. Connect dependency notices to SPDX and CycloneDX inventories. Redact sensitive values.|
|04 · [Universal file analysis](features/04-universal-file-analysis/README.md)|Extension labels, hex and UTF-8 text|Compare format signatures with declared extensions, validate headers and list archive entries under resource limits.|
|05 · [Malware and threat intelligence](features/05-malware-threat-intelligence/README.md)|Design only|Compare imported scanner and behavior reports, explain confidence and record disputed findings. A single heuristic cannot establish a malware verdict.|
|06 · [Kernel and system security](features/06-kernel-system-security/README.md)|Design only|Review offline driver metadata, signature results, memory reports and system integrity observations with platform context.|
|07 · [Digital forensics](features/07-digital-forensics/README.md)|Design only|Correlate file digests, metadata and timelines with custody records. Keep claimed authorship separate from verified attribution.|
|08 · [AI-powered intelligence](features/08-ai-intelligence/README.md)|Design only|Summarize approved results with evidence citations, local model selection and a read-only Model Context Protocol interface.|
|09 · [Professional workspace](features/09-professional-workspace/README.md)|Session cases, drag and drop, search, viewers and JSON inventory|Add persistent cases, native desktop packaging, accessible resource views and reviewed PDF, HTML and CSV exports.|

## Architecture

### Current browser preview

```mermaid
flowchart LR
    A[Demo or selected files] --> B[In-memory case]
    B --> C[First 4096 bytes]
    C --> D[Hex or text view]
    B --> E[File metadata]
    E --> F[User downloads JSON]
```

### Proposed analysis workspace

```mermaid
flowchart TD
    UI[Desktop or CLI] --> C[Case coordinator]
    C --> W[Restricted adapter worker]
    W --> V[Validate result and provenance]
    V --> S[Local evidence store]
    S --> R[Review and redact]
    R --> T[Report snapshot]
    R --> A[Approved fields]
    A --> L[Local AI]
    A --> M[Read-only MCP]
```

See the [trust boundaries](ARCHITECTURE.md), [directory map](architecture/README.md) and [evidence policy](PRIVACY.md). The browser build uses JavaScript, CSS and embedded SVG icons. The proposed native application targets Windows first. Linux and macOS remain evaluation targets.

## Open-source integrations

[Lucide](THIRD_PARTY_NOTICES.md) supplies the preview icons. The following projects are **candidates**. They are neither bundled nor required to run the preview.

|Review area|Candidates|Decision still needed|
|---|---|---|
|Binary metadata|[LIEF](https://github.com/lief-project/LIEF), [Capstone](https://github.com/capstone-engine/capstone)|Compare format coverage, isolation and memory use.|
|Managed artifacts|[JADX](https://github.com/skylot/jadx), [ILSpy](https://github.com/icsharpcode/ILSpy)|Measure runtime cost and reconstruction quality on authorized fixtures.|
|Inventory and evidence|[Syft](https://github.com/anchore/syft), [SQLite](https://sqlite.org/)|Validate export schemas, transactions and recovery.|
|Threat reporting|[YARA-X](https://github.com/VirusTotal/yara-x), [ClamAV](https://github.com/Cisco-Talos/clamav)|Review rule rights, signature provenance and result interpretation.|

[Candidate decisions](docs/research/DECISIONS.md) explain the selection criteria. [Upstream metadata](docs/research/UPSTREAM.md) is a dated research snapshot. Each selected version still needs a dependency and license review.

### AI and MCP

The [AI design](AI_INTEGRATION.md) prioritizes local inference. A cloud request would require review of the destination and redacted payload. The [MCP design](MCP_SETUP.md) limits clients to approved results within an authorized case. Neither interface is installed. No model download, API key or client registration is necessary.

## Requirements and roadmap

|Activity|Requirements|
|---|---|
|Use the preview|Modern desktop browser with JavaScript, local file selection and downloads. Tested with Chromium on Linux.|
|Rebuild|Git with SHA-256 repository support, Node.js and npm. Use the [tested development environment](CONTRIBUTING.md).|
|Validate|Python 3 for repository checks. The optional UI smoke test also uses Playwright and Chromium.|

**January 1, 2027** is the target date, subject to owner review and the [release checklist](RELEASE_CHECKLIST.md). There is no production release or native installer. The [roadmap](ROADMAP.md) tracks the path from preview approval through adapter evaluation, evidence handling, security review and packaging.

## People and participation

**SK SANDY** founded the project and leads its architecture at [SK FORGE STUDIO](https://skforgestudio.com/). Join [404: INTO THE VOID on Discord](https://discord.gg/N8ryr3zy6) for general discussion. See [contributors](https://github.com/SKforge-sudo/code-spectre/graphs/contributors) and [upstream credits](THIRD_PARTY_NOTICES.md).

Read the [contribution guide](CONTRIBUTING.md) before submitting work. Use [GitHub Issues](https://github.com/SKforge-sudo/code-spectre/issues) for non-sensitive bugs. Follow [SECURITY.md](SECURITY.md) for private reports. Use only material you are authorized to inspect.

CODE SPECTRE is distributed under the [GNU General Public License v3.0](LICENSE). Third-party material retains its original notices.
