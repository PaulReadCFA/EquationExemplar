/**
 * chart.js - Fixed: Tooltip updates and all bars navigable
 */
/**
 * chart.js – Roving tabindex, click, arrow keys, tooltip
 */
import { $ } from './utils.js';

let chart = null;
let barButtons = [];
let currentIndex = 0;

export function renderChart({ steps }) {
  const container = $('#chart-container');
  const canvas = $('#chart');
  if (!canvas) return;

  barButtons.forEach(b => b.remove());
  barButtons = [];
  currentIndex = 0;
  canvas.tabIndex = -1;

  if (chart) chart.destroy();

  chart = new Chart(canvas, {
    type: 'bar',
    data: { labels: ['Step 1', 'Step 2', 'Step 3'], datasets: [{ data: steps, backgroundColor: '#93c5fd' }] },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      onClick: (e, els) => {
        if (els.length) {
          const index = els[0].dataIndex;
          if (barButtons[index]) barButtons[index].focus();
        }
      }
    }
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      steps.forEach((value, i) => {
        const bar = chart.getDatasetMeta(0).data[i];
        if (!bar) return;

        const btn = document.createElement('button');
        btn.className = 'chart-bar-button';
        btn.tabIndex = i === 0 ? 0 : -1;
        btn.setAttribute('aria-label', `Step ${i + 1}: $${value.toFixed(2)}`);

        btn.style.position = 'absolute';
        btn.style.left = `${bar.x - bar.width / 2}px`;
        btn.style.top = `${bar.base}px`;
        btn.style.width = `${bar.width}px`;
        btn.style.height = `${bar.height}px`;

        container.appendChild(btn);
        barButtons.push(btn);

        btn.addEventListener('click', e => {
          e.stopPropagation();
          btn.focus();
        });

        btn.addEventListener('focus', () => {
          currentIndex = i;
          barButtons.forEach((b, idx) => b.tabIndex = idx === i ? 0 : -1);
          highlightBar(i);
          showTooltip(i, steps);
          announceBar(value, i);
        });

        btn.addEventListener('keydown', e => {
          let next;
          if (e.key === 'ArrowRight' && i < 2) next = barButtons[i + 1];
          else if (e.key === 'ArrowLeft' && i > 0) next = barButtons[i - 1];
          if (next) {
            e.preventDefault();
            next.focus();
          }
        });
      });
    });
  });
}

function highlightBar(index) {
  const ds = chart.data.datasets[0];
  ds.backgroundColor = ds.data.map((_, i) => i === index ? '#1a56db' : '#93c5fd');
  chart.update('none');
}

function showTooltip(index, steps) {
  const meta = chart.getDatasetMeta(0);
  chart.tooltip.setActiveElements([{
    datasetIndex: 0,
    index: index
  }], {
    x: meta.data[index].x,
    y: meta.data[index].y
  });
  chart.update('none');
}

function announceBar(value, index) {
  const region = $('#chart-announcement');
  region.textContent = `Step ${index + 1}: $${value.toFixed(2)}`;
  setTimeout(() => region.textContent = '', 1000);
}

export function destroyChart() {
  if (chart) chart.destroy();
  chart = null;
  barButtons.forEach(b => b.remove());
  barButtons = [];
}