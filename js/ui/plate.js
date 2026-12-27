// The licence plate on screen, and the sheet where a player picks their plate name.
import { SITE } from '../site.js';
import { validateUsername, NAME_MIN, NAME_MAX } from '../game/plate.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** The plate itself. `plate` comes from plateFor(). */
export function plateHTML(plate, { big = false } = {}) {
  const name = plate.name || 'YOUR NAME';
  const foot = plate.gold ? `Escaped ${esc(plate.date)}` : esc(plate.label);
  return `<div class="plate plate--${esc(plate.tier)}${big ? ' plate--big' : ''}${plate.name ? '' : ' is-blank'}" role="img" aria-label="Licence plate: ${esc(plate.name || 'no name yet')}, ${foot}">
    <span class="plate__band" aria-hidden="true"><span class="plate__band-mark">${esc(SITE.mark)}</span></span>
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
      <h2 id="name-title">${first ? 'Pick your plate name' : 'Change your plate name'}</h2>
      <p class="name-sheet__line">Your name goes on your licence plate. It changes colour the further you get. Leave the city and it turns gold.</p>
      <label class="name-sheet__label" for="name-input">Plate name</label>
      <input class="name-sheet__input" id="name-input" type="text" maxlength="${NAME_MAX}" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" value="${esc(current)}" aria-describedby="name-rules name-msg">
      <p class="name-sheet__rules" id="name-rules">${NAME_MIN} to ${NAME_MAX} characters: letters, numbers or underscores (_). Needs at least one number. Don't use your real name.</p>
      <p class="name-sheet__msg" id="name-msg" aria-live="polite"></p>
      <div class="name-sheet__acts">
        <button class="btn btn--block" type="submit"><span>Save plate</span></button>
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
