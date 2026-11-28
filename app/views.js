// Dashboard: the home page. Four headline figures, where the money went
// (donut + bars), how each budget is tracking, the latest transactions and
// the bills still to pay — everything a household checks first.

import { CATEGORIES, categoryById, HOUSEHOLD } from './data.js';
import { totals, spentByCategory, budgetRows, unpaidBills, getState } from './store.js';
import { rupiah, rupiahShort, percent, dateLabel, escapeHtml } from './format.js';
import { donut, barList } from './charts.js';

export function dashboard() {
  const t = totals();
  const spent = spentByCategory();
  const rows = budgetRows();
  const state = getState();
  const over = rows.filter((r) => r.left < 0);
  const recent = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);
  const unpaid = unpaidBills();
  const topCats = [...rows]
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 5)
    .map((r) => {
      const c = categoryById(r.category);
      return { label: c.name, value: r.spent, color: c.color };
    });
  const donutRows = CATEGORIES.map((c) => ({
    label: c.name,
    value: spent[c.id] || 0,
    color: c.color,
  })).filter((r) => r.value > 0);

  const tip = over.length
    ? `${categoryById(over[0].category).name} is ${rupiah(Math.abs(over[0].left))} over budget. Cook at home twice this week and skip one takeaway to get back on track.`
    : 'Every category is inside its budget. Move the spare cash to the emergency fund.';

  return `
  <section class="page-head">
    <h1>${HOUSEHOLD.month} at a glance</h1>
    <p>${escapeHtml(HOUSEHOLD.name)} · ${escapeHtml(HOUSEHOLD.city)} · ${HOUSEHOLD.members.length} people. Income and spending so far this month, in rupiah.</p>
  </section>

  <section class="stats" aria-label="Monthly totals">
    <article class="stat"><span class="stat-label">Income</span><strong>${rupiah(t.income)}</strong><span class="stat-note">Salary + freelance</span></article>
    <article class="stat"><span class="stat-label">Spending</span><strong>${rupiah(t.spending)}</strong><span class="stat-note">${percent(t.spending, t.income)}% of income</span></article>
    <article class="stat good"><span class="stat-label">Left to spend</span><strong>${rupiah(t.remaining)}</strong><span class="stat-note">${percent(t.remaining, t.income)}% saved or unspent</span></article>
    <article class="stat good"><span class="stat-label">Savings rate</span><strong>${percent(t.remaining, t.income)}%</strong><span class="stat-note">Goal: 20% each month</span></article>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Where the money went</h2>
      ${donut(donutRows, 'spent', rupiahShort(t.spending))}
    </article>
    <article class="card">
      <h2>Biggest categories</h2>
      ${barList(topCats)}
      <p class="card-note">Rent and groceries are two thirds of spending. Dining out is the one category over its budget.</p>
    </article>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Budget check</h2>
      <ul class="progress-list">
        ${rows.slice(0, 5).map((r) => {
          const c = categoryById(r.category);
          const pct = Math.min(100, percent(r.spent, r.budget));
          const cls = r.left < 0 ? 'over' : pct > 85 ? 'warn' : '';
          return `<li>
            <span class="pl-name"><span class="dot" style="background:${c.color}"></span>${c.name}</span>
            <span class="pl-bar"><span class="pl-fill ${cls}" style="width:${pct}%"></span></span>
            <span class="pl-num">${rupiahShort(r.spent)} of ${rupiahShort(r.budget)}</span>
          </li>`;
        }).join('')}
      </ul>
      <p><a class="btn" href="#/budgets">See all budgets</a></p>
    </article>
    <article class="card">
      <h2>Latest spending</h2>
      <table class="tx-table">
        <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead>
        <tbody>
          ${recent.map((tx) => `<tr>
            <td>${dateLabel(tx.date)}</td>
            <td>${escapeHtml(tx.description)}</td>
            <td class="num ${tx.type === 'income' ? 'in' : 'out'}">${tx.type === 'income' ? '+' : '−'} ${rupiah(tx.amount)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
      <p><a class="btn" href="#/transactions">All transactions</a></p>
    </article>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Bills still to pay</h2>
      ${unpaid.length === 0
        ? '<p class="empty">All bills for November are paid. Well done.</p>'
        : `<ul class="bill-list">${unpaid.map((b) => `<li><span>${escapeHtml(b.name)}</span><span>${rupiah(b.amount)} · due ${dateLabel(b.due)}</span></li>`).join('')}</ul>
           <p><a class="btn" href="#/bills">Open bills</a></p>`}
    </article>
    <article class="card tip-card">
      <h2>Tip of the week</h2>
      <p>${escapeHtml(tip)}</p>
      <p><a class="btn" href="#/reports">See the full report</a></p>
    </article>
  </section>`;
}
