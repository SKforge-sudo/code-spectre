# CODE SPECTRE · Preview privacy

|Data|Current handling|Operator action|
|---|---|---|
|Selected files|The page holds browser file references. A viewer reads at most 4,096 bytes per selection.|Use benign authorized samples. Keep originals outside the checkout.|
|Cases and searches|The application stores temporary case state in memory. It does not write a case database.|Reload or close the tab to clear application state.|
|Inventory downloads|JSON contains case name, timestamp, preview version, scope, file IDs, names, sizes and source labels.|Inspect names before sharing. Delete or retain exports according to your policy.|

The preview includes no analytics, upload, cloud model or remote scanner. The browser, extensions, operating system, download history and synced folders have their own retention policies. Closing the tab does not erase downloaded files or guarantee secure deletion.

Website, GitHub, Discord and npm access are separate network activities. The saved preview can run offline. See [security reporting](SECURITY.md) for accidental exposure and [AI integration](AI_INTEGRATION.md) for proposed consent controls.
