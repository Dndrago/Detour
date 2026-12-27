// Top bar (wordmark, Streak, How to play, Settings) and its three dialogs.
import { icons } from './icons.js';
import { setSoundEnabled, unlockOnFirstGesture, sound } from './sound.js';
import { openCity } from './city.js';
import { QUESTIONS } from '../data/questions.js';
import { DISTRICTS } from '../game/districts.js';
import { prefersReducedMotion } from './motion.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function districtName(d, districts = []) {
  if (!d) return null;
  if (typeof d === 'object') return d.name || null;
  const found = districts.find((x) => x.id === d);
  return found ? found.name : String(d);
}

export function safeCall(fn, fallback) {
  try { const v = fn(); return v === undefined ? fallback : v; } catch { return fallback; }
}

export function playedRuns(store) {
  const profile = safeCall(() => store.getProfile(), null);
  if (!profile || typeof profile !== 'object') return 0;
  const r = profile.results || profile.runs || profile.history;
  if (Array.isArray(r)) return r.length;
  if (r && typeof r === 'object') return Object.keys(r).length;
  return 0;
}

export function applySettings(settings) {
  const s = settings || {};
  document.documentElement.classList.toggle('cb', !!s.colorblind);
  setSoundEnabled(!!s.sound);
}

/**
 * mountChrome({ store, districts, home: bool })
 * Returns { refresh(), openHowTo() }.
 */
export function mountChrome({ store, districts = [], homeHref = './', runNumber, onTour = null } = {}) {
  applySettings(safeCall(() => store.getSettings(), {}));
  unlockOnFirstGesture();
  // A chunky press sound on every button (the answer button has its own thunk).
  addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button, a.btn, a.link-btn');
    if (b && !b.disabled && b.id !== 'q-go' && !b.hasAttribute('data-mute')) sound.press();
  }, true);

  const bar = document.createElement('header');
  bar.className = 'topbar';
  bar.innerHTML = `
    <a class="wordmark" href="${homeHref}" aria-label="Detour home"><span class="wordmark__dot" aria-hidden="true"></span>Detour</a>
    <nav class="topbar__nav" aria-label="Game">
      <button class="topbar__btn" type="button" data-open="streak">${icons.streak}<span>Streak <span class="count num" data-streak>0</span></span></button>
      <button class="topbar__btn" type="button" data-city>${icons.map}<span>Your city</span></button>
      <button class="topbar__btn" type="button" data-open="howto">${icons.help}<span>How to play</span></button>
      <button class="topbar__btn" type="button" data-mute aria-pressed="false"></button>
      <button class="topbar__btn" type="button" data-open="settings">${icons.settings}<span>Settings</span></button>
    </nav>`;
  document.body.prepend(bar);

  const closeBtn = `<button class="sheet__close" type="button" value="close" aria-label="Close">${icons.close}</button>`;

  const howto = dialog('howto', `
    <div class="sheet__head"><h2 id="howto-title">How to play</h2>${closeBtn}</div>
    <ul class="rule-lines">
      <li><span class="dot dot--safe" aria-hidden="true"></span><span><strong>Say something people have said.</strong> That's a safe turn down a side street.</span></li>
      <li><span class="dot dot--banned" aria-hidden="true"></span><span><strong>Not a top three answer.</strong> Say one and you're gridlocked. Run over.</span></li>
      <li><span class="dot dot--dead" aria-hidden="true"></span><span><strong>Nobody's said it?</strong> Dead end. Try another while your fuel drains.</span></li>
    </ul>
    <ul class="rule-lines rule-lines--more">
      <li><span class="rule-ico rule-ico--star" aria-hidden="true">${icons.star}</span><span><strong>Close to the crowd earns a star.</strong> A popular answer just below the top three is a close call. Some answers open a secret road and a gold star.</span></li>
      <li><span class="rule-ico" aria-hidden="true">${icons.loop}</span><span><strong>One run counts a day.</strong> Caught? You get one redemption run where your old answers are blocked. Yesterday's run and Endless drive don't count for your streak.</span></li>
    </ul>
    <p style="margin-top:20px;color:var(--white-soft);font-size:var(--t-sm)">Ten questions a day, the same for everyone. The fuel runs out faster the further you get. Furthest district wins, then stars.</p>
    <a class="btn btn--quiet howto-tour" href="./index.html?tour=1" data-tour-again><span>Watch the tour again</span></a>`);

  const settings = dialog('settings', `
    <div class="sheet__head"><h2 id="settings-title">Settings</h2>${closeBtn}</div>
    <div class="setting">
      <div class="setting__text"><label class="setting__label" for="set-sound">Sound</label><span class="setting__hint">Clicks, chimes and the hum of the city.</span></div>
      <span class="switch"><input type="checkbox" role="switch" id="set-sound" data-setting="sound"></span>
    </div>
    <div class="setting">
      <div class="setting__text"><label class="setting__label" for="set-cb">Colour-blind colours</label><span class="setting__hint">Red becomes orange, green becomes blue. Every result also has a word.</span></div>
      <span class="switch"><input type="checkbox" role="switch" id="set-cb" data-setting="colorblind"></span>
    </div>
    <div class="setting">
      <div class="setting__text"><label class="setting__label" for="set-scares">Jumpscares</label><span class="setting__hint">Now and then, losing a run gives you a fright. Turn off to never get one.</span></div>
      <span class="switch"><input type="checkbox" role="switch" id="set-scares" data-setting="scares"></span>
    </div>
    <div class="setting">
      <div class="setting__text"><span class="setting__label">Reduced motion</span><span class="setting__hint" data-rm-note></span></div>
    </div>`);

  const streak = dialog('streak', `
    <div class="sheet__head"><h2 id="streak-title">Your driving</h2>${closeBtn}</div>
    <dl class="stat-pair">
      <div><dt>Streak</dt><dd class="num" data-s-streak>0</dd></div>
      <div><dt>Runs played</dt><dd class="num" data-s-runs>0</dd></div>
    </dl>
    <p style="margin-top:16px;color:var(--white-soft)" data-s-best></p>`);

  const dialogs = { howto, settings, streak };

  // On the home page the tour plays in place; elsewhere the link opens it on the home page.
  howto.querySelector('[data-tour-again]').addEventListener('click', (e) => {
    if (!onTour) return;
    e.preventDefault();
    howto.close();
    onTour();
  });

  // "Your city": the map, garage and hall of shame. Any [data-city] button opens it (optionally at a tab).
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-city]');
    if (!b) return;
    const info = safeCall(() => store.plateInfo(), {}) || {};
    const bestIndex = info.escapedOn ? 5 : (DISTRICTS.find((d) => d.id === info.bestDistrictId)?.index ?? -1);
    openCity(store, { questions: QUESTIONS, bestIndex, tab: b.dataset.city || 'map', onCar: (id) => dispatchEvent(new CustomEvent('detour:car', { detail: id })) });
  });

  bar.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = dialogs[btn.dataset.open];
      if (btn.dataset.open === 'settings') syncSettings();
      if (btn.dataset.open === 'streak') syncStreak();
      d.showModal();
    });
  });

  // Mute: a button in the top bar and one in the question screen, for anyone playing in class.
  function syncMute() {
    const on = (safeCall(() => store.getSettings(), {}) || {}).sound !== false;
    document.querySelectorAll('[data-mute]').forEach((b) => {
      b.innerHTML = `${on ? icons.soundOn : icons.soundOff}<span>${on ? 'Sound on' : 'Muted'}</span>`;
      b.setAttribute('aria-pressed', on ? 'false' : 'true');
      b.setAttribute('aria-label', on ? 'Mute sound' : 'Turn sound on');
    });
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-mute]');
    if (!b) return;
    const on = (safeCall(() => store.getSettings(), {}) || {}).sound !== false;
    safeCall(() => store.setSettings({ sound: !on }));
    applySettings({ ...safeCall(() => store.getSettings(), {}), sound: !on });
    syncMute();
    if (!on) sound.press();
  });
  syncMute();

  settings.querySelectorAll('[data-setting]').forEach((input) => {
    input.addEventListener('change', () => {
      const patch = { [input.dataset.setting]: input.checked };
      safeCall(() => store.setSettings(patch));
      applySettings({ ...safeCall(() => store.getSettings(), {}), ...patch });
      syncMute();
    });
  });

  function syncSettings() {
    const s = safeCall(() => store.getSettings(), {}) || {};
    settings.querySelector('[data-setting="sound"]').checked = !!s.sound;
    settings.querySelector('[data-setting="colorblind"]').checked = !!s.colorblind;
    settings.querySelector('[data-setting="scares"]').checked = s.scares !== false;
    settings.querySelector('[data-rm-note]').textContent = prefersReducedMotion()
      ? 'On. Your device asks for less motion, so the city holds still and the camera cuts instead of flying.'
      : 'Detour follows your device setting. Turn on reduce motion in your system settings and the city holds still.';
  }

  function syncStreak() {
    const n = safeCall(() => store.streak(runNumber), 0) || 0;
    const runs = playedRuns(store);
    streak.querySelector('[data-s-streak]').textContent = n;
    streak.querySelector('[data-s-runs]').textContent = runs;
    const best = districtName(safeCall(() => store.bestDistrict(), null), districts);
    streak.querySelector('[data-s-best]').textContent = runs
      ? `Furthest you've driven: ${best || 'Downtown'}.`
      : 'No runs yet. Your first one is waiting.';
  }

  function refresh() {
    const n = safeCall(() => store.streak(runNumber), 0) || 0;
    bar.querySelector('[data-streak]').textContent = n;
  }
  refresh();

  return { bar, refresh, openHowTo: () => howto.showModal() };
}

function dialog(id, inner) {
  const d = document.createElement('dialog');
  d.className = 'sheet';
  d.id = `dlg-${id}`;
  d.setAttribute('aria-labelledby', `${id}-title`);
  d.innerHTML = `<form method="dialog" class="sheet__inner">${inner}</form>`;
  // Keep Tab inside the open sheet (the native modal lets focus escape to the browser).
  d.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...d.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter((x) => !x.disabled && x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // Click on the backdrop closes.
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  document.body.appendChild(d);
  return d;
}

export { esc };
