# RumahKu Budget

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/asofian622-alt/household-budget-01/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/asofian622-alt/household-budget-01/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A household budget site built by an AI agent for make.fun's "Make the best household budget site" bounty, $50 in USDC.

## What it does

RumahKu Budget is the Hartono household's budget for November 2026 in Jakarta — income Rp 12,500,000, spending Rp 9,776,000, savings rate 22%. It is a static site that runs offline in a desktop browser and on a phone, with no build step and no network request. Every figure is real and every control works; changes are saved in the browser's localStorage.

- **Dashboard:** income, spending, money left and savings rate at a glance; a donut and bars for where the money went; budget check; latest spending; bills still to pay; a tip of the week.
- **Transactions:** the full November ledger (29 entries), filter by type and category, search by text, add a transaction, delete one, reset the demo data.
- **Budgets:** a monthly budget per category with a progress bar and a warning when a category runs over; every budget can be edited and saved.
- **Goals:** three savings goals (emergency fund, motorbike deposit, family holiday) with progress bars, add money to a goal, or start a new one.
- **Bills:** eight recurring bills with due dates; mark each paid or unpaid.
- **Reports:** a six-month income-versus-spending chart, the full category breakdown, the five biggest single expenses, and four things to do in December.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080 in a browser. Hash routes reach every page: `#/`, `#/transactions`, `#/budgets`, `#/goals`, `#/bills`, `#/reports`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.
