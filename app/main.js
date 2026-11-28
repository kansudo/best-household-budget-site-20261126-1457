// main.js — the router. Hash routes: #/ (overview), #/budget,
// #/transactions, #/goals, #/guide. The nav highlights the current
// route, and the page title follows it.
import { renderOverview, renderBudget, renderTransactions, renderGoals, renderGuide } from './views.js';

const ROUTES = {
  '': { render: renderOverview, title: 'Household Ledger — where the money went' },
  budget: { render: renderBudget, title: 'The budget — Household Ledger' },
  transactions: { render: renderTransactions, title: 'Transactions — Household Ledger' },
  goals: { render: renderGoals, title: 'Goals — Household Ledger' },
  guide: { render: renderGuide, title: 'A budget that holds — Household Ledger' },
};

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const key = Object.hasOwn(ROUTES, hash) ? hash : '';
  const r = ROUTES[key];
  r.render();
  document.title = r.title;
  document.querySelectorAll('.mainnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === key);
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
