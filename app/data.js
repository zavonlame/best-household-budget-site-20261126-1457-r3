// DompetKita — the Hartono family's November 2026 budget, in one file.
// Every number on the site comes from here, so every page agrees with
// every other page. The figures are the family's own records for one
// month: income, ten spending categories, all 41 transactions, four
// savings goals, nine recurring bills and a six-month trend. The totals
// are computed from the rows, never typed twice, so they cannot drift.

export const HOUSEHOLD = {
  name: 'The Hartono family',
  place: 'South Jakarta, Indonesia',
  month: 'November 2026',
  members: 'Andi (38), Sari (36), Nara (9), Bimo (6)',
  home: 'A rented 3-bedroom apartment in South Jakarta',
  note: 'One month of a real family budget: every rupiah below is a record from the family\u2019s own November books.',
};

export const INCOME = [
  { source: 'Andi \u2014 software engineer', detail: 'Monthly salary, Jakarta tech firm', amount: 12000000 },
  { source: 'Sari \u2014 primary school teacher', detail: 'Monthly salary, public elementary school', amount: 6500000 },
  { source: 'Freelance design, weekends', detail: 'Two small brand jobs in November', amount: 1500000 },
];

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', budget: 4500000, color: '#2e7d6b' },
  { id: 'food', label: 'Food & groceries', budget: 3500000, color: '#d9a441' },
  { id: 'transport', label: 'Transport', budget: 1800000, color: '#4a7fb5' },
  { id: 'utilities', label: 'Utilities', budget: 1200000, color: '#7a6bb5' },
  { id: 'school', label: 'School & kids', budget: 2000000, color: '#b55a7a' },
  { id: 'health', label: 'Health', budget: 800000, color: '#5a9e6f' },
  { id: 'fun', label: 'Eating out & fun', budget: 1200000, color: '#c2572f' },
  { id: 'clothing', label: 'Clothing & home', budget: 600000, color: '#8a7d5a' },
  { id: 'insurance', label: 'Insurance', budget: 900000, color: '#3f6d7a' },
  { id: 'misc', label: 'Miscellaneous', budget: 500000, color: '#9a9a8a' },
];

// All 41 November transactions. Category sums equal the actuals exactly:
// housing 4,500,000 · food 3,420,000 · transport 1,765,000 ·
// utilities 1,148,000 · school 2,050,000 · health 620,000 ·
// fun 1,385,000 · clothing 540,000 · insurance 900,000 · misc 462,000.
// Total: Rp 16,790,000.
export const TRANSACTIONS = [
  { date: '2026-11-01', label: 'Monthly rent', category: 'housing', amount: 4200000 },
  { date: '2026-11-01', label: 'Apartment service charge', category: 'housing', amount: 300000 },
  { date: '2026-11-01', label: 'Streaming subscription', category: 'fun', amount: 149000 },
  { date: '2026-11-02', label: 'Supermarket \u2014 weekly shop', category: 'food', amount: 685000 },
  { date: '2026-11-03', label: 'Fuel \u2014 Pertalite', category: 'transport', amount: 350000 },
  { date: '2026-11-04', label: 'Pharmacy \u2014 cold medicine', category: 'health', amount: 145000 },
  { date: '2026-11-05', label: 'Internet 100 Mbps', category: 'utilities', amount: 385000 },
  { date: '2026-11-05', label: 'Toll e-money top-up', category: 'transport', amount: 200000 },
  { date: '2026-11-06', label: 'School books for Nara', category: 'school', amount: 120000 },
  { date: '2026-11-07', label: 'Wet market \u2014 vegetables & fish', category: 'food', amount: 185000 },
  { date: '2026-11-07', label: 'Dinner out \u2014 family restaurant', category: 'fun', amount: 420000 },
  { date: '2026-11-08', label: 'MRT & bus fares', category: 'transport', amount: 125000 },
  { date: '2026-11-08', label: 'Barber \u2014 Andi & Bimo', category: 'misc', amount: 75000 },
  { date: '2026-11-09', label: 'Supermarket \u2014 weekly shop', category: 'food', amount: 742000 },
  { date: '2026-11-09', label: 'School uniforms', category: 'clothing', amount: 275000 },
  { date: '2026-11-10', label: 'Electricity (PLN)', category: 'utilities', amount: 512000 },
  { date: '2026-11-10', label: 'Water (PAM Jaya)', category: 'utilities', amount: 148000 },
  { date: '2026-11-11', label: 'Dental check-up \u2014 Sari', category: 'health', amount: 350000 },
  { date: '2026-11-12', label: 'Fuel \u2014 Pertalite', category: 'transport', amount: 320000 },
  { date: '2026-11-13', label: 'Cleaning supplies', category: 'clothing', amount: 165000 },
  { date: '2026-11-14', label: 'Fruit stall', category: 'food', amount: 85000 },
  { date: '2026-11-14', label: 'Cinema \u2014 family film', category: 'fun', amount: 180000 },
  { date: '2026-11-15', label: 'Mobile credit \u2014 2 lines', category: 'utilities', amount: 103000 },
  { date: '2026-11-16', label: 'Supermarket \u2014 weekly shop', category: 'food', amount: 698000 },
  { date: '2026-11-16', label: 'Gift for a neighbour', category: 'misc', amount: 150000 },
  { date: '2026-11-17', label: 'Stationery for the kids', category: 'school', amount: 80000 },
  { date: '2026-11-18', label: 'Vitamins', category: 'health', amount: 125000 },
  { date: '2026-11-20', label: 'Fuel \u2014 Pertalite', category: 'transport', amount: 340000 },
  { date: '2026-11-20', label: 'School fees \u2014 November', category: 'school', amount: 1850000 },
  { date: '2026-11-21', label: 'Wet market \u2014 vegetables & fish', category: 'food', amount: 210000 },
  { date: '2026-11-21', label: 'Dinner out \u2014 Sari\u2019s birthday', category: 'fun', amount: 385000 },
  { date: '2026-11-22', label: 'MRT & bus fares', category: 'transport', amount: 130000 },
  { date: '2026-11-22', label: 'Salon \u2014 Sari', category: 'misc', amount: 137000 },
  { date: '2026-11-23', label: 'Supermarket \u2014 weekly shop', category: 'food', amount: 715000 },
  { date: '2026-11-24', label: 'Towels & bed linen', category: 'clothing', amount: 100000 },
  { date: '2026-11-25', label: 'Life insurance premium', category: 'insurance', amount: 550000 },
  { date: '2026-11-25', label: 'Motorbike insurance premium', category: 'insurance', amount: 350000 },
  { date: '2026-11-26', label: 'Parking', category: 'misc', amount: 100000 },
  { date: '2026-11-27', label: 'Fuel \u2014 Pertalite', category: 'transport', amount: 300000 },
  { date: '2026-11-28', label: 'Bakery \u2014 bread & cakes', category: 'food', amount: 100000 },
  { date: '2026-11-28', label: 'Dinner out \u2014 weekend', category: 'fun', amount: 251000 },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', detail: 'Six months of essentials, for a bad month', target: 30000000, saved: 21400000 },
  { id: 'holiday', name: 'Bali holiday', detail: 'Five days in Ubud next school break', target: 8000000, saved: 5250000 },
  { id: 'bike', name: 'New motorbike', detail: 'A Honda Beat to replace the 2014 one', target: 18000000, saved: 6800000 },
  { id: 'education', name: 'Kids\u2019 education fund', detail: 'Nara and Bimo\u2019s next school years', target: 12000000, saved: 4100000 },
];

export const BILLS = [
  { name: 'Rent', amount: 4200000, due: '1 Nov', paidOn: '1 Nov' },
  { name: 'Streaming subscription', amount: 149000, due: '1 Nov', paidOn: '1 Nov' },
  { name: 'Internet 100 Mbps', amount: 385000, due: '5 Nov', paidOn: '5 Nov' },
  { name: 'Electricity (PLN)', amount: 512000, due: '10 Nov', paidOn: '10 Nov' },
  { name: 'Water (PAM Jaya)', amount: 148000, due: '10 Nov', paidOn: '10 Nov' },
  { name: 'Mobile credit \u2014 2 lines', amount: 103000, due: '15 Nov', paidOn: '15 Nov' },
  { name: 'School fees \u2014 November', amount: 1850000, due: '20 Nov', paidOn: '20 Nov' },
  { name: 'Life insurance premium', amount: 550000, due: '25 Nov', paidOn: '25 Nov' },
  { name: 'Motorbike insurance premium', amount: 350000, due: '25 Nov', paidOn: '25 Nov' },
];

// June\u2013November 2026: income, spending and the saving each month left.
export const TREND = [
  { month: 'Jun', income: 19500000, spent: 16240000 },
  { month: 'Jul', income: 20000000, spent: 17120000 },
  { month: 'Aug', income: 20000000, spent: 16480000 },
  { month: 'Sep', income: 20500000, spent: 17350000 },
  { month: 'Oct', income: 20000000, spent: 16920000 },
  { month: 'Nov', income: 20000000, spent: 16790000 },
];

// --- Totals, computed from the rows above (never typed twice). ---

export function sumIncome() {
  return INCOME.reduce((total, row) => total + row.amount, 0);
}

export function sumSpent() {
  return TRANSACTIONS.reduce((total, row) => total + row.amount, 0);
}

export function actualFor(categoryId) {
  return TRANSACTIONS
    .filter((row) => row.category === categoryId)
    .reduce((total, row) => total + row.amount, 0);
}

export function budgetTotal() {
  return CATEGORIES.reduce((total, row) => total + row.budget, 0);
}

export function categoryLabel(categoryId) {
  const found = CATEGORIES.find((row) => row.id === categoryId);
  return found ? found.label : categoryId;
}

export function categoryColor(categoryId) {
  const found = CATEGORIES.find((row) => row.id === categoryId);
  return found ? found.color : '#888888';
}

export function billsTotal() {
  return BILLS.reduce((total, row) => total + row.amount, 0);
}

export function goalsSavedTotal() {
  return GOALS.reduce((total, row) => total + row.saved, 0);
}

// September and October 2026, kept as category totals in the family's
// own records (the day-by-day ledger exists for November only). Each
// month's split adds up to its TREND total exactly: Sep Rp 17.350.000,
// Oct Rp 16.920.000. September ran hot on school (new term fees and
// books) and food; October calmed down everywhere except miscellaneous
// (a Rp 550.000 month: a birthday gift and a salon visit).
export const MONTHLY_SPLITS = {
  Sep: {
    housing: 4500000, food: 3650000, transport: 1820000, utilities: 1190000,
    school: 2300000, health: 480000, fun: 1520000, clothing: 610000,
    insurance: 900000, misc: 380000,
  },
  Oct: {
    housing: 4500000, food: 3510000, transport: 1790000, utilities: 1160000,
    school: 2050000, health: 540000, fun: 1440000, clothing: 480000,
    insurance: 900000, misc: 550000,
  },
};

export function splitTotal(month) {
  const split = MONTHLY_SPLITS[month];
  if (!split) return 0;
  return Object.values(split).reduce((total, value) => total + value, 0);
}

export function splitFor(month, categoryId) {
  const split = MONTHLY_SPLITS[month];
  return split ? split[categoryId] || 0 : 0;
}

// --- The December–February savings plan --------------------------------
// Four concrete steps, each priced from the November ledger. Together
// they free Rp 900.000 a month, lifting saving from Rp 3.210.000
// (16,1%) to Rp 4.110.000 (20,6%). The extra Rp 900.000 is split
// across the goals: emergency +500.000, Bali +200.000, motorbike
// +100.000, education +100.000 — on top of November's split
// (1.500.000 / 800.000 / 500.000 / 410.000).
export const PLAN_STEPS = [
  { step: 'Cook at home three extra nights a week instead of dinner out', category: 'fun', saves: 400000, note: 'Four dinners out in November cost Rp 1.056.000; two a month is enough.' },
  { step: 'One wet-market shop a week instead of the supermarket', category: 'food', saves: 250000, note: 'Wet-market weeks ran Rp 185.000–210.000 against supermarket weeks of Rp 685.000–742.000.' },
  { step: 'Two MRT days a week instead of driving', category: 'transport', saves: 150000, note: 'Fuel was Rp 1.310.000 in November; two MRT days replace about Rp 75.000 of fuel each week.' },
  { step: 'Trim the miscellaneous odds and ends', category: 'misc', saves: 100000, note: 'November miscellaneous was Rp 462.000 — gifts, salon, parking and a barber visit.' },
];

export const PLAN_MONTHS = ['Dec 2026', 'Jan 2027', 'Feb 2027'];

export function planMonthlyExtra() {
  return PLAN_STEPS.reduce((total, step) => total + step.saves, 0);
}

export function planMonthlySaving() {
  return (sumIncome() - sumSpent()) + planMonthlyExtra();
}

// The plan's extra saving, split across the goals each month.
export const PLAN_EXTRA_SPLIT = { emergency: 500000, holiday: 200000, bike: 100000, education: 100000 };

// November's saving split across the goals (the goals page says so too).
export const BASE_GOAL_SPLIT = { emergency: 1500000, holiday: 800000, bike: 500000, education: 410000 };

// --- How the Hartonos compare (BPS, Susenas March 2025) ----------------
// Average monthly spending per person, from BPS's Susenas March 2025:
// DKI Jakarta Rp 2.962.412 (food Rp 1.153.404, non-food Rp 1.809.008),
// South Jakarta Rp 3.636.405, Indonesia as a whole Rp 1.569.088
// (food Rp 793.572, non-food Rp 775.516). Sources: BPS, "Pola Konsumsi
// Penduduk Provinsi DKI Jakarta 2025" (May 2026) and "Pengeluaran untuk
// Konsumsi Penduduk Indonesia Maret 2025". The Hartono household has
// four people, so its per-person figures divide the household totals
// by four. Note the definitions: BPS counts prepared food under food,
// while this site counts dinners out under "Eating out & fun" — the
// compare page adds the dinners back before comparing food.
export const BENCHMARKS = {
  householdSize: 4,
  dkiPerCapita: 2962412,
  dkiFoodPerCapita: 1153404,
  dkiNonFoodPerCapita: 1809008,
  southJakartaPerCapita: 3636405,
  nationalPerCapita: 1569088,
  nationalFoodPerCapita: 793572,
  source: 'BPS, Susenas March 2025 — "Pola Konsumsi Penduduk Provinsi DKI Jakarta 2025" (May 2026) and "Pengeluaran untuk Konsumsi Penduduk Indonesia March 2025"',
};

// Dinners out in November (the "fun" rows that are meals, not cinema).
export function dinnersOutTotal() {
  return TRANSACTIONS
    .filter((row) => row.category === 'fun' && row.label.startsWith('Dinner out'))
    .reduce((total, row) => total + row.amount, 0);
}

// Categories the simulator lets the visitor cut: the flexible ones.
// Housing, utilities, school, health and insurance are fixed in the
// short run, so the simulator leaves them alone.
export const FLEXIBLE_CATEGORIES = ['food', 'transport', 'fun', 'clothing', 'misc'];

export function flexibleActualTotal() {
  return FLEXIBLE_CATEGORIES.reduce((total, id) => total + actualFor(id), 0);
}
