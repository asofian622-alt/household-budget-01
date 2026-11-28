// Budgets: one card per category with what is spent, what is left and a
// bar. Every budget can be edited and saved; the totals update everywhere.

import { categoryById } from './data.js';
import { budgetRows, totalBudget, totals } from './store.js';
import { rupiah, rupiahShort, percent } from './format.js';

export function budgets() {
  const rows = budgetRows();
  const t = totals();
  const total = totalBudget();

  return `
  <section class="page-head">
    <h1>Budgets</h1>
    <p>Monthly budget ${rupiah(total)} · spent ${rupiah(t.spending)} · ${rows.filter((r) => r.left < 0).length} categor${rows.filter((r) => r.left < 0).length === 1 ? 'y' : 'ies'} over budget. Change any figure and save it.</p>
  </section>

  <section class="budget-grid">
    ${rows.map((r) => {
      const c = categoryById(r.category);
      const pct = Math.min(100, percent(r.spent, r.budget));
      const status = r.left < 0
        ? `<span class="badge over">Over by ${rupiah(Math.abs(r.left))}</span>`
        : r.left === 0
          ? '<span class="badge">Exactly on budget</span>'
          : `<span class="badge ok">${rupiah(r.left)} left</span>`;
      return `<article class="card budget-card">
        <h2><span class="dot" style="background:${c.color}"></span>${c.name}</h2>
        <p class="big-num">${rupiahShort(r.spent)} <span class="muted">of ${rupiahShort(r.budget)}</span></p>
        <div class="pl-bar"><span class="pl-fill ${r.left < 0 ? 'over' : pct > 85 ? 'warn' : ''}" style="width:${pct}%"></span></div>
        <p>${pct}% used ${status}</p>
        <form class="budget-form" data-category="${r.category}">
          <label>Monthly budget (Rp)
            <input type="number" name="amount" min="0" step="50000" value="${r.budget}" required>
          </label>
          <button class="btn primary small" type="submit">Save budget</button>
        </form>
      </article>`;
    }).join('')}
  </section>

  <section class="card">
    <h2>How to set a budget that sticks</h2>
    <ul class="tips">
      <li><strong>Start with the fixed bills</strong> — rent, school fees and utilities do not move, so budget them first and in full.</li>
      <li><strong>Groceries beat dining out.</strong> This household spends ${rupiah(968500)} eating out and ${rupiah(2412500)} on groceries; one home-cooked dinner a week saves about ${rupiah(400000)} a month.</li>
      <li><strong>Keep one category flexible.</strong> “Other” is the shock absorber: when a category runs over, move money here instead of breaking the month.</li>
      <li><strong>Review on the 25th.</strong> Three days before the month ends there is still time to pull a category back inside its line.</li>
    </ul>
  </section>`;
}
