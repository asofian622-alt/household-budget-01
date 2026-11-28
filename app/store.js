// Store: the household's state. The seed data loads once; every change the
// household makes (add a transaction, edit a budget, pay a bill, save toward
// a goal) is kept in localStorage on this browser, so the site remembers it
// between visits and still works with no network at all.

import { BUDGETS, TRANSACTIONS, GOALS, BILLS } from './data.js';

const KEY = 'rumahku-budget-v1';

function seed() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    budgets: BUDGETS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
    bills: BILLS.map((b) => ({ ...b })),
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

let state = load();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the site keeps working in memory.
  }
}

export function getState() {
  return state;
}

export function resetData() {
  state = seed();
  save();
  return state;
}

export function addTransaction(tx) {
  const id = 'u' + Date.now().toString(36);
  state.transactions.push({ id, ...tx });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
  save();
  return id;
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  save();
}

export function setBudget(category, amount) {
  const row = state.budgets.find((b) => b.category === category);
  if (row) row.amount = amount;
  else state.budgets.push({ category, amount });
  save();
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return;
  goal.saved = Math.min(goal.target, goal.saved + amount);
  save();
}

export function addGoal(name, target) {
  const id = 'g' + Date.now().toString(36);
  state.goals.push({ id, name, target, saved: 0, note: 'A new goal for the household.' });
  save();
  return id;
}

export function setBillPaid(id, paid) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = paid;
  save();
}

// ---- derived figures, computed from the state so every page agrees ----

export function totals() {
  let income = 0;
  let spending = 0;
  for (const t of state.transactions) {
    if (t.type === 'income') income += t.amount;
    else spending += t.amount;
  }
  return { income, spending, remaining: income - spending };
}

export function spentByCategory() {
  const out = {};
  for (const t of state.transactions) {
    if (t.type !== 'expense') continue;
    out[t.category] = (out[t.category] || 0) + t.amount;
  }
  return out;
}

export function budgetRows() {
  const spent = spentByCategory();
  return state.budgets.map((b) => ({
    category: b.category,
    budget: b.amount,
    spent: spent[b.category] || 0,
    left: b.amount - (spent[b.category] || 0),
  }));
}

export function totalBudget() {
  return state.budgets.reduce((sum, b) => sum + b.amount, 0);
}

export function unpaidBills() {
  return state.bills.filter((b) => !b.paid);
}
