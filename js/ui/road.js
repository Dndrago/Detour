// Your road: the answers you gave, drawn as the logo's road. The closer an answer was to the top 3, the harder it swerves.
// Going out is a red sign across the end. The picture for sharing has the same road without the words.
import { SITE } from '../site.js';
import { formatOdds } from '../game/odds.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const W = 390, MID = W / 2, WIDE = 28, GAP = 54, TOP = 24;
const SWING = { close: 86, side: 46, alley: 18, secret: 34 };
const OUT = new Set(['banned', 'trapped', 'time', 'missed']);
const DARK = '#14152A', RED = '#D3202F';

/** Every day has a name and a soft colour, Sunday first. */
const DAYS = [['Sunday', '#FF9FC8'], ['Monday', '#FF9A4D'], ['Tuesday', '#FFD95A'], ['Wednesday', '#86E3A0'], ['Thursday', '#7BDDE0'], ['Friday', '#94C8FF'], ['Saturday', '#C6B3FF']];
export function dayOf(runNumber) {
  const [y, m, d] = SITE.launchDate.split('-').map(Number);
  const [name, colour] = DAYS[new Date(Date.UTC(y, m - 1, d + runNumber - 1)).getUTCDay()];
  return { name, colour };
}

const short = (s, most = 17) => { const t = String(s || ''); return t.length > most ? `${t.slice(0, most - 1).trimEnd()}…` : t; };

/** `list` comes from questionsOf(). `words` off leaves out everything that was said. */
function draw(list, { colour, words = true }) {
  let x = MID, y = TOP, side = 1, sign = '', text = '', secret = '';
  let road = `M-30 ${y}H${MID - 44}Q${MID} ${y} ${MID} ${y + 26}`; y += 26;
  list.forEach((q, i) => {
    const out = OUT.has(q.kind); const nx = MID + side * (out ? 0 : SWING[q.kind] || SWING.side); const ny = y + GAP;
    const part = `C${x} ${y + GAP * (i ? 0.52 : 0.4)} ${nx} ${ny - GAP * 0.52} ${nx} ${ny}`;
    if (q.kind === 'secret') secret += `M${x} ${y}${part}`;
    road += part;
    if (out) {
      const says = q.kind === 'time' ? 'Out of time' : !words ? 'Top 3 answer' : q.kind === 'missed' ? 'No match' : `${short(q.said, 14)}${q.rank ? ` #${q.rank}` : ''}`;
      const w = Math.max(96, says.length * 11.4 + 34);
      sign = `<g transform="translate(${nx} ${ny + 8}) rotate(-5)"><rect x="${-w / 2}" y="-21" width="${w}" height="42" rx="14" fill="${RED}"/><text y="7" text-anchor="middle"${words ? '' : ' fill="#fff" font-family="system-ui, sans-serif" font-weight="800" font-size="19"'}>${esc(says)}</text></g>`;
    } else if (words) {
      const left = side > 0; const at = `x="${left ? 14 : W - 14}" text-anchor="${left ? 'start' : 'end'}"`;
      const note = q.kind === 'close' ? 'Just missed the top 3' : q.kind === 'secret' ? `Secret road${q.odds ? `, ${q.real ? '' : 'est. '}${formatOdds(q.odds)}` : ''}` : '';
      text += `<text ${at} y="${ny - (note ? 3 : -6)}">${esc(short(q.said))}</text>${note ? `<text class="yroad__note" ${at} y="${ny + 15}">${note}</text>` : ''}`;
    }
    x = nx; y = ny; side = -side;
  });
  const tall = y + (sign ? 40 : 34);
  if (!sign) road += `V${tall + 40}`;
  const line = (d, c, w, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${more}/>`;
  const dashes = ` stroke-dasharray="${WIDE * 0.5} ${WIDE * 0.36}"`;
  return { tall, svg: line(road, colour, WIDE) + (secret ? line(secret, '#fff', WIDE) : '') + line(road, DARK, WIDE * 0.13, dashes) + sign + text };
}

/** The road for the page. `label` is what a screen reader hears instead. */
export function roadHTML(list, { colour, label }) {
  if (!list.length) return '';
  const r = draw(list, { colour });
  return `<div class="yroad" role="img" aria-label="${esc(label)}"><svg viewBox="0 0 ${W} ${r.tall}" aria-hidden="true">${r.svg}</svg></div>`;
}

const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

/** A picture of the road to send to friends: the day, the score and the road, never the answers. */
export async function roadPicture(list, { colour, title, score }) {
  const S = 1080, H = 1350; const c = document.createElement('canvas'); c.width = S; c.height = H; const g = c.getContext('2d');
  await Promise.all([document.fonts.load('800 100px Rubik')]);
  const r = draw(list, { colour, words: false });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${r.tall}" width="${W * 2}" height="${r.tall * 2}">${r.svg}</svg>`;
  const [logo, road, night] = await Promise.all([load(SITE.logo), load(`data:image/svg+xml,${encodeURIComponent(svg)}`), load('./img/night.webp').catch(() => null)]);
  g.fillStyle = '#0E1024'; g.fillRect(0, 0, S, H);
  if (night) { const k = Math.max(S / night.width, H / night.height); g.drawImage(night, (S - night.width * k) / 2, (H - night.height * k) / 2, night.width * k, night.height * k); g.fillStyle = 'rgba(10, 11, 26, 0.66)'; g.fillRect(0, 0, S, H); }
  g.drawImage(logo, 0, 56, 760, 760 * (logo.height / logo.width));
  const k = Math.min(1.9, 760 / r.tall); const w = W * k, h = r.tall * k;
  g.save(); g.beginPath(); g.rect(0, 0, S, H); g.clip(); g.drawImage(road, S - w - 40, 300, w, h);
  g.restore();
  g.fillStyle = '#fff'; g.textBaseline = 'alphabetic';
  g.font = '800 170px Rubik'; g.fillText(score, 60, H - 120);
  g.fillStyle = colour; g.font = '800 58px Rubik'; g.fillText(title, 64, H - 300);
  return new Promise((ok) => { c.toBlob(ok, 'image/png'); });
}
