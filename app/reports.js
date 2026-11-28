// Reports: the month in review. A six-month income-versus-spending chart,
// the full category breakdown, the biggest single expenses and what the
// household should do next month.

import { MONTHLY, CATEGORIES, categoryById } from './data.js';
import { getState, totals, spentByCategory } from './store.js';
import { rupiah, rupiahShort, percent, dateLabel, escapeHtml } from './format.js';
import { monthChart, barList } from './charts.js';

export function reports() {
  const t = totals();
  const spent = spentByCategory();
  const state = getState();
  const biggest = [...state.transactions]
    .filter((tx) => tx.type === 'expense')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);
  const catRows = CATEGORIES.map((c) => ({
    label: c.name,
    value: spent[c.id] || 0,
    color: c.color,
  }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
  const bestMonth = [...MONTHLY].sort((a, b) => (a.income - a.spending) - (b.income - b.spending)).pop();

  return `
  <section class="page-head">
    <h1>November report</h1>
    <p>Income ${rupiah(t.income)} · spending ${rupiah(t.spending)} · left ${rupiah(t.remaining)}. Savings rate ${percent(t.remaining, t.income)}% — above the 20% goal.</p>
  </section>

  <section class="card">
    <h2>Six months: income vs spending</h2>
    ${monthChart(MONTHLY)}
    <p class="card-note">November is the cheapest month since June. ${bestMonth.month} kept the most money: ${rupiah(bestMonth.income - bestMonth.spending)} left over.</p>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Spending by category</h2>
      ${barList(catRows)}
    </article>
    <article class="card">
      <h2>Biggest single expenses</h2>
      <table class="tx-table">
        <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead>
        <tbody>
          ${biggest.map((tx) => `<tr>
            <td>${dateLabel(tx.date)}</td>
            <td>${escapeHtml(tx.description)}</td>
            <td class="num out">${rupiah(tx.amount)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
      <p class="card-note">Rent is fixed. The next biggest single cost is the weekly grocery shop — ${rupiahShort(687000)} at most.</p>
    </article>
  </section>

  <section class="card">
    <h2>What to do in December</h2>
    <ol class="tips numbered">
      <li><strong>Cap dining out at ${rupiah(800000)}.</strong> November ran ${rupiah(68500)} over its ${rupiah(900000)} budget; a lower cap and two home-cooked weekends fix it.</li>
      <li><strong>Move the leftover ${rupiah(t.remaining)} to the emergency fund</strong> on the 30th, before December spending starts.</li>
      <li><strong>Check the motorbike.</strong> The November service cost ${rupiah(152000)}; budget the same for December so it never surprises the month.</li>
      <li><strong>Keep transport under ${rupiah(1000000)}.</strong> November spent ${rupiah(986000)} — close to the line, and school runs rise in December.</li>
    </ol>
    <p><a class="btn" href="#/budgets">Adjust December budgets</a> <a class="btn" href="#/goals">Top up a goal</a></p>
  </section>`;
}
