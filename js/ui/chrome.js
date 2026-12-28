// Top bar (the logo, Streak, How to play, Settings) and its three dialogs.
import { lightPanels } from './travel.js';
import { icons } from './icons.js';
import { setSoundEnabled, unlockOnFirstGesture, sound } from './sound.js';
import { openCity } from './city.js';
import { CATALOG } from '../data/catalog.js';
import { SITE } from '../site.js';
import { DISTRICTS } from '../game/districts.js';
import { prefersReducedMotion } from './motion.js';
import { historyOf, historyHTML } from './results.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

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
export function mountChrome({ store, districts = [], homeHref = './', runNumber, onIntro = null, onTour = null } = {}) {
  applySettings(safeCall(() => store.getSettings(), {}));
  unlockOnFirstGesture();
  // A chunky press sound on every button (the answer button has its own thunk).
  addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button, a.btn, a.link-btn');
    if (b && !b.disabled && b.id !== 'q-go' && !b.hasAttribute('data-mute')) sound.press();
  }, true);

  const bar = document.createElement('header');
  bar.className = 'topbar';
  const on = document.body.classList; const mode = new URLSearchParams(location.search).has('mode');
  // Never a link to pay from a game or its results.
  const pages = [['/', 'Daily game', on.contains('home') || (on.contains('play') && !mode)], ['/roads', 'Game modes', on.contains('roads') || (on.contains('play') && mode)], ...(on.contains('play') ? [] : [['/supporter', SITE.paidPage, on.contains('page--supporter')]])];
  bar.innerHTML = `
    <a class="wordmark" href="${homeHref}" aria-label="${esc(SITE.name)} home"><img src="${SITE.logo}" alt="" width="${SITE.logoWidth}" height="${SITE.logoHeight}"></a>
    <nav class="topnav" aria-label="Pages">${pages.map(([href, label, here]) => `<a href="${href}"${here ? ' aria-current="page"' : ''}>${label}</a>`).join('')}<i class="topnav__mark" aria-hidden="true"></i></nav>
    <nav class="topbar__nav" aria-label="Game">
      <button class="topbar__btn" type="button" data-open="streak">${icons.streak}<span>Streak <span class="count num" data-streak>0</span></span></button>
      <button class="topbar__btn" type="button" data-open="howto">${icons.help}<span>How to play</span></button>
      <button class="topbar__btn" type="button" data-open="settings">${icons.settings}<span>Settings</span></button>
    </nav>
    <span class="topbar__road" aria-hidden="true"></span>`;
  document.body.prepend(bar);
  wireBar(bar);
  lightPanels();

  const closeBtn = `<button class="sheet__close" type="button" aria-label="Close">${icons.close}</button>`;

  const howto = dialog('howto', `
    <div class="sheet__head"><h2 id="howto-title">How to play</h2>${closeBtn}</div>
    <ul class="rule-lines">
      <li><span class="dot dot--safe" aria-hidden="true"></span><span><strong>Answer the question.</strong> It has to be an answer other people gave.</span></li>
      <li><span class="dot dot--banned" aria-hidden="true"></span><span><strong>Don't say a top 3 answer.</strong> If you do, you're out.</span></li>
      <li><span class="dot dot--dead" aria-hidden="true"></span><span><strong>Not on our list?</strong> Try another answer before the timer runs out.</span></li>
    </ul>
    <ul class="rule-lines rule-lines--more">
      <li><span class="rule-ico rule-ico--star" aria-hidden="true">${icons.star}</span><span><strong>Win stars.</strong> Answers just outside the top 3 earn a star. A few rare answers open a secret road and earn a gold star.</span></li>
      <li><span class="rule-ico" aria-hidden="true">${icons.loop}</span><span><strong>Extra try.</strong> If you lose, you can try the same questions again. It won't change your score.</span></li>
    </ul>
    <p style="margin-top:20px;color:var(--white-soft);font-size:var(--t-sm)">10 questions a day, the same for everyone.</p>
    <div class="howto-again">
      <a class="btn btn--quiet" href="/?tour=1" data-again="tour"><span>Watch the tutorial</span></a>
      <a class="btn btn--quiet" href="/?intro=1" data-again="intro"><span>Watch the intro</span></a>
    </div>`);

  const settings = dialog('settings', `
    <div class="sheet__head"><h2 id="settings-title">Settings</h2>${closeBtn}</div>
    <div class="setting">
      <div class="setting__text"><label class="setting__label" for="set-sound">Sound</label><span class="setting__hint">Clicks, music and effects.</span></div>
      <span class="switch"><input type="checkbox" role="switch" id="set-sound" data-setting="sound"></span>
    </div>
    <div class="setting">
      <div class="setting__text"><label class="setting__label" for="set-cb">Colour-blind mode</label><span class="setting__hint">Red becomes orange and green becomes blue.</span></div>
      <span class="switch"><input type="checkbox" role="switch" id="set-cb" data-setting="colorblind"></span>
    </div>
    <div class="setting">
      <div class="setting__text"><label class="setting__label" for="set-scares">Jumpscares</label><span class="setting__hint">A loud scare sometimes when you lose.</span></div>
      <span class="switch"><input type="checkbox" role="switch" id="set-scares" data-setting="scares"></span>
    </div>
    <div class="setting">
      <div class="setting__text"><span class="setting__label">Reduced motion</span><span class="setting__hint" data-rm-note></span></div>
    </div>`);

  const streak = dialog('streak', `
    <div class="sheet__head"><h2 id="streak-title">Your stats</h2>${closeBtn}</div>
    <div data-s-games></div>
    <button class="btn btn--quiet sheet__more" type="button" data-city><span>Your collection</span></button>`);

  const dialogs = { howto, settings, streak };

  // On the home page these play in place; elsewhere the links open them on the home page.
  howto.querySelectorAll('[data-again]').forEach((a) => a.addEventListener('click', (e) => {
    const play = a.dataset.again === 'tour' ? onTour : onIntro;
    if (!play) return;
    e.preventDefault();
    howto.close();
    play();
  }));

  // "Your collection": the map, cars and badges. Any [data-city] button opens it (optionally at a tab).
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-city]');
    if (!b) return;
    const info = safeCall(() => store.plateInfo(), {}) || {};
    const bestIndex = info.escapedOn ? 5 : (DISTRICTS.find((d) => d.id === info.bestDistrictId)?.index ?? -1);
    openCity(store, { questions: CATALOG, bestIndex, tab: b.dataset.city || 'map', onCar: (id) => dispatchEvent(new CustomEvent('detour:car', { detail: id })) });
  });

  bar.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = dialogs[btn.dataset.open];
      if (btn.dataset.open === 'settings') syncSettings();
      if (btn.dataset.open === 'streak') syncStreak();
      d.showModal();
    });
  });

  // Mute: a button on the question screen, for anyone playing in class, and the switch in Settings.
  function syncMute() {
    const on = (safeCall(() => store.getSettings(), {}) || {}).sound !== false;
    document.querySelectorAll('[data-mute]').forEach((b) => {
      b.innerHTML = `${on ? icons.soundOn : icons.soundOff}<span>${on ? 'Sound on' : 'Sound off'}</span>`;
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
      ? 'On, because of your device settings.'
      : 'Off. You can turn it on in your device settings.';
  }

  function syncStreak() {
    const h = historyOf(safeCall(() => store.getProfile(), null), safeCall(() => store.streak(runNumber), 0) || 0);
    streak.querySelector('[data-s-games]').innerHTML = h ? historyHTML(h, null, { title: '' }) : "<p>You haven't played yet.</p>";
  }

  function refresh() {
    const n = safeCall(() => store.streak(runNumber), 0) || 0;
    bar.querySelector('[data-streak]').textContent = n;
  }
  refresh();

  /** The server's word on today: the game number for the streak, and whether this player is a supporter. */
  function setToday(state) {
    runNumber = state.today;
    safeCall(() => store.setSupporter(state.supporter));
    refresh();
  }

  return { bar, refresh, setToday, openHowTo: () => howto.showModal() };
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
  // The X closes it, and so does a click on the backdrop.
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.sheet__close')) d.close(); });
  document.body.appendChild(d);
  return d;
}

export { esc };

/** The bar's moving parts: the orange mark under the links, the road along its edge, and the links tucking away on phones. */
function wireBar(bar) {
  const mark = bar.querySelector('.topnav__mark'); const links = [...bar.querySelectorAll('.topnav a')];
  const put = (a) => { if (!a) { mark.style.opacity = '0'; return; } mark.style.opacity = ''; mark.style.transform = `translateX(${a.offsetLeft + a.offsetWidth * 0.28}px) scaleX(${a.offsetWidth * 0.44})`; };
  const home = () => put(bar.querySelector('.topnav [aria-current]'));
  links.forEach((a) => { a.addEventListener('pointerenter', () => put(a)); a.addEventListener('focus', () => put(a)); a.addEventListener('blur', home); });
  bar.querySelector('.topnav').addEventListener('pointerleave', home);
  new ResizeObserver(home).observe(bar); document.fonts?.ready.then(home);
  let y = scrollY; let queued = false;
  addEventListener('scroll', () => {
    if (queued) return; queued = true;
    requestAnimationFrame(() => {
      queued = false; const now = scrollY; const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty('--read', max > 40 ? Math.min(1, Math.max(0, now / max)).toFixed(4) : '0');
      if (Math.abs(now - y) > 6) { bar.classList.toggle('is-tucked', now > y && now > 120); y = now; }
    });
  }, { passive: true });
  bar.addEventListener('focusin', () => bar.classList.remove('is-tucked'));
}
