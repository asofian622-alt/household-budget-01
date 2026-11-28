// Transactions: the full ledger. Filter by type and category, search by
// text, add a new transaction, delete one, or reset the demo data.

import { CATEGORIES, categoryById } from './data.js';
import { getState, totals } from './store.js';
import { rupiah, dateLabel, escapeHtml } from './format.js';

let filterType = 'all';
let filterCategory = 'all';
let query = '';

export function transactions() {
  const state = getState();
  const t = totals();
  const rows = state.transactions
    .filter((tx) => (filterType === 'all' ? true : tx.type === filterType))
    .filter((tx) => (filterCategory === 'all' ? true : tx.category === filterCategory))
    .filter((tx) => (query ? tx.description.toLowerCase().includes(query) : true))
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return `
  <section class="page-head">
    <h1>Transactions</h1>
    <p>${state.transactions.length} entries in November 2026. Income ${rupiah(t.income)} · spending ${rupiah(t.spending)}.</p>
  </section>

  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form-grid">
      <label>Date <input type="date" name="date" value="2026-11-28" required></label>
      <label>Description <input type="text" name="description" placeholder="e.g. Weekly groceries" required></label>
      <label>Category
        <select name="category">
          ${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}
        </select>
      </label>
      <label>Type
        <select name="type">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </label>
      <label>Amount (Rp) <input type="number" name="amount" min="1000" step="500" placeholder="150000" required></label>
      <span class="form-actions"><button class="btn primary" type="submit">Add transaction</button></span>
    </form>
  </section>

  <section class="card">
    <h2>Ledger</h2>
    <div class="filters">
      <label>Type
        <select id="filter-type">
          <option value="all"${filterType === 'all' ? ' selected' : ''}>All</option>
          <option value="income"${filterType === 'income' ? ' selected' : ''}>Income</option>
          <option value="expense"${filterType === 'expense' ? ' selected' : ''}>Expense</option>
        </select>
      </label>
      <label>Category
        <select id="filter-category">
          <option value="all">All categories</option>
          ${CATEGORIES.map((c) => `<option value="${c.id}"${filterCategory === c.id ? ' selected' : ''}>${c.name}</option>`).join('')}
        </select>
      </label>
      <label>Search
        <input type="search" id="filter-q" placeholder="Search description" value="${escapeHtml(query)}">
      </label>
    </div>
    <p class="card-note">Showing ${rows.length} of ${state.transactions.length} transactions.</p>
    <table class="tx-table">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>
        ${rows.length === 0
          ? '<tr><td colspan="5" class="empty">No transactions match these filters.</td></tr>'
          : rows.map((tx) => `<tr>
            <td>${dateLabel(tx.date)}</td>
            <td>${escapeHtml(tx.description)}</td>
            <td><span class="dot" style="background:${categoryById(tx.category).color}"></span>${categoryById(tx.category).name}</td>
            <td class="num ${tx.type === 'income' ? 'in' : 'out'}">${tx.type === 'income' ? '+' : '−'} ${rupiah(tx.amount)}</td>
            <td><button class="btn small danger" data-action="delete-tx" data-id="${tx.id}">Delete</button></td>
          </tr>`).join('')}
      </tbody>
    </table>
    <p class="card-note"><button class="btn small" data-action="reset-data">Reset demo data</button> Restores the original November figures.</p>
  </section>`;
}

export function bindTransactions(root) {
  const typeSel = root.querySelector('#filter-type');
  const catSel = root.querySelector('#filter-category');
  const qInput = root.querySelector('#filter-q');
  if (typeSel) typeSel.addEventListener('change', () => { filterType = typeSel.value; window.dispatchEvent(new Event('rerender')); });
  if (catSel) catSel.addEventListener('change', () => { filterCategory = catSel.value; window.dispatchEvent(new Event('rerender')); });
  if (qInput) qInput.addEventListener('input', () => { query = qInput.value.trim().toLowerCase(); window.dispatchEvent(new Event('rerender')); });
}
