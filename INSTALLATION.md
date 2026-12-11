# Offline frontend preview

Download apps/desktop/code-spectre.html and open in a modern browser that allows local HTML. If local files are disabled, serve only the desktop directory on loopback with python -m http.server 4173 --bind 127.0.0.1 --directory apps/desktop and open http://127.0.0.1:4173/code-spectre.html. Stop with Ctrl+C.

To rebuild from source use Node.js 22 and npm in apps/desktop. Run npm ci --ignore-scripts followed by node build.cjs. Only the initial dependency download needs connectivity. No desktop installer exists.

Try a synthetic file in Demo case, then create a temporary case and import a benign text file. Select a row for a read-only first 4096 bytes. Reports exports a JSON file inventory including names. Reload clears session state.
