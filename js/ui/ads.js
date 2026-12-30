// Ads. One space on the results page, after the answers and away from the buttons, and one break after every third game of anything but the daily one.
// Never during questions, never on the losing animation, never with the paid version.
// Nothing from Google loads until the player says yes, and "No thanks" means no ads at all.
import { SITE } from '../site.js';
import { announce } from './announce.js';

const CHOICE_KEY = 'ad-choice';
const EVERY = 3;
/** How long to wait for Google to show a break before carrying on without one. */
const BREAK_GIVE_UP_MS = 4000;

let ads = null; // { mode: 'placeholder' | 'live', client, slot, breaks }, or null for none
let host = null;
let loaded = null;
let script = null;

export function adChoice() {
  try { const c = localStorage.getItem(CHOICE_KEY); return c === 'yes' || c === 'no' ? c : null; } catch { return null; }
}
function choose(choice) {
  try { localStorage.setItem(CHOICE_KEY, choice); } catch { /* asked again next time */ }
  if (choice === 'no') {
    // Clear the cookies Google's ads may have left on this site.
    for (const name of ['__gads', '__gpi', '__eoi']) {
      for (const domain of ['', `; domain=${location.hostname}`, `; domain=.${location.hostname}`]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

export function setupAds(state) {
  ads = state?.supporter ? null : state?.ads || null;
  // Breaks load ahead of time, and only on the page with the game. The results ad loads when it's needed.
  if (breaksHere() && adChoice() === 'yes') load();
}
const breaksHere = () => ads?.mode === 'live' && ads.breaks && !!document.getElementById('screen-results');

/* ---------- Google ---------- */

function load() {
  if (loaded) return;
  loaded = true;
  window.adsbygoogle = window.adsbygoogle || [];
  // Children play this. Never personalised, and tagged for under-age visitors.
  window.adsbygoogle.requestNonPersonalizedAds = 1;
  const s = script = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ads.client}`;
  s.dataset.tagForChildDirectedTreatment = '1';
  s.dataset.tagForUnderAgeOfConsent = '1';
  s.dataset.adFrequencyHint = '120s';
  s.onerror = () => { loaded = 'failed'; };
  document.head.append(s);
  if (ads.breaks) push({ preloadAdBreaks: 'on', sound: 'off' });
}
const push = (o) => window.adsbygoogle.push(o);

/* ---------- The space on the results page ---------- */

const questionHTML = (where) => `<p class="ad-ask__q">Can we show an ad ${where}?</p>
  <p class="ad-ask__why">Ads help pay for the game. They aren't based on you. Google saves a cookie to count them.</p>
  <div class="ad-ask__acts">
    <button class="btn btn--quiet btn--small" type="button" data-choice="no"><span>No thanks</span></button>
    <button class="btn btn--quiet btn--small" type="button" data-choice="yes"><span>Yes, show ads</span></button>
  </div>`;

export function mountResultsAd(el) {
  host = el;
  draw();
}

/** `justAsked`: they've just pressed a button here, so the ad waits a moment, or a second tap could land on it. */
function draw(justAsked = false) {
  if (!host) return;
  host.className = '';
  host.innerHTML = '';
  const choice = adChoice();
  if (!ads || choice === 'no' || (ads.mode === 'live' && !ads.slot)) return;
  if (choice === null) {
    host.className = 'ad-ask';
    host.innerHTML = questionHTML('here');
    host.querySelectorAll('[data-choice]').forEach((b) => b.addEventListener('click', () => {
      choose(b.dataset.choice);
      draw(true);
      announce(b.dataset.choice === 'yes' ? 'Thanks. Ads are on.' : 'No ads, then.');
    }));
    return;
  }
  host.className = 'ad-slot';
  host.setAttribute('role', 'complementary');
  host.setAttribute('aria-label', 'Advertisement');
  if (ads.mode === 'placeholder') {
    host.innerHTML = '<span class="ad-slot__label">Advertisements</span><span class="ad-slot__empty">Empty for now. An ad goes here.</span>';
    return;
  }
  host.innerHTML = '<span class="ad-slot__label">Advertisements</span>';
  const ins = document.createElement('ins');
  ins.className = 'adsbygoogle ad-results'; // its size is in css/base.css, so nothing jumps when the ad arrives
  Object.assign(ins.dataset, { adClient: ads.client, adSlot: ads.slot, tagForAgeTreatment: '1' }); // 1: treat as a child
  host.append(ins);
  const here = host;
  const away = () => { if (ins.isConnected) { here.className = ''; here.innerHTML = ''; } };
  new MutationObserver(() => { if (ins.dataset.adStatus === 'unfilled') away(); }).observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });
  setTimeout(() => {
    if (!ins.isConnected) return;
    load(); if (loaded === 'failed') { away(); return; }
    script?.addEventListener('error', away); // an ad blocker, usually
    try { push({}); } catch { away(); }
  }, justAsked ? 1200 : 0);
}

/* ---------- The break between games ---------- */

/** Call as someone plays again, with how many games have finished on this page. Resolves when it's time to play. */
export function gameBreak(finished) {
  if (!ads || adChoice() !== 'yes' || !finished || finished % EVERY) return Promise.resolve();
  if (ads.mode === 'placeholder') return placeholderBreak();
  if (!ads.breaks || loaded === 'failed') return Promise.resolve();
  return new Promise((done) => {
    let showing = false;
    setTimeout(() => { if (!showing) done(); }, BREAK_GIVE_UP_MS);
    push({ type: 'next', name: 'play-again', beforeAd: () => { showing = true; }, adBreakDone: done });
  });
}

function dialog(html, label) {
  const d = document.createElement('dialog');
  d.className = 'sheet';
  d.setAttribute('aria-label', label);
  d.innerHTML = `<div class="sheet__inner">${html}</div>`;
  d.addEventListener('close', () => d.remove());
  document.body.append(d);
  d.showModal();
  return d;
}

function placeholderBreak() {
  return new Promise((done) => {
    const d = dialog(`<div class="ad-slot ad-slot--break"><span class="ad-slot__label">Advertisements</span><span class="ad-slot__empty">Empty for now. A full-screen ad goes here.</span></div>
      <button class="btn btn--block" type="button"><span>Keep playing</span></button>`, 'Advertisement');
    d.addEventListener('close', done);
    d.querySelector('button').addEventListener('click', () => d.close());
  });
}

/** The footer's "Ad choice" button: the same question, any time. */
export function openAdChoice() {
  const now = adChoice();
  const d = dialog(`<div class="sheet__head"><h2>Ad choice</h2></div>${questionHTML(`on ${SITE.name}`)}
    <p class="ad-ask__now">${now === 'yes' ? 'Right now: ads are on.' : now === 'no' ? 'Right now: no ads.' : "You haven't chosen yet, so there are no ads."}</p>`, 'Ad choice');
  d.querySelectorAll('[data-choice]').forEach((b) => b.addEventListener('click', () => {
    choose(b.dataset.choice);
    if (b.dataset.choice === 'yes' && breaksHere()) load();
    draw(true);
    d.close();
  }));
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
}
