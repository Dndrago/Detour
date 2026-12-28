// The licence plate on screen, and the sheet where a player picks their plate name.
import { SITE } from '../site.js';
import { validateUsername, NAME_MIN, NAME_MAX } from '../game/plate.js';

/** Supporters have a heart where everyone else has the game's letter. */
const HEART = '<svg viewBox="0 0 24 24"><path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 9 2.2C21 15 12 20.5 12 20.5z" fill="currentColor"/></svg>';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** The plate itself. `plate` comes from plateFor(). */
export function plateHTML(plate, { big = false } = {}) {
  const name = plate.name || 'YOUR NAME';
  const foot = plate.gold ? `All 10 on ${esc(plate.date)}` : esc(plate.label);
  return `<div class="plate plate--${esc(plate.tier)}${big ? ' plate--big' : ''}${plate.name ? '' : ' is-blank'}${plate.supporter ? ' is-supporter' : ''}" role="img" aria-label="Number plate: ${esc(plate.name || 'no name yet')}, ${foot}${plate.supporter ? ', supporter' : ''}">
    <span class="plate__band" aria-hidden="true"><span class="plate__band-mark">${plate.supporter ? HEART : esc(SITE.mark)}</span></span>
    <span class="plate__body" aria-hidden="true">
      <span class="plate__name">${esc(name)}</span>
      <span class="plate__foot">${foot}</span>
    </span>
    ${plate.gold ? '<span class="plate__shine" aria-hidden="true"></span>' : ''}
  </div>`;
}

/**
 * The plate name sheet. Resolves with the saved name, or null if the player skipped.
 * store: needs setUsername / markUsernameAsked. current: the name it starts with.
 */
export function openNameSheet(store, { current = '', first = false } = {}) {
  return new Promise((resolve) => {
    const d = document.createElement('dialog');
    d.className = 'sheet name-sheet';
    d.setAttribute('aria-labelledby', 'name-title');
    d.innerHTML = `<form class="sheet__inner" novalidate>
      <h2 id="name-title">${first ? 'Pick a name' : 'Change your name'}</h2>
      <p class="name-sheet__line">It goes on your number plate. The plate changes colour as your best score goes up.</p>
      <label class="name-sheet__label" for="name-input">Name</label>
      <input class="name-sheet__input" id="name-input" type="text" maxlength="${NAME_MAX}" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" value="${esc(current)}" aria-describedby="name-rules name-msg">
      <p class="name-sheet__rules" id="name-rules">${NAME_MIN} to ${NAME_MAX} characters: letters, numbers or underscores (_). Needs at least one number. Don't use your real name.</p>
      <p class="name-sheet__msg" id="name-msg" aria-live="polite"></p>
      <div class="name-sheet__acts">
        <button class="btn btn--block" type="submit"><span>Save</span></button>
        <button class="link-btn" type="button" data-skip>${first ? 'Not now' : 'Cancel'}</button>
      </div>
    </form>`;
    document.body.appendChild(d);
    const input = d.querySelector('input');
    const msg = d.querySelector('#name-msg');
    const save = d.querySelector('button[type=submit]');
    let done = false;
    const finish = (name) => {
      if (done) return;
      done = true;
      if (name === null && first) { try { store.markUsernameAsked(); } catch { /* ignore */ } }
      if (d.open) d.close();
      d.remove();
      resolve(name);
    };
    const check = () => {
      const v = validateUsername(input.value);
      msg.textContent = input.value.trim() && !v.ok ? v.reason : '';
      msg.classList.toggle('is-bad', !!msg.textContent);
      save.disabled = !v.ok;
      return v;
    };
    input.addEventListener('input', check);
    d.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = check();
      if (!v.ok) { msg.textContent = v.reason; return; }
      let r = v;
      try { r = store.setUsername(v.name); } catch { /* storage may be off: still show it this time */ }
      finish(r.ok ? r.name : v.name);
    });
    d.querySelector('[data-skip]').addEventListener('click', () => finish(null));
    d.addEventListener('cancel', (e) => { e.preventDefault(); finish(null); });
    d.showModal();
    check();
    setTimeout(() => input.focus(), 50);
  });
}
