/**
 * ---------------------------------------------------------
 * Date Utility
 * ---------------------------------------------------------
 */

export function now() {
  return new Date().toISOString();
}

export function today() {
  return new Date()

    .toISOString()

    .split('T')[0];
}
