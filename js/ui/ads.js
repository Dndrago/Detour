// Ads. One space at the bottom of the results, and one break after every third Endless drive.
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
  ads = state?.tank ? null : state?.ads || null;
  if (ads?.mode === 'live' && adChoice() === 'yes') load();
}

/* ---------- Google ---------- */

function load() {
  if (loaded) return;
  loaded = true;
  window.adsbygoogle = window.adsbygoogle || [];
  // Children play this. Never personalised, and tagged for under-age visitors.
  window.adsbygoogle.requestNonPersonalizedAds = 1;
  const s = document.createElement('script');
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
  <p class="ad-ask__why">Ads keep the game free. They're never picked based on you. Google saves a cookie to count them. No thanks means no ads.</p>
  <div class="ad-ask__acts">
    <button class="btn btn--quiet btn--small" type="button" data-choice="no"><span>No thanks</span></button>
    <button class="btn btn--quiet btn--small" type="button" data-choice="yes"><span>Yes, show ads</span></button>
  </div>`;

export function mountResultsAd(el) {
  host = el;
  draw();
}

function draw() {
  if (!host) return;
  host.className = '';
  host.innerHTML = '';
  const choice = adChoice();
  if (!ads || choice === 'no') return;
  if (choice === null) {
    host.className = 'ad-ask';
    host.innerHTML = questionHTML('here');
    host.querySelectorAll('[data-choice]').forEach((b) => b.addEventListener('click', () => {
      choose(b.dataset.choice);
      if (b.dataset.choice === 'yes' && ads.mode === 'live') load();
      draw();
      announce(b.dataset.choice === 'yes' ? 'Thanks. Ads are on.' : 'No ads, then.');
    }));
    return;
  }
  if (ads.mode === 'live' && !ads.slot) return;
  host.className = 'ad-slot';
  host.setAttribute('role', 'complementary');
  host.setAttribute('aria-label', 'Advertisement');
  if (ads.mode === 'placeholder') {
    host.innerHTML = '<span class="ad-slot__label">Ad</span><span class="ad-slot__empty">Empty for now. An ad goes here.</span>';
    return;
  }
  load();
  host.innerHTML = '<span class="ad-slot__label">Ad</span>';
  const ins = document.createElement('ins');
  ins.className = 'adsbygoogle';
  ins.style.display = 'block';
  Object.assign(ins.dataset, { adClient: ads.client, adSlot: ads.slot, adFormat: 'horizontal', fullWidthResponsive: 'false', tagForAgeTreatment: '1' });
  host.append(ins);
  push({});
}

/* ---------- The break between Endless drives ---------- */

/** Call as a new drive starts, with how many have finished on this page. Resolves when it's time to drive. */
export function endlessBreak(finished) {
  if (!ads || adChoice() !== 'yes' || !finished || finished % EVERY) return Promise.resolve();
  if (ads.mode === 'placeholder') return placeholderBreak();
  if (!ads.breaks || loaded === 'failed') return Promise.resolve();
  return new Promise((done) => {
    let showing = false;
    setTimeout(() => { if (!showing) done(); }, BREAK_GIVE_UP_MS);
    push({ type: 'next', name: 'endless-restart', beforeAd: () => { showing = true; }, adBreakDone: done });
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
    const d = dialog(`<div class="ad-slot ad-slot--break"><span class="ad-slot__label">Ad</span><span class="ad-slot__empty">Empty for now. A full-screen ad goes here.</span></div>
      <button class="btn btn--block" type="button"><span>Keep driving</span></button>`, 'Advertisement');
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
    if (b.dataset.choice === 'yes' && ads?.mode === 'live') load();
    draw();
    d.close();
  }));
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
}
