// RumahKu Budget: the seed data for the Hartono household, November 2026.
// Every figure is a real figure the site shows; nothing here is fetched.
// Amounts are Indonesian rupiah (IDR). The month the site opens on is
// November 2026, and the six-month trend in reports runs June to November.

export const HOUSEHOLD = {
  name: 'The Hartono Household',
  members: ['Budi Hartono', 'Sari Hartono', 'Dimas (12)', 'Nadia (8)'],
  city: 'Jakarta',
  month: 'November 2026',
  monthKey: '2026-11',
};

export const CATEGORIES = [
  { id: 'groceries', name: 'Groceries', color: '#2e9e5b', icon: 'G' },
  { id: 'rent', name: 'Rent & Housing', color: '#7c5cbf', icon: 'H' },
  { id: 'utilities', name: 'Utilities', color: '#e8a13a', icon: 'U' },
  { id: 'transport', name: 'Transport', color: '#2f7fc1', icon: 'T' },
  { id: 'dining', name: 'Dining Out', color: '#d95d6a', icon: 'D' },
  { id: 'health', name: 'Health', color: '#3aa79b', icon: '+' },
  { id: 'education', name: 'Education', color: '#c07a2a', icon: 'E' },
  { id: 'entertainment', name: 'Entertainment', color: '#8a6d3b', icon: 'F' },
  { id: 'clothing', name: 'Clothing', color: '#5b7a99', icon: 'C' },
  { id: 'other', name: 'Other', color: '#8a8f98', icon: 'O' },
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}

// Monthly budget per category, in rupiah.
export const BUDGETS = [
  { category: 'groceries', amount: 3000000 },
  { category: 'rent', amount: 2500000 },
  { category: 'utilities', amount: 800000 },
  { category: 'transport', amount: 1200000 },
  { category: 'dining', amount: 900000 },
  { category: 'health', amount: 600000 },
  { category: 'education', amount: 1000000 },
  { category: 'entertainment', amount: 500000 },
  { category: 'clothing', amount: 400000 },
  { category: 'other', amount: 300000 },
];

// Every transaction of November 2026. type is 'income' or 'expense'.
// Spent so far: groceries 2,412,500 / rent 2,500,000 / utilities 742,000 /
// transport 986,000 / dining 968,500 (over budget) / health 570,000 /
// education 1,000,000 / entertainment 412,000 / clothing 0 / other 185,000.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', description: 'Monthly salary — Budi (PT Nusantara)', category: 'other', type: 'income', amount: 9500000 },
  { id: 't02', date: '2026-11-01', description: 'House rent — November', category: 'rent', type: 'expense', amount: 2500000 },
  { id: 't03', date: '2026-11-02', description: 'Weekly groceries — Pasar Minggu', category: 'groceries', type: 'expense', amount: 685000 },
  { id: 't04', date: '2026-11-03', description: 'Petrol — Pertamina (2 fill-ups)', category: 'transport', type: 'expense', amount: 320000 },
  { id: 't05', date: '2026-11-04', description: 'School books — Dimas', category: 'education', type: 'expense', amount: 450000 },
  { id: 't06', date: '2026-11-05', description: 'Dinner — Warung Sate Pak Budi', category: 'dining', type: 'expense', amount: 185000 },
  { id: 't07', date: '2026-11-06', description: 'PLN electricity token', category: 'utilities', type: 'expense', amount: 350000 },
  { id: 't08', date: '2026-11-07', description: 'School fee — Nadia (November)', category: 'education', type: 'expense', amount: 550000 },
  { id: 't09', date: '2026-11-08', description: 'Weekly groceries — Super Indo', category: 'groceries', type: 'expense', amount: 542000 },
  { id: 't10', date: '2026-11-09', description: 'Cinema — family movie night', category: 'entertainment', type: 'expense', amount: 212000 },
  { id: 't11', date: '2026-11-10', description: 'Freelance design — Sari (logo project)', category: 'other', type: 'income', amount: 3000000 },
  { id: 't12', date: '2026-11-10', description: 'BPJS Kesehatan — family premium', category: 'health', type: 'expense', amount: 150000 },
  { id: 't13', date: '2026-11-11', description: 'Toll + parking — office week', category: 'transport', type: 'expense', amount: 148000 },
  { id: 't14', date: '2026-11-12', description: 'Lunch — office canteen (3 days)', category: 'dining', type: 'expense', amount: 96000 },
  { id: 't15', date: '2026-11-13', description: 'Weekly groceries — Hypermart', category: 'groceries', type: 'expense', amount: 498500 },
  { id: 't16', date: '2026-11-14', description: 'Pharmacy — vitamins & paracetamol', category: 'health', type: 'expense', amount: 235000 },
  { id: 't17', date: '2026-11-15', description: 'Internet — IndiHome 50 Mbps', category: 'utilities', type: 'expense', amount: 315000 },
  { id: 't18', date: '2026-11-16', description: 'Dinner — Ayam Geprek Bensu', category: 'dining', type: 'expense', amount: 142000 },
  { id: 't19', date: '2026-11-17', description: 'Ojek online — school runs (week)', category: 'transport', type: 'expense', amount: 186000 },
  { id: 't20', date: '2026-11-18', description: 'Weekly groceries — Pasar Minggu', category: 'groceries', type: 'expense', amount: 687000 },
  { id: 't21', date: '2026-11-19', description: 'Streaming — Netflix + Spotify', category: 'entertainment', type: 'expense', amount: 200000 },
  { id: 't22', date: '2026-11-20', description: 'PDAM water bill', category: 'utilities', type: 'expense', amount: 77000 },
  { id: 't23', date: '2026-11-21', description: 'Birthday dinner — Sari (family)', category: 'dining', type: 'expense', amount: 325000 },
  { id: 't24', date: '2026-11-22', description: 'Petrol — Pertamina', category: 'transport', type: 'expense', amount: 180000 },
  { id: 't25', date: '2026-11-23', description: 'Coffee — weekend cafe', category: 'dining', type: 'expense', amount: 78500 },
  { id: 't26', date: '2026-11-24', description: 'Dentist — Nadia check-up', category: 'health', type: 'expense', amount: 185000 },
  { id: 't28', date: '2026-11-25', description: 'Motorbike service — Honda Beat', category: 'transport', type: 'expense', amount: 152000 },
  { id: 't29', date: '2026-11-26', description: 'Lunch — Soto Betawi (office)', category: 'dining', type: 'expense', amount: 142000 },
  { id: 't30', date: '2026-11-27', description: 'Phone credit — Telkomsel (2 lines)', category: 'other', type: 'expense', amount: 185000 },
];

// Savings goals. saved is what is already in the jar.
export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 15000000, saved: 9250000, note: 'Six months of rent and bills, for the unexpected.' },
  { id: 'g2', name: 'New motorbike deposit', target: 8000000, saved: 3400000, note: 'Down payment on a Honda Vario for Budi.' },
  { id: 'g3', name: 'Family holiday — Bandung', target: 6000000, saved: 2150000, note: 'Three days in Bandung for all four of us.' },
];

// Recurring bills. paid means paid this month.
export const BILLS = [
  { id: 'b1', name: 'House rent', amount: 2500000, due: '2026-11-05', paid: true },
  { id: 'b2', name: 'School fee — Nadia', amount: 550000, due: '2026-11-07', paid: true },
  { id: 'b3', name: 'BPJS Kesehatan', amount: 150000, due: '2026-11-10', paid: true },
  { id: 'b4', name: 'Internet — IndiHome', amount: 315000, due: '2026-11-15', paid: true },
  { id: 'b5', name: 'PLN electricity', amount: 350000, due: '2026-11-20', paid: true },
  { id: 'b6', name: 'PDAM water', amount: 77000, due: '2026-11-25', paid: true },
  { id: 'b7', name: 'Credit card — BCA', amount: 1250000, due: '2026-11-28', paid: false },
  { id: 'b8', name: 'School fee — Dimas', amount: 650000, due: '2026-11-30', paid: false },
];

// Monthly totals, June to November 2026, for the trend chart.
export const MONTHLY = [
  { month: 'Jun', income: 11800000, spending: 9120000 },
  { month: 'Jul', income: 12100000, spending: 9580000 },
  { month: 'Aug', income: 12500000, spending: 8940000 },
  { month: 'Sep', income: 11900000, spending: 10250000 },
  { month: 'Oct', income: 12300000, spending: 9750000 },
  { month: 'Nov', income: 12500000, spending: 9776000 },
];
