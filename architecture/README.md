# CODE SPECTRE · Architecture map

[Design constraints](../ARCHITECTURE.md) · [Status register](../FEATURE_MATRIX.md) · [Preview instructions](../INSTALLATION.md)

The current [browser preview](../apps/desktop/README.md) runs in one tab. The diagram describes the proposed desktop design. Folder names indicate responsibilities. No backend, model, server, or native worker is enabled by this layout.

## Proposed data flow

```mermaid
flowchart TD
    UI[Desktop or CLI] --> Core[Validated case request]
    Core --> Broker[Read-only intake and job limits]
    Broker --> Worker[Restricted adapter worker]
    Worker --> Check[Validate result and record provenance]
    Check --> Store[Case evidence store]
    Store --> Review[Human review and redaction]
    Review --> Reports[Report snapshots]
    Review --> Approved[Approved fields only]
    Approved --> AI[Optional local AI]
    Approved --> MCP[Read-only MCP]
```

Only the coordinator grants file access. Workers receive bounded inputs. AI and MCP consume approved results and cannot initiate jobs. Store live cases, secrets, signing keys and generated reports outside the checkout.

## Feature ownership

[All nine feature groups](../features/README.md)

|Roadmap|Related folders|
|---|---|
|[01-advanced-reverse-engineering](../features/01-advanced-reverse-engineering/README.md)|[formats](../packages/adapters/formats/README.md) · [symbols](../apps/desktop/src/viewer/symbols/README.md) · [graphs](../apps/desktop/src/viewer/graphs/README.md)|
|[02-source-code-recovery](../features/02-source-code-recovery/README.md)|[reconstruction](../packages/adapters/reconstruction/README.md) · [resources](../packages/adapters/resources/README.md) · [source](../apps/desktop/src/viewer/source/README.md)|
|[03-license-authentication](../features/03-license-authentication/README.md)|[compliance](../packages/compliance/README.md) · [licenses](../packages/adapters/licenses/README.md) · [sbom](../packages/adapters/sbom/README.md)|
|[04-universal-file-analysis](../features/04-universal-file-analysis/README.md)|[identification](../packages/adapters/identification/README.md) · [formats](../packages/adapters/formats/README.md) · [archives](../packages/adapters/archives/README.md)|
|[05-malware-threat-intelligence](../features/05-malware-threat-intelligence/README.md)|[threat-reports](../packages/adapters/threat-reports/README.md) · [behavior-reports](../packages/adapters/behavior-reports/README.md) · [network-reports](../packages/adapters/network-reports/README.md)|
|[06-kernel-system-security](../features/06-kernel-system-security/README.md)|[system-reports](../packages/adapters/system-reports/README.md) · [memory-reports](../packages/adapters/memory-reports/README.md) · [signatures](../packages/adapters/signatures/README.md)|
|[07-digital-forensics](../features/07-digital-forensics/README.md)|[evidence](../packages/evidence/README.md) · [forensics](../apps/desktop/src/forensics/README.md) · [reports](../packages/reports/README.md)|
|[08-ai-intelligence](../features/08-ai-intelligence/README.md)|[ai](../packages/ai/README.md) · [mcp](../packages/mcp/README.md) · [mcp-server](../apps/mcp-server/README.md)|
|[09-professional-workspace](../features/09-professional-workspace/README.md)|[desktop](../apps/desktop/README.md) · [cli](../apps/cli/README.md) · [plugins](../packages/plugins/README.md)|

## Directory index

Existing modules and proposed extensions share the same tree. The desktop preview currently uses the files directly inside `apps/desktop`.

### apps

- [apps](../apps/README.md) — User-facing entry points
  - [cli](../apps/cli/README.md) — Command-line presentation of approved local results
    - [commands](../apps/cli/commands/README.md)
    - [output](../apps/cli/output/README.md)
  - [desktop](../apps/desktop/README.md)
    - [native](../apps/desktop/native/README.md) — Future desktop host and platform integration
      - [ipc](../apps/desktop/native/ipc/README.md) — Typed requests across the desktop trust boundary
      - [permissions](../apps/desktop/native/permissions/README.md) — Minimal webview capabilities per window
    - [src](../apps/desktop/src/README.md) — Desktop presentation and session state
      - [accessibility](../apps/desktop/src/accessibility/README.md)
      - [assistant](../apps/desktop/src/assistant/README.md) — Cited answers and model availability
      - [cases](../apps/desktop/src/cases/README.md)
      - [components](../apps/desktop/src/components/README.md) — Reusable controls and accessible status indicators
      - [dashboard](../apps/desktop/src/dashboard/README.md)
      - [engines](../apps/desktop/src/engines/README.md) — Engine version, license and availability display
      - [explorer](../apps/desktop/src/explorer/README.md)
      - [forensics](../apps/desktop/src/forensics/README.md) — Evidence timelines and custody views
      - [i18n](../apps/desktop/src/i18n/README.md) — Translation resources and locale-aware dates
      - [licensing](../apps/desktop/src/licensing/README.md) — License findings and attribution review
      - [reports](../apps/desktop/src/reports/README.md)
      - [settings](../apps/desktop/src/settings/README.md)
        - [mcp](../apps/desktop/src/settings/mcp/README.md) — Workspace selection and read-only client permissions
      - [shell](../apps/desktop/src/shell/README.md) — Window layout, keyboard navigation and panel routing
      - [state](../apps/desktop/src/state/README.md) — Session selections, task progress and reset behavior
      - [theme](../apps/desktop/src/theme/README.md) — Colors, typography, spacing and contrast tokens
      - [threats](../apps/desktop/src/threats/README.md) — Imported verdicts, confidence and disputed results
      - [viewer](../apps/desktop/src/viewer/README.md)
        - [graphs](../apps/desktop/src/viewer/graphs/README.md) — Read-only control flow and dependency diagrams
        - [hex](../apps/desktop/src/viewer/hex/README.md) — Bounded byte ranges and offsets
        - [resources](../apps/desktop/src/viewer/resources/README.md) — Resource inventory with inert previews
        - [source](../apps/desktop/src/viewer/source/README.md) — Plain text and reconstruction labels
        - [symbols](../apps/desktop/src/viewer/symbols/README.md) — Symbol tables and provenance labels
  - [mcp-server](../apps/mcp-server/README.md) — Read-only local MCP application entry point
  - [worker](../apps/worker/README.md) — Isolated parser process entry point

### packages

- [packages](../packages/README.md)
  - [adapters](../packages/adapters/README.md) — Read-only analysis boundaries
    - [archives](../packages/adapters/archives/README.md)
    - [behavior-reports](../packages/adapters/behavior-reports/README.md) — Validated offline behavior summaries
    - [formats](../packages/adapters/formats/README.md)
      - [android](../packages/adapters/formats/android/README.md) — Android package and manifest metadata
      - [elf](../packages/adapters/formats/elf/README.md) — ELF headers and section inventories
      - [java](../packages/adapters/formats/java/README.md) — Java archive and class metadata
      - [macho](../packages/adapters/formats/macho/README.md) — Mach-O architecture and segment metadata
      - [managed](../packages/adapters/formats/managed/README.md) — Managed assembly metadata
      - [pe](../packages/adapters/formats/pe/README.md) — Windows executable and driver metadata
      - [scripts](../packages/adapters/formats/scripts/README.md) — Inert script type and encoding identification
    - [identification](../packages/adapters/identification/README.md) — File type evidence and ambiguous matches
    - [licenses](../packages/adapters/licenses/README.md)
    - [memory-reports](../packages/adapters/memory-reports/README.md) — Imported memory forensic findings
    - [metadata](../packages/adapters/metadata/README.md)
    - [network-reports](../packages/adapters/network-reports/README.md) — Imported network observations and timestamps
    - [reconstruction](../packages/adapters/reconstruction/README.md) — Authorized reconstructed text with uncertainty and origin
    - [resources](../packages/adapters/resources/README.md) — Resource descriptors and safe preview limits
    - [sbom](../packages/adapters/sbom/README.md)
    - [signatures](../packages/adapters/signatures/README.md)
    - [symbols](../packages/adapters/symbols/README.md) — Normalized symbol and dependency records
    - [system-reports](../packages/adapters/system-reports/README.md) — Offline driver and integrity summaries
    - [threat-reports](../packages/adapters/threat-reports/README.md) — Imported scanner verdicts and signature versions
  - [ai](../packages/ai/README.md) — Optional model integrations
    - [citations](../packages/ai/citations/README.md)
    - [cloud](../packages/ai/cloud/README.md) — Consent-gated provider interfaces
    - [consent](../packages/ai/consent/README.md)
    - [evaluation](../packages/ai/evaluation/README.md) — Evidence grounding and uncertainty checks
    - [local](../packages/ai/local/README.md)
    - [models](../packages/ai/models/README.md) — Model provenance, license and memory requirements
  - [compliance](../packages/compliance/README.md) — Software compliance review
    - [attribution](../packages/compliance/attribution/README.md) — Copyright notices and third-party credits
    - [authentication](../packages/compliance/authentication/README.md) — Redacted privacy and authentication policy findings
    - [cyclonedx](../packages/compliance/cyclonedx/README.md) — CycloneDX inventory validation and version tracking
    - [policies](../packages/compliance/policies/README.md) — License compatibility decisions and review exceptions
    - [spdx](../packages/compliance/spdx/README.md) — SPDX document validation and version tracking
  - [contracts](../packages/contracts/README.md) — Shared data contracts
    - [adapters](../packages/contracts/adapters/README.md) — Engine capabilities and bounded response formats
    - [cases](../packages/contracts/cases/README.md)
    - [errors](../packages/contracts/errors/README.md) — Stable error codes and sanitized user messages
    - [events](../packages/contracts/events/README.md)
    - [evidence](../packages/contracts/evidence/README.md)
    - [findings](../packages/contracts/findings/README.md)
    - [inventory](../packages/contracts/inventory/README.md) — Package identities, versions, licenses and source references
    - [jobs](../packages/contracts/jobs/README.md) — Task states, cancellation and partial outcomes
    - [reports](../packages/contracts/reports/README.md)
  - [core](../packages/core/README.md) — Job coordination and lifecycle
    - [cache](../packages/core/cache/README.md)
    - [cancellation](../packages/core/cancellation/README.md) — Timeout and user cancellation propagation
    - [configuration](../packages/core/configuration/README.md) — Validated settings and safe offline defaults
    - [errors](../packages/core/errors/README.md) — Recoverable failures and cleanup rules
    - [jobs](../packages/core/jobs/README.md)
    - [limits](../packages/core/limits/README.md)
    - [logging](../packages/core/logging/README.md)
    - [orchestration](../packages/core/orchestration/README.md)
    - [registry](../packages/core/registry/README.md) — Discover approved and versioned analysis adapters
    - [validation](../packages/core/validation/README.md) — Request schema checks before dispatch
  - [evidence](../packages/evidence/README.md) — Case and evidence lifecycle
    - [cases](../packages/evidence/cases/README.md) — Case identifiers and authorized membership
    - [correlation](../packages/evidence/correlation/README.md) — Links between observations and supporting evidence
    - [custody](../packages/evidence/custody/README.md)
    - [intake](../packages/evidence/intake/README.md) — Selected file identity and read-only intake
    - [integrity](../packages/evidence/integrity/README.md)
    - [review](../packages/evidence/review/README.md) — Reviewer decisions and false-positive history
    - [storage](../packages/evidence/storage/README.md)
      - [migrations](../packages/evidence/storage/migrations/README.md) — Versioned schema upgrades and rollback checks
      - [recovery](../packages/evidence/storage/recovery/README.md) — Backup validation and restore procedures
      - [sqlite](../packages/evidence/storage/sqlite/README.md) — Case database access and transactions
    - [timeline](../packages/evidence/timeline/README.md)
  - [mcp](../packages/mcp/README.md) — Read-only client integration
    - [audit](../packages/mcp/audit/README.md)
    - [authorization](../packages/mcp/authorization/README.md)
    - [limits](../packages/mcp/limits/README.md) — Request quotas and response size caps
    - [resources](../packages/mcp/resources/README.md) — Approved case summaries and inventory views
    - [schemas](../packages/mcp/schemas/README.md)
    - [transport](../packages/mcp/transport/README.md) — Local stdio message handling
  - [plugins](../packages/plugins/README.md) — Optional extension lifecycle
    - [manifests](../packages/plugins/manifests/README.md) — Extension metadata and compatibility constraints
    - [permissions](../packages/plugins/permissions/README.md) — Review of declared extension permissions
  - [privacy](../packages/privacy/README.md) — Personal data handling
    - [consent](../packages/privacy/consent/README.md) — Explicit per-transfer approvals
    - [projections](../packages/privacy/projections/README.md) — Approved field allowlists for reports and clients
    - [redaction](../packages/privacy/redaction/README.md)
    - [retention](../packages/privacy/retention/README.md)
  - [reports](../packages/reports/README.md) — Reproducible report generation
    - [csv](../packages/reports/csv/README.md)
    - [html](../packages/reports/html/README.md)
    - [json](../packages/reports/json/README.md)
    - [locales](../packages/reports/locales/README.md) — Translated labels and terminology review
    - [manifests](../packages/reports/manifests/README.md)
    - [pdf](../packages/reports/pdf/README.md)
    - [snapshots](../packages/reports/snapshots/README.md) — Immutable finding sets and evidence references
    - [templates](../packages/reports/templates/README.md) — Executive and technical report layouts
  - [security](../packages/security/README.md) — Application isolation and integrity policy
    - [audit](../packages/security/audit/README.md) — Local event provenance and access history
    - [integrity](../packages/security/integrity/README.md) — Dependency and update verification rules
    - [isolation](../packages/security/isolation/README.md) — Restricted worker access and resource budgets
    - [permissions](../packages/security/permissions/README.md) — Case-scoped access decisions

### config

- [config](../config/README.md) — Versioned configuration specifications
  - [defaults](../config/defaults/README.md) — Offline preferences with optional providers disabled
  - [profiles](../config/profiles/README.md) — Minimal and optional installation choices
  - [schemas](../config/schemas/README.md) — Settings validation and supported versions

### tests

- [tests](../tests/README.md) — Quality assurance
  - [accessibility](../tests/accessibility/README.md) — Focus order, screen reader labels and contrast
  - [benchmarks](../tests/benchmarks/README.md)
  - [compatibility](../tests/compatibility/README.md)
    - [mcp](../tests/compatibility/mcp/README.md) — Read-only MCP client compatibility cases
    - [platforms](../tests/compatibility/platforms/README.md) — Windows, Linux and macOS behavior comparisons
  - [contracts](../tests/contracts/README.md) — Producer and consumer schema compatibility
  - [end-to-end](../tests/end-to-end/README.md) — Local import to report workflows using synthetic data
  - [fixtures](../tests/fixtures/README.md)
    - [generators](../tests/fixtures/generators/README.md) — Deterministic synthetic data builders
  - [integration](../tests/integration/README.md)
  - [packaging](../tests/packaging/README.md) — Clean install, upgrade and uninstall checks
  - [regression](../tests/regression/README.md)
  - [robustness](../tests/robustness/README.md)
  - [security](../tests/security/README.md) — Isolation, permission and redaction assertions
  - [ui](../tests/ui/README.md)
  - [unit](../tests/unit/README.md)

### tools

- [tools](../tools/README.md) — Developer utilities
  - [build](../tools/build/README.md) — Repeatable application builds
  - [licenses](../tools/licenses/README.md) — Dependency notice collection and comparison
  - [release](../tools/release/README.md) — Release inventory and digest generation

### distribution

- [distribution](../distribution/README.md) — Platform packaging
  - [linux](../distribution/linux/README.md)
    - [packages](../distribution/linux/packages/README.md) — Linux package definitions
  - [macos](../distribution/macos/README.md)
    - [bundles](../distribution/macos/bundles/README.md) — Application bundle definitions
  - [manifests](../distribution/manifests/README.md) — Published artifact metadata schemas
  - [signing](../distribution/signing/README.md) — Signing procedures and public verification instructions
  - [updates](../distribution/updates/README.md) — Update channel metadata and rollback policy
  - [windows](../distribution/windows/README.md)
    - [installer](../distribution/windows/installer/README.md) — Windows installation and removal specifications

### docs

- [docs](../docs/README.md) — Engineering and user documentation
  - [decisions](../docs/decisions/README.md)
  - [design](../docs/design/README.md)
  - [integrations](../docs/integrations/README.md) — Adapter and client onboarding requirements
  - [licensing](../docs/licensing/README.md)
  - [operations](../docs/operations/README.md) — Backup, restore and offline maintenance instructions
  - [release](../docs/release/README.md)
  - [security](../docs/security/README.md) — Trust boundaries, privacy review and disclosure guidance
  - [user-guide](../docs/user-guide/README.md) — Case workflows and report interpretation
