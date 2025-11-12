/**
 * Results Rendering - Updates left card with calculated value
 * ARIA-live for screen reader announcements
 */

/**
 * Results Rendering - Uses $ from utils.js
 */
import { $ } from './utils.js';
let last = null;
export function renderResults({ value }) {
  $('#results-content').innerHTML = `
    <div class="result-box" aria-live="polite">
      <div class="result-title">Result</div>
      <div class="result-value">$${value.toFixed(2)}</div>
    </div>`;
  if (last !== null && value !== last) {
    $('#result-announcement').textContent = `Result updated to $${value.toFixed(2)}`;
    setTimeout(() => $('#result-announcement').textContent = '', 1000);
  }
  last = value;
}