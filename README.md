<div align="center">

<img src="frontend/public/logo.svg" alt="RetailSphere logo" width="80">

# RetailSphere

**Retail intelligence from Hadoop MapReduce results**

![Python](https://img.shields.io/badge/Python-3-3776AB?logo=python&logoColor=white)
![Hadoop](https://img.shields.io/badge/Hadoop-MapReduce-66CCFF?logo=apachehadoop&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js-16.5.2-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=black)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

[Overview](#-overview) · [Features](#-key-features) · [Architecture](#-architecture) · [Setup](#-installation-and-setup) · [Deployment](#-deploy-to-vercel) · [Screenshots](#-screenshots)

</div>

---

## 📌 Overview

RetailSphere is a retail sales analytics project. A Python MapReduce job aggregates 100,000 sales transactions, a Python script turns the results into CSV reports and charts, and a static Next.js dashboard presents them.

| Records | Stores | Products | Categories | Period |
|:---:|:---:|:---:|:---:|:---:|
| 100,000 | 200 | 20 | 5 | 1–7 Dec 2026 |

> [!NOTE]
> The data is **synthetic** (`generate_dataset.py`, random seed 42). The dashboard shows a batch snapshot, not live data. Hadoop does not run on Vercel.

## 🎯 Problem Statement

A retail chain records sales across many stores, products and hours. Raw transaction rows do not show which stores are underperforming, what sells best or when revenue falls. This project summarises those rows with the MapReduce model and presents the results visually.

### Objectives

- Aggregate transactions by store, product, category, hour and day.
- Rank the strongest and weakest stores and the best-selling products.
- Flag day-over-day revenue drops of 10% or more.
- Export CSV reports and PNG charts.
- Serve the results as a web dashboard without a database or backend server.

## 🛠 Technologies

| Area | Technology | Purpose |
|---|---|---|
| Data processing | Python (`sys`, `csv`, `datetime`) | Mapper and reducer |
| Distributed execution | Hadoop Streaming and HDFS | Run the Python job on Hadoop |
| Reporting | pandas, Matplotlib | Tables, alerts, CSV and PNG reports |
| Frontend | Next.js 16.5.2 (App Router, static export) | Dashboard |
| UI | React 19.2.0, React DOM 19.2.0, CSS | Components and light/dark theme |
| Charts and icons | Custom React components, CSS and SVG | No chart library |
| Font | `@fontsource-variable/archivo` 5.2.8 | Self-hosted typography |
| Runtime | Node.js 20.9 or later | Build and development |
| Hosting | Vercel | Static deployment |

## ✨ Key Features

| Module | Route | What it shows |
|---|---|---|
| 🏠 Overview | `/` | Total revenue, headline figures, daily and hourly trends, category share, top and bottom performers |
| 🏬 Stores | `/stores` | Top and bottom 10; searchable, sortable and filterable ranking of all 200 stores |
| 📦 Products | `/products` | Units or revenue view, category donut, product performance table |
| 📈 Sales over time | `/time` | Daily and hourly revenue, best and weakest periods, day-over-day change |
| 🔔 Alerts | `/alerts` | Sales-drop alerts with an adjustable threshold (0.5–15%, default 10%) |
| 📄 Reports | `/reports` | Chart previews, PNG and CSV downloads |

The dashboard also has a saved light/dark theme, a responsive layout, interactive chart tooltips, and loading, error and not-found states.

### Sample results

| Measure | Result |
|---|---|
| Total revenue | ₹2,49,77,08,920 |
| Highest revenue store | S155 (₹1,61,11,050) |
| Lowest revenue store | S106 (₹94,44,410) |
| Best-selling product | Headphones (15,485 units) |
| Top category | Electronics (about 58.7% of revenue) |
| Peak hour | 00:00–00:59 |
| 10% sales-drop alerts | None (largest daily fall: 1.50%) |

## 🏗 Architecture

```mermaid
flowchart LR
    G[generate_dataset.py] --> D[(retail_sales.csv)]
    D --> M[mapper.py] --> S[Shuffle and sort] --> R[reducer.py] --> T[results.txt]
    T --> P[dashboard.py] --> O[reports/]
    T --> B[build-data.mjs]
    O --> B
    B --> N[Next.js static export] --> V[Vercel]
```

### Folder structure

```text
RetailSphere/
├── generate_dataset.py     # Creates the synthetic dataset
├── retail_sales.csv        # 100,000 transactions
├── mapper.py               # Map step
├── reducer.py              # Reduce step
├── results.txt             # Aggregated MapReduce output
├── dashboard.py            # Summary, alerts, CSV and PNG reports
├── stream.py               # Alternative mapper/reducer (not used by the dashboard)
├── reports/                # Generated CSV files and charts
├── docs/screenshots/       # README images
├── frontend/
│   ├── app/                # Pages, layouts and global styles
│   ├── components/         # Navigation, charts and UI components
│   ├── lib/                # Data preparation and formatting
│   ├── data/results.json   # JSON generated from results.txt
│   ├── public/             # Logo and copied reports
│   ├── scripts/            # build-data.mjs
│   ├── next.config.mjs     # Static export setting
│   ├── vercel.json         # Framework setting
│   └── package.json
├── .gitignore
└── README.md
```

## ⚙️ How MapReduce Works

**1. Map.** `mapper.py` reads CSV rows from standard input. It skips the header and invalid rows (wrong column count, empty fields, bad numbers or dates, non-positive quantity or price), computes `revenue = quantity × unit_price`, and emits eight tab-separated pairs per valid row:

| Key | Value |
|---|---|
| `STORE\|<store_id>` | Revenue |
| `PRODUCT\|<name>` | Quantity |
| `PRODUCT_REVENUE\|<name>` | Revenue |
| `CATEGORY\|<category>` | Revenue |
| `HOUR\|<HH>` | Revenue |
| `DAY\|<YYYY-MM-DD>` | Revenue |
| `TOTAL\|Revenue` | Revenue |
| `TOTAL\|Transactions` | `1` |

**2. Shuffle and sort.** Hadoop (or `sort` locally) places identical keys next to each other.

**3. Reduce.** `reducer.py` adds consecutive values for each key and writes one total per key.

```text
STORE|S001    100   ┐
STORE|S001    250   ┘ →  STORE|S001    350
```

*(Illustrative values.)*

## 🚀 Installation and Setup

### Prerequisites

- Git, Python 3 and pip
- Node.js 20.9 or later, with npm
- Hadoop (optional, only for running on a cluster)

### Clone and install

```bash
git clone https://github.com/jeyakiruthikad/RetailSphere.git
cd RetailSphere

python -m venv .venv
source .venv/bin/activate        # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install pandas matplotlib

cd frontend
npm ci
cd ..
```

On some systems, use `python3` instead of `python`.

## ▶️ Running the Project

### Python analytics (from the project root)

The dataset is included. To recreate it, run `python generate_dataset.py`.

**Linux, macOS or Git Bash**

```bash
python mapper.py < retail_sales.csv | LC_ALL=C sort | python reducer.py > results.txt
python dashboard.py
```

**Windows PowerShell**

```powershell
cmd /c "python mapper.py < retail_sales.csv | sort | python reducer.py > results.txt"
python dashboard.py
```

### Run on Hadoop

Run with HDFS and YARN available. Adjust the JAR path for your installation.

```bash
hdfs dfs -mkdir -p /retail/input
hdfs dfs -put -f retail_sales.csv /retail/input/

hadoop jar $HADOOP_HOME/share/hadoop/tools/lib/hadoop-streaming-*.jar \
  -files mapper.py,reducer.py \
  -mapper "python3 mapper.py" \
  -reducer "python3 reducer.py" \
  -input /retail/input \
  -output /retail/output

hdfs dfs -cat '/retail/output/part-*' > results.txt
python3 dashboard.py
```

The output directory must not already exist. Use a new path or remove the old one before rerunning.

### Frontend

```bash
cd frontend
npm run dev      # development server at http://localhost:3000
npm run build    # static site in frontend/out
```

Both commands first run `build-data.mjs`, which converts `results.txt` to JSON and copies `reports/`.

## ☁️ Deploy to Vercel

1. Run the analytics, then commit and push the project, including `results.txt`, `reports/` and `frontend/`.
2. Sign in at [vercel.com](https://vercel.com) with GitHub.
3. Choose **Add New → Project** and import [`jeyakiruthikad/RetailSphere`](https://github.com/jeyakiruthikad/RetailSphere).
4. Set **Root Directory** to `frontend`.
5. Confirm the **Framework Preset** is **Next.js** and keep the default build settings.
6. Click **Deploy**. No environment variables are needed.

With Git integration, later pushes to the production branch redeploy automatically. To update the data, rerun the analytics, run `npm run build` in `frontend/`, then commit and push.

## 📸 Screenshots

### Overview
![Overview dashboard](docs/screenshots/overview.png)

| Stores | Products |
|:---:|:---:|
| ![Stores page](docs/screenshots/stores.png) | ![Products page](docs/screenshots/products.png) |
| **Sales over time** | **Alerts** |
| ![Sales over time page](docs/screenshots/time.png) | ![Alerts page](docs/screenshots/alerts.png) |

<details>
<summary><b>Reports page</b></summary>
<br>

![Reports page](docs/screenshots/reports.png)

</details>

## 🔮 Future Enhancements

These are ideas and are **not yet implemented**:

- Schedule the batch job to refresh data automatically.
- Use real point-of-sale data with stronger validation.
- Add date-range and category filters across the dashboard.
- Add automated tests and pinned Python dependencies.
- Add sales forecasting over a longer history.

## 🎓 Conclusion

RetailSphere connects batch data processing with web presentation: MapReduce aggregates raw transactions, Python produces reports, and Next.js makes the findings easy to explore. It demonstrates a simple, reproducible analytics pipeline suited to academic study and a developer portfolio.
