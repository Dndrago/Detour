// What typing looks like: each letter drops into the box a little crooked. In some modes the logo's eyes sit on
// the box and follow the letters. The eyes only know where the letters are, never whether the answer is any good.
const TILT = [-4, 3, -3, 5, -5, 4, -2, 3];

export function mountTyping({ input, well, eyes = false, reduced = false }) {
  const word = document.createElement('span');
  word.className = 'letters'; word.setAttribute('aria-hidden', 'true');
  well.append(word); well.classList.add('has-letters');
  let face = null;
  if (eyes) {
    face = document.createElement('span');
    face.className = 'eyes'; face.setAttribute('aria-hidden', 'true'); face.innerHTML = '<i></i><i></i>';
    well.before(face); well.closest('.q').classList.add('has-eyes');
  }

  let shown = '';
  function draw() {
    const text = input.value;
    let same = 0; while (same < text.length && text[same] === shown[same]) same += 1;
    while (word.childElementCount > same) word.lastElementChild.remove();
    for (let i = same; i < text.length; i++) {
      const l = document.createElement('span');
      l.textContent = text[i]; l.style.setProperty('--r', `${TILT[i % TILT.length]}deg`);
      word.append(l);
    }
    shown = text;
    well.style.setProperty('--size', text.length > 22 ? '1.05rem' : text.length > 13 ? '1.35rem' : '1.8rem');
    follow();
  }
  function follow() {
    word.style.transform = input.scrollLeft ? `translateX(${-input.scrollLeft}px)` : '';
    if (!face) return;
    const box = well.getBoundingClientRect(); const last = word.lastElementChild?.getBoundingClientRect();
    const at = last ? (last.right - box.left - box.width / 2) / (box.width / 2) : -0.6; // nothing typed: a sideways look, like the logo
    face.style.setProperty('--x', `${Math.max(-1, Math.min(1, at * 1.6)) * 11}px`);
    face.style.setProperty('--y', shown ? '9px' : '3px');
  }
  // The game empties the box by setting its value, which sends no event.
  const { get, set } = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  Object.defineProperty(input, 'value', { configurable: true, get() { return get.call(this); }, set(v) { set.call(this, v); draw(); } });
  input.addEventListener('input', draw);
  input.addEventListener('scroll', follow);
  addEventListener('resize', follow);
  draw();

  if (face && !reduced) {
    const blink = () => { face.classList.add('is-shut'); setTimeout(() => face.classList.remove('is-shut'), 130); setTimeout(blink, 2600 + Math.random() * 3800); };
    setTimeout(blink, 2200);
  }
}
