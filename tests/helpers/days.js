// Dates for tests, counted from the launch date in js/site.js so that changing it breaks nothing.
import { SITE } from '../../js/site.js';

const DAY = 24 * 60 * 60 * 1000;
/** Midday UTC on the day of daily game `n`. */
export const noonOf = (n) => Date.parse(`${SITE.launchDate}T12:00:00Z`) + (n - 1) * DAY;
/** That day as YYYY-MM-DD. */
export const dateOf = (n) => new Date(noonOf(n)).toISOString().slice(0, 10);
