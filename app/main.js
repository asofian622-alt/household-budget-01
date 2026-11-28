// RumahKu Budget: a household budget site that runs from static files.
// Hash routes, one per page; every control on a page works, and every
// change is saved to localStorage by the store.
//
//   #/                Dashboard
//   #/transactions    Ledger, add and delete
//   #/budgets         Monthly budget per category
//   #/goals           Savings goals
//   #/bills           Recurring bills
//   #/reports         The month in review
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { dashboard } from './views.js';
import { transactions, bindTransactions } from './transactions.js';
import { budgets } from './budgets.js';
import { goals } from './goals.js';
import { bills } from './bills.js';
import { reports } from './reports.js';
import {
  addTransaction,
  deleteTransaction,
  setBudget,
  addToGoal,
  addGoal,
  setBillPaid,
  resetData,
} from './store.js';

const app = document.getElementById('app');

const PAGES = [
  { hash: '#/', title: 'RumahKu Budget — Household budget for November 2026', view: dashboard },
  { hash: '#/transactions', title: 'Transactions | RumahKu Budget', view: transactions },
  { hash: '#/budgets', title: 'Budgets | RumahKu Budget', view: budgets },
  { hash: '#/goals', title: 'Savings goals | RumahKu Budget', view: goals },
  { hash: '#/bills', title: 'Bills | RumahKu Budget', view: bills },
  { hash: '#/reports', title: 'November report | RumahKu Budget', view: reports },
];

function currentPage() {
  const hash = location.hash || '#/';
  return PAGES.find((p) => p.hash === hash) || PAGES[0];
}

function render() {
  window.__shotReady = false;
  const page = currentPage();
  document.title = page.title;
  app.innerHTML = page.view();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === page.hash);
    if (a.getAttribute('href') === page.hash) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (page.hash === '#/transactions') bindTransactions(app);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// One delegated listener for every button and form in the app.
app.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'delete-tx') {
    deleteTransaction(button.dataset.id);
    render();
  } else if (action === 'reset-data') {
    resetData();
    render();
  } else if (action === 'toggle-bill') {
    setBillPaid(button.dataset.id, button.dataset.paid === '1');
    render();
  }
});

app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  if (form.id === 'add-tx') {
    addTransaction({
      date: String(data.get('date')),
      description: String(data.get('description')).trim(),
      category: String(data.get('category')),
      type: String(data.get('type')),
      amount: Math.max(0, Math.round(Number(data.get('amount')) || 0)),
    });
    location.hash = '#/transactions';
  } else if (form.classList.contains('budget-form')) {
    setBudget(form.dataset.category, Math.max(0, Math.round(Number(data.get('amount')) || 0)));
  } else if (form.classList.contains('goal-form')) {
    addToGoal(form.dataset.goal, Math.max(0, Math.round(Number(data.get('amount')) || 0)));
  } else if (form.id === 'add-goal') {
    addGoal(String(data.get('name')).trim(), Math.max(0, Math.round(Number(data.get('target')) || 0)));
  }
  render();
});

window.addEventListener('hashchange', render);
window.addEventListener('rerender', render);
render();
