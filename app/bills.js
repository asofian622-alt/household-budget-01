// Bills: every recurring bill, its due date and whether it is paid.
// Mark a bill paid or unpaid; the totals and the dashboard follow.

import { getState, unpaidBills } from './store.js';
import { rupiah, dateLabel, escapeHtml } from './format.js';

export function bills() {
  const state = getState();
  const unpaid = unpaidBills();
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const rows = [...state.bills].sort((a, b) => (a.due < b.due ? -1 : 1));

  return `
  <section class="page-head">
    <h1>Bills</h1>
    <p>${state.bills.length} recurring bills. ${rupiah(paidTotal)} paid · ${rupiah(unpaidTotal)} still to pay in November.</p>
  </section>

  <section class="card">
    <table class="tx-table">
      <thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead>
      <tbody>
        ${rows.map((b) => `<tr>
          <td>${escapeHtml(b.name)}</td>
          <td>${dateLabel(b.due)}</td>
          <td class="num">${rupiah(b.amount)}</td>
          <td>${b.paid ? '<span class="badge ok">Paid</span>' : '<span class="badge over">Unpaid</span>'}</td>
          <td><button class="btn small" data-action="toggle-bill" data-id="${b.id}" data-paid="${b.paid ? '0' : '1'}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </section>

  <section class="card">
    <h2>Never miss a bill</h2>
    <ul class="tips">
      <li><strong>Pay rent and school fees in the first week.</strong> They are the biggest bills and the ones with real penalties.</li>
      <li><strong>Put every due date in the phone calendar</strong> with a reminder two days before — the credit card closes on the 28th.</li>
      <li><strong>Keep one month of bills aside.</strong> ${rupiah(5842000)} covers every recurring bill here, so a late salary never means a late bill.</li>
    </ul>
  </section>`;
}
