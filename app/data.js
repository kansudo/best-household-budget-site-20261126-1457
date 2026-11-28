// data.js — the sample household's figures for November 2026.
// A two-adult, one-child household, take-home pay $6,850 a month.
// Category totals are the month's totals; the transaction list is the
// most recent twenty, not the whole month, so the two are not expected
// to add up to each other.
export const HOUSEHOLD = {
  name: 'The Alvarez household',
  month: 'November 2026',
  members: '2 adults, 1 child (age 7)',
  income: [
    { source: 'Mara — salary, take-home', amount: 4200 },
    { source: 'Jon — salary, take-home', amount: 2650 },
  ],
  totalIncome: 6850,
};

export const CATEGORIES = [
  { name: 'Housing', budget: 1850, spent: 1850, note: 'Rent, including water' },
  { name: 'Groceries', budget: 720, spent: 612, note: 'Weekly shop, four weeks' },
  { name: 'Dining out', budget: 180, spent: 214, note: 'Over by $34 this month' },
  { name: 'Transport', budget: 340, spent: 298, note: 'Fuel, bus passes, parking' },
  { name: 'Utilities', budget: 260, spent: 241, note: 'Electricity, gas, internet, phones' },
  { name: 'Childcare', budget: 950, spent: 950, note: 'After-school care, fixed' },
  { name: 'Health', budget: 180, spent: 96, note: 'Pharmacy and dentist' },
  { name: 'Leisure', budget: 150, spent: 187, note: 'Over by $37 — two cinema trips' },
  { name: 'Clothing', budget: 120, spent: 84, note: 'Winter coat for the child' },
  { name: 'Savings', budget: 1100, spent: 1100, note: 'Moved to savings on payday' },
  { name: 'Everything else', budget: 200, spent: 143, note: 'Gifts, household odds and ends' },
];

export const MONTHS = [
  { month: 'Jun', income: 6850, spent: 5940 },
  { month: 'Jul', income: 6850, spent: 6120 },
  { month: 'Aug', income: 6850, spent: 5875 },
  { month: 'Sep', income: 6850, spent: 6010 },
  { month: 'Oct', income: 6850, spent: 5890 },
  { month: 'Nov', income: 6850, spent: 5775 },
];

export const TRANSACTIONS = [
  { date: '28 Nov', description: 'Weekly shop — GreenMart', category: 'Groceries', amount: -86.40 },
  { date: '27 Nov', description: 'Cinema — two tickets', category: 'Leisure', amount: -32.00 },
  { date: '26 Nov', description: 'Bus pass — Jon', category: 'Transport', amount: -58.00 },
  { date: '25 Nov', description: 'Pharmacy — prescription', category: 'Health', amount: -24.50 },
  { date: '24 Nov', description: 'Electricity bill', category: 'Utilities', amount: -118.20 },
  { date: '23 Nov', description: 'Takeaway — Friday pizza', category: 'Dining out', amount: -28.90 },
  { date: '22 Nov', description: 'Weekly shop — GreenMart', category: 'Groceries', amount: -94.15 },
  { date: '21 Nov', description: 'Fuel — Shell', category: 'Transport', amount: -45.00 },
  { date: '20 Nov', description: 'After-school care', category: 'Childcare', amount: -237.50 },
  { date: '19 Nov', description: 'Winter coat — child', category: 'Clothing', amount: -64.00 },
  { date: '18 Nov', description: 'Internet bill', category: 'Utilities', amount: -59.00 },
  { date: '17 Nov', description: 'Lunch out — Mara', category: 'Dining out', amount: -16.50 },
  { date: '15 Nov', description: 'Weekly shop — GreenMart', category: 'Groceries', amount: -102.30 },
  { date: '14 Nov', description: 'Birthday gift — aunt', category: 'Everything else', amount: -38.00 },
  { date: '12 Nov', description: 'Dentist — check-up', category: 'Health', amount: -71.50 },
  { date: '10 Nov', description: 'Fuel — Shell', category: 'Transport', amount: -42.00 },
  { date: '8 Nov', description: 'Weekly shop — GreenMart', category: 'Groceries', amount: -88.75 },
  { date: '7 Nov', description: 'Cinema — family', category: 'Leisure', amount: -46.00 },
  { date: '5 Nov', description: 'After-school care', category: 'Childcare', amount: -237.50 },
  { date: '1 Nov', description: 'Rent', category: 'Housing', amount: -1850.00 },
];

export const GOALS = [
  { name: 'Emergency fund', target: 12000, saved: 9360, monthly: 400, note: 'Six months of essentials' },
  { name: 'Summer holiday', target: 2400, saved: 1080, monthly: 220, note: 'Two weeks by the coast' },
  { name: 'Replace the car', target: 8000, saved: 2400, monthly: 480, note: 'The old one is twelve years old' },
];

export const money = (n) =>
  (n < 0 ? '−$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const money0 = (n) => '$' + n.toLocaleString('en-US');
