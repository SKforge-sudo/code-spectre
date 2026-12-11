# CODE SPECTRE · Initial selection review · 11 December 2026

[Repository observations](UPSTREAM.md) screen candidates for follow-up. Cost estimates below are qualitative. No engine was installed, benchmarked, audited or cleared for distribution. Before admission review a pinned tree, release cadence, security support, bundled notices, rules and data rights. Compare peak memory, startup and elapsed time on identical benign Windows fixtures. Reject unsupported builds, duplicate functionality or unbounded parsing.

## Foundation

[REA overview](https://github.com/morluto/rea) describes shared CLI and MCP tooling. [Upstream LICENSE](https://raw.githubusercontent.com/morluto/rea/main/LICENSE) checked directly and [preserved](rea-LICENSE.txt). MIT, Copyright (c) 2026 morluto. Keep the copyright and permission notice with copies or substantial portions. Its broad agent tool surface exceeds a results-only interface. Use as reference only. No code imported. MIT does not clear bundled dependencies.

## Candidate decisions

|Area|Shortlist and fit|Deferred options and constraints|
|---|---|---|
|Read-only formats|LIEF offers one native PE, ELF and Mach-O parser. Restrict to metadata in a separate worker. Capstone is a narrower optional instruction decoder.|pefile and pyelftools duplicate individual formats and add Python. LLVM is a large toolchain. [GNU Binutils](https://www.gnu.org/software/binutils/) includes GNU Strings. Review GPL obligations before redistribution.|
|Desktop overlap|Ghidra offers broad analysis but JVM startup and memory warrant a separate optional profile.|Rizin and radare2 duplicate broad functionality. Cutter adds a second GUI. Keep all outside base.|
|Managed formats|JADX for Android and ILSpy for managed assemblies merit separate runtime evaluations. Treat rendered output as untrusted reconstruction.|Apktool overlaps Android resources. dex2jar last observed push in 2024. CFR and Fernflower (IntelliJ tree) overlap Java review. uncompyle6 and decompyle3 need per-bytecode-version validation.|
|Identification|libmagic for bounded identification and libarchive for listing only, after reviewing license exceptions and data files.|ExifTool adds Perl. Detect It Easy adds signature data. Binwalk extraction is unnecessary. FLOSS and capa carry extra processing and rule review costs.|
|Threat reports|Prefer imported results. Evaluate YARA-X versus legacy YARA on rule compatibility. ClamAV signature updates and memory require opt-in.|VirusTotal API is external even with vt-py. Exclude from offline core. MITRE ATT&CK data and classification rules require provenance, version and redistribution checks. A match alone cannot establish malware.|
|Forensics|[SQLite](https://sqlite.org/copyright.html) public-domain core for case records. liblnk and libevtx are narrow optional parsers.|Autopsy duplicates the desktop. Sleuth Kit disk processing, Plaso timelines and Volatility 3 memory processing require separate resource and license review. RegRipper adds a Perl runtime.|
|Compliance|Syft for offline inventory with SPDX and CycloneDX exports. Validate samples against versioned schemas before adding dedicated libraries.|ScanCode Toolkit and ORT add broader workflows. Grype, Trivy and OSV-Scanner overlap and require advisory freshness. Exclude from preview.|
|Isolation|Imported reports only. VirtualBox needs host drivers and distinct extension terms. QEMU varies by accelerator and host. Neither approved.|Wireshark duplicates UI. TShark, Zeek and Suricata introduce packet parsing, resource and rule obligations. Defer live processing.|
|Assistant|Compare llama.cpp embedded footprint with Ollama local service lifecycle. Select one after memory measurements. Check model weights separately, including [Qwen2.5 1.5B Instruct](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct).|No model approved. Cloud providers require per-transfer approval. Review TypeScript MCP SDK license at pinned release and account for Node runtime.|
|UI|TypeScript and React support typed, interactive views. Lucide is optional after icon notice review.|Tauri and Rust can reuse system webviews on Windows. Python workers only for unique capabilities. Node limited to tooling where possible.|

Additional sources for release review include [SPDX](https://spdx.dev/), [CycloneDX](https://cyclonedx.org/), [VirusTotal terms](https://www.virustotal.com/go/terms-of-service/) and [VirtualBox licensing](https://www.virtualbox.org/wiki/Licensing_FAQ). Product terms and project metadata are different evidence. Recheck both before shipping.
