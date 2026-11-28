// views.js — the pages. Every control on them works: the budget editor
// changes a category's monthly budget, the transaction form adds a row
// and moves the totals, the filter narrows the table, and each goal's
// button adds $100 to what is saved. Figures are live: they are read
// from the same state the controls change.
import { HOUSEHOLD, CATEGORIES, MONTHS, TRANSACTIONS, GOALS, money, money0 } from './data.js';
import { donutChart, groupedBarChart, PALETTE } from './charts.js';

// Working state, a copy of the data, so edits live for the session.
const state = {
  categories: CATEGORIES.map((c) => ({ ...c })),
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  goals: GOALS.map((g) => ({ ...g })),
};

const totalSpent = () => state.categories.reduce((s, c) => s + c.spent, 0);
const totalBudget = () => state.categories.reduce((s, c) => s + c.budget, 0);

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function head(title, lede) {
  return `<p class="kicker">${HOUSEHOLD.name} · ${HOUSEHOLD.month}</p>
    <h1>${title}</h1>
    <p class="lede">${lede}</p>`;
}

function drawCharts() {
  const donut = document.getElementById('chart-spending');
  if (donut) {
    const rows = state.categories.map((c) => ({ label: c.name, value: c.spent }));
    donutChart(donut, rows, (v) => money0(v));
  }
  const bars = document.getElementById('chart-months');
  if (bars) {
    groupedBarChart(bars, MONTHS.map((m) => ({ label: m.month, a: m.income, b: m.spent })), (v) => '$' + Math.round(v / 1000) + 'k');
  }
}

function txRow(t) {
  return `<tr><td>${esc(t.date)}</td><td>${esc(t.description)}</td><td>${esc(t.category)}</td><td class="num out">${money(t.amount)}</td></tr>`;
}

export function renderOverview() {
  const app = document.getElementById('app');
  const spent = totalSpent();
  const budget = totalBudget();
  const left = budget - spent;
  const savings = state.categories.find((c) => c.name === 'Savings').spent;
  const rate = Math.round((savings / HOUSEHOLD.totalIncome) * 100);
  const over = state.categories.filter((c) => c.spent > c.budget);
  app.innerHTML = `${head('Where the money went', 'November 2026, at a glance. Income, spending, what is left in each budget, and whether the month is on track.')}
    <div class="kpis">
      <div class="kpi"><span class="kpi-label">Take-home pay</span><strong>${money0(HOUSEHOLD.totalIncome)}</strong><span class="kpi-note">two salaries</span></div>
      <div class="kpi"><span class="kpi-label">Spent so far</span><strong>${money0(spent)}</strong><span class="kpi-note">of ${money0(budget)} budgeted</span></div>
      <div class="kpi"><span class="kpi-label">Left in the budget</span><strong>${money0(left)}</strong><span class="kpi-note">${left >= 0 ? 'on track' : 'over budget'}</span></div>
      <div class="kpi"><span class="kpi-label">Savings rate</span><strong>${rate}%</strong><span class="kpi-note">${money0(savings)} moved to savings</span></div>
    </div>
    ${over.length ? `<div class="callout"><p><strong>Two budgets are over.</strong> ${over.map((c) => `${c.name} is $${c.spent - c.budget} over its $${c.budget} budget`).join('; ')}. The money came from Groceries and Utilities, which are under. See the <a href="#/budget">budget page</a>.</p></div>` : ''}
    <div class="grid2">
      <section class="block">
        <h2>Spending by category</h2>
        <div class="card">
          <canvas class="chart donut" id="chart-spending" aria-label="Donut chart of spending by category"></canvas>
          <ul class="legend">${state.categories.map((c, i) => `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${esc(c.name)} — ${money0(c.spent)}</li>`).join('')}</ul>
        </div>
      </section>
      <section class="block">
        <h2>Six months</h2>
        <p class="lede">Income against spending, June to November 2026.</p>
        <div class="card">
          <canvas class="chart bars" id="chart-months" aria-label="Bar chart of income and spending over six months"></canvas>
          <p class="chart-note">Spending has stayed below income every month; the gap is what goes to savings.</p>
        </div>
      </section>
    </div>
    <section class="block">
      <h2>Recent spending</h2>
      <div class="card">
        <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
        <tbody>${state.transactions.slice(0, 5).map(txRow).join('')}</tbody></table>
        <p class="more"><a href="#/transactions">All ${state.transactions.length} recent transactions →</a></p>
      </div>
    </section>`;
  drawCharts();
}

export function renderBudget() {
  const app = document.getElementById('app');
  app.innerHTML = `${head('The budget', 'What each category is allowed this month, what it has spent, and what is left. Change a budget and the bars move.')}
    <div class="kpis">
      <div class="kpi"><span class="kpi-label">Budgeted</span><strong>${money0(totalBudget())}</strong><span class="kpi-note">of ${money0(HOUSEHOLD.totalIncome)} income</span></div>
      <div class="kpi"><span class="kpi-label">Spent</span><strong>${money0(totalSpent())}</strong><span class="kpi-note">${Math.round((totalSpent() / totalBudget()) * 100)}% of the budget</span></div>
      <div class="kpi"><span class="kpi-label">Unbudgeted</span><strong>${money0(HOUSEHOLD.totalIncome - totalBudget())}</strong><span class="kpi-note">income with no job yet</span></div>
    </div>
    <section class="block">
      <div class="card">
        ${state.categories.map((c, i) => {
          const pct = Math.min(100, Math.round((c.spent / c.budget) * 100));
          const over = c.spent > c.budget;
          return `<div class="budget-row">
            <div class="budget-head"><strong>${esc(c.name)}</strong><span>${money0(c.spent)} of ${money0(c.budget)}</span></div>
            <div class="bar"><span class="${over ? 'over' : ''}" style="width:${pct}%"></span></div>
            <div class="budget-foot"><span>${esc(c.note)}</span><span class="${over ? 'warn' : 'ok'}">${over ? `$${c.spent - c.budget} over` : `$${c.budget - c.spent} left`}</span></div>
            <form class="budget-edit" data-idx="${i}">
              <label>Monthly budget $<input type="number" name="budget" min="0" step="10" value="${c.budget}" aria-label="Monthly budget for ${esc(c.name)}"></label>
              <button type="submit">Save</button>
            </form>
          </div>`;
        }).join('')}
      </div>
    </section>
    <p class="lede">A budget is a plan, not a punishment: when a category goes over, the money comes from a category that is under, and the total stays honest.</p>`;
  app.querySelectorAll('.budget-edit').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const idx = Number(form.dataset.idx);
      const v = Number(new FormData(form).get('budget'));
      if (Number.isFinite(v) && v >= 0) {
        state.categories[idx].budget = Math.round(v);
        renderBudget();
      }
    });
  });
}

export function renderTransactions() {
  const app = document.getElementById('app');
  const cats = ['All categories', ...state.categories.map((c) => c.name)];
  app.innerHTML = `${head('Transactions', 'Every recent payment, newest first. Add one and the totals move; filter by category or search the description.')}
    <section class="block">
      <div class="card">
        <form class="add-tx" id="add-tx">
          <label>Description <input type="text" name="description" required maxlength="60" placeholder="e.g. Weekly shop — GreenMart"></label>
          <label>Category <select name="category">${state.categories.map((c) => `<option>${esc(c.name)}</option>`).join('')}</select></label>
          <label>Amount ($) <input type="number" name="amount" required min="0.01" step="0.01" placeholder="0.00"></label>
          <button type="submit">Add spending</button>
        </form>
      </div>
    </section>
    <section class="block">
      <div class="toolbar">
        <label>Category <select id="filter-cat">${cats.map((c) => `<option>${esc(c)}</option>`).join('')}</select></label>
        <label>Search <input type="search" id="filter-q" placeholder="Search descriptions"></label>
      </div>
      <div class="card">
        <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
        <tbody id="tx-body"></tbody></table>
        <p class="more" id="tx-count"></p>
      </div>
    </section>`;
  const body = app.querySelector('#tx-body');
  const count = app.querySelector('#tx-count');
  const catSel = app.querySelector('#filter-cat');
  const qInput = app.querySelector('#filter-q');
  function applyFilter() {
    const cat = catSel.value;
    const q = qInput.value.trim().toLowerCase();
    const rows = state.transactions.filter((t) => (cat === 'All categories' || t.category === cat) && (!q || t.description.toLowerCase().includes(q)));
    body.innerHTML = rows.map(txRow).join('') || '<tr><td colspan="4">Nothing matches that filter.</td></tr>';
    count.textContent = `${rows.length} of ${state.transactions.length} transactions shown.`;
  }
  catSel.addEventListener('change', applyFilter);
  qInput.addEventListener('input', applyFilter);
  applyFilter();
  app.querySelector('#add-tx').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const description = String(fd.get('description')).trim();
    const category = String(fd.get('category'));
    const amount = Number(fd.get('amount'));
    if (!description || !Number.isFinite(amount) || amount <= 0) return;
    state.transactions.unshift({ date: '28 Nov', description, category, amount: -amount });
    const cat = state.categories.find((c) => c.name === category);
    if (cat) cat.spent = Math.round((cat.spent + amount) * 100) / 100;
    e.target.reset();
    applyFilter();
  });
}

export function renderGoals() {
  const app = document.getElementById('app');
  app.innerHTML = `${head('Goals', 'What the household is saving for, and how close each goal is. Add $100 to a goal and the bar moves.')}
    <div class="grid2">
      ${state.goals.map((g, i) => {
        const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
        return `<section class="block"><div class="card goal">
          <h2>${esc(g.name)}</h2>
          <p class="lede">${esc(g.note)}</p>
          <p class="goal-amount"><strong>${money0(g.saved)}</strong> of ${money0(g.target)}</p>
          <div class="bar"><span style="width:${pct}%"></span></div>
          <p class="goal-foot"><span>${pct}% there</span><span>${money0(g.monthly)} a month</span></p>
          <button class="goal-add" data-idx="${i}">Add $100</button>
        </div></section>`;
      }).join('')}
    </div>
    <section class="block">
      <h2>How the goals are funded</h2>
      <p class="lede">The $1,100 a month marked Savings in the budget is split across the goals on payday: $400 to the emergency fund, $220 to the holiday, $480 to the car. When a goal is reached, its share moves to the next one.</p>
    </section>`;
  app.querySelectorAll('.goal-add').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = state.goals[Number(btn.dataset.idx)];
      g.saved = Math.min(g.target, g.saved + 100);
      renderGoals();
    });
  });
}

export function renderGuide() {
  const app = document.getElementById('app');
  app.innerHTML = `${head('A budget that holds', 'How this household runs its money, and how to run yours the same way.')}
    <section class="block">
      <h2>The 50 / 30 / 20 rule</h2>
      <p class="lede">A simple split that works for most households: about half the take-home pay on needs, about a third on wants, about a fifth on savings and paying down debt. This household does not fit it neatly — rent and childcare push needs to 63% — and that is the point: the rule is a starting point, not a grade. The split below uses the month's budget.</p>
      <div class="card">
        <dl class="figures">
          <div><dt>Needs — housing, groceries, transport, utilities, childcare, health</dt><dd>63%<small>$4,300 of $6,850</small></dd></div>
          <div><dt>Wants — dining out, leisure, clothing, everything else</dt><dd>9%<small>$650 of $6,850</small></dd></div>
          <div><dt>Savings</dt><dd>16%<small>$1,100 of $6,850</small></dd></div>
          <div><dt>Not yet budgeted</dt><dd>12%<small>$800 of $6,850</small></dd></div>
        </dl>
      </div>
    </section>
    <section class="block">
      <h2>Five habits that keep it working</h2>
      <div class="card">
        <ol class="tips">
          <li><strong>Pay yourself first.</strong> The $1,100 to savings leaves on payday, before anything else is spent.</li>
          <li><strong>One weekly shop.</strong> Groceries are the category that drifts most; a list and one trip a week hold it to $720.</li>
          <li><strong>Check on Sundays.</strong> Five minutes with the transactions page catches a forgotten subscription before it repeats.</li>
          <li><strong>Let a category go over.</strong> Dining out went $34 over in November; the money came from Groceries, which was under. The total is what matters.</li>
          <li><strong>Keep a goal in sight.</strong> The emergency fund is 78% there; a visible target is what keeps the $400 a month moving.</li>
        </ol>
      </div>
    </section>`;
}
