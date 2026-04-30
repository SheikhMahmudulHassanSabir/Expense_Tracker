// ═══════════════════════════════════════════
// THEME HANDLING
// ═══════════════════════════════════════════
function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeIcon(isDark);
}

function updateThemeIcon(isDark) {
  const btn = document.getElementById('themeToggleBtn');
  if(btn) {
    btn.innerHTML = isDark ? '<i class="ph ph-sun"></i>' : '<i class="ph ph-moon"></i>';
  }
}

// ═══════════════════════════════════════════
// FILE HANDLING (localStorage as JSON file)
// ═══════════════════════════════════════════
const FILE_KEY = 'expenses_data.json';

function fileRead() {
  try {
    const raw = localStorage.getItem(FILE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch(e) { return []; }
}

function fileWrite(data) {
  localStorage.setItem(FILE_KEY, JSON.stringify(data, null, 2));
}

// ─── state ───
// Filter out old emojis from backwards compatibility
let expenses = fileRead().map(e => {
  const c = e.category;
  if(c.includes('Food')) e.category = 'Food';
  else if(c.includes('Travel')) e.category = 'Travel';
  else if(c.includes('Housing')) e.category = 'Housing';
  else if(c.includes('Health')) e.category = 'Health';
  else if(c.includes('Entertainment')) e.category = 'Entertainment';
  else if(c.includes('Education')) e.category = 'Education';
  else if(c.includes('Shopping')) e.category = 'Shopping';
  else if(c.includes('Utilities')) e.category = 'Utilities';
  else if(c.includes('Transport')) e.category = 'Transport';
  else if(c.includes('Business')) e.category = 'Business';
  else if(c.includes('Other')) e.category = 'Other';
  return e;
});

// ─── helpers ───
function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2,5); }

function toast(msg, err=false) {
  const t = document.getElementById('toast');
  t.innerHTML = msg;
  t.className = err ? 'err show' : 'show';
  setTimeout(() => t.className = err ? 'err' : '', 2500);
}

const TABS = ['add','view','analysis'];
let currentTabIndex = 0;

function switchTab(name) {
  const newIndex = TABS.indexOf(name);
  if (newIndex === currentTabIndex) return;

  // deactivate old panel
  const oldPanel = document.getElementById('panel-' + TABS[currentTabIndex]);
  oldPanel.classList.remove('active');

  // activate new panel
  const newPanel = document.getElementById('panel-' + name);
  newPanel.classList.add('active');

  // update tab buttons
  document.querySelectorAll('.tab-btn').forEach((b,i) => {
    b.classList.toggle('active', TABS[i] === name);
  });

  currentTabIndex = newIndex;

  if(name === 'view') renderViewTable();
  if(name === 'analysis') renderAnalysis();
  updateFileBar();
}

function updateFileBar() {
  document.getElementById('fileRecordCount').textContent = expenses.length;
}

// ─── init ───
(function() {
  const savedTheme = localStorage.getItem('theme');
  const isDark = savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  updateThemeIcon(isDark);

  const today = new Date().toISOString().split('T')[0];
  document.getElementById('inp-date').value = today;
  document.getElementById('headerDate').textContent =
    new Date().toLocaleDateString('en-IN', {weekday:'short', day:'numeric', month:'short', year:'numeric'});
  updateFileBar();
})();

// ═══════════════════════════════════════════
// 1. ADD EXPENSE
// ═══════════════════════════════════════════
function addExpense() {
  const date   = document.getElementById('inp-date').value;
  const cat    = document.getElementById('inp-cat').value;
  const amount = parseFloat(document.getElementById('inp-amount').value);

  if (!date)          { toast('<i class="ph-fill ph-warning-circle"></i> Please select a date.', true); return; }
  if (!cat)           { toast('<i class="ph-fill ph-warning-circle"></i> Please select a category.', true); return; }
  if (!amount || amount <= 0) { toast('<i class="ph-fill ph-warning-circle"></i> Enter a valid amount.', true); return; }

  const record = { id: genId(), date, category: cat, amount };
  expenses.push(record);
  fileWrite(expenses);

  document.getElementById('inp-amount').value = '';
  document.getElementById('inp-cat').value = '';
  resetCustomSelect();
  updateFileBar();
  toast(`<i class="ph-fill ph-check-circle"></i> Expense of ₹${amount.toFixed(2)} added!`);
}

// ═══════════════════════════════════════════
// CUSTOM SELECT DROPDOWN
// ═══════════════════════════════════════════
(function initCustomSelect() {
  const wrapper = document.getElementById('custom-select');
  const trigger = document.getElementById('select-trigger');
  const optionsBox = document.getElementById('select-options');
  const hiddenInput = document.getElementById('inp-cat');

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    wrapper.classList.toggle('open');
  });

  optionsBox.querySelectorAll('.custom-option').forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = opt.dataset.value;
      hiddenInput.value = val;

      // update trigger display with icon + text
      trigger.innerHTML = opt.innerHTML;

      // mark selected
      optionsBox.querySelectorAll('.custom-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');

      wrapper.classList.remove('open');
    });
  });

  document.addEventListener('click', () => {
    wrapper.classList.remove('open');
  });
  wrapper.addEventListener('click', (e) => e.stopPropagation());
})();

function resetCustomSelect() {
  const wrapper = document.getElementById('custom-select');
  const trigger = document.getElementById('select-trigger');
  const optionsBox = document.getElementById('select-options');
  trigger.innerHTML = '<span class="select-placeholder">— Select Category —</span>';
  optionsBox.querySelectorAll('.custom-option').forEach(o => o.classList.remove('selected'));
  wrapper.classList.remove('open');
}

// ═══════════════════════════════════════════
// APP ICONS & CONSTANTS
// ═══════════════════════════════════════════
const CATEGORY_COLORS = {
  'Food':          'var(--chart-1)',
  'Travel':        'var(--chart-2)',
  'Housing':       'var(--chart-3)',
  'Health':        'var(--chart-4)',
  'Entertainment': 'var(--chart-5)',
  'Education':     'var(--chart-1)',
  'Shopping':      'var(--chart-2)',
  'Utilities':     'var(--chart-3)',
  'Transport':     'var(--chart-4)',
  'Business':      'var(--chart-5)',
  'Other':         'var(--muted-foreground)',
};

const CATEGORY_ICONS = {
  'Food':          'ph-pizza',
  'Travel':        'ph-airplane-tilt',
  'Housing':       'ph-house',
  'Health':        'ph-first-aid',
  'Entertainment': 'ph-game-controller',
  'Education':     'ph-book-open',
  'Shopping':      'ph-tote',
  'Utilities':     'ph-lightning',
  'Transport':     'ph-car',
  'Business':      'ph-briefcase',
  'Other':         'ph-dots-three-circle'
};

function catStyle(cat) {
  const c = CATEGORY_COLORS[cat] || 'var(--primary)';
  return `background: color-mix(in srgb, ${c} 15%, transparent); color: ${c}; border:1px solid color-mix(in srgb, ${c} 30%, transparent);`;
}

function catIconHTML(cat) {
  return `<i class="ph ${CATEGORY_ICONS[cat] || 'ph-tag'}"></i>`;
}

// ═══════════════════════════════════════════
// 2. VIEW EXPENSES
// ═══════════════════════════════════════════
function renderViewTable(data) {
  const q = (document.getElementById('viewSearch')?.value || '').toLowerCase();
  const src = data || expenses;
  const filtered = src.filter(e =>
    e.date.includes(q) ||
    e.category.toLowerCase().includes(q) ||
    e.amount.toString().includes(q)
  );
  document.getElementById('viewCount').textContent = `${filtered.length} record${filtered.length!==1?'s':''}`;
  buildTable('view-tbody', filtered);
}

function buildTable(tbodyId, list) {
  const tbody = document.getElementById(tbodyId);
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="5">
      <div class="empty-state">
        <div class="big"><i class="ph ph-folder-open"></i></div>
        No records found.
      </div>
    </td></tr>`;
    return;
  }
  // sort newest first
  const sorted = [...list].sort((a,b) => new Date(b.date) - new Date(a.date));
  tbody.innerHTML = sorted.map((e,i) => `
    <tr>
      <td data-label="#" style="color:var(--muted-foreground);font-family:'JetBrains Mono',var(--font-mono);font-size:.78rem">${i+1}</td>
      <td data-label="Date" class="date-cell">${formatDate(e.date)}</td>
      <td data-label="Category"><span class="cat-badge" style="${catStyle(e.category)}">${catIconHTML(e.category)} ${e.category}</span></td>
      <td data-label="Amount" class="amount-cell">₹${e.amount.toFixed(2)}</td>
      <td data-label="Action"><button class="btn-del" onclick="deleteExpense('${e.id}')"><i class="ph ph-trash"></i> Delete</button></td>
    </tr>
  `).join('');
}

function formatDate(d) {
  const dt = new Date(d + 'T00:00:00');
  return dt.toLocaleDateString('en-IN', {day:'2-digit', month:'short', year:'numeric'});
}

// ═══════════════════════════════════════════
// 3. DELETE EXPENSE
// ═══════════════════════════════════════════
function deleteExpense(id) {
  const idx = expenses.findIndex(e => e.id === id);
  if(idx === -1) return;
  const cat = expenses[idx].category;
  expenses.splice(idx, 1);
  fileWrite(expenses);
  updateFileBar();
  renderViewTable();
  toast(`<i class="ph ph-trash"></i> Deleted ${cat} expense.`);
}

// ═══════════════════════════════════════════
// 4. ANALYSIS (month-scoped)
// ═══════════════════════════════════════════
let selectedDay = null;
let analysisMonth = new Date().getMonth();   // 0-11
let analysisYear  = new Date().getFullYear();

function changeMonth(dir) {
  analysisMonth += dir;
  if (analysisMonth > 11) { analysisMonth = 0; analysisYear++; }
  if (analysisMonth < 0)  { analysisMonth = 11; analysisYear--; }
  renderAnalysis();
}

function updateMonthLabel() {
  const monthName = new Date(analysisYear, analysisMonth).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  document.getElementById('month-label').textContent = monthName;
  const monthExpenses = getMonthExpenses();
  const count = monthExpenses.length;
  const total = monthExpenses.reduce((s,e) => s+e.amount, 0);
  document.getElementById('month-sub').textContent = count ? `${count} record(s) · ₹${total.toFixed(2)}` : 'No records';
}

function getMonthExpenses() {
  return expenses.filter(e => {
    const d = new Date(e.date + 'T00:00:00');
    return d.getMonth() === analysisMonth && d.getFullYear() === analysisYear;
  });
}

function renderCategoryBars(sourceExpenses) {
  const catMap = {};
  sourceExpenses.forEach(e => { catMap[e.category] = (catMap[e.category]||0) + e.amount; });
  const catEntries = Object.entries(catMap).sort((a,b) => b[1]-a[1]);
  if (!catEntries.length) return '<p style="color:var(--muted-foreground);font-size:.85rem;">No expenses found.</p>';
  const total = sourceExpenses.reduce((s,e) => s+e.amount, 0);
  const maxCatVal = catEntries[0][1];
  return catEntries.map(([cat, amt]) => {
    const pct = ((amt/maxCatVal)*100).toFixed(1);
    const color = CATEGORY_COLORS[cat] || 'var(--primary)';
    const share = ((amt/total)*100).toFixed(1);
    return `
      <div class="bar-row">
        <div class="bar-label" title="${cat}">${catIconHTML(cat)} ${cat.slice(0,12)}</div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${pct}%;background:${color}"></div>
        </div>
        <div class="bar-amount">₹${amt.toFixed(2)}<br><span style="font-size:.65rem;opacity:.6">${share}%</span></div>
      </div>`;
  }).join('');
}

function updateCategorySection(dateStr) {
  selectedDay = dateStr;
  const container = document.getElementById('cat-bars');
  const label = document.getElementById('cat-filter-label');
  const monthBtn = document.getElementById('btn-whole-month');
  const monthData = getMonthExpenses();

  if (dateStr) {
    const filtered = monthData.filter(e => e.date === dateStr);
    container.innerHTML = renderCategoryBars(filtered);
    label.textContent = formatDate(dateStr);
    label.style.display = 'inline';
    monthBtn.classList.remove('active');
  } else {
    container.innerHTML = renderCategoryBars(monthData);
    label.textContent = '';
    label.style.display = 'none';
    monthBtn.classList.add('active');
  }

  document.querySelectorAll('.daily-row').forEach(row => {
    row.classList.toggle('selected', row.dataset.date === dateStr);
  });
}

function renderAnalysis() {
  updateMonthLabel();
  const el = document.getElementById('analysis-content');
  const monthData = getMonthExpenses();

  if (!monthData.length) {
    el.innerHTML = `<div class="no-analysis">
      <div style="font-size:3.5rem;margin-bottom:14px;color:var(--muted-foreground);opacity:0.3;"><i class="ph ph-chart-pie-slice"></i></div>
      <p>No expenses for this month.<br>Add some records or navigate to another month.</p>
    </div>`;
    return;
  }

  const total = monthData.reduce((s,e) => s+e.amount, 0);

  const catMap = {};
  monthData.forEach(e => { catMap[e.category] = (catMap[e.category]||0) + e.amount; });
  const catEntries = Object.entries(catMap).sort((a,b) => b[1]-a[1]);
  const highCat = catEntries[0];

  const days = [...new Set(monthData.map(e => e.date))].length;
  const avgDaily = total / days;

  const dayMap = {};
  monthData.forEach(e => { dayMap[e.date] = (dayMap[e.date]||0) + e.amount; });
  const maxDay = Object.entries(dayMap).sort((a,b)=>b[1]-a[1])[0];

  const maxCatVal = catEntries[0][1];

  el.innerHTML = `
    <!-- STAT CARDS -->
    <div class="stats-grid">
      <div class="stat-card c1">
        <div class="stat-label"><i class="ph ph-coins"></i> Total Expense</div>
        <div class="stat-value">₹${total.toFixed(2)}</div>
        <div class="stat-sub">${monthData.length} transaction(s)</div>
      </div>
      <div class="stat-card c2">
        <div class="stat-label"><i class="ph ph-fire"></i> Highest Category</div>
        <div class="stat-value" style="font-size:1.3rem">${catIconHTML(highCat[0])} ${highCat[0]}</div>
        <div class="stat-sub">₹${highCat[1].toFixed(2)} spent</div>
      </div>
      <div class="stat-card c3">
        <div class="stat-label"><i class="ph ph-calendar-blank"></i> Avg Daily Expense</div>
        <div class="stat-value">₹${avgDaily.toFixed(2)}</div>
        <div class="stat-sub">Over ${days} unique day(s)</div>
      </div>
      <div class="stat-card c4">
        <div class="stat-label"><i class="ph ph-trend-up"></i> Busiest Day</div>
        <div class="stat-value" style="font-size:1.1rem">${formatDate(maxDay[0])}</div>
        <div class="stat-sub">₹${maxDay[1].toFixed(2)} spent</div>
      </div>
    </div>

    <!-- CATEGORY BREAKDOWN -->
    <div class="analysis-section">
      <div class="analysis-header">
        <h3><i class="ph ph-chart-pie"></i> Spending by Category <span class="cat-filter-label" id="cat-filter-label" style="display:none;"></span></h3>
        <button class="btn-month active" id="btn-whole-month" onclick="updateCategorySection(null)"><i class="ph ph-calendar-dots"></i> Whole Month</button>
      </div>
      <div id="cat-bars">
      ${catEntries.map(([cat, amt]) => {
        const pct = ((amt/maxCatVal)*100).toFixed(1);
        const color = CATEGORY_COLORS[cat] || 'var(--primary)';
        const share = ((amt/total)*100).toFixed(1);
        return `
          <div class="bar-row">
            <div class="bar-label" title="${cat}">${catIconHTML(cat)} ${cat.slice(0,12)}</div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${pct}%;background:${color}"></div>
            </div>
            <div class="bar-amount">₹${amt.toFixed(2)}<br><span style="font-size:.65rem;opacity:.6">${share}%</span></div>
          </div>`;
      }).join('')}
      </div>
    </div>

    <!-- DAILY BREAKDOWN -->
    <div class="analysis-section">
      <h3><i class="ph ph-calendar-check"></i> Daily Breakdown <span style="font-size:.65rem;font-weight:500;letter-spacing:0;text-transform:none;color:var(--muted-foreground);opacity:.7;">· click a row to filter categories</span></h3>
      <table style="width:100%;border-collapse:collapse;">
        <thead>
          <tr>
            <th style="text-align:left;padding:8px 12px;font-size:.72rem;color:var(--muted-foreground);border-bottom:1px solid var(--border)">Date</th>
            <th style="text-align:left;padding:8px 12px;font-size:.72rem;color:var(--muted-foreground);border-bottom:1px solid var(--border)">Records</th>
            <th style="text-align:right;padding:8px 12px;font-size:.72rem;color:var(--muted-foreground);border-bottom:1px solid var(--border)">Total</th>
          </tr>
        </thead>
        <tbody>
          ${Object.entries(dayMap).sort((a,b)=>new Date(b[0])-new Date(a[0])).map(([d,amt]) => {
             const count = monthData.filter(e=>e.date===d).length;
             return `<tr class="daily-row" data-date="${d}" onclick="updateCategorySection(this.dataset.date === selectedDay ? null : '${d}')" style="border-bottom:1px solid var(--border)">
              <td style="padding:10px 12px;font-family:'JetBrains Mono',var(--font-mono);font-size:.82rem">${formatDate(d)}</td>
              <td style="padding:10px 12px;color:var(--muted-foreground);font-size:.82rem">${count} item(s)</td>
              <td style="padding:10px 12px;text-align:right;font-family:'JetBrains Mono',var(--font-mono);color:var(--foreground)">₹${amt.toFixed(2)}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
  selectedDay = null;
}
