# best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/kansudo/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/kansudo/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Household Ledger — a household budget site in plain static files with no network requests. Five sections, each reached by a link: an overview (income, spending, what is left, a spending donut and six months of income against spending), a budget page (every category with a progress bar and a working budget editor), transactions (a working add form, category filter and search), goals (savings targets with progress and an add-$100 button), and a guide (the 50/30/20 rule and five habits). Every control does what it says; the figures are a sample household's November 2026.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. `main.ts` hands the site in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
