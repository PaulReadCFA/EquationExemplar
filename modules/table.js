/**
 * Table Rendering - Semantic, accessible alternative to chart
 */

import { $ } from './utils.js';
export function renderTable({ steps }) {
  $('#table-body').innerHTML = steps.map((v, i) => `
    <tr><td>Step ${i + 1}</td><td>$${v.toFixed(2)}</td></tr>
  `).join('');
}