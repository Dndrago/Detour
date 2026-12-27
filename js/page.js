// Plain pages (privacy, terms, lost): the top bar and the footer.
import { getState } from './net.js';
import { DISTRICTS } from './game/districts.js';
import { createStore } from './game/storage.js';
import { mountChrome } from './ui/chrome.js';
import { setupAds } from './ui/ads.js';
import { mountLegal } from './ui/legal.js';

const chrome = mountChrome({ store: createStore(), districts: DISTRICTS, homeHref: '/' });
getState().then((state) => { chrome.setRun(state.today); setupAds(state); mountLegal(state); }, () => { /* the words are all here already */ });
