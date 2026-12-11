# CODE SPECTRE · Capability register

Preview results apply only to the listed browser interactions. Candidate names are provisional. Review means no engine or license cleared. UI means original frontend with Lucide ISC and MIT icons. Governance rows have no runtime dependency. W means Windows target only, no supported build. Gate means deferred until preview approval and individual scope review. Design means documentation only. Preview rows refer to tests/ui/preview.py and Linux Chromium only.

|ID|Capability|Status|Candidate and license|Platform|Tests|Verified|Limitation|Security control|
|---|---|---|---|---|---|---|---|---|
|CS-01-01|Private repository|Owner override|Governance|—|None|—|Public approved|Private review|
|CS-01-02|Studio identity and founder|Design|Governance|—|None|—|Pending review|Private review|
|CS-01-03|Community and website|Design|Governance|—|None|—|Pending review|Private review|
|CS-01-04|Target date|Design|Governance|—|None|—|Pending review|Private review|
|CS-01-05|Free open source distribution|Design|Governance|—|None|—|Pending review|Private review|
|CS-01-06|Enterprise quality gates|Design|Governance|—|None|—|Pending review|Private review|
|CS-02-01|Global research|Design|Governance|—|None|—|Pending review|Private review|
|CS-02-02|REA license|Design|Governance|—|None|—|Pending review|Private review|
|CS-02-03|Foundation decision|Design|Governance|—|None|—|Pending review|Private review|
|CS-02-04|Upstream notices|Design|Governance|—|None|—|Pending review|Private review|
|CS-02-05|Contributor credits|Design|Governance|—|None|—|Pending review|Private review|
|CS-02-06|Original branding|Design|Governance|—|None|—|Pending review|Private review|
|CS-03-01|Adapter selection|Design|Governance|—|None|—|Pending review|Private review|
|CS-03-02|License checks|Design|Governance|—|None|—|Pending review|Private review|
|CS-03-03|Maintenance checks|Design|Governance|—|None|—|Pending review|Private review|
|CS-03-04|Performance baselines|Design|Governance|—|None|—|Pending review|Private review|
|CS-03-05|Security assessment|Design|Governance|—|None|—|Pending review|Private review|
|CS-03-06|Dependency deduplication|Design|Governance|—|None|—|Pending review|Private review|
|CS-04-01|Native inspection|Gate|LIEF Apache-2.0|W|None|—|Unbuilt|Least privilege|
|CS-04-02|Symbols|Gate|LIEF Apache-2.0|W|None|—|Unbuilt|Least privilege|
|CS-04-03|Imports|Gate|LIEF Apache-2.0|W|None|—|Unbuilt|Least privilege|
|CS-04-04|Exports|Gate|LIEF Apache-2.0|W|None|—|Unbuilt|Least privilege|
|CS-04-05|Dependencies|Gate|LIEF Apache-2.0|W|None|—|Unbuilt|Least privilege|
|CS-04-06|PE|Gate|LIEF Apache-2.0|W|None|—|Unbuilt|Least privilege|
|CS-04-07|ELF|Gate|LIEF Apache-2.0|W|None|—|Unbuilt|Least privilege|
|CS-04-08|Mach-O|Gate|LIEF Apache-2.0|W|None|—|Unbuilt|Least privilege|
|CS-04-09|Read-only inspection|Gate|LIEF Apache-2.0|W|None|—|Unbuilt|Least privilege|
|CS-04-10|Disassembly|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-11|Decompilation|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-12|Assembly explorer|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-13|Functions|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-14|Control flow|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-15|Cross references|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-16|Compiler detection|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-17|Framework detection|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-18|Language detection|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-19|x86|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-20|x64|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-21|ARM|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-04-22|ARM64|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-05-01|EXE|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-02|DLL|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-03|SYS|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-04|SO|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-05|ELF|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-06|BIN|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-07|PYC|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-08|Native pseudocode|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-09|Source preview|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-10|Highlighting|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-11|Resources|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-12|Manifest|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-13|Images|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-14|Icons|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-15|Artifact export|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-16|Reconstruction confidence|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-17|Original versus reconstructed label|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-18|C|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-19|C++|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-20|Python|Gate|Review|W|None|—|Unbuilt|Label reconstruction|
|CS-05-21|APK|Gate|JADX Apache-2.0|W|None|—|Unbuilt|Label reconstruction|
|CS-05-22|DEX|Gate|JADX Apache-2.0|W|None|—|Unbuilt|Label reconstruction|
|CS-05-23|JAR|Gate|JADX Apache-2.0|W|None|—|Unbuilt|Label reconstruction|
|CS-05-24|Java bytecode|Gate|JADX Apache-2.0|W|None|—|Unbuilt|Label reconstruction|
|CS-05-25|.NET|Gate|ILSpy MIT|W|None|—|Unbuilt|Label reconstruction|
|CS-05-26|C#|Gate|ILSpy MIT|W|None|—|Unbuilt|Label reconstruction|
|CS-05-27|Managed decompilation|Gate|ILSpy MIT|W|None|—|Unbuilt|Label reconstruction|
|CS-06-01|License architecture|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-02|KeyAuth presence|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-03|Authentication SDK inventory|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-04|HWID privacy|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-05|Online license|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-06|Offline license|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-07|Subscriptions|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-08|Expiration|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-09|Certificates|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-10|Digital signatures|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-11|Crypto standards|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-12|Authentication privacy|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-13|Redacted configuration|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-14|Credential risk summaries only|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-15|Copyright notices|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-16|Enterprise compliance reports|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-17|Protocol policy review|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-18|Server configuration policy|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-19|Session policy|Gate|Review|W|None|—|Unbuilt|Redact values|
|CS-06-20|Dependency licenses|Gate|Syft Apache-2.0|W|None|—|Unbuilt|Redact values|
|CS-06-21|Open-source compliance|Gate|Syft Apache-2.0|W|None|—|Unbuilt|Redact values|
|CS-06-22|SPDX|Gate|Syft Apache-2.0|W|None|—|Unbuilt|Redact values|
|CS-06-23|CycloneDX|Gate|Syft Apache-2.0|W|None|—|Unbuilt|Redact values|
|CS-06-24|SBOM|Gate|Syft Apache-2.0|W|None|—|Unbuilt|Redact values|
|CS-07-01|EXE|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-02|DLL|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-03|SYS|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-04|MSI|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-05|APK|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-06|DEX|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-07|JAR|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-08|SO|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-09|ELF|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-10|Mach-O|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-11|BIN|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-12|VBS|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-13|BAT|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-14|PS1|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-15|PY|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-16|PYC|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-17|LNK|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-18|ZIP|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-19|Embedded archives|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-20|Automatic identification|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-21|Headers|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-22|Validation|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-23|Metadata|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-24|Safe archive listing|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-25|Malformed input|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-26|Archive bombs|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-07-27|Traversal prevention|Gate|Review|W|None|—|Unbuilt|Bound reads|
|CS-08-01|Static analysis|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-02|YARA|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-03|ClamAV|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-04|VirusTotal consent|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-05|Signature classification|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-06|Behaviour indicators|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-07|Obfuscation indicators|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-08|Packer indicators|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-09|Entropy|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-10|IOC review|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-11|ATT&CK classification|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-12|Threat correlation|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-13|Imported capture review|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-14|Evidence-based risk|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-15|False positives|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-08-16|No heuristic-only verdict|Gate|Review|W|None|—|Unbuilt|Require evidence|
|CS-09-01|VirtualBox assessment|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-02|QEMU assessment|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-03|Disposable VM|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-04|Snapshots|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-05|Network isolation|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-06|Limits|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-07|Operator approval|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-08|Host protection|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-09|Imported reports|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-10|Process activity|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-11|Filesystem activity|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-12|Network activity|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-13|No auto execution|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-09-14|AI and MCP execution prohibition|Gate|Review|W|None|—|Unbuilt|Imports only|
|CS-10-01|Driver inspection|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-10-02|Driver metadata|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-10-03|Signature verification|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-10-04|Rootkit indicators|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-10-05|Memory operation indicators|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-10-06|Hook indicators|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-10-07|API classification|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-10-08|Process artifacts|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-10-09|Module artifacts|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-10-10|Offline memory|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-10-11|System integrity|Gate|Review|W|None|—|Unbuilt|Offline only|
|CS-11-01|Author metadata|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-02|Developer metadata|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-03|Branding|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-04|Watermarks|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-05|Copyright|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-06|Website|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-07|Discord|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-08|GitHub|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-09|Timestamps|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-10|Strings|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-11|Integrity|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-12|MD5 legacy|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-13|SHA-1 legacy|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-14|SHA-256|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-15|SHA-512|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-16|Attribution uncertainty|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-17|Original preservation|Gate|Review|W|None|—|Unbuilt|Preserve source|
|CS-11-18|Correlation|Gate|SQLite public domain|W|None|—|Unbuilt|Preserve source|
|CS-11-19|Timeline|Gate|SQLite public domain|W|None|—|Unbuilt|Preserve source|
|CS-11-20|Case ID|Gate|SQLite public domain|W|None|—|Unbuilt|Preserve source|
|CS-11-21|Chain of custody|Gate|SQLite public domain|W|None|—|Unbuilt|Preserve source|
|CS-11-22|Evidence manifest|Gate|SQLite public domain|W|None|—|Unbuilt|Preserve source|
|CS-11-23|Case management|Partial|UI|Linux Chromium|UI smoke|Browser preview|Session only, text or inventory only|Preserve source|
|CS-11-24|Confidence|Gate|SQLite public domain|W|None|—|Unbuilt|Preserve source|
|CS-11-25|False positive review|Gate|SQLite public domain|W|None|—|Unbuilt|Preserve source|
|CS-12-01|Local default|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-02|Cloud consent|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-03|Code explanation|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-04|Evidence summary|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-05|Finding explanation|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-06|Classification|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-07|Reports|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-08|Multilingual output|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-09|Approved result queries|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-10|Model selection|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-11|Resource awareness|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-12|Confidence|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-13|Limitations|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-14|Evidence citations|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-15|Untrusted content isolation|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-12-16|Multi-engine selection|Gate|Review|W|None|—|Unbuilt|Cite evidence|
|CS-13-01|MCP server|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-02|Codex|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-03|Claude Code|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-04|Claude Desktop|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-05|Cursor|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-06|VS Code|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-07|Other clients|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-08|Forensic results|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-09|Metadata|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-10|Hashes|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-11|Dependencies|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-12|Compliance|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-13|Threat classifications|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-14|Case summaries|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-15|Workspace permission|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-16|Least privilege|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-17|Validation|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-18|JSON|Partial|UI|Linux Chromium|UI smoke|Browser preview|Session only, text or inventory only|Approved IDs only|
|CS-13-19|Audit log|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-20|Rate limits|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-21|Redaction|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-22|Filesystem confinement|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-23|No shell|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-24|No uploads|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-25|Installation|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-13-26|Compatibility tests|Gate|Review|W|None|—|Unbuilt|Approved IDs only|
|CS-14-01|Dark theme|Partial|UI|Browser|Pending|—|Preview only|Escape all content|
|CS-14-02|Branding|Partial|UI|Browser|Pending|—|Preview only|Escape all content|
|CS-14-03|Drag and drop|Partial|UI|Browser|Pending|—|Preview only|Escape all content|
|CS-14-04|Dashboard|Partial|UI|Linux Chromium|UI smoke|Browser preview|Session only, text or inventory only|Escape all content|
|CS-14-05|File explorer|Partial|UI|Linux Chromium|UI smoke|Browser preview|Session only, text or inventory only|Escape all content|
|CS-14-06|Source viewer|Partial|UI|Linux Chromium|UI smoke|Browser preview|Session only, text or inventory only|Escape all content|
|CS-14-07|Read-only hex|Partial|UI|Linux Chromium|UI smoke|Browser preview|Session only, text or inventory only|Escape all content|
|CS-14-08|Resources|Queued|UI|W|None|—|Unbuilt|Escape all content|
|CS-14-09|Symbols|Queued|UI|W|None|—|Unbuilt|Escape all content|
|CS-14-10|Control flow|Queued|UI|W|None|—|Unbuilt|Escape all content|
|CS-14-11|Dependencies|Queued|UI|W|None|—|Unbuilt|Escape all content|
|CS-14-12|License dashboard|Queued|UI|W|None|—|Unbuilt|Escape all content|
|CS-14-13|Malware dashboard|Queued|UI|W|None|—|Unbuilt|Escape all content|
|CS-14-14|Forensic workspace|Queued|UI|W|None|—|Unbuilt|Escape all content|
|CS-14-15|Assistant|Queued|UI|W|None|—|Unbuilt|Escape all content|
|CS-14-16|MCP settings|Queued|UI|W|None|—|Unbuilt|Escape all content|
|CS-14-17|Engines|Partial|UI|Browser|Pending|—|Preview only|Escape all content|
|CS-14-18|Cases|Partial|UI|Linux Chromium|UI smoke|Browser preview|Session only, text or inventory only|Escape all content|
|CS-14-19|Report center|Partial|UI|Linux Chromium|UI smoke|Browser preview|Session only, text or inventory only|Escape all content|
|CS-14-20|Settings|Partial|UI|Browser|Pending|—|Preview only|Escape all content|
|CS-14-21|Accessibility|Partial|UI|Browser|Pending|—|Preview only|Escape all content|
|CS-14-22|Owner preview|Partial|UI|Browser|Pending|—|Preview only|Escape all content|
|CS-14-23|Multi-file selection|Partial|UI|Browser|Pending|—|Preview only|Escape all content|
|CS-14-24|Honest progress|Queued|UI|W|None|—|Unbuilt|Escape all content|
|CS-15-01|Rust|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-02|Python|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-03|TypeScript|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-04|React|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-05|Tauri|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-06|SQLite|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-07|Node|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-08|Adapter boundaries|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-09|Failure handling|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-10|Cancellation|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-11|Limits|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-12|Cache|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-13|Structured logs|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-14|Windows|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-15|Linux|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-16|macOS|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-17|CLI|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-18|GUI|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-15-19|Plugin support|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-16-01|PDF|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-02|JSON|Partial|UI|Linux Chromium|UI smoke|Browser preview|Session only, text or inventory only|Escape exports|
|CS-16-03|HTML|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-04|CSV|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-05|Manifest|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-06|Technical report|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-07|Executive summary|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-08|Compliance report|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-09|Malware report|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-10|Forensic report|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-11|Evidence references|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-12|Versions|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-13|Timestamps|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-14|Confidence|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-16-15|Limitations|Gate|Review|W|None|—|Unbuilt|Escape exports|
|CS-17-01|No keys|Design|Governance|—|None|—|Pending review|Private review|
|CS-17-02|No HWID lock|Design|Governance|—|None|—|Pending review|Private review|
|CS-17-03|No registration|Design|Governance|—|None|—|Pending review|Private review|
|CS-17-04|No subscription|Design|Governance|—|None|—|Pending review|Private review|
|CS-17-05|Offline core|Design|Governance|—|None|—|Pending review|Private review|
|CS-17-06|External cost disclosure|Design|Governance|—|None|—|Pending review|Private review|
|CS-18-01|Secure defaults|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-02|Read-only evidence|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-03|Dependency integrity|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-04|Signing|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-05|SHA-256 checksums|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-06|Secrets management|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-07|Validation|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-08|Parser isolation|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-09|Local storage|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-10|Consent|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-11|Audit log|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-12|Privacy controls|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-13|Disclosure policy|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-14|Verified updates|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-15|Backup|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-16|Restore|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-18-17|No silent transmission|Gate|Review|W|None|—|Unbuilt|Fail closed|
|CS-19-01|Lightweight install|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-19-02|Optional engines|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-19-03|Deduplication|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-19-04|Memory budget|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-19-05|CPU limits|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-19-06|Background tasks|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-19-07|Cache|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-19-08|Offline use|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-19-09|Optional AI|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-19-10|Install profiles|Gate|Review|W|None|—|Unbuilt|Least privilege|
|CS-20-01|Traceability|Design|Governance|—|None|—|Pending review|Private review|
|CS-20-02|Unit|Design|Governance|—|None|—|Pending review|Private review|
|CS-20-03|Integration|Design|Governance|—|None|—|Pending review|Private review|
|CS-20-04|Parser robustness|Design|Governance|—|None|—|Pending review|Private review|
|CS-20-05|UI tests|Design|Governance|—|None|—|Pending review|Private review|
|CS-20-06|MCP tests|Design|Governance|—|None|—|Pending review|Private review|
|CS-20-07|Benchmarks|Design|Governance|—|None|—|Pending review|Private review|
|CS-20-08|Regression|Design|Governance|—|None|—|Pending review|Private review|
|CS-20-09|Benign fixtures|Design|Governance|—|None|—|Pending review|Private review|
|CS-21-01|Repository documents|Reviewed|Governance|Linux|tools/check.py|Local links and notices|External URLs checked selectively|Private disclosure route|
|CS-21-02|CI builds|Partial|Node.js|Linux|GitHub Actions|HTML rebuild and digest|Preview only|Locked install|
|CS-21-03|CI tests|Partial|Python|Linux|GitHub Actions|Register and links|UI tested locally|Synthetic fixtures|
|CS-21-04|Dependency checks|Design|Governance|—|None|—|Pending review|Private review|
|CS-21-05|Release integrity|Design|Governance|—|None|—|Pending review|Private review|
|CS-21-06|Feature branches|Design|Governance|—|None|—|Pending review|Private review|
|CS-21-07|Pull requests|Design|Governance|—|None|—|Pending review|Private review|
|CS-21-08|Private access|Owner override|Governance|—|None|—|Public approved|Private review|
|CS-22-01|Founder credit|Design|Governance|—|None|—|Pending review|Private review|
|CS-22-02|Pending alias exclusion|Design|Governance|—|None|—|Pending review|Private review|
|CS-23-01|Research|Design|Governance|—|None|—|Pending review|Private review|
|CS-23-02|Architecture|Design|Governance|—|None|—|Pending review|Private review|
|CS-23-03|Preview approval|Design|Governance|—|None|—|Pending review|Private review|
|CS-23-04|Defensive integration|Design|Governance|—|None|—|Pending review|Private review|
|CS-23-05|Forensics and reporting|Design|Governance|—|None|—|Pending review|Private review|
|CS-23-06|AI and MCP|Design|Governance|—|None|—|Pending review|Private review|
|CS-23-07|Hardening|Design|Governance|—|None|—|Pending review|Private review|
|CS-23-08|Packaging|Design|Governance|—|None|—|Pending review|Private review|
|CS-23-09|Release approval|Design|Governance|—|None|—|Pending review|Private review|
|CS-24-01|Build|Design|Governance|—|None|—|Pending review|Private review|
|CS-24-02|Source|Design|Governance|—|None|—|Pending review|Private review|
|CS-24-03|Installation|Design|Governance|—|None|—|Pending review|Private review|
|CS-24-04|Test evidence|Design|Governance|—|None|—|Pending review|Private review|
|CS-24-05|Inventory|Design|Governance|—|None|—|Pending review|Private review|
|CS-24-06|Assessment|Design|Governance|—|None|—|Pending review|Private review|
|CS-24-07|Release manifest|Design|Governance|—|None|—|Pending review|Private review|
|CS-24-08|Remaining roadmap|Design|Governance|—|None|—|Pending review|Private review|

The Features screen mirrors nine roadmap folders. Chromium UI tests verify the group count, workspace details and mobile width. This coverage tests navigation only.

Architecture review for CS-15-08 through CS-15-19 covers [folder ownership](architecture/README.md) and link validation via `python tools/check.py`. Runtime coverage remains unchanged.
