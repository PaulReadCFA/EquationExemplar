/**
 * Simple Observable State - Reusable for reactive updates
 * Matches mortgage's state pattern but minimal
 */

export const state = {
  inputs: { a: 50, b: 20 },
  view: 'chart',
  listeners: []
};

export function setState(updates) {
  Object.assign(state, updates);
  state.listeners.forEach(fn => fn(state));
}

export function subscribe(fn) {
  state.listeners.push(fn);
}