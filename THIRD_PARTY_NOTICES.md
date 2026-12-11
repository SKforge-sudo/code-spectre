# CODE SPECTRE · Third-party notices

The project's [GPL v3.0 license](LICENSE) remains unchanged. The preview package declares `GPL-3.0-only`. This review covers the distributed browser preview and its [npm lockfile](apps/desktop/package-lock.json) as of December 11, 2026.

|Material|Origin and authors|Terms and use|
|---|---|---|
|Lucide 0.468.0|[npm package](https://www.npmjs.com/package/lucide/v/0.468.0) · Lucide Contributors and Cole Bemis|[ISC notice](docs/licensing/lucide.txt). The sole locked development dependency supplies SVG markup embedded at build time.|
|Feather-derived artwork|[Feather v4.29.2 license](https://github.com/feathericons/feather/blob/v4.29.2/LICENSE) · Cole Bemis|[MIT notice](docs/licensing/feather.txt) included for Feather portions credited by Lucide. Feather is not installed separately.|
|REA research reference|[morluto/rea](https://github.com/morluto/rea) · Copyright (c) 2026 morluto|[MIT text](docs/research/rea-LICENSE.txt) retained for evaluation. No REA code is incorporated.|

## Compatibility and redistribution

The Free Software Foundation lists [ISC](https://www.gnu.org/licenses/license-list.html#ISC) and the [Expat form of MIT](https://www.gnu.org/licenses/license-list.html#Expat) as GNU GPL-compatible. The icon terms allow distribution with GPLv3 when their copyright and permission notices are preserved. Both complete notices are embedded in the generated HTML. Retain them when redistributing or modifying the preview.

Distributors must also meet the GPLv3 requirements applicable to their distribution, including providing the license and corresponding source where required. Keep the editable [desktop sources](apps/desktop/README.md), [feature briefs](features/README.md), build instructions and license files available for the same revision.

The [candidate survey](docs/research/UPSTREAM.md) covers external projects under consideration. It grants no approval to redistribute engines, data sets, models, signatures or services. Review each pinned version, bundled components and distribution method before adoption. Test tooling and the browser are obtained separately.
