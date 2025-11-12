/**
 * Pure Calculation Logic - Simple A × B
 * Replace this with mortgage/bond math for new tools
 */

/**
 * Calculate result based on inputs
 * @param {Object} inputs - { a, b }
 * @returns {Object} { value: number, steps: array } - For results/chart
 */
export function calculate({ a = 0, b = 0 }) {
  const value = a * b;
  return { value, steps: [value, value * 2, value * 3] };
}