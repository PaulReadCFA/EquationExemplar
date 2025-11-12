/**
 * Utility Functions - DOM helpers, events, debounce
 * Reusable across CFA tools
 */

export const $ = s => document.querySelector(s);
export const listen = (sel, ev, fn) => {
  const el = typeof sel === 'string' ? $(sel) : sel;
  if (el) el.addEventListener(ev, fn);
};
export const debounce = (fn, wait = 300) => {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), wait); };
};