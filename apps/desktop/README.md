# CODE SPECTRE · Desktop preview

[Run the preview](../../INSTALLATION.md) · [Verify a change](../../TESTING.md) · [System design](../../ARCHITECTURE.md)

|File|Responsibility|
|---|---|
|[index.in](index.in)|Document structure, content security policy, sidebar and dialogs.|
|[style.css](style.css)|Responsive layout, contrast and focus styles.|
|[app.js](app.js)|Temporary cases, demo data, bounded viewers, search and inventory export.|
|[build.cjs](build.cjs)|Embeds the feature catalog, icon SVGs, CSS, JavaScript and license notices.|
|[package-lock.json](package-lock.json)|Pins the icon package and integrity digest.|
|[code-spectre.html](code-spectre.html)|Generated offline preview. Rebuild from the sources above.|
|[SHA256SUMS](SHA256SUMS)|Unsigned digest for the generated HTML.|

The [presentation modules](src/README.md) and [native host](native/README.md) describe the proposed desktop design. Today's preview runs entirely in the browser.
