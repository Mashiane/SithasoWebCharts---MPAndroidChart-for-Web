# SithasoWebCharts

Drop-in `<sithaso-web-chart>` HTML Web Component powered by **Chart.js 4.6.3**, official plugins, and custom Canvas 2D controllers. Add 11 chart families, 7 built-in themes, PillMarkers, OHLC candlesticks, multi-ring radial gauges, and PNG export to any web app using classic `<script>` tags—no bundler or ES modules required.

![SithasoWebCharts Showcase](assets/sithasowebcharts_showcase.png)

## Key Features

- **Zero Build Step:** Distributed as classic global `<script>` files inside [`lib/`](lib/) (`sithasowebchart.min.js` is ~151.6 KB). Drop them into any HTML page, PHP app, Laragon site, or static host.
- **11 Chart Families:** Line/Area, Vertical Column, Horizontal Bar, Pie/Donut, Scatter, Bubble, Radar, Combo Layers, OHLC Candlestick, Polar Area / Nightingale Rose, and Radial Gauge.
- **7 Built-In Themes:** `Default`, `Nightfall`, `Nightfall Dark`, `Material`, `Pastel`, `Cyberpunk`, and `Liberty`.
- **Rich Visual Extensions:** Custom OHLC candlestick bars/wicks, multi-ring gradient radial gauges, interlocking rounded donut segments, pill-shaped stacked columns, outside pie leader lines, gradient fills, limit lines, and `PillMarker` point callouts.
- **Dataset-First API & Shadow DOM Attributes:** Configure charts cleanly inside `beginUpdate()` / `endUpdate()`, control sizing via `width` / `height` HTML attributes or setters, listen to 11 chart/gesture events, and export snapshots with `getBitmap()`.
- **133 Live Examples Included:** Open [`index.html`](index.html) for the Getting Started page, a searchable gallery (`#/examples`), and interactive code + chart views (`#/1`–`#/133`).

## Tech Stack

- **Web Component:** Native `HTMLElement` (`<sithaso-web-chart>`) with Shadow DOM (`SithasoWebChartElement` / `SithasoWebChart`)
- **Chart Engine:** Chart.js `4.6.3` (`chart.umd.js`)
- **Bundled Plugins:** `chartjs-plugin-zoom` (`2.0.1`), `chartjs-plugin-annotation` (`3.0.1`), `chartjs-plugin-datalabels` (`2.2.0`)
- **Demo UI:** Tailwind Browser (`4.3.5`), daisyUI (`5.8.3`), Prism.js (`1.30.0`)

## Getting Started (Use in Your Web App)

### 1. Copy the `lib/` folder into your project

Only the **5 JavaScript files** inside [`lib/`](lib/) are required to create charts in your own web application:

| File | Role |
| :--- | :--- |
| [`lib/chart.umd.js`](lib/chart.umd.js) | Chart.js `4.6.3` core UMD bundle (must load first) |
| [`lib/chartjs-plugin-zoom.min.js`](lib/chartjs-plugin-zoom.min.js) | Pan, pinch, wheel zoom, and fling deceleration support |
| [`lib/chartjs-plugin-annotation.min.js`](lib/chartjs-plugin-annotation.min.js) | Limit lines and shaded annotation bands |
| [`lib/chartjs-plugin-datalabels.min.js`](lib/chartjs-plugin-datalabels.min.js) | Inside/outside bar, point, and slice value labels |
| [`lib/sithasowebchart.min.js`](lib/sithasowebchart.min.js) | `<sithaso-web-chart>` Web Component, themes, and custom controllers |

### 2. Add the scripts, component tag, and chart code

This is the exact **Getting Started** example from the landing page (using `lib/` for standalone apps; the demo `index.html` loads the same files from `scripts/`):

```html
<!-- 1. Include Chart.js, plugins, and SithasoWebCharts -->
<script src="lib/chart.umd.js"></script>
<script src="lib/chartjs-plugin-zoom.min.js"></script>
<script src="lib/chartjs-plugin-annotation.min.js"></script>
<script src="lib/chartjs-plugin-datalabels.min.js"></script>
<script src="lib/sithasowebchart.min.js"></script>

<!-- 2. Define the chart component -->
<sithaso-web-chart id="myChart" width="688" height="420"></sithaso-web-chart>

<!-- 3. Configure and render a simple chart -->
<script>
  const chart = document.getElementById('myChart');
  chart.beginUpdate();
  chart.setChartTitle('Monthly Visitors');
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setXAxisTitle('Month');
  chart.setYAxisTitle('Visitors');
  chart.setAxisMinimum(0);
  const ds = chart.addDataSet('Visitors', 0);
  chart.addLabels(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']);
  chart.addValues(ds, [12, 19, 15, 28, 24, 35]);
  chart.endUpdate();
</script>
```

### Outcome

![Monthly Visitors landing page chart](assets/starter_chart.png)

## Quick API Reference

### Element Attributes & Sizing

- `<sithaso-web-chart width="688" height="420"></sithaso-web-chart>` sets the rendered host size (defaults to `688px × 720px`, `max-width: 100%`).
- Update sizing dynamically in JavaScript via `chart.setWidth(800)` / `chart.setHeight(450)` (or DOM attributes).

### Common Methods & Lifecycle

Always wrap configuration and dataset updates between `beginUpdate()` and `endUpdate()` so the chart renders once cleanly:

| Category | Key Methods |
| :--- | :--- |
| **Lifecycle** | `beginUpdate()`, `endUpdate()`, `clear()`, `resetProperties()`, `refresh()` |
| **Chart & Theme** | `setChartType(type)`, `applyTheme(theme)`, `setChartTitle(text)`, `setShowTitle(bool)`, `setSubTitle(text)` |
| **Data** | `addDataSet(label, seriesType)`, `addLabels(array)`, `addValues(ds, array)` |
| **Axes & Grid** | `setXAxisTitle(text)`, `setYAxisTitle(text)`, `setXAxisPosition(pos)`, `setAxisMinimum(val)`, `setAxisMaximum(val)` |
| **Export** | `getBitmap()`, `getBitmapWH(width, height)` |

> **Tip:** All methods and properties support both camelCase (`setChartTitle`) and PascalCase (`SetChartTitle`) signatures.

### Chart Type & Theme Constants

Access constants directly on any chart element instance (`chart.CHART_COLUMN`) or via `SithasoWebChart`:

- **Chart Types:** `CHART_LINE` (`0`), `CHART_COLUMN` (`1`), `CHART_BAR` (`2`), `CHART_PIE` (`3`), `CHART_SCATTER` (`4`), `CHART_BUBBLE` (`5`), `CHART_RADAR` (`6`), `CHART_COMBO` (`7`), `CHART_CANDLE` (`8`), `CHART_POLAR_AREA` (`9`), `CHART_RADIAL` (`10`)
- **Themes:** `THEME_DEFAULT` (`0`), `THEME_NIGHTFALL` (`1`), `THEME_NIGHTFALL_DARK` (`2`), `THEME_MATERIAL` (`3`), `THEME_PASTEL` (`4`), `THEME_CYBERPUNK` (`5`), `THEME_LIBERTY` (`6`)

### Events

Listen via standard `chart.addEventListener(eventName, (e) => console.log(e.detail))`:

`chartclicked` · `chartdoubletapped` · `chartlongclicked` · `chartflung` · `chartscaled` · `charttranslated` · `gesturestart` · `gestureend` · `valueselected` · `valueselectedex` · `nothingselected`

## Repository Layout (`dist`)

```text
.
├── README.md                  # Documentation & Quick Start
├── index.html                 # Live demo: Landing page, Gallery (#/examples), Viewer (#/1..133)
├── lib/                       # Standalone runtime scripts to copy into your own web apps
│   ├── chart.umd.js
│   ├── chartjs-plugin-zoom.min.js
│   ├── chartjs-plugin-annotation.min.js
│   ├── chartjs-plugin-datalabels.min.js
│   └── sithasowebchart.min.js
├── scripts/                   # Demo runtime + examples 001.js..133.js + manifest.js + main.js
├── styles/                    # Demo CSS (daisyui.css, prism-tomorrow.min.css, styles.css)
└── assets/                    # Demo icons and README images
```

## Running the 133-Example Demo Locally

Serve the root of this folder with any static web server (avoid opening via `file://` so example scripts load cleanly):

```bash
# Node
npx serve .

# Python 3
python -m http.server 8080
```

Then open `http://localhost:8080/` in your browser (`#/examples` browses all 127 examples and 6 challenges; `#/1` through `#/133` open individual examples).

## Deployment

This folder is ready for static hosting with zero build configuration:

- **Vercel / Netlify / Cloudflare Pages:** Set **Build Command** to empty (none) and **Output / Publish Directory** to `.`.
- **GitHub Pages / Apache / Laragon / Nginx:** Copy the contents directly to your web root (e.g. `C:\laragon\www\sithasochart`).

## Troubleshooting

- **`SithasoWebChart` or `Chart` is undefined:** Confirm [`lib/chart.umd.js`](lib/chart.umd.js) loads **before** the 3 Chart.js plugins and [`lib/sithasowebchart.min.js`](lib/sithasowebchart.min.js).
- **Blank `<sithaso-web-chart>` container:** Make sure `chart.endUpdate()` is called after `addLabels()` / `addValues()`, or set explicit `width` and `height` attributes on `<sithaso-web-chart>`.
- **Example pages fail to load over `file://`:** Serve the folder over `http://localhost` using Laragon, `npx serve .`, or `python -m http.server`.
