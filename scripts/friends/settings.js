// The friends' version. Read before any of the game loads. Everything is kept in this browser.
const KEY = 'swerved:friends';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
export const saved = { device: crypto.randomUUID().replaceAll('-', ''), store: {}, ...read() };
export const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* lasts until the page is closed */ } };
keep();
/** A launch date four weeks back, so every mode is out. */
self.TEST = { launch: '2026-11-29', db: KEY };
