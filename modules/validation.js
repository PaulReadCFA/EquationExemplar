export function validateField(id, value, rules) {
  const r = rules[id] || {};
  if (r.required && (value === '' || value == null)) return 'Required';
  if (r.min !== undefined && value < r.min) return `Minimum ${r.min}`;
  if (r.max !== undefined && value > r.max) return `Maximum ${r.max}`;
  return null;
}

export function updateFieldError(id, msg) {
  const tooltip = $(`#tooltip-${id}`);
  if (tooltip) {
    const err = tooltip.querySelector('.tooltip-error');
    if (err) {
      err.textContent = msg ? `Warning: ${msg}` : '';
      err.classList.toggle('hidden', !msg);
    }
  }
}

export function hasErrors(errObj) { return Object.keys(errObj).length > 0; }

export function updateValidationSummary(errors) {
  const sum = $('#validation-summary');
  const list = $('#validation-list');
  if (!sum || !list) return;
  if (hasErrors(errors)) {
    list.innerHTML = Object.entries(errors).map(([k, v]) => `<li>${k}: ${v}</li>`).join('');
    sum.style.display = 'block';
  } else {
    sum.style.display = 'none';
  }
}