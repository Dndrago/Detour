// Plain pages (privacy, terms, lost): the top bar and the footer.
import { getState } from './net.js';
import { DISTRICTS } from './game/districts.js';
import { createStore } from './game/storage.js';
import { mountChrome } from './ui/chrome.js';
import { setupAds } from './ui/ads.js';
import { mountLegal } from './ui/legal.js';
import { travel } from './ui/travel.js';

document.querySelectorAll('.words > :not(section)').forEach((el, i) => { if (el.matches('h1')) { el.dataset.come = 'words'; el.dataset.late = '0'; } else if (el.matches('h2, ul, p')) { el.dataset.come = ''; el.dataset.late = String(Math.min(3, i)); } });
document.querySelectorAll('.words > section').forEach((el) => { el.dataset.come = ''; el.dataset.late = '3'; });
travel();
// The city behind drifts more slowly than the words.
addEventListener('scroll', () => document.body.style.setProperty('--drift', `${(-scrollY * 0.08).toFixed(1)}px`), { passive: true });

const chrome = mountChrome({ store: createStore(), districts: DISTRICTS, homeHref: '/' });
getState().then((state) => { chrome.setToday(state); setupAds(state); mountLegal(state); }, () => { /* the words are all here already */ });
