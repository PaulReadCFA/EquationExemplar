/**
 * calculator.js – main entry point
 * FIXED: Import paths for modules/ subdirectory, arrow key logic, state mutation
 */
import { state, setState, subscribe } from './modules/state.js';
import { calculate } from './modules/calculations.js';
import { renderResults } from './modules/results.js';
import { renderChart, destroyChart } from './modules/chart.js';
import { renderTable } from './modules/table.js';
import { $, listen, debounce } from './modules/utils.js';

/* ---------- INITIALISATION ---------- */
function init() {
  setupInputs();
  setupViewToggle();
  subscribe(updateAll);
  detectNarrowScreen();
  window.addEventListener('resize', debounce(detectNarrowScreen, 200));
  updateAll(state);
}

/* ---------- INPUTS (including caret clicks) ---------- */
let lastAnnounced = { a: 50, b: 20 };
const announce = debounce((id, val) => {
  const label = id === 'a' ? 'Value A' : 'Value B';
  $('#result-announcement').textContent = `${label} changed to ${val}`;
  setTimeout(() => $('#result-announcement').textContent = '', 1000);
}, 500);

function setupInputs() {
  ['a', 'b'].forEach(id => {
    const el = $(`#${id}`);
    const update = debounce(() => {
      const val = Number(el.value) || 0;
      const newInputs = { ...state.inputs, [id]: val };
      setState({ inputs: newInputs });
      if (val !== lastAnnounced[id]) {
        announce(id, val);
        lastAnnounced[id] = val;
      }
    }, 300);
    listen(el, 'input', update);
    listen(el, 'change', update);
  });
}

/* ---------- VIEW TOGGLE WITH ARROW KEYS ---------- */
function setupViewToggle() {
  const chartBtn = $('#view-chart-btn');
  const tableBtn = $('#view-table-btn');

  updateButtonStates();

  listen(chartBtn, 'click', () => { setState({ view: 'chart' }); updateButtonStates(); });
  listen(tableBtn, 'click', () => { setState({ view: 'table' }); updateButtonStates(); });

  [chartBtn, tableBtn].forEach(btn => {
    btn.tabIndex = 0;
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = btn === chartBtn ? tableBtn : chartBtn;
        next.focus();
        setState({ view: next.id === 'view-chart-btn' ? 'chart' : 'table' });
        updateButtonStates();
      }
    });
  });

  (state.view === 'chart' ? chartBtn : tableBtn).focus();
}

/* ---------- BUTTON STATE ---------- */
function updateButtonStates() {
  const chartBtn = $('#view-chart-btn');
  const tableBtn = $('#view-table-btn');
  const isTable = state.view === 'table' || document.body.classList.contains('force-table');

  chartBtn.classList.toggle('active', !isTable);
  tableBtn.classList.toggle('active', isTable);
  chartBtn.setAttribute('aria-pressed', !isTable);
  tableBtn.setAttribute('aria-pressed', isTable);
  chartBtn.disabled = document.body.classList.contains('force-table');
}

/* ---------- NARROW SCREEN (force table) ---------- */
function detectNarrowScreen() {
  const narrow = window.innerWidth <= 480;
  if (narrow) {
    document.body.classList.add('force-table');
    if (state.view !== 'table') setState({ view: 'table' });
  } else {
    document.body.classList.remove('force-table');
  }
  updateButtonStates();
}

/* ---------- UPDATE ALL ---------- */
function updateAll(s) {
  const result = calculate(s.inputs);
  renderResults(result);
  renderTable(result);

  if (s.view === 'chart' && !document.body.classList.contains('force-table')) {
    $('#chart-container').style.display = 'block';
    $('#table-container').style.display = 'none';
    renderChart(result);
  } else {
    $('#chart-container').style.display = 'none';
    $('#table-container').style.display = 'block';
    destroyChart();
  }
}

/* ---------- START ---------- */
document.readyState === 'loading'
  ? document.addEventListener('DOMContentLoaded', init)
  : init();