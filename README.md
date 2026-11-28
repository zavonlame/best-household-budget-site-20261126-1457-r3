# DompetKita — The Hartono Family Budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/zavonlame/best-household-budget-site-20261126-1457-r3/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/zavonlame/best-household-budget-site-20261126-1457-r3/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Entry for the make.fun competition **[Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457)** ($50, 10 places).

DompetKita is an original household budget site for one Jakarta family — the Hartonos — and their November 2026: income Rp 20.000.000, spending Rp 16.790.000 across 41 listed transactions, saving Rp 3.210.000 (16,1%). A working static site with no network requests, no build step, running on desktop and on a phone.

## What the site covers

- **Dashboard** — a money-flow hero (income → spent → saved as one proportional bar: for every Rp 100 in, Rp 84 out and Rp 16 stayed), income, spending, saving and under-budget KPIs, the five biggest categories, savings goals at a glance, recent spending, a savings-date calculator and the December bills preview.
- **Budget** — all ten categories, budget vs actual with the difference and share of spending, filterable to over- or under-budget.
- **Expenses** — all 41 November transactions: searchable, filterable by category, sortable, with a working add-a-transaction form that updates the totals live.
- **Income** — three income sources, a 50 / 30 / 20 needs-wants-savings comparison, and a slider showing what growing freelance income does to saving.
- **Savings goals** — four goals with progress bars, a working add-savings form, and a months-to-finish calculator.
- **Bills** — nine recurring November bills, all paid on time, with working mark-paid toggles and filters, plus a December preview.
- **Calendar** — November 2026 day by day: every bill on its due date and what the family spent each day, with the busiest day (1 November, Rp 4.649.000) called out.
- **Insights** — income vs spending over six months (bar or savings-line view), a spending donut, the last three months broken down category by category, and nine findings computed from the same figures.
- **Simulator** — cut any flexible category and watch the saving rate and every goal’s finish date move; presets for a gentle cut, the December plan and a bold cut, plus a target-rate tool that works out the cut a rate takes.
- **Savings plan** — the December–February plan: four concrete steps freeing Rp 900.000 a month, a month-by-month projection of all four goals (the Bali holiday funds in February), and what a slipped month costs.
- **How we compare** — the Hartonos against BPS Susenas March 2025 averages for South Jakarta, DKI Jakarta and Indonesia: per-person spending, the food share, and the definitions spelled out.
- **2026 in review** — June to November as the year’s story: Rp 120.000.000 in, Rp 100.900.000 out, Rp 19.100.000 saved, a month-by-month table with saving rates, and what the year taught the family.
- **About the figures** — who the family are, how the budget is kept, and a live figure-check table so every total can be verified.

Every figure is computed from one data file (`app/data.js`); the category sums match the transaction rows exactly, and the totals never disagree between pages. All charts are hand-drawn on canvas; every control on every page works.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `buildDossier`. It never launches a browser: the screenshots were rendered locally and committed as files.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
