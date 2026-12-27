// The Full Tank page: what's in it, how to buy it, codes, and every drive once you have it.
import { SITE } from './site.js';
import { getState, getShop, openCheckout, claimPurchase, redeemCode } from './net.js';
import { DISTRICTS } from './game/districts.js';
import { createStore } from './game/storage.js';
import { mountChrome, esc } from './ui/chrome.js';
import { setupAds } from './ui/ads.js';
import { mountLegal } from './ui/legal.js';
import { wait } from './ui/motion.js';

const box = document.getElementById('tank');
const params = new URLSearchParams(location.search);
const chrome = mountChrome({ store: createStore(), districts: DISTRICTS, homeHref: '/' });

let shop = null;
let state = null;

async function load() {
  try {
    [shop, state] = await Promise.all([getShop(), getState()]);
  } catch (e) {
    box.innerHTML = `<section class="card"><h2>Road closed</h2><p>${esc(e.message)}</p><button class="btn" type="button"><span>Try again</span></button></section>`;
    box.querySelector('button').onclick = load;
    return;
  }
  chrome.setRun(state.today);
  setupAds(state);
  mountLegal(state);
  if (shop.tank) owner(); else offer();
}

/* ---------- Before buying ---------- */

const GETS = [
  ['Six game modes', "Take the Exit, Lying Sat Nav, Don't Look Back and Flat Tyre on your own. Same Road and Set the Trap with a friend."],
  ['Beyond the City', 'Ten harder questions a week, from the coast to outer space. Three tries at each drive.'],
  ['Three redemption runs a day', 'Instead of one. Your first result still counts.'],
  ['Past runs', "Missed a day? Go back and drive it. A few rest while today's run uses their questions."],
  ['Rush Hour', 'Endless with the top five banned and the fuel going fast.'],
  ['No ads', 'Not one.'],
];

function offer() {
  box.innerHTML = `
    <section class="tank-grid">
      <div>
        <h2>What you get</h2>
        <dl class="gets">${GETS.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
        <p class="soft">It never helps your daily score. Today's run is the same for everyone, and it stays free.</p>
      </div>
      <div class="card">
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
    : `<h3>Not on sale yet</h3><p class="soft">It will cost ${esc(shop.price)} once. The daily run, a redemption run and Endless are free now.</p>`}
      </div>
    </section>
    ${codeForm('Already paid?', 'Type your unlock code to use it on this device.')}`;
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
  if (!view) return 'Not driven yet';
  if (view.status === 'playing') return 'Part way through';
  return view.status === 'escaped' ? 'Left the city' : `${view.safeCount} of 10 safe`;
};

function beyondRow(b) {
  const left = b.limit - b.tries;
  const note = b.escaped ? 'You reached the last star' : b.playing ? 'Part way through' : b.tries ? `Best: ${b.best} of 10 safe. ${left ? `${left} ${left === 1 ? 'try' : 'tries'} left` : 'No tries left'}` : 'Not driven yet';
  return `<li><a href="/play?mode=beyond&run=${b.run}"><span class="drive__name">Drive #${b.run}</span><span class="drive__note">${note}</span></a></li>`;
}

function owner({ thanks = false } = {}) {
  document.getElementById('tank-sub').textContent = thanks ? 'Payment done. Every road is open.' : 'Every road is open.';
  const mail = `mailto:?subject=${encodeURIComponent(`${SITE.name} unlock code`)}&body=${encodeURIComponent(`My ${SITE.name} ${SITE.paidName} code: ${shop.code}\nUse it at ${location.origin}/full-tank`)}`;
  const past = state.past.filter((p) => p.run < state.today - 1);
  box.innerHTML = `
    <section class="card code-card" aria-labelledby="own-h">
      <h2 id="own-h">${thanks ? 'Keep this code' : 'Your unlock code'}</h2>
      <p class="code num" id="my-code">${esc(shop.code)}</p>
      <p class="soft">It opens ${esc(SITE.paidName)} on up to ${shop.devices} devices. You'll need it if you change phone or clear your browser, so save it somewhere.</p>
      <div class="acts">
        <button class="btn btn--quiet btn--small" type="button" id="copy"><span>Copy code</span></button>
        <a class="btn btn--quiet btn--small" href="${esc(mail)}"><span>Email it to myself</span></a>
        <span class="form-note" id="copy-note" role="status"></span>
      </div>
    </section>
    <section class="drives" aria-labelledby="modes-h">
      <h2 id="modes-h">Six game modes</h2>
      <p class="soft">Four to play alone, two with a friend.</p>
      <a class="btn" href="/roads"><span>Go to More roads</span></a>
    </section>
    <section class="drives" aria-labelledby="beyond-h">
      <h2 id="beyond-h">Beyond the City</h2>
      <p class="soft">A new drive every week. Three tries at each.</p>
      <ul class="drive-list">${state.beyond.map(beyondRow).join('')}</ul>
    </section>
    <section class="drives" aria-labelledby="rush-h">
      <h2 id="rush-h">Rush Hour</h2>
      <p class="soft">Top five banned. Seven seconds a question by the end.</p>
      <a class="btn" href="/play?mode=endless&kind=rush"><span>Drive Rush Hour</span></a>
    </section>
    <section class="drives" aria-labelledby="past-h">
      <h2 id="past-h">Past runs</h2>
      ${past.length ? `<p class="soft">None of these change your streak.</p>
      <ul class="drive-list">${past.map((p) => `<li><a href="/play?mode=past&run=${p.run}"><span class="drive__name">Run #${p.run}</span><span class="drive__note">${played(p.played)}</span></a></li>`).join('')}</ul>`
    : `<p class="soft">Nothing older than yesterday yet. Runs collect here as the days go by.</p>`}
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
        if (shop?.tank) owner({ thanks: true });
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
    <div class="acts"><button class="btn" type="button" id="recheck"><span>Check again</span></button><a class="link-btn" href="/full-tank">Back to ${esc(SITE.paidName)}</a></div></section>`;
  document.getElementById('recheck').onclick = () => finishPayment(session);
}

if (params.get('paid')) finishPayment(params.get('paid')); else load();
