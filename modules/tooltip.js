/**
 * Accessible Tooltip Module - CFA Standard
 * Auto-creates tooltips from data-tooltip-id attributes
 * Supports mouse + keyboard + screen readers
 */

export function initTooltips() {
  document.querySelectorAll('[data-tooltip-id]').forEach(t => {
    const id = t.dataset.tooltipId;
    const txt = t.dataset.tooltipText;
    const range = t.dataset.tooltipRange;
    const tip = document.getElementById(id);
    tip.innerHTML = `<div class="tooltip-content"><div class="tooltip-description">${txt}</div>${range?`<div class="tooltip-range">Range: ${range}</div>`:''}</div>`;
    const show = () => { tip.classList.remove('hidden'); pos(t, tip); };
    const hide = () => tip.classList.add('hidden');
    t.addEventListener('mouseenter', show); t.addEventListener('mouseleave', hide);
    t.addEventListener('focus', show); t.addEventListener('blur', hide);
  });
}
function pos(t, tt) {
  const r = t.getBoundingClientRect();
  const top = r.top + window.scrollY - tt.offsetHeight - 8;
  const left = r.left + window.scrollX + r.width/2 - tt.offsetWidth/2;
  tt.style.top = `${top < 0 ? r.bottom + window.scrollY + 8 : top}px`;
  tt.style.left = `${Math.max(8, Math.min(left, window.innerWidth - tt.offsetWidth - 8))}px`;
}