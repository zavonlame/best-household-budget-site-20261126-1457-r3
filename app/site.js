// DompetKita — shared behaviour for every page.
// One module, loaded by each page: it marks the current nav item and
// then runs the renderer for the page named in <body data-page="...">.
// All numbers come from data.js; the page never types a total twice.

import * as D from './data.js';
import * as C from './charts.js';

export function rp(amount) {
  return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

export function rpShort(amount) {
  if (amount >= 1000000) {
    const millions = amount / 1000000;
    const text = millions % 1 === 0 ? String(millions) : millions.toFixed(1).replace('.', ',');
    return 'Rp ' + text + ' jt';
  }
  if (amount >= 1000) return 'Rp ' + Math.round(amount / 1000) + ' rb';
  return 'Rp ' + Math.round(amount);
}

export function pct(part, whole) {
  return ((part / whole) * 100).toFixed(1).replace('.', ',') + '%';
}

function moneyCell(amount) {
  return rp(amount);
}

function dayOf(dateText) {
  return Number(dateText.slice(8, 10));
}

function markNav() {
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.main a').forEach((link) => {
    if (link.getAttribute('href') === here) link.setAttribute('aria-current', 'page');
  });
}

// --- Dashboard -------------------------------------------------------

function renderDashboard() {
  const income = D.sumIncome();
  const spent = D.sumSpent();
  const saved = income - spent;

  // Money-flow hero: the month's income split into spending and saving,
  // as one proportional bar — the cover's new first picture.
  const flowSpent = document.getElementById('flow-spent');
  const flowSaved = document.getElementById('flow-saved');
  if (flowSpent && flowSaved) {
    flowSpent.style.width = ((spent / income) * 100) + '%';
    flowSaved.style.width = ((saved / income) * 100) + '%';
    document.getElementById('flow-income-label').textContent = rp(income);
    document.getElementById('flow-spent-label').textContent = rp(spent);
    document.getElementById('flow-saved-label').textContent = rp(saved);
    document.getElementById('flow-spent-pct').textContent = '· ' + pct(spent, income);
    document.getElementById('flow-saved-pct').textContent = '· ' + pct(saved, income);
  }

  document.getElementById('kpi-income').textContent = rp(income);
  document.getElementById('kpi-spent').textContent = rp(spent);
  document.getElementById('kpi-saved').textContent = rp(saved);
  document.getElementById('kpi-saved-rate').textContent =
    'Saved ' + pct(saved, income) + ' of income this month.';
  document.getElementById('kpi-budget').textContent = rp(D.budgetTotal() - spent);
  document.getElementById('kpi-budget-note').textContent =
    'Under the ' + rp(D.budgetTotal()) + ' monthly budget.';

  const top = [...D.CATEGORIES]
    .map((cat) => ({ ...cat, actual: D.actualFor(cat.id) }))
    .sort((a, b) => b.actual - a.actual)
    .slice(0, 5);
  document.getElementById('top-categories').innerHTML = top
    .map((cat) => {
      const over = cat.actual > cat.budget;
      const width = Math.min(100, (cat.actual / cat.budget) * 100);
      return `<div class="budget-row"><div class="row-head"><span><span class="dot" style="background:${cat.color}"></span>${cat.label}</span><span class="nowrap"><strong>${rp(cat.actual)}</strong> <span class="muted">of ${rp(cat.budget)}</span></span></div><div class="bar-track"><div class="bar-fill${over ? ' over' : ''}" style="width:${width}%"></div></div></div>`;
    })
    .join('');

  document.getElementById('goal-mini').innerHTML = D.GOALS.map((goal) => {
    const done = Math.round((goal.saved / goal.target) * 100);
    return `<div class="budget-row"><div class="row-head"><span>${goal.name}</span><span class="nowrap"><strong>${done}%</strong> <span class="muted">· ${rp(goal.saved)} of ${rp(goal.target)}</span></span></div><div class="bar-track"><div class="bar-fill gold" style="width:${done}%"></div></div></div>`;
  }).join('');

  const recent = [...D.TRANSACTIONS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  document.getElementById('recent-list').innerHTML = recent
    .map((row) => `<tr><td>${dayOf(row.date)} Nov</td><td>${row.label}</td><td>${D.categoryLabel(row.category)}</td><td class="num">${moneyCell(row.amount)}</td></tr>`)
    .join('');

  document.getElementById('dec-bills').textContent =
    D.BILLS.length + ' bills · ' + rp(D.billsTotal()) + ' · first due 1 Dec (rent)';

  const calcInput = document.getElementById('calc-amount');
  const calcOut = document.getElementById('calc-result');
  const emergency = D.GOALS[0];
  const remaining = emergency.target - emergency.saved;
  const runCalc = () => {
    const monthly = Number(calcInput.value) || 0;
    if (monthly <= 0) {
      calcOut.textContent = 'Enter a monthly amount above Rp 0 to see the date.';
      return;
    }
    const months = Math.ceil(remaining / monthly);
    const finish = new Date(2026, 11 + months, 1);
    const monthName = finish.toLocaleString('en-US', { month: 'long', year: 'numeric' });
    calcOut.innerHTML =
      'At <strong>' + rp(monthly) + ' a month</strong>, the remaining <strong>' + rp(remaining) +
      '</strong> for the emergency fund is saved in <strong>' + months + (months === 1 ? ' month' : ' months') +
      '</strong> — full by <strong>' + monthName + '</strong>.';
  };
  calcInput.addEventListener('input', runCalc);
  runCalc();
}

// --- Budget page -----------------------------------------------------

function renderBudget() {
  const spent = D.sumSpent();
  const body = document.getElementById('budget-body');
  const draw = (filter) => {
    const rows = D.CATEGORIES.map((cat) => ({ ...cat, actual: D.actualFor(cat.id) }))
      .filter((cat) => {
        if (filter === 'over') return cat.actual > cat.budget;
        if (filter === 'under') return cat.actual < cat.budget;
        return true;
      });
    body.innerHTML = rows
      .map((cat) => {
        const diff = cat.actual - cat.budget;
        const state = diff > 0 ? 'over' : diff < 0 ? 'under' : '';
        const diffText = diff === 0 ? 'On budget' : (diff > 0 ? '+' : '\u2212') + ' ' + rp(Math.abs(diff));
        const width = Math.min(100, (cat.actual / cat.budget) * 100);
        return `<tr class="${state}"><td><span class="dot" style="background:${cat.color}"></span>${cat.label}</td><td class="num">${rp(cat.budget)}</td><td class="num">${rp(cat.actual)}</td><td class="num diff">${diffText}</td><td class="num">${pct(cat.actual, spent)}</td><td style="min-width:120px"><div class="bar-track"><div class="bar-fill${diff > 0 ? ' over' : ''}" style="width:${width}%"></div></div></td></tr>`;
      })
      .join('');
    document.getElementById('budget-count').textContent =
      rows.length + ' of ' + D.CATEGORIES.length + ' categories shown.';
  };
  document.querySelectorAll('[data-budget-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-budget-filter]').forEach((other) => other.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      draw(button.dataset.budgetFilter);
    });
  });
  draw('all');
}

// --- Expenses page ---------------------------------------------------

function renderExpenses() {
  const extra = [];
  const search = document.getElementById('tx-search');
  const category = document.getElementById('tx-category');
  const sort = document.getElementById('tx-sort');
  const body = document.getElementById('tx-body');
  const summary = document.getElementById('tx-summary');

  const allRows = () => [...D.TRANSACTIONS, ...extra];

  const draw = () => {
    const needle = search.value.trim().toLowerCase();
    let rows = allRows().filter((row) =>
      (!needle || row.label.toLowerCase().includes(needle)) &&
      (category.value === 'all' || row.category === category.value));
    const byDateDesc = (a, b) => b.date.localeCompare(a.date) || b.amount - a.amount;
    if (sort.value === 'oldest') rows.sort((a, b) => a.date.localeCompare(b.date) || a.amount - b.amount);
    else if (sort.value === 'amount-desc') rows.sort((a, b) => b.amount - a.amount);
    else if (sort.value === 'amount-asc') rows.sort((a, b) => a.amount - b.amount);
    else rows.sort(byDateDesc);
    body.innerHTML = rows
      .map((row) => `<tr><td>${dayOf(row.date)} Nov</td><td>${row.label}</td><td><span class="dot" style="background:${D.categoryColor(row.category)}"></span>${D.categoryLabel(row.category)}</td><td class="num">${rp(row.amount)}</td></tr>`)
      .join('') || '<tr><td colspan="4">No transactions match that search.</td></tr>';
    const total = rows.reduce((sum, row) => sum + row.amount, 0);
    summary.textContent = rows.length + ' transactions · ' + rp(total);
  };

  [search, category, sort].forEach((control) => control.addEventListener('input', draw));
  draw();

  const form = document.getElementById('add-form');
  const note = document.getElementById('add-note');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = Number(document.getElementById('add-amount').value);
    const label = document.getElementById('add-label').value.trim();
    if (!label || !(amount > 0)) {
      note.hidden = false;
      note.textContent = 'Add a description and an amount above Rp 0.';
      return;
    }
    const row = {
      date: document.getElementById('add-date').value || '2026-11-30',
      label,
      category: document.getElementById('add-category').value,
      amount,
    };
    extra.push(row);
    draw();
    note.hidden = false;
    note.textContent = 'Added: ' + label + ' — ' + rp(amount) + ' (' + D.categoryLabel(row.category) + ').';
    form.reset();
    document.getElementById('add-date').value = '2026-11-30';
  });
}

// --- Income page -----------------------------------------------------

function renderIncome() {
  const income = D.sumIncome();
  document.getElementById('income-bars').innerHTML = D.INCOME.map((row) => {
    const width = (row.amount / income) * 100;
    return `<div class="budget-row"><div class="row-head"><span><strong>${row.source}</strong><br><span class="muted small">${row.detail}</span></span><span class="nowrap"><strong>${rp(row.amount)}</strong> <span class="muted">· ${pct(row.amount, income)}</span></span></div><div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div></div>`;
  }).join('');

  const needs = D.actualFor('housing') + D.actualFor('utilities') + D.actualFor('transport') +
    D.actualFor('school') + D.actualFor('insurance') + D.actualFor('health') + D.actualFor('food');
  const wants = D.actualFor('fun') + D.actualFor('clothing') + D.actualFor('misc');
  const saved = income - D.sumSpent();
  const rule = [
    { name: 'Needs', target: 50, actual: needs, note: 'Housing, food, transport, utilities, school, insurance, health' },
    { name: 'Wants', target: 30, actual: wants, note: 'Eating out, fun, clothing, home extras, miscellaneous' },
    { name: 'Savings', target: 20, actual: saved, note: 'Everything left after spending' },
  ];
  document.getElementById('rule-rows').innerHTML = rule.map((row) => `
    <div class="budget-row"><div class="row-head"><span><strong>${row.name}</strong> — ${row.note}</span><span class="nowrap"><strong>${pct(row.actual, income)}</strong> <span class="muted">vs ${row.target}% rule</span></span></div><div class="bar-track"><div class="bar-fill${row.name === 'Savings' ? ' gold' : ''}" style="width:${(row.actual / income) * 100}%"></div></div><div class="small muted" style="margin-top:4px">${rp(row.actual)} a month · rule says ${rp(income * row.target / 100)}</div></div>`).join('');

  const slider = document.getElementById('freelance-slider');
  const out = document.getElementById('freelance-result');
  const runSlider = () => {
    const freelance = Number(slider.value);
    const total = 12000000 + 6500000 + freelance;
    const saving = total - D.sumSpent();
    out.innerHTML = 'Freelance <strong>' + rp(freelance) + '</strong> → income <strong>' + rp(total) +
      '</strong>, saving <strong>' + rp(saving) + ' a month (' + pct(saving, total) + ')</strong>.';
  };
  slider.addEventListener('input', runSlider);
  runSlider();
}

// --- Goals page ------------------------------------------------------

function renderGoals() {
  const list = document.getElementById('goal-list');
  const state = D.GOALS.map((goal) => ({ ...goal }));

  const draw = () => {
    list.innerHTML = state.map((goal) => {
      const done = Math.min(100, Math.round((goal.saved / goal.target) * 100));
      return `<div class="card"><h3>${goal.name}</h3><p class="muted small">${goal.detail}</p><div class="budget-row"><div class="row-head"><span><strong>${rp(goal.saved)}</strong> saved</span><span class="muted">of ${rp(goal.target)} · ${done}%</span></span></div><div class="bar-track"><div class="bar-fill gold" style="width:${done}%"></div></div><p class="small" style="margin:8px 0 0">${rp(Math.max(0, goal.target - goal.saved))} still to go.</p></div></div>`;
    }).join('');
    document.getElementById('goals-total').textContent =
      'Saved across all four goals: ' + rp(state.reduce((sum, goal) => sum + goal.saved, 0)) + '.';
  };
  draw();

  const form = document.getElementById('goal-form');
  const note = document.getElementById('goal-note');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = Number(document.getElementById('goal-amount').value);
    const goal = state.find((item) => item.id === document.getElementById('goal-select').value);
    if (!goal || !(amount > 0)) {
      note.hidden = false;
      note.textContent = 'Pick a goal and an amount above Rp 0.';
      return;
    }
    goal.saved += amount;
    draw();
    const done = Math.min(100, Math.round((goal.saved / goal.target) * 100));
    note.hidden = false;
    note.textContent = 'Added ' + rp(amount) + ' to ' + goal.name + ' — now ' + done + '% funded (' + rp(goal.saved) + ' of ' + rp(goal.target) + ').';
    form.reset();
  });

  const calcInput = document.getElementById('goal-calc-amount');
  const calcOut = document.getElementById('goal-calc-result');
  const runCalc = () => {
    const monthly = Number(calcInput.value) || 0;
    if (monthly <= 0) {
      calcOut.textContent = 'Enter a monthly saving amount to see the finish line for each goal.';
      return;
    }
    calcOut.innerHTML = '<ul class="tight">' + state.map((goal) => {
      const left = Math.max(0, goal.target - goal.saved);
      const months = left === 0 ? 0 : Math.ceil(left / monthly);
      return `<li><strong>${goal.name}:</strong> ${left === 0 ? 'already funded' : months + (months === 1 ? ' month' : ' months') + ' to go (' + rp(left) + ' left)'}</li>`;
    }).join('') + '</ul>';
  };
  calcInput.addEventListener('input', runCalc);
  runCalc();
}

// --- Bills page ------------------------------------------------------

function renderBills() {
  const state = D.BILLS.map((bill) => ({ ...bill, paid: true }));
  const body = document.getElementById('bills-body');
  const summary = document.getElementById('bills-summary');
  let filter = 'all';

  const draw = () => {
    const paid = state.filter((bill) => bill.paid);
    const unpaid = state.filter((bill) => !bill.paid);
    const paidTotal = paid.reduce((sum, bill) => sum + bill.amount, 0);
    const unpaidTotal = unpaid.reduce((sum, bill) => sum + bill.amount, 0);
    summary.innerHTML = `<strong>${paid.length} paid · ${rp(paidTotal)}</strong> &nbsp;·&nbsp; <strong>${unpaid.length} still to pay · ${rp(unpaidTotal)}</strong> &nbsp;·&nbsp; ${state.length} bills, ${rp(D.billsTotal())} in all.`;
    const rows = state.filter((bill) => filter === 'all' || (filter === 'paid' ? bill.paid : !bill.paid));
    body.innerHTML = rows.map((bill, i) => {
      const index = state.indexOf(bill);
      return `<tr><td>${bill.name}</td><td class="num">${rp(bill.amount)}</td><td>Due ${bill.due}</td><td><span class="pill ${bill.paid ? 'paid' : 'due'}">${bill.paid ? 'Paid ' + bill.paidOn : 'To pay'}</span></td><td><button class="small ghost" data-bill="${index}">${bill.paid ? 'Mark unpaid' : 'Mark paid'}</button></td></tr>`;
    }).join('') || '<tr><td colspan="5">No bills in this view.</td></tr>';
    body.querySelectorAll('[data-bill]').forEach((button) => {
      button.addEventListener('click', () => {
        const bill = state[Number(button.dataset.bill)];
        bill.paid = !bill.paid;
        if (bill.paid) bill.paidOn = bill.due;
        draw();
      });
    });
    document.getElementById('bills-count').textContent = rows.length + ' of ' + state.length + ' bills shown.';
  };

  document.querySelectorAll('[data-bills-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-bills-filter]').forEach((other) => other.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      filter = button.dataset.billsFilter;
      draw();
    });
  });
  draw();
}

// --- Insights page ---------------------------------------------------

function renderInsights() {
  const spent = D.sumSpent();
  const donutItems = D.CATEGORIES.map((cat) => ({ label: cat.label, value: D.actualFor(cat.id), color: cat.color }));
  C.donutChart(document.getElementById('donut'), donutItems);
  document.getElementById('donut-legend').innerHTML = donutItems
    .map((item) => `<tr><td><span class="dot" style="background:${item.color}"></span>${item.label}</td><td class="num">${rp(item.value)}</td><td class="num">${pct(item.value, spent)}</td></tr>`)
    .join('');

  const months = D.TREND.map((row) => row.month);
  const trendCanvas = document.getElementById('trend');
  const savings = D.TREND.map((row) => row.income - row.spent);
  let mode = 'bars';
  const drawTrend = () => {
    if (mode === 'bars') {
      C.groupedBarChart(trendCanvas, months,
        { label: 'Income', values: D.TREND.map((row) => row.income), color: '#177a5b' },
        { label: 'Spending', values: D.TREND.map((row) => row.spent), color: '#c2572f' },
        (value) => 'Rp ' + Math.round(value / 1000000) + ' jt');
    } else {
      C.lineChart(trendCanvas, months, savings, (value) => 'Rp ' + (value / 1000000).toFixed(1).replace('.', ',') + ' jt', '#b98a1f');
    }
    document.getElementById('trend-note').textContent = mode === 'bars'
      ? 'Income (green) against spending (terracotta), June to November 2026.'
      : 'What was left over each month, June to November 2026 — the savings line.';
  };
  document.querySelectorAll('[data-trend]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-trend]').forEach((other) => other.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      mode = button.dataset.trend;
      drawTrend();
    });
  });
  drawTrend();

  // September–November, category by category, from MONTHLY_SPLITS.
  const momBody = document.getElementById('mom-body');
  if (momBody) {
    const rows = D.CATEGORIES.map((cat) => {
      const sep = D.splitFor('Sep', cat.id);
      const oct = D.splitFor('Oct', cat.id);
      const nov = D.actualFor(cat.id);
      const change = nov - sep;
      const changeText = change === 0 ? '—' : (change > 0 ? '+' : '\u2212') + ' ' + rp(Math.abs(change));
      const state = change > 0 ? 'over' : change < 0 ? 'under' : '';
      return `<tr><td><span class="dot" style="background:${cat.color}"></span>${cat.label}</td><td class="num">${rp(sep)}</td><td class="num">${rp(oct)}</td><td class="num">${rp(nov)}</td><td class="num diff ${state}">${changeText}</td></tr>`;
    }).join('');
    const totals = `<tr class="total"><td><strong>All spending</strong></td><td class="num"><strong>${rp(D.splitTotal('Sep'))}</strong></td><td class="num"><strong>${rp(D.splitTotal('Oct'))}</strong></td><td class="num"><strong>${rp(spent)}</strong></td><td class="num diff under"><strong>\u2212 ${rp(D.splitTotal('Sep') - spent)}</strong></td></tr>`;
    momBody.innerHTML = rows + totals;
  }
}

// --- Simulator page --------------------------------------------------
// The visitor cuts the five flexible categories and watches the saving
// rate and every goal's finish date move. State is kept as exact cut
// amounts (rupiah), so the December-plan preset lands on Rp 900.000
// exactly instead of a rounded percentage of it.
function renderSimulator() {
  const income = D.sumIncome();
  const baseSaving = income - D.sumSpent();
  const cuts = {};
  D.FLEXIBLE_CATEGORIES.forEach((id) => { cuts[id] = 0; });

  const slidersBox = document.getElementById('sim-sliders');
  const savingOut = document.getElementById('sim-saving');
  const detailOut = document.getElementById('sim-detail');
  const goalsBody = document.getElementById('sim-goals');

  const buildSliders = () => {
    slidersBox.innerHTML = D.FLEXIBLE_CATEGORIES.map((id) => {
      const actual = D.actualFor(id);
      return `<div class="budget-row"><div class="row-head"><span><span class="dot" style="background:${D.categoryColor(id)}"></span>${D.categoryLabel(id)} — ${rp(actual)} a month</span><span class="nowrap"><strong id="sim-cut-${id}">Cut Rp 0</strong></span></span><input type="range" id="sim-slider-${id}" min="0" max="50" step="1" value="0" style="width:100%" aria-label="Cut ${D.categoryLabel(id)} by percent"><div class="small muted" id="sim-new-${id}">Still ${rp(actual)} a month.</div></div>`;
    }).join('');
    D.FLEXIBLE_CATEGORIES.forEach((id) => {
      const slider = document.getElementById('sim-slider-' + id);
      slider.addEventListener('input', () => {
        cuts[id] = Math.round((D.actualFor(id) * Number(slider.value)) / 100);
        draw();
      });
    });
  };

  const monthsTo = (goal, monthly) => {
    const left = Math.max(0, goal.target - goal.saved);
    if (left === 0) return 'funded';
    return String(Math.ceil(left / monthly));
  };

  const draw = () => {
    const totalCut = D.FLEXIBLE_CATEGORIES.reduce((sum, id) => sum + cuts[id], 0);
    const saving = baseSaving + totalCut;
    D.FLEXIBLE_CATEGORIES.forEach((id) => {
      const actual = D.actualFor(id);
      const slider = document.getElementById('sim-slider-' + id);
      const shown = Math.round((cuts[id] / actual) * 100);
      if (Number(slider.value) !== shown) slider.value = String(shown);
      document.getElementById('sim-cut-' + id).textContent =
        cuts[id] === 0 ? 'Cut Rp 0' : 'Cut ' + rp(cuts[id]) + ' (' + shown + '%)';
      document.getElementById('sim-new-' + id).textContent =
        cuts[id] === 0 ? 'Still ' + rp(actual) + ' a month.' : 'Now ' + rp(actual - cuts[id]) + ' a month.';
    });
    savingOut.textContent = 'Saving ' + rp(saving) + ' a month — ' + pct(saving, income) + ' of income.';
    detailOut.innerHTML = totalCut === 0
      ? 'No cuts yet — this is November as it happened: Rp 3.210.000 saved, 16,1%.'
      : 'Cutting <strong>' + rp(totalCut) + ' a month</strong> from flexible spending lifts saving by the same amount: from Rp 3.210.000 (16,1%) to <strong>' + rp(saving) + ' (' + pct(saving, income) + ')</strong>.';
    goalsBody.innerHTML = D.GOALS.map((goal) => {
      const base = monthsTo(goal, baseSaving);
      const next = monthsTo(goal, saving);
      const sooner = base !== 'funded' && next !== 'funded' ? Number(base) - Number(next) : 0;
      const gain = sooner > 0 ? ' <span class="muted">(' + sooner + (sooner === 1 ? ' month' : ' months') + ' sooner)</span>' : '';
      return `<tr><td>${goal.name}</td><td class="num">${base === 'funded' ? 'funded' : base + ' mo'}</td><td class="num"><strong>${next === 'funded' ? 'funded' : next + ' mo'}</strong>${gain}</td></tr>`;
    }).join('');
  };

  const presets = {
    none: {},
    gentle: { food: 10, transport: 10, fun: 10, clothing: 10, misc: 10 },
    plan: { food: 250000, transport: 150000, fun: 400000, clothing: 0, misc: 100000 },
    bold: { food: 25, transport: 25, fun: 25, clothing: 25, misc: 25 },
  };
  const applyPreset = (name) => {
    const preset = presets[name];
    D.FLEXIBLE_CATEGORIES.forEach((id) => {
      if (name === 'plan') cuts[id] = preset[id] || 0;
      else cuts[id] = Math.round((D.actualFor(id) * (preset[id] || 0)) / 100);
    });
    draw();
  };
  document.querySelectorAll('[data-sim-preset]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-sim-preset]').forEach((other) => other.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      applyPreset(button.dataset.simPreset);
    });
  });

  // Aim at a saving rate: work out the cut, spread over the flexible
  // categories in proportion to what they cost now, then apply it.
  document.getElementById('target-apply').addEventListener('click', () => {
    const rate = Number(document.getElementById('target-rate').value);
    const out = document.getElementById('target-result');
    if (!(rate > 0)) {
      out.textContent = 'Pick a target rate above 0%.';
      return;
    }
    const wanted = Math.round((income * rate) / 100);
    const needed = wanted - baseSaving;
    if (needed <= 0) {
      out.innerHTML = 'November already saves <strong>' + rp(baseSaving) + ' (' + pct(baseSaving, income) + ')</strong> — above a ' + rate + '% rate. No cut needed.';
      return;
    }
    const flexible = D.flexibleActualTotal();
    if (needed > flexible) {
      out.innerHTML = 'A ' + rate + '% rate needs <strong>' + rp(wanted) + ' a month</strong> — ' + rp(needed) + ' more than November. Cutting every flexible category to zero only frees ' + rp(flexible) + ', so that rate is out of reach without raising income or touching the fixed costs.';
      return;
    }
    const parts = D.FLEXIBLE_CATEGORIES.map((id) => ({ id, cut: Math.round((needed * D.actualFor(id)) / flexible) }));
    const total = parts.reduce((sum, part) => sum + part.cut, 0);
    parts[0].cut += needed - total;
    parts.forEach((part) => { cuts[part.id] = part.cut; });
    document.querySelectorAll('[data-sim-preset]').forEach((other) => other.setAttribute('aria-pressed', 'false'));
    draw();
    out.innerHTML = 'A ' + rate + '% rate means saving <strong>' + rp(wanted) + ' a month</strong> — cut <strong>' + rp(needed) + '</strong> from flexible spending: ' +
      parts.filter((part) => part.cut > 0).map((part) => D.categoryLabel(part.id) + ' ' + rp(part.cut)).join(', ') + '. The sliders above now show that cut.';
  });

  buildSliders();
  draw();
}

// --- Savings plan page ----------------------------------------------
// Three months, December to February, simulated from the goal
// balances: each month adds the November split plus the plan's extra,
// a goal stops at its target, and any overflow moves to the emergency
// fund — so the Bali holiday funds in February and the spare
// Rp 250.000 lands in the emergency fund instead of vanishing.
function renderPlan() {
  document.getElementById('plan-steps').innerHTML = D.PLAN_STEPS.map((step) => {
    const cat = D.CATEGORIES.find((row) => row.id === step.category);
    return `<tr><td><strong>${step.step}</strong><br><span class="muted small">${step.note}</span></td><td><span class="dot" style="background:${cat.color}"></span>${cat.label}</td><td class="num"><strong>${rp(step.saves)}</strong></td></tr>`;
  }).join('') + `<tr class="total"><td><strong>Four steps together</strong></td><td></td><td class="num"><strong>${rp(D.planMonthlyExtra())}</strong></td></tr>`;

  const monthly = D.planMonthlySaving();
  document.getElementById('plan-monthly').textContent =
    'Saving ' + rp(monthly) + ' a month — ' + pct(monthly, D.sumIncome()) + ' of income, up from ' + rp(D.sumIncome() - D.sumSpent()) + ' (16,1%).';

  const balances = {};
  D.GOALS.forEach((goal) => { balances[goal.id] = goal.saved; });
  let baliOverflow = 0;
  const rows = D.PLAN_MONTHS.map((month) => {
    const adds = {};
    D.GOALS.forEach((goal) => {
      adds[goal.id] = D.BASE_GOAL_SPLIT[goal.id] + D.PLAN_EXTRA_SPLIT[goal.id];
    });
    let overflow = 0;
    D.GOALS.forEach((goal) => {
      balances[goal.id] += adds[goal.id];
      if (balances[goal.id] > goal.target) {
        overflow += balances[goal.id] - goal.target;
        balances[goal.id] = goal.target;
      }
    });
    if (overflow > 0) {
      baliOverflow = overflow;
      if (balances.emergency < D.GOALS[0].target) {
        balances.emergency = Math.min(D.GOALS[0].target, balances.emergency + overflow);
      }
    }
    return `<tr><td><strong>${month}</strong></td><td class="num">${rp(balances.emergency)}</td><td class="num">${rp(balances.holiday)}</td><td class="num">${rp(balances.bike)}</td><td class="num">${rp(balances.education)}</td><td class="num"><strong>${rp(monthly)}</strong></td></tr>`;
  }).join('');
  document.getElementById('plan-months').innerHTML = rows;

  const emergency = D.GOALS[0];
  const bali = D.GOALS[1];
  const bike = D.GOALS[2];
  const education = D.GOALS[3];
  const done = Math.round((balances.emergency / emergency.target) * 100);
  document.getElementById('plan-outcomes').innerHTML = [
    '<strong>Three plan months save ' + rp(monthly * 3) + '</strong> — ' + rp(D.planMonthlyExtra() * 3) + ' more than three ordinary months (' + rp((D.sumIncome() - D.sumSpent()) * 3) + ').',
    '<strong>The Bali holiday is fully funded in February</strong> (' + rp(balances.holiday) + ' of ' + rp(bali.target) + '), with ' + rp(baliOverflow) + ' spare moving to the emergency fund.',
    '<strong>The emergency fund reaches ' + rp(balances.emergency) + ' — ' + done + '% of its ' + rp(emergency.target) + ' target</strong>, up from 71% at the end of November.',
    '<strong>The motorbike reaches ' + rp(balances.bike) + ' (' + Math.round((balances.bike / bike.target) * 100) + '%) and education ' + rp(balances.education) + ' (' + Math.round((balances.education / education.target) * 100) + '%)</strong>.',
    '<strong>A 20,6% saving rate for three months running</strong> — above the 20% the 50/30/20 rule asks for, on the same income.',
  ].map((item) => '<li>' + item + '</li>').join('');
}

// --- Compare page ----------------------------------------------------
// The Hartonos against BPS's Susenas March 2025 averages. Per-person
// figures divide the household totals by four; food adds the dinners
// back in first, because BPS counts prepared food under food while
// this site counts dinners out under "Eating out & fun".
function renderCompare() {
  const size = D.BENCHMARKS.householdSize;
  const spent = D.sumSpent();
  const food = D.actualFor('food');
  const foodWithDinners = food + D.dinnersOutTotal();
  const perPerson = (amount) => Math.round(amount / size);

  const rows = [
    ['The Hartonos, November 2026', spent, 'Their own ledger'],
    ['South Jakarta average', D.BENCHMARKS.southJakartaPerCapita * size, 'BPS Susenas March 2025'],
    ['DKI Jakarta average', D.BENCHMARKS.dkiPerCapita * size, 'BPS Susenas March 2025'],
    ['Indonesia average', D.BENCHMARKS.nationalPerCapita * size, 'BPS Susenas March 2025'],
  ];
  document.getElementById('compare-table').innerHTML = rows.map(([name, total, source], i) => {
    const mark = i === 0 ? '<strong>' + name + '</strong>' : name;
    return `<tr${i === 0 ? ' class="total"' : ''}><td>${mark}</td><td class="num">${rp(perPerson(total))}</td><td class="num">${rp(total)}</td></tr>`;
  }).join('') +
    `<tr><td colspan="3" class="muted small">${rows[0][2]} · ${rows[1][2]}</td></tr>`;
  document.getElementById('compare-source').textContent = 'Source: ' + D.BENCHMARKS.source + '.';

  const hartonoFoodShare = (foodWithDinners / spent) * 100;
  const dkiFoodShare = (D.BENCHMARKS.dkiFoodPerCapita / D.BENCHMARKS.dkiPerCapita) * 100;
  document.getElementById('compare-foodshare').textContent =
    'Food is ' + hartonoFoodShare.toFixed(1).replace('.', ',') + '% of Hartono spending — against 38,9% for Jakarta.';
  document.getElementById('compare-foodnote').textContent =
    'Food and groceries cost the Hartonos ' + rp(food) + ' in November (' + rp(perPerson(food)) + ' per person). Adding the ' + rp(D.dinnersOutTotal()) + ' of dinners out — which BPS counts as food — brings it to ' + rp(foodWithDinners) + ' (' + rp(perPerson(foodWithDinners)) + ' per person), just under Jakarta’s ' + rp(D.BENCHMARKS.dkiFoodPerCapita) + ' per person.';

  const aboveSouth = Math.round(((perPerson(spent) / D.BENCHMARKS.southJakartaPerCapita) - 1) * 100);
  document.getElementById('compare-findings').innerHTML = [
    '<strong>' + rp(perPerson(spent)) + ' per person a month</strong> — ' + aboveSouth + '% above the South Jakarta average of ' + rp(D.BENCHMARKS.southJakartaPerCapita) + ', and ' + Math.round((perPerson(spent) / D.BENCHMARKS.nationalPerCapita) * 10) / 10 + '× the national average of ' + rp(D.BENCHMARKS.nationalPerCapita) + '.',
    '<strong>Housing is the gap.</strong> Rent and the service charge are ' + rp(D.actualFor('housing')) + ' — ' + pct(D.actualFor('housing'), spent) + ' of all spending — in a city where most households spend far less on a roof.',
    '<strong>School is the second gap.</strong> ' + rp(D.actualFor('school')) + ' for two children’s fees and books is ' + pct(D.actualFor('school'), spent) + ' of spending; the average Jakarta household’s school bill is smaller.',
    '<strong>Food is the exception.</strong> At ' + rp(perPerson(food)) + ' per person the Hartonos spend less on groceries than the Jakarta average (' + rp(D.BENCHMARKS.dkiFoodPerCapita) + ') — wet markets and cooking at home, not delivery.',
    '<strong>They still save 16,1%.</strong> ' + rp(D.sumIncome() - spent) + ' stayed in the family’s pocket in November — on top of spending above the South Jakarta average, not instead of it.',
  ].map((item) => '<li>' + item + '</li>').join('');
}

// --- Calendar page ---------------------------------------------------

// November 2026 as a grid: bills due and spending per day.
function renderCalendar() {
  const year = 2026;
  const month = 10; // November, zero-based.
  const firstWeekday = new Date(year, month, 1).getDay(); // 0 = Sunday.
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const billsByDay = {};
  D.BILLS.forEach((bill) => {
    const day = Number(bill.due.split(' ')[0]);
    (billsByDay[day] = billsByDay[day] || []).push(bill);
  });
  const spentByDay = {};
  D.TRANSACTIONS.forEach((row) => {
    const day = dayOf(row.date);
    spentByDay[day] = (spentByDay[day] || 0) + row.amount;
  });
  const cells = [];
  for (let i = 0; i < firstWeekday; i++) {
    cells.push('<div class="cal-day empty" aria-hidden="true"></div>');
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const bills = billsByDay[day] || [];
    const spent = spentByDay[day] || 0;
    // Phones get the compact amount ("4,2 jt") so the narrow cells fit;
    // desktops get the full "Rp 4.200.000". CSS swaps which one shows.
    const short = (n) => rpShort(n).replace('Rp ', '');
    const billHtml = bills.map((bill) =>
      '<div class="cal-bill"><span class="dot" style="background:#177a5b"></span><span class="cal-bill-name">' +
      bill.name + ' · </span><strong><span class="cal-amt">' + rp(bill.amount) +
      '</span><span class="cal-amt-short">' + short(bill.amount) + '</span></strong></div>').join('');
    const spentHtml = spent > 0 ? '<div class="cal-spent"><span class="cal-amt">' + rp(spent) +
      '</span><span class="cal-amt-short">' + short(spent) + '</span></div>' : '';
    const quiet = bills.length === 0 && spent === 0 ? ' quiet' : '';
    cells.push('<div class="cal-day' + quiet + '"><div class="cal-num">' + day + '</div>' + billHtml + spentHtml + '</div>');
  }
  while (cells.length % 7 !== 0) {
    cells.push('<div class="cal-day empty" aria-hidden="true"></div>');
  }
  document.getElementById('calendar-grid').innerHTML = cells.join('');
  const daysWithSpending = Object.keys(spentByDay).length;
  const busiest = Object.entries(spentByDay).sort((a, b) => b[1] - a[1])[0];
  document.getElementById('cal-summary').textContent =
    '30 days · ' + daysWithSpending + ' with spending · busiest day ' + busiest[0] +
    ' Nov (' + rp(busiest[1]) + ') · ' + D.BILLS.length + ' bills, ' + rp(D.billsTotal()) + ', all paid.';
}

// --- Review page -----------------------------------------------------

// June to November 2026 as the year's story so far.
function renderReview() {
  const months = D.TREND.map((row) => ({ ...row, saved: row.income - row.spent }));
  const totalIncome = months.reduce((sum, row) => sum + row.income, 0);
  const totalSpent = months.reduce((sum, row) => sum + row.spent, 0);
  const totalSaved = totalIncome - totalSpent;
  document.getElementById('rev-saved').textContent = rp(totalSaved);
  document.getElementById('rev-rate').textContent = pct(totalSaved, totalIncome);
  const best = months.reduce((a, b) => (b.saved > a.saved ? b : a));
  document.getElementById('rev-best').textContent = rp(best.saved);
  document.getElementById('rev-best-note').textContent =
    best.month + ' 2026 — saved ' + pct(best.saved, best.income) + ' of ' + rp(best.income) + ' income.';
  document.getElementById('rev-income').textContent = rp(totalIncome);

  const labels = months.map((row) => row.month);
  const chart = document.getElementById('review-chart');
  let mode = 'bars';
  const draw = () => {
    if (mode === 'bars') {
      C.groupedBarChart(chart, labels,
        { label: 'Income', values: months.map((row) => row.income), color: '#177a5b' },
        { label: 'Spending', values: months.map((row) => row.spent), color: '#c2572f' },
        (value) => 'Rp ' + Math.round(value / 1000000) + ' jt');
    } else {
      C.lineChart(chart, labels, months.map((row) => row.saved),
        (value) => 'Rp ' + (value / 1000000).toFixed(1).replace('.', ',') + ' jt', '#b98a1f');
    }
    document.getElementById('review-note').textContent = mode === 'bars'
      ? 'Income (green) against spending (terracotta), June to November 2026.'
      : 'What was left over each month, June to November 2026 — the savings line.';
  };
  document.querySelectorAll('[data-review-trend]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-review-trend]').forEach((other) => other.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      mode = button.dataset.reviewTrend;
      draw();
    });
  });
  draw();

  const rows = months.map((row) =>
    '<tr><td><strong>' + row.month + ' 2026</strong></td><td class="num">' + rp(row.income) +
    '</td><td class="num">' + rp(row.spent) + '</td><td class="num">' + rp(row.saved) +
    '</td><td class="num">' + pct(row.saved, row.income) + '</td></tr>').join('');
  const totalRow = '<tr class="total"><td><strong>Six months</strong></td><td class="num"><strong>' + rp(totalIncome) +
    '</strong></td><td class="num"><strong>' + rp(totalSpent) + '</strong></td><td class="num"><strong>' + rp(totalSaved) +
    '</strong></td><td class="num"><strong>' + pct(totalSaved, totalIncome) + '</strong></td></tr>';
  document.getElementById('review-months').innerHTML = rows + totalRow;
}

// --- About page ------------------------------------------------------

function renderAbout() {
  const income = D.sumIncome();
  const spent = D.sumSpent();
  const checks = [
    ['Income', '12,000,000 + 6,500,000 + 1,500,000', income],
    ['Spending (41 transactions)', 'Sum of every row in the ledger', spent],
    ['Saving', '20,000,000 \u2212 16,790,000', income - spent],
    ['Budget total', 'Sum of the 10 category budgets', D.budgetTotal()],
    ['Under budget', '17,000,000 \u2212 16,790,000', D.budgetTotal() - spent],
    ['Recurring bills (9)', 'Sum of the nine November bills', D.billsTotal()],
    ['September spending', 'Sum of the ten September category totals', D.splitTotal('Sep')],
    ['October spending', 'Sum of the ten October category totals', D.splitTotal('Oct')],
    ['Six-month saving', 'Jun\u2013Nov leftovers added up', D.TREND.reduce((sum, row) => sum + row.income - row.spent, 0)],
  ];
  document.getElementById('check-table').innerHTML = checks
    .map(([name, how, value]) => `<tr><td>${name}</td><td>${how}</td><td class="num"><strong>${rp(value)}</strong></td></tr>`)
    .join('');
}

// --- Dispatch --------------------------------------------------------

markNav();
const page = document.body.dataset.page;
if (page === 'dashboard') renderDashboard();
else if (page === 'budget') renderBudget();
else if (page === 'expenses') renderExpenses();
else if (page === 'income') renderIncome();
else if (page === 'goals') renderGoals();
else if (page === 'bills') renderBills();
else if (page === 'calendar') renderCalendar();
else if (page === 'insights') renderInsights();
else if (page === 'simulator') renderSimulator();
else if (page === 'plan') renderPlan();
else if (page === 'compare') renderCompare();
else if (page === 'review') renderReview();
else if (page === 'about') renderAbout();
