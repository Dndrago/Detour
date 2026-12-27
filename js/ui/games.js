// The six game modes on the question screen. The screen itself stays the same in all of them;
// each mode adds one thing to it (in #q-extra) and says what happens around an answer.
// play.js owns the run, the clock and the server; a mode only gets what's in `ctx`.
import { chooseRoad, setTrap } from '../net.js';
import { SITE } from '../site.js';
import { icons, sized } from './icons.js';
import { esc, safeCall } from './chrome.js';
import { jumpscare } from './reveal.js';
import { sound, scareQuiet, scareHit } from './sound.js';

const KEY = 'detour:games';
/** Bests per mode, and the last answer that got you caught (the sat nav brings it up). */
export const memory = {
  read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
  write(patch) { try { localStorage.setItem(KEY, JSON.stringify({ ...this.read(), ...patch })); } catch { /* private window */ } },
  best(id) { const n = this.read().best?.[id]; return Number.isFinite(n) ? n : 0; },
  saveBest(id, n) { const { best = {} } = this.read(); if (n > (best[id] || 0)) this.write({ best: { ...best, [id]: n } }); },
};

const low = (w) => String(w).toLowerCase();
const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const starred = (n) => `<span class="pot num">${n}${sized(icons.star, 22)}</span>`;
const pickOne = (list) => list[Math.floor(Math.random() * list.length)];
const truck = '<span class="sc-truck"><i></i><i></i><b></b></span>';

/** Four or six words to tap. */
const tiles = (words) => `<div class="tiles tiles--${words.length}">${words.map((w, i) => `<button class="tile" type="button" data-i="${i}"><span>${esc(w)}</span></button>`).join('')}</div>`;

/** A cover between two people sharing a phone. Resolves when the button is pressed. */
function handOver(ctx, title, line, button) {
  ctx.setPrompt(title);
  ctx.slot.innerHTML = `<p class="hand__line">${line}</p><button class="btn btn--block" type="button"><span>${button}</span></button>`;
  const btn = ctx.slot.querySelector('.btn');
  btn.focus({ preventScroll: true });
  ctx.announce(`${title} ${line}`);
  return new Promise((resolve) => btn.addEventListener('click', resolve, { once: true }));
}

/** Same Road with two cars: the board ahead says who has the phone, and the signs are the words. */
async function sideBySide(ctx, q, run) {
  const drive = ctx.drive(); const { act } = drive; const { slot } = ctx; const { prompt, words } = q;
  const pass = async (title, line, button, next) => {
    ctx.lockInput(false); const pressed = handOver(ctx, title, line, button); const shown = act.tell(title, next);
    await pressed; sound.press(); slot.innerHTML = ''; await shown;
  };
  const pick = async (i, who) => {
    slot.innerHTML = `<p class="hand__who">${who} picks. No peeking.</p>`; ctx.setPrompt(prompt);
    ctx.announce(`${who} picks. ${prompt}. ${words.join(', ')}.`); act.pick(i, prompt, words);
    const k = await new Promise((resolve) => drive.tapSigns(words, resolve, 'Words'));
    drive.tapSigns(null); slot.innerHTML = ''; await act.picked(k); return words[k];
  };
  await pass(run.index === 0 ? 'Player one goes first.' : 'Next road.', 'Player two, look away.', "I'm player one", 0);
  const a = await pick(0, 'Player one');
  await pass('Pass the phone.', 'Player one, not a word.', "I'm player two", 1);
  const b = await pick(1, 'Player two');
  await pass('Both look.', 'Put the phone where you can both see it.', 'Show us', -1);
  ctx.lockInput(true);
  const res = await ctx.send({ input: a, second: b, index: run.index });
  if (!res) return;
  const over = res.run.status !== 'playing';
  const say = res.result === 'safe' ? pickOne(['Same road.', "Get out of each other's heads.", 'Same brain.']) : res.result === 'both' ? 'Same road. Wrong road.' : 'You both crash.';
  await act.reveal({ a, b, res, say, over }, () => { if (res.result === 'safe') sound.star(res.run.safeCount); ctx.announce(`Player one: ${a}. Player two: ${b}. ${say}`); ctx.hud(); });
  if (over && res.result === 'safe') await act.home();
  ctx.moveOn();
}

const MAKE = {
  /* ---------- Take the Exit ---------- */
  exit: (ctx) => {
    let stop = null; // clears the listeners of the road on screen
    let commit = null;
    /** On the road: pull into a lane, then put your foot down. */
    function road(q, run) {
      const drive = ctx.drive(); const { act } = drive; const { slot } = ctx; let gone = false; const off = new AbortController();
      slot.innerHTML = '<button class="btn btn--block floor" type="button" disabled><span>Tap a sign</span></button>'; const go = slot.querySelector('.floor');
      act.question(q.prompt, q.words);
      const steer = (i) => { if (gone) return; if (act.chosen === i) { commit(); return; } act.steer(i); go.disabled = false; go.querySelector('span').textContent = 'Go'; ctx.announce(q.words[i]); };
      drive.tapSigns(q.words, steer);
      commit = async () => {
        if (gone || act.chosen < 0) return; gone = true; stop(); go.disabled = true; ctx.lockInput(true); const word = q.words[act.chosen];
        const sent = ctx.send({ input: word, index: run.index });
        await act.commit(sent, (res) => {
          if (res.result === 'banned') { const { lost } = res.run.game; ctx.announce(`Gone. ${res.answer} is the number ${res.rank} answer.${lost ? ` You lost ${count(lost, 'star')}.` : ''}`); } else { ctx.announce(`Safe. You have ${count(res.run.game.pot, 'star')}.`); }
        });
        const res = await sent; if (!res) return;
        if (res.result === 'banned') { ctx.finish(); return; }
        if (res.run.status !== 'playing') await act.home();
        ctx.moveOn();
      };
      go.addEventListener('click', () => commit());
      // Arrow keys and swipes move you across; up or Enter is the pedal.
      const shift = (d) => { const at = act.chosen; const to = at < 0 ? (d < 0 ? 1 : 2) : at + d; if (to >= 0 && to < 4 && to !== at) steer(to); };
      addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') shift(-1); else if (e.key === 'ArrowRight') shift(1); else if (e.key === 'ArrowUp') commit(); }, { signal: off.signal });
      let x0 = null; const screen = document.getElementById('screen-question'); screen.addEventListener('pointerdown', (e) => { x0 = e.clientX; }, { signal: off.signal });
      addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 45) shift(e.clientX > x0 ? 1 : -1); x0 = null; }, { signal: off.signal });
      stop = () => { off.abort(); drive.tapSigns(null); stop = null; };
    }
    async function junction(run) {
      const drive = ctx.drive(); const { act } = drive; const { slot } = ctx; const { pot, next, bad } = run.game; let done = false; slot.innerHTML = '';
      ctx.announce(`Take the exit and keep ${count(pot, 'star')}, or drive on. ${bad} of the next 4 roads are bad.`);
      await act.offer(run.game, pot - run.safeCount);
      drive.tapSigns([`Take the exit. Keep ${count(pot, 'star')}.`, `Drive on. ${bad} of 4 roads are bad. ${count(next, 'more star')} if you make it.`], async (i) => {
        if (done) return; done = true; drive.tapSigns(null); sound.press(); let data;
        try { data = await chooseRoad(run.id, { leave: i === 0, index: run.index }); } catch (e) { ctx.trouble(e); return; }
        ctx.lockInput(true);
        if (i) { await act.on(); ctx.moveOn(); return; }
        ctx.setRun(data.run); await act.leave(); ctx.finish();
      });
    }
    return {
    title: 'Take the Exit',
    line: 'Four roads, and only some are safe. Leave with your stars, or drive on and risk them all.',
    tapped: true,
    /** If you're already in a lane when the fuel's nearly gone, you go. In no lane at all, you meet the divider. */
    tick(left) { if (stop && left < 500) commit(); },
    startNote: (state, best) => (state.tank ? (best ? `Your best: out with ${best} stars` : 'Ten roads, each deadlier than the last.') : 'One free go a day.'),
    count: (run) => `Road ${Math.min(run.index + 1, 10)} of 10`,
    stars: (run) => run.game.pot,
    question(q, run) {
      const { slot } = ctx;
      if (ctx.drive()) { road(q, run); return; }
      slot.innerHTML = tiles(q.words);
      slot.querySelectorAll('.tile').forEach((t) => t.addEventListener('click', async () => {
        const word = q.words[Number(t.dataset.i)];
        slot.querySelectorAll('.tile').forEach((x) => { x.disabled = true; x.classList.toggle('is-out', x !== t); });
        t.classList.add('is-picked');
        const suspense = (async () => { for (const last of [false, false, true]) { sound.thud(last); await ctx.wait(ctx.reduced ? 100 : last ? 620 : 380); } })();
        const res = await ctx.send({ input: word, index: run.index });
        if (!res) return;
        await suspense;
        slot.querySelectorAll('.tile').forEach((x, i) => { x.classList.remove('is-out'); x.classList.add(res.bad.includes(q.words[i]) ? 'is-bad' : 'is-good'); });
        if (res.result === 'banned') {
          const { lost } = res.run.game;
          ctx.renderStars(0, 0);
          ctx.gridlock();
          ctx.announce(`Gone. ${res.answer} is the number ${res.rank} answer.${lost ? ` You lost ${count(lost, 'star')}.` : ''}`);
          await ctx.wait(ctx.reduced ? 200 : 700);
          const gone = document.createElement('div');
          gone.className = 'gone';
          gone.innerHTML = `<p class="gone__word">Gone.</p>${lost ? `<p class="gone__lost">${starred(lost)}</p>` : ''}`;
          document.body.appendChild(gone);
          await ctx.wait(2300);
          gone.remove();
          ctx.finish();
          return;
        }
        sound.star(res.run.safeCount);
        ctx.renderStars(res.run.game.pot, 0, { bump: 'star' });
        ctx.announce(`Safe. You have ${count(res.run.game.pot, 'star')}.`);
        ctx.W((w) => w.takeSideStreet('close'));
        await ctx.wait(ctx.reduced ? 500 : 1100);
        ctx.moveOn();
      }));
      slot.querySelector('.tile').focus({ preventScroll: true });
    },
    /** The choice the whole mode is about. No clock: let them sweat, and let the room shout. */
    offer(run) {
      const { slot } = ctx;
      const { pot, next, bad } = run.game;
      ctx.setPrompt('Take the exit?');
      if (ctx.drive()) { junction(run); return; }
      slot.innerHTML = `<button class="exitsign" type="button" data-leave="1"><span class="exitsign__go">Take the exit</span><span class="exitsign__keep">Keep ${starred(pot)}</span></button>
        <button class="driveon" type="button"><span class="driveon__go">Drive on</span><span class="driveon__risk">${bad} of the next 4 roads ${bad === 1 ? 'is' : 'are'} bad. ${count(next, 'more star')} if you make it.</span></button>`;
      ctx.announce(`Take the exit and keep ${count(pot, 'star')}, or drive on. ${bad} of the next 4 roads are bad.`);
      const choose = async (leave) => {
        slot.querySelectorAll('button').forEach((b) => { b.disabled = true; });
        let data;
        try { data = await chooseRoad(run.id, { leave, index: run.index }); } catch (e) { ctx.trouble(e); return; }
        if (!leave) { ctx.moveOn(); return; }
        ctx.setRun(data.run);
        slot.querySelector('.exitsign').classList.add('is-taken');
        sound.secret();
        ctx.W((w) => w.takeSideStreet('secret'));
        await ctx.wait(ctx.reduced ? 600 : 1500);
        ctx.finish();
      };
      slot.querySelector('.exitsign').addEventListener('click', () => choose(true), { once: true });
      slot.querySelector('.driveon').addEventListener('click', () => choose(false), { once: true });
      slot.querySelector('.exitsign').focus({ preventScroll: true });
    },
    score: (run) => run.game.pot,
    results(run) {
      const { pot, lost } = run.game;
      const best = memory.best('exit');
      const title = run.status === 'cleared' ? 'All ten roads. Nobody does that.' : run.status === 'banked' ? `You got out with ${count(pot, 'star')}.` : lost ? `You had ${count(lost, 'star')}. Gone.` : 'Gone on the first road.';
      return { title, line: best ? `Your best: out with ${count(best, 'star')}` : 'Nothing kept yet.', share: run.status === 'banked' || run.status === 'cleared' ? `🟦 Got out with ${pot}★` : `🟥 Had ${lost}★. Lost the lot.` };
    },
  };
  },

  /* ---------- Lying Sat Nav ---------- */
  satnav: (ctx) => {
    let says = '';
    let trusted = 0;
    const nav = (cls, line, button = '') => { ctx.slot.innerHTML = `<div class="nav ${cls}"><span class="nav__arrow" aria-hidden="true"></span><p class="nav__say">${line}</p>${button}</div>`; };
    return {
      title: 'Lying Sat Nav',
      line: 'It tells you what to say, and it knows the city. But once a run, it lies.',
      place: 'top',
      startNote: (state, best) => (best ? `Your best: ${best} of 10 safe` : 'Ten questions. A star each time you trust it and live.'),
      stars: (run) => run.stars + run.game.trusted,
      question(q, run) {
        says = q.says;
        const w = esc(low(says));
        const last = memory.read().last;
        const name = safeCall(() => ctx.store.getUsername(), null);
        const lines = [`Say ${w}.`, `${esc(says)}. Trust me.`, `Easy. ${esc(says)}.`, `${esc(says)}. Obviously.`, `I'd say ${w}.`];
        trusted = run.game.trusted;
        if (ctx.drive()) {
          const plain = [`Say ${says}.`, `${says}. Trust me.`, `Easy. ${says}.`, `${says}. Obviously.`, `I'd say ${says}.`][run.index % 5];
          ctx.el.input.placeholder = 'Or type your own';
          ctx.drive().act.question(q.prompt, run.index === 0 && last ? `You said ${low(last)} last time. Say ${says}.` : plain, says);
          ctx.drive().tapSigns([`Say ${says}`], () => ctx.submit(says));
          ctx.announce(`The sat nav says: ${says}.`);
          return;
        }
        const line = run.index === 0 && last ? `You said ${esc(low(last))} last time${name ? `, ${esc(name)}` : ''}. Bold. Say ${w}.` : lines[run.index % lines.length];
        nav('', line, `<button class="btn btn--small nav__go" type="button"><span>Say it</span></button>`);
        ctx.slot.querySelector('.nav__go').addEventListener('click', () => ctx.submit(says), { once: true });
        ctx.announce(`The sat nav says: ${says}.`);
      },
      /** On the road: whether you did as it said, and what it has to say about it. */
      fate(res, run) {
        const followed = res.result === 'banned' ? !!run.game.lied?.fell : run.game.trusted > trusted;
        if (res.result === 'banned') ctx.announce(followed ? 'I lied.' : "That one's on you.");
        return { followed, lines: { good: followed ? pickOne(['Told you.', 'See? Easy.', 'You can trust me.']) : pickOne(['Rude.', 'Fine. Ignore me.', 'I had a perfectly good answer.']), bad: followed ? 'I lied.' : "That one's on you." } };
      },
      pressed() { const b = ctx.slot.querySelector('.nav__go'); if (b) b.disabled = true; },
      released() { const b = ctx.slot.querySelector('.nav__go'); if (b) { b.disabled = false; b.onclick = () => ctx.submit(says); } },
      async safe(res, run) {
        const followed = run.game.trusted > trusted;
        nav(followed ? 'is-right' : '', followed ? pickOne(['Told you.', 'See? Easy.', 'You can trust me.']) : pickOne(['Rude.', 'Fine. Ignore me.', 'I had a perfectly good answer.']));
        if (followed) ctx.renderStars(run.stars + run.game.trusted, run.goldStars, { bump: 'star' });
        await ctx.wait(ctx.reduced ? 500 : 800);
      },
      banned(res, run) {
        const fell = !!run.game.lied?.fell;
        nav(fell ? 'is-lie' : '', fell ? 'I lied.' : "That one's on you.");
        if (fell) ctx.announce('The sat nav lied.');
        return fell ? ctx.wait(900) : null;
      },
      score: (run) => run.safeCount,
      results(run) {
        const { lied, trusted: t } = run.game;
        const title = run.status === 'escaped' ? 'You beat the sat nav.' : lied?.fell ? 'It lied. You believed it.' : run.status === 'outoffuel' ? 'Out of fuel. It did try to help.' : lied ? 'It lied, you spotted it, and you still crashed.' : "It hadn't even lied yet.";
        const lie = lied && !lied.fell && lied.word ? `Its lie was on question ${lied.question}: ${esc(low(lied.word))}. You didn't fall for it.` : `You trusted it ${count(t, 'time')}.`;
        return { title, line: `${run.safeCount} of 10 safe. ${lie}`, share: `${'🟩'.repeat(run.safeCount)}${run.status === 'escaped' ? '🌅 Beat the Lying Sat Nav' : lied?.fell ? '🟥 The sat nav lied to me' : '🟥 Lying Sat Nav'}` };
      },
    };
  },

  /* ---------- Same Road ---------- */
  same: (ctx) => ({
    title: 'Same Road',
    line: 'Two of you, one phone. Secretly pick the same safe word. Match and you both drive on. Miss and you both crash.',
    tapped: true,
    startNote: (state, best) => (best ? `Your best together: ${best}` : 'Three crashes and the road ends. No talking.'),
    count: (run) => `Matched <strong class="num">${run.safeCount}</strong><span class="q__best">Crashes: <span class="num">${run.game.crashes}</span> of 3</span>`,
    stars: () => 0,
    async question(q, run) {
      const { slot } = ctx;
      const { prompt } = q;
      if (ctx.drive()) { await sideBySide(ctx, q, run); return; }
      const pick = (who) => new Promise((resolve) => {
        ctx.setPrompt(prompt);
        slot.innerHTML = `<p class="hand__who">${who} picks. No peeking.</p>${tiles(q.words)}`;
        slot.querySelectorAll('.tile').forEach((t) => t.addEventListener('click', () => resolve(q.words[Number(t.dataset.i)]), { once: true }));
        ctx.announce(`${who} picks. ${prompt}. ${q.words.join(', ')}.`);
      });
      if (run.index === 0) await handOver(ctx, 'Player one goes first.', 'Player two, look away.', "I'm player one");
      const a = await pick('Player one');
      await handOver(ctx, 'Pass the phone.', 'Player one, not a word.', "I'm player two");
      const b = await pick('Player two');
      await handOver(ctx, 'Both look.', 'Ready?', 'Show us');
      const res = await ctx.send({ input: a, second: b, index: run.index });
      if (!res) return;
      ctx.setPrompt(prompt);
      const card = (who, w) => `<div class="mate" style="--n:${Math.max(6, ...w.split(/[ -]/).map((x) => x.length))}"><span class="mate__who">${who}</span><strong class="mate__word">${esc(w)}</strong>${res.bad.includes(w) ? '<span class="mate__bad">Top three</span>' : ''}</div>`;
      slot.innerHTML = `<div class="mates">${card('Player one', a)}${card('Player two', b)}</div><p class="mates__say"></p>`;
      const mates = slot.querySelector('.mates');
      const cards = [...slot.querySelectorAll('.mate')];
      sound.thud(); cards[0].classList.add('is-up');
      await ctx.wait(ctx.reduced ? 200 : 900);
      sound.thud(true); cards[1].classList.add('is-up');
      await ctx.wait(ctx.reduced ? 200 : 650);
      const say = slot.querySelector('.mates__say');
      if (res.result === 'safe') {
        mates.classList.add('is-match');
        say.textContent = pickOne(['Same road.', 'Get out of each other\'s heads.', 'Same brain.']);
        sound.star(res.run.safeCount);
        ctx.W((w) => w.takeSideStreet('close'));
      } else {
        mates.classList.add('is-crash');
        say.textContent = res.result === 'both' ? 'Same road. Wrong road.' : 'You both crash.';
        if (res.run.status === 'playing') { ctx.crash(); } else ctx.gridlock();
      }
      ctx.announce(`Player one: ${a}. Player two: ${b}. ${say.textContent}`);
      ctx.hud();
      await ctx.wait(ctx.reduced ? 1400 : 2400);
      if (res.run.status === 'playing') await handOver(ctx, 'Next road.', 'Player two, look away.', "I'm player one");
      ctx.moveOn();
    },
    score: (run) => run.safeCount,
    results: (run) => ({
      title: run.safeCount ? `${count(run.safeCount, 'road')} together.` : 'Do you two even know each other?',
      line: run.safeCount >= 8 ? 'Suspiciously good. Were you talking?' : `Best so far: ${memory.best('same')}`,
      share: `👯 ${count(run.safeCount, 'road')} together before the crash`,
      again: 'Drive again together',
    }),
  }),

  /* ---------- Don't Look Back ---------- */
  mirror: (ctx) => {
    let shown = null;
    return {
      title: "Don't Look Back",
      line: 'The truck is already behind you. Answer fast to pull away. A crash lets it catch up.',
      place: 'top',
      body: 'is-hunted',
      startNote: (state, best) => {
        const off = safeCall(() => ctx.store.getSettings().scares, true) === false;
        return `${best ? `You've survived ${count(best, 'question')}. ` : ''}${off ? 'Jumpscares are off in Settings.' : 'Loud jumpscare every time it catches you.'}`;
      },
      count: (run) => `Survived <strong class="num">${run.safeCount}</strong>`,
      full: (q) => q.full,
      question(q) {
        if (ctx.drive()) { ctx.drive().act.question(q.prompt); return; }
        if (!shown) { ctx.slot.innerHTML = `<div class="mir"><div class="mir__glass"><span class="mir__road"></span>${truck}</div></div>`; shown = ctx.slot.querySelector('.sc-truck'); }
      },
      /** The truck's size is the clock. Close to the end it shakes. */
      tick(left, total) {
        if (ctx.drive()) { ctx.drive().act.tick(left, total); return; }
        if (!shown) return;
        const near = 1 - Math.min(1, left / total);
        shown.style.transform = `scale(${(0.1 + 1.55 * near ** 2.2).toFixed(3)})`;
        shown.parentElement.classList.toggle('is-near', left < 5000);
      },
      crashCost: 1500,
      ending: async (run) => {
        if (run.status === 'cleared' || ctx.drive()) return;
        if (ctx.scares()) await jumpscare({ quiet: scareQuiet, hit: scareHit, word: "Shouldn't have stopped." });
      },
      score: (run) => run.safeCount,
      results: (run) => ({
        title: run.status === 'cleared' ? 'You lost it. How?' : run.safeCount ? `It caught you after ${count(run.safeCount, 'question')}.` : 'It caught you straight away.',
        line: `Longest you've lasted: ${memory.best('mirror')}`,
        share: `🚚 Survived ${count(run.safeCount, 'question')} before it caught me`,
      }),
    };
  },

  /* ---------- Set the Trap ---------- */
  trap: (ctx) => {
    let setting = null; // the run while the trapper is typing
    async function lay(value, as) {
      let res;
      ctx.lockInput(true);
      try { res = await setTrap(setting.id, { input: value, index: setting.index, ...(as ? { as } : {}) }); } catch (e) { ctx.trouble(e); return; }
      ctx.lockInput(false);
      const { feedback, input } = ctx.el;
      if (res.result === 'set') {
        input.value = '';
        feedback.innerHTML = '';
        setting = null;
        ctx.typing(false);
        if (ctx.drive()) { ctx.slot.innerHTML = ''; await ctx.drive().act.armed(res.answer); } else sound.thud(true);
        await handOver(ctx, 'Trap set.', "Hand the phone to the driver. Don't smile.", "I'm the driver");
        ctx.slot.innerHTML = '';
        ctx.moveOn();
        return;
      }
      if (res.result === 'unclear') {
        feedback.innerHTML = `<div class="dym"><p class="dym__q">Did you mean${res.candidates.length > 1 ? ' one of these' : ''}?</p><div class="dym__opts">${res.candidates.map((c, i) => `<button class="btn dym__opt" type="button" data-i="${i}"><span>${esc(c)}</span></button>`).join('')}</div></div>`;
        feedback.querySelectorAll('.dym__opt').forEach((b) => b.addEventListener('click', () => { feedback.innerHTML = ''; lay(value, res.candidates[Number(b.dataset.i)]); }, { once: true }));
        return;
      }
      const why = res.result === 'banned' ? "That's top three. It stops them anyway." : 'Nobody says that. Pick a likelier word.';
      feedback.innerHTML = `<p class="hand__line">${why}</p>`;
      ctx.announce(why);
      input.value = '';
      ctx.drive()?.act.spell('');
      ctx.focusInput();
    }
    return {
      title: 'Set the Trap',
      line: "One of you sets traps, the other drives. Each question, the trapper picks the word the driver is most likely to say.",
      startNote: (state, best) => (best ? `Best drive: ${best} of 10 roads` : 'Ten questions, one phone. Then swap seats.'),
      /** Before the driver sees a question, the trapper gets it. */
      trapFor(prompt, run) {
        setting = run;
        ctx.typing(true);
        ctx.clock(false);
        ctx.setPrompt(prompt);
        if (ctx.drive()) {
          ctx.drive().act.set(prompt); ctx.slot.innerHTML = '<p class="hand__who">Trapper only. Driver, look away.</p>';
          ctx.el.input.placeholder = "Trap the word they'll say"; ctx.lockInput(false); ctx.focusInput(); ctx.announce(`Trapper only. ${prompt}. Trap the word they'll say.`);
          return;
        }
        const dodged = run.game.dodged ? `<p class="hand__was">Last trap: <strong>${esc(low(run.game.dodged))}</strong>. Missed.</p>` : '';
        ctx.slot.innerHTML = `${dodged}<p class="hand__who">Trapper only. Driver, look away.</p>`;
        ctx.el.input.placeholder = 'Trap a word';
        ctx.lockInput(false);
        ctx.focusInput();
        ctx.announce(`Trapper only. ${prompt}. Trap the word they'll say.`);
      },
      takes(value) { if (!setting) return false; if (value.trim()) lay(value); return true; },
      /** The truck spells it out as the trapper types. */
      typed() { if (setting && ctx.drive()) ctx.drive().act.spell(ctx.el.input.value); return false; },
      fate: (res, run) => ({ dodged: res.result === 'safe' ? run.game.dodged : null }),
      question(q) { ctx.drive()?.act.question(q.prompt); ctx.slot.innerHTML = '<p class="hand__who">Driver, one of these words is trapped.</p>'; ctx.el.input.placeholder = 'Type your answer'; },
      ending: async (run) => {
        const last = run.summary.answers.at(-1);
        if (last?.result !== 'trapped') return;
        if (ctx.drive()) { ctx.announce(`${last.answer} was the trap.`); await ctx.drive().act.hit(last.answer); return; }
        if (ctx.scares()) await jumpscare({ hit: scareHit, fakeout: false, word: `“${low(last.answer)}”` });
        else await ctx.wait(1200);
      },
      score: (run) => run.safeCount,
      results(run) {
        const last = run.summary.answers.at(-1);
        const hit = last?.result === 'trapped';
        const w = esc(low(last?.answer || ''));
        return {
          title: hit ? `They knew you'd say ${w}.` : run.status === 'escaped' ? 'Ten traps, all dodged.' : run.status === 'outoffuel' ? 'Out of fuel. Too scared to answer.' : 'Forget the trap. That was top three.',
          line: `${run.safeCount} of 10 roads.${!hit && run.game.trap && run.status !== 'escaped' ? ` The trap was ${esc(low(run.game.trap))}.` : ''}`,
          share: hit ? `🪤 They knew I'd say “${low(last.answer)}”` : `🪤 Dodged ${count(run.safeCount, 'trap')}`,
          again: 'Swap seats',
        };
      },
    };
  },

  /* ---------- Flat Tyre ---------- */
  flat: (ctx) => {
    let lost = '';
    const hit = (letters) => { ctx.drive()?.keys?.hit(letters); ctx.slot.querySelectorAll('.lost__l').forEach((l) => {
      if (!letters.includes(l.textContent)) return;
      l.classList.remove('is-hit'); void l.offsetWidth; l.classList.add('is-hit');
    }); };
    return {
      title: 'Flat Tyre',
      line: "Every question bursts another letter, and you can't type it again.",
      startNote: (state, best) => (best ? `Your best: ${best} of 8` : 'Eight questions. A, E and T are gone by the sixth.'),
      question(q, run) {
        lost = q.lost;
        ctx.slot.innerHTML = `<p class="lost" aria-label="Letters gone: ${[...lost].join(', ')}">${[...lost].map((l, i) => `<span class="lost__l${i === lost.length - 1 ? ' is-new' : ''}" aria-hidden="true">${l}</span>`).join('')}</p>`;
        const drive = ctx.drive(); const last = lost.at(-1);
        drive?.keys?.gone(lost.slice(0, -1));
        // The key goes as the letter on the road does.
        if (drive) drive.question(q.prompt, run.index, last).then(() => drive.keys?.burst(last)); else sound.thud(true);
        ctx.announce(`You lose the letter ${lost.at(-1)}.`);
      },
      /** A burst letter won't type. Phone keyboards that are mid-word are left alone; the answer is checked when it's sent. */
      typed(e) {
        const { input } = ctx.el;
        const bad = [...lost].filter((l) => input.value.toUpperCase().includes(l));
        if (!bad.length) return false;
        hit(bad);
        ctx.drive()?.cough();
        sound.thud();
        if (!e.isComposing) input.value = [...input.value].filter((c) => !lost.includes(c.toUpperCase())).join('');
        return true;
      },
      lost(res, value) {
        const letters = res.letters.length ? res.letters : [...lost].filter((l) => value.toUpperCase().includes(l));
        hit(letters);
        const list = letters.map((l) => `“${l}”`).join(' or ');
        return letters.length ? `You haven't got ${list}.` : "You can't spell that any more.";
      },
      score: (run) => run.safeCount,
      results: (run) => ({
        title: run.status === 'escaped' ? 'Eight questions on a flat tyre.' : run.safeCount ? `You got ${count(run.safeCount, 'question')} on a flat tyre.` : 'One letter down and you stopped.',
        line: `Your best: ${memory.best('flat')} of 8`,
        share: `🛞 ${run.safeCount} of 8 without ${[...lost].join(', ')}`,
      }),
    };
  },
};

export const GAME_IDS = Object.keys(MAKE);
export const createGame = (id, ctx) => ({ id, stars: (run) => run.stars, ...MAKE[id](ctx) });

/** Share text for a finished game: what happened, never the answers that were safe. */
export const gameShare = (game, run) => `${SITE.name}: ${game.title}\n${game.results(run).share}`;
