// Goals: savings goals with a target, what is saved and a progress bar.
// Add money to a goal or start a new one; the figures update at once.

import { getState } from './store.js';
import { rupiah, percent, escapeHtml } from './format.js';

export function goals() {
  const state = getState();
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p>${rupiah(totalSaved)} saved toward ${rupiah(totalTarget)} of goals — ${percent(totalSaved, totalTarget)}% of the way there.</p>
  </section>

  <section class="goal-grid">
    ${state.goals.map((g) => {
      const pct = percent(g.saved, g.target);
      return `<article class="card goal-card">
        <h2>${escapeHtml(g.name)}</h2>
        <p>${escapeHtml(g.note)}</p>
        <p class="big-num">${rupiah(g.saved)} <span class="muted">of ${rupiah(g.target)}</span></p>
        <div class="pl-bar"><span class="pl-fill ${pct >= 100 ? 'done' : ''}" style="width:${Math.min(100, pct)}%"></span></div>
        <p>${pct}% funded · ${rupiah(g.target - g.saved)} to go</p>
        <form class="goal-form" data-goal="${g.id}">
          <label>Add savings (Rp)
            <input type="number" name="amount" min="10000" step="10000" placeholder="250000" required>
          </label>
          <button class="btn primary small" type="submit">Add to goal</button>
        </form>
      </article>`;
    }).join('')}
  </section>

  <section class="card">
    <h2>Start a new goal</h2>
    <form id="add-goal" class="form-grid">
      <label>Goal name <input type="text" name="name" placeholder="e.g. New fridge" required></label>
      <label>Target (Rp) <input type="number" name="target" min="100000" step="50000" placeholder="3000000" required></label>
      <span class="form-actions"><button class="btn primary" type="submit">Create goal</button></span>
    </form>
    <h2>How this household saves</h2>
    <ul class="tips">
      <li><strong>Pay yourself first.</strong> On payday, ${rupiah(1600000)} moves to savings before any spending starts.</li>
      <li><strong>One goal at a time.</strong> The emergency fund comes first; the motorbike and the holiday wait their turn.</li>
      <li><strong>Round down the month.</strong> Whatever is left unspent on the 30th goes straight to the emergency fund.</li>
    </ul>
  </section>`;
}
