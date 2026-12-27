// Our own keys for phones. The phone's keyboard hides half the road and can't lose letters; these can.
const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11v12H9l-6-6zM12 9.5l5 5M17 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** Phones and tablets without a mouse. Anyone with real keys keeps them. */
export const wantsKeys = () => matchMedia('(hover: none) and (pointer: coarse)').matches;

export function mountKeys({ input, form, reduced }) {
  const el = document.createElement('div'); el.className = 'keys'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Letters');
  const key = (c) => `<button class="key" type="button" tabindex="-1" data-k="${c}" aria-label="${c}"><span>${c}</span></button>`;
  el.innerHTML = ROWS.map((row, i) => `<div class="keys__row">${i === 2 ? '<i></i>' : ''}${[...row].map(key).join('')}${i === 2 ? `<button class="key key--back" type="button" tabindex="-1" data-k="back" aria-label="Delete"><span>${BACK}</span></button>` : ''}</div>`).join('')
    + '<div class="keys__row"><button class="key key--space" type="button" tabindex="-1" data-k=" " aria-label="Space"><span>Space</span></button><button class="key key--go" type="button" tabindex="-1" data-k="go"><span>Go</span></button></div>';
  input.setAttribute('inputmode', 'none');
  const find = (l) => el.querySelector(`[data-k="${l}"]`);

  function press(k) {
    if (k === 'go') { form.requestSubmit(); return; }
    const at = input.selectionStart ?? input.value.length; const to = input.selectionEnd ?? at;
    if (k === 'back') { if (to === 0) return; input.setRangeText('', to > at ? at : at - 1, to, 'end'); }
    else { if (input.value.length - (to - at) >= input.maxLength) return; input.setRangeText(k.toLowerCase(), at, to, 'end'); }
    input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: k === 'back' ? 'deleteContentBackward' : 'insertText', data: k === 'back' ? null : k.toLowerCase() }));
  }

  // Letters land on the way down, so fast thumbs never lose one. Holding delete keeps deleting.
  let hold = 0;
  const release = () => { clearTimeout(hold); el.querySelectorAll('.is-down').forEach((b) => b.classList.remove('is-down')); };
  el.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.key'); if (!b) return;
    e.preventDefault(); el.querySelectorAll('.is-down').forEach((o) => o.classList.remove('is-down')); b.classList.add('is-down');
    if (document.activeElement !== input) input.focus({ preventScroll: true });
    clearTimeout(hold); press(b.dataset.k);
    if (b.dataset.k === 'back') { const again = () => { press('back'); hold = setTimeout(again, 70); }; hold = setTimeout(again, 420); }
  });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, release);
  el.addEventListener('mousedown', (e) => e.preventDefault());
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  el.addEventListener('click', (e) => { const b = e.target.closest('.key'); if (b && e.detail === 0 && !e.pointerType) press(b.dataset.k); }); // screen readers

  return {
    el,
    /** Sets which letters are missing, without a fuss. */
    gone(letters) { el.querySelectorAll('.key').forEach((b) => { const g = letters.includes(b.dataset.k) && b.dataset.k !== ' '; b.classList.toggle('is-gone', g); if (b.dataset.k.length === 1) b.setAttribute('aria-label', g ? `${b.dataset.k}, gone` : b.dataset.k === ' ' ? 'Space' : b.dataset.k); }); },
    /** The key itself is blown off the board. */
    burst(l) {
      const b = find(l); if (!b) return;
      if (!reduced && b.animate) {
        const r = b.getBoundingClientRect(); const cap = b.cloneNode(true); cap.className = 'key key--cap'; cap.setAttribute('aria-hidden', 'true');
        Object.assign(cap.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
        document.body.appendChild(cap);
        const side = r.left > innerWidth / 2 ? -1 : 1; const dx = side * (40 + Math.random() * 70);
        cap.animate([
          { transform: 'none', easing: 'cubic-bezier(.1,.7,.4,1)' },
          { transform: `translate(${dx * 0.6}px, -${innerHeight * 0.34}px) rotate(${side * 200}deg) scale(1.9)`, offset: 0.42, easing: 'cubic-bezier(.6,0,.9,.5)' },
          { transform: `translate(${dx * 1.5}px, ${innerHeight * 0.4}px) rotate(${side * 520}deg) scale(1.3)` },
        ], { duration: 1150 }).finished.finally(() => cap.remove());
        el.animate([{ transform: 'none' }, { transform: 'translate(-5px,6px) rotate(-.6deg)' }, { transform: 'translate(4px,-3px) rotate(.4deg)' }, { transform: 'none' }], { duration: 280 });
      }
      b.classList.add('is-gone', 'is-hot'); b.setAttribute('aria-label', `${l}, gone`); setTimeout(() => b.classList.remove('is-hot'), 1500);
    },
    /** They pressed a hole. */
    hit(letters) { for (const l of letters) { const b = find(l); if (!b) continue; b.classList.remove('is-hit'); void b.offsetWidth; b.classList.add('is-hit'); } },
  };
}
