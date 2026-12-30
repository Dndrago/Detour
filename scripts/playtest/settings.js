// What the test bar is set to. Kept in this browser, and read before any of the game loads.
import { dateKey } from '../js/game/daily.js';

const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
export const save = (key, value) => { try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(value)); } catch { /* lasts until the page is closed */ } };

const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return dateKey(d); };
export const settings = { who: 'free', when: '4', stores: {}, ...read('test:settings') };
/** The game counts everything from its launch day, so moving that back moves the whole site on. */
self.TEST = { launch: daysAgo(Number(settings.when) * 7) };
export const keep = () => save('test:settings', settings);
