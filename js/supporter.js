// The supporters' page: what they get, how to become one, unlock codes, and the extras once you are one.
import { SITE } from './site.js';
import { getState, getShop, openCheckout, claimPurchase, redeemCode } from './net.js';
import { DISTRICTS } from './game/districts.js';
import { createStore } from './game/storage.js';
import { mountChrome, esc } from './ui/chrome.js';
import { setupAds } from './ui/ads.js';
import { mountLegal } from './ui/legal.js';
import { wait, prefersReducedMotion } from './ui/motion.js';
import { travel } from './ui/travel.js';
import { loadRoad, dress } from './ui/drive.js';
import { garageHTML, wireGarage } from './ui/garage.js';

const box = document.getElementById('supporter');
const params = new URLSearchParams(location.search);
const store = createStore();
const chrome = mountChrome({ store, districts: DISTRICTS, homeHref: '/' });
travel();

let road = null;
/** The colours on show. A visitor can try them all; they're kept for when the car is theirs. */
let tried = null; try { tried = store.getGarage(); } catch { /* the car as it comes */ }
const picks = document.getElementById('garage');
picks.querySelector('[data-picks]').innerHTML = garageHTML(tried, { engine: !!store.isSupporter() });
wireGarage(picks, (part) => {
  try { tried = store.setGarage(part); } catch { tried = { ...tried, ...part }; }
  if (road) { dress(road, store, { id: 'supporter', garage: tried }); if (part.flame) road.blast?.(1, 1400); }
});

/* The Premium car, close up. Going down the page lifts the camera over the city. */
loadRoad(document.getElementById('world'), { reduced: prefersReducedMotion(), store }).then((w) => {
  road = w; dress(w, store, { id: 'supporter', garage: tried });
  // The car stays put, in the space above the panel, for as long as its colours are on screen.
  let low = null;
  const look = () => {
    const end = picks.offsetTop + picks.offsetHeight - innerHeight * 0.6; const max = Math.max(1, document.documentElement.scrollHeight - innerHeight - end);
    w.setScroll(0.5 + Math.min(1, Math.max(0, scrollY - end) / max) * 0.5);
    const room = scrollY < innerHeight * 0.4 ? 0.34 : scrollY < end ? 0.4 : 0;
    if (room !== low) { low = room; w.stage?.setFrame(0, innerHeight * room, 500); }
  };
  look(); addEventListener('scroll', look, { passive: true }); addEventListener('resize', () => { low = null; look(); });
});

let shop = null;
let state = null;

async function load() {
  try {
    [shop, state] = await Promise.all([getShop(), getState()]);
  } catch (e) {
    box.innerHTML = `<section class="card"><h2>Something went wrong</h2><p>${esc(e.message)}</p><button class="btn" type="button"><span>Try again</span></button></section>`;
    box.querySelector('button').onclick = load;
    return;
  }
  chrome.setToday(state);
  setupAds(state);
  mountLegal(state);
  if (shop.supporter) owner(); else offer();
  travel();
}

/* ---------- Before buying ---------- */

const GETS = [
  ['Unlimited games', 'Play every game mode as much as you like.'],
  ['The supercar', 'Choose the paint, the glow underneath and the colour of the flames.'],
  ['Engine sound', 'It growls while you think and roars when you get one right.'],
  ['A gold name', 'Your name is gold on the leaderboard.'],
  ["Don't Look Back", 'New questions every game. Everyone else gets the same 10.'],
  ['New modes a week early', 'A new mode becomes free every week. You get it the week before.'],
  ['3 extra tries a day', 'If you lose the daily game, try the same questions again. Everyone else gets 1.'],
  ['Beyond the City', '10 harder questions every week.'],
  ['Past games', 'Play the questions from days you missed.'],
  ['Rush Hour', 'Endless, but the top 5 answers are banned and you get less time.'],
  ['No ads', 'Anywhere.'],
];

/** Donations: any amount, on Ko-fi. Hidden until its address is set. */
const donateHTML = () => (shop.tips ? `<div class="donate"><p class="soft">Or give any amount you like. It doesn't unlock anything.</p><a class="btn btn--quiet btn--small" href="${esc(shop.tips)}" rel="noopener" target="_blank"><span>Support the game</span></a></div>` : '');

function offer() {
  box.innerHTML = `
    <section class="supporter-grid">
      <div class="card card--list" data-come="left" data-late="0">
        <h2>What you get</h2>
        <dl class="gets">${GETS.map(([t, d]) => `<div data-come><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
        <p class="soft">None of this changes your daily score.</p>
      </div>
      <div class="card card--price" data-come="right" data-late="1">
        ${shop.open ? `
        ${shop.test ? '<p class="test-note">Test shop. No real money is taken.</p>' : ''}
        <p class="price"><strong class="num">${esc(shop.price)}</strong> once</p>
        <p class="soft">No subscription. Full refund within 14 days if you change your mind.</p>
        <form id="buy">
          <label class="tick"><input type="checkbox" id="agree"><span>I'm the person paying, or I've asked them and they said yes.</span></label>
          <button class="btn btn--block" type="submit"><span>Go to payment</span></button>
          <p class="form-note" id="buy-note" role="status"></p>
        </form>
        <p class="soft">You pay on Stripe's page. We never see the card. By buying you agree to the <a href="/terms">terms</a>.</p>`
    : `<h3>Not on sale yet</h3><p class="soft">It will cost ${esc(shop.price)} once.</p>`}
        ${donateHTML()}
      </div>
    </section>
    ${codeForm('Already a supporter?', 'Type your unlock code to use it on this device.')}`;
  wireCode();
  const form = document.getElementById('buy');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const note = document.getElementById('buy-note');
    const agree = document.getElementById('agree');
    if (!agree.checked) { note.textContent = 'Tick the box first. Ask the person who pays.'; agree.focus(); return; }
    const btn = form.querySelector('.btn');
    btn.disabled = true;
    note.textContent = 'Opening the payment page';
    try { location.href = (await openCheckout()).url; } catch (err) { note.textContent = err.message; btn.disabled = false; }
  });
}
// Coming back with the browser's Back button should find a working form, not a disabled one.
addEventListener('pageshow', (e) => { if (e.persisted) load(); });

/* ---------- Codes ---------- */

const codeForm = (title, line) => `<section class="card code-card" aria-labelledby="code-h">
    <h2 id="code-h">${title}</h2><p class="soft">${line}</p>
    <form id="code-form" class="code-form" autocomplete="off">
      <label class="sr-only" for="code">Unlock code</label>
      <input id="code" name="code" type="text" inputmode="text" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="XXXX-XXXX-XXXX">
      <button class="btn btn--quiet" type="submit"><span>Unlock</span></button>
    </form>
    <p class="form-note" id="code-note" role="status"></p>
  </section>`;

function wireCode() {
  document.getElementById('code-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const note = document.getElementById('code-note');
    const input = document.getElementById('code');
    if (!input.value.trim()) { input.focus(); return; }
    note.textContent = 'Checking';
    try { await redeemCode(input.value); await load(); focusTop(); } catch (err) { note.textContent = err.message; input.focus(); }
  });
}
const focusTop = () => { const h = box.querySelector('h2'); h?.setAttribute('tabindex', '-1'); h?.focus({ preventScroll: true }); scrollTo(0, 0); };

/* ---------- Once it's yours ---------- */

const played = (view) => {
  if (!view) return 'Not played yet';
  if (view.status === 'playing') return 'Part way through';
  return view.status === 'escaped' ? 'You got all 10' : `${view.safeCount} out of 10`;
};

function beyondRow(b) {
  const left = b.limit - b.tries;
  const note = b.escaped ? 'You got all 10' : b.playing ? 'Part way through' : b.tries ? `Best: ${b.best} out of 10. ${left ? `${left} ${left === 1 ? 'try' : 'tries'} left` : 'No tries left'}` : 'Not played yet';
  return `<li><a href="/play?mode=beyond&run=${b.run}"><span class="drive__name">Set #${b.run}</span><span class="drive__note">${note}</span></a></li>`;
}

function owner({ thanks = false } = {}) {
  document.getElementById('supporter-sub').textContent = thanks ? "Payment done. You're a supporter now." : 'Thank you for supporting the game.';
  document.getElementById('supporter-title').textContent = "You're a supporter";
  const mail = `mailto:?subject=${encodeURIComponent(`${SITE.name} unlock code`)}&body=${encodeURIComponent(`My ${SITE.name} supporter code: ${shop.code}\nUse it at ${location.origin}/supporter`)}`;
  const past = state.past.filter((p) => p.run < state.today - 1);
  box.innerHTML = `
    <section class="card code-card" aria-labelledby="own-h">
      <h2 id="own-h">${thanks ? 'Keep this code' : 'Your unlock code'}</h2>
      <p class="code num" id="my-code">${esc(shop.code)}</p>
      <p class="soft">It works on up to ${shop.devices} devices. Save it, because you'll need it if you change phone or clear your browser.</p>
      <div class="acts">
        <button class="btn btn--quiet btn--small" type="button" id="copy"><span>Copy code</span></button>
        <a class="btn btn--quiet btn--small" href="${esc(mail)}"><span>Email it to myself</span></a>
        <span class="form-note" id="copy-note" role="status"></span>
      </div>
    </section>
    <section class="drives" aria-labelledby="modes-h">
      <h2 id="modes-h">Game modes</h2>
      <p class="soft">You get each new one a week early.</p>
      <a class="btn" href="/roads"><span>See all modes</span></a>
    </section>
    <section class="drives" aria-labelledby="beyond-h">
      <h2 id="beyond-h">Beyond the City</h2>
      <p class="soft">New questions every week. 3 tries at each set.</p>
      <ul class="drive-list">${state.beyond.map(beyondRow).join('')}</ul>
    </section>
    <section class="drives" aria-labelledby="rush-h">
      <h2 id="rush-h">Rush Hour</h2>
      <p class="soft">The top 5 answers are banned, and you get 10 seconds a question, down to 7.</p>
      <a class="btn" href="/play?mode=endless&kind=rush"><span>Play Rush Hour</span></a>
    </section>
    <section class="drives" aria-labelledby="past-h">
      <h2 id="past-h">Past games</h2>
      ${past.length ? `<p class="soft">These don't count for your streak.</p>
      <ul class="drive-list">${past.map((p) => `<li><a href="/play?mode=past&run=${p.run}"><span class="drive__name">Game #${p.run}</span><span class="drive__note">${played(p.played)}</span></a></li>`).join('')}</ul>`
    : `<p class="soft">Older games will show up here.</p>`}
    </section>`;
  document.getElementById('copy').addEventListener('click', async () => {
    const note = document.getElementById('copy-note');
    try { await navigator.clipboard.writeText(shop.code); note.textContent = 'Copied'; } catch { note.textContent = 'Press and hold the code to copy it'; }
  });
}

/* ---------- Back from Stripe ---------- */

async function finishPayment(session) {
  box.innerHTML = '<section class="card"><h2>Checking your payment</h2><p class="soft">This takes a few seconds.</p></section>';
  let error = null;
  for (let i = 0; i < 6; i++) {
    try {
      const { status } = await claimPurchase(session);
      if (status !== 'pending') {
        history.replaceState(null, '', location.pathname);
        await load();
        if (shop?.supporter) owner({ thanks: true });
        return;
      }
    } catch (e) {
      error = e;
      if (e.code !== 'offline' && e.code !== 'shop_down') break;
    }
    await wait(1500 + i * 1000);
  }
  box.innerHTML = `<section class="card"><h2>${error ? 'We couldn\'t check that payment' : 'Still waiting for the bank'}</h2>
    <p>${error ? esc(error.message) : "Your payment hasn't been confirmed yet. Leave it a minute, then check again. You won't be charged twice."}</p>
    <div class="acts"><button class="btn" type="button" id="recheck"><span>Check again</span></button><a class="link-btn" href="/supporter">Back</a></div></section>`;
  document.getElementById('recheck').onclick = () => finishPayment(session);
}

if (params.get('paid')) finishPayment(params.get('paid')); else load();
