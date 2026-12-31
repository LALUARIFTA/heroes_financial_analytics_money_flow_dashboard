# Heroes — Financial Analytics & Money Flow Dashboard

Dibuat oleh [Lalu Arif Trasna Ashari](https://github.com/LALUARIFTA) · [Portofolio](https://porto.laluarif.site/)

A modern, responsive **finance analytics dashboard template** built with Tailwind CSS, Chart.js and Lucide icons. Interactive Sankey money-flow diagram, transaction management, saved reports and a full light/dark theme — no build step required.

![Heroes dashboard preview](assets/img/preview.png)

<p>
  <a href="#live-demo"><img alt="Live demo" src="https://img.shields.io/badge/demo-live-4F46E5?style=flat-square&logo=githubpages&logoColor=white"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-10B981?style=flat-square"></a>
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-CDN-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="Chart.js" src="https://img.shields.io/badge/Chart.js-4.4-FF6384?style=flat-square&logo=chartdotjs&logoColor=white">
  <img alt="No build step" src="https://img.shields.io/badge/build-none-F59E0B?style=flat-square">
</p>

---

## Live Demo

**https://laluarifta.github.io/heroes_financial_analytics_money_flow_dashboard/**

Static hosting friendly: the template runs from any web server (GitHub Pages, Netlify, Vercel, Nginx, or a USB stick with `python -m http.server`).

## Features

- **Interactive Sankey money-flow diagram** — sources → cards → expense categories, with hover highlighting and three visualization modes (Sankey, flow breakdown, category bars).
- **Analytics workspace** — time-period and card filters, category pills, net-revenue metric cards, transaction-frequency chart, expense-source donut and monthly-balance mixed chart.
- **Transactions view** — searchable, sortable, paginated table with create/edit/delete, CSV export and bulk actions.
- **History & reports** — saved report management with per-row actions and status tracking.
- **Global search** with `Ctrl + K` shortcut, notifications center and user menu.
- **Light / dark theme** with system-aware persistence.
- **Local-first data** — sample dataset persisted in `localStorage`; reset to defaults at any time.
- **Responsive layout** — desktop, tablet and mobile navigation.
- **Accessibility-minded** — semantic landmarks, focus states and keyboard shortcuts.

## Tech Stack

| Layer | Choice |
| --- | --- |
| Styling | [Tailwind CSS](https://tailwindcss.com/) (Play CDN) + custom CSS variables |
| Charts | [Chart.js 4.4](https://www.chartjs.org/) |
| Icons | [Lucide](https://lucide.dev/) |
| Fonts | Plus Jakarta Sans & Inter (Google Fonts) |
| Runtime | Vanilla JavaScript (ES2020), no framework, no build step |

## Project Structure

```text
heroes_financial_analytics_money_flow_dashboard/
├── index.html                  # Single-page application entry point
├── assets/
│   ├── css/
│   │   └── styles.css          # CSS variables, animations, component polish
│   ├── js/
│   │   ├── tailwind.config.js  # Tailwind theme (brand colors, shadows, fonts)
│   │   └── main.js             # App state, rendering, charts, events
│   └── img/
│       └── preview.png         # README / social preview image
├── .editorconfig
├── .gitignore
├── LICENSE                     # MIT
├── package.json                # Optional local dev script
└── README.md
```

## Quick Start

No build step or dependencies are required.

```bash
# Option 1 — open the file directly
#    double-click index.html

# Option 2 — serve locally (recommended)
npx --yes serve -l 3000 .
# or
python -m http.server 3000
```

Then open <http://localhost:3000>.

## Customization

- **Brand colors and typography** — edit `assets/js/tailwind.config.js` (`brand`, `accent`, `obsidian` palettes and font families).
- **Sample data** — edit the `DEFAULT_DATA` object at the top of `assets/js/main.js` (cards, transactions, reports, notifications).
- **Theme tokens** — adjust the CSS variables in `assets/css/styles.css` (`--bg-canvas`, `--bg-card`, `--text-primary`, …).
- **Charts** — Chart.js instances are created inside the render functions in `assets/js/main.js`.

> Data lives in `localStorage` under `heroes_fintech_state_v1`. Use **Profile → Reset Data Default** to restore the bundled dataset.

## Deployment

The repository is ready for **GitHub Pages** (branch `main`, root `/`). Any static host works without configuration:

```bash
git clone https://github.com/LALUARIFTA/heroes_financial_analytics_money_flow_dashboard.git
cd heroes_financial_analytics_money_flow_dashboard
npx --yes serve -l 3000 .
```

## License

Released under the [MIT License](LICENSE). Free for personal and commercial use.
