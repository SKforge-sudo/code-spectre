# CODE SPECTRE · Installation and first case

## Use the browser preview

Download [code-spectre.html](apps/desktop/code-spectre.html) with GitHub's **Download raw file** control. Use the file and [SHA256SUMS](apps/desktop/SHA256SUMS) from the same commit. The HTML includes the interface, synthetic demo data and icon notices. It works offline without npm, a cloud account or a native installer.

Use a modern browser that permits JavaScript, local files and downloads. The automated smoke test covers Chromium on Linux. Windows and macOS support remains unverified. No minimum RAM or CPU figures have been established.

### Check the download

From the directory containing both files, use one of these checks.

|Environment|Command|
|---|---|
|Linux with GNU coreutils|`sha256sum -c SHA256SUMS`|
|macOS|`shasum -a 256 -c SHA256SUMS`|
|Windows PowerShell|`Get-FileHash .\code-spectre.html -Algorithm SHA256`|

Compare PowerShell's hash with the text file, ignoring letter case. Stop if the values differ. This checksum is unsigned.

### Open the workspace

Open the saved file in your browser. If your environment permits local hosting and restricts direct HTML navigation, use a directory containing only the preview files. Run this command from that directory.

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Visit `http://127.0.0.1:4173/code-spectre.html`. Stop the server with Ctrl+C. Keep case files outside the served directory.

### Walk through a case

1. Open **workspace.json** in the demo case. Hex offsets start at zero. Text view uses UTF-8 and replaces invalid sequences.
2. Choose **New case**, enter a name and select **Create case**. Import benign files or drop them into the workspace. Keep each case within 100 files.
3. Filter by filename in **File explorer**. The extension column reflects the name. No file-type validation or scanning occurs.
4. Open **Reports → Export JSON** to save `case-inventory.json`. It excludes file contents and hashes. A reload clears temporary cases. Delete any downloaded inventory separately.

## Rebuild from source

From a [repository checkout](CONTRIBUTING.md), run the following in a POSIX shell. npm needs registry access or a populated cache.

```sh
cd apps/desktop
npm ci --ignore-scripts
node --check app.js
node build.cjs
sha256sum -c SHA256SUMS
cd ../..
```

For intended preview changes, inspect the HTML diff before regenerating the digest with `sha256sum code-spectre.html > SHA256SUMS` in `apps/desktop`. Review both files together. If the build reports a notice mismatch, compare the installed license against [the reviewed text](docs/licensing/lucide.txt) before updating anything.
