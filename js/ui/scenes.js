// The little looping previews on the "More roads" signs. Each is plain HTML with a step number on it;
// css/scenes.css draws each step. The same scene plays small on the sign and large, with captions, in the preview.
import { sized, icons } from './icons.js';

const sign = (kind, word, cls = '') => `<span class="sc-sign sc-sign--${kind} ${cls}">${word}</span>`;
const ask = (text) => `<p class="sc-ask">${text}</p>`;
const stars = (n) => `<span class="sc-stars">${n}${sized(icons.star, 14)}</span>`;
/** The truck, head on. Two lamps and a grille are enough. */
const truck = '<span class="sc-truck"><i></i><i></i><b></b></span>';

const SCENES = {
  exit: () => `${ask('Name a pizza topping')}
    <div class="sc-four">${sign('plain', 'Olives', 'is-pick')}${sign('plain', 'Pepperoni', 'is-bad')}${sign('plain', 'Sweetcorn')}${sign('plain', 'Cheese')}</div>
    <div class="sc-choice"><span class="sc-exit">Stop<b>Keep ${stars(6)}</b></span><span class="sc-on">Next question</span></div>
    <p class="sc-gone">You lose</p>`,
  endless: () => `<p class="sc-count"><b>12</b><b>13</b><b>14</b><b>15</b></p><p class="sc-small">in a row</p><span class="sc-lane"></span>`,
  satnav: () => `<div class="sc-nav"><span class="sc-nav__arrow"></span>
      <p class="sc-say sc-say--a">Say olives.</p><p class="sc-say sc-say--b">Told you.</p><p class="sc-say sc-say--c">Say pepperoni.</p><p class="sc-say sc-say--d">I lied.</p></div>`,
  mirror: () => `<div class="sc-mirror"><span class="sc-mirror__road"></span>${truck}</div><span class="sc-timer">Timer</span><span class="sc-fuel"><i></i></span>`,
  flat: () => `${ask('Name an animal')}
    <p class="sc-lost"><span>A</span><span>E</span><span>T</span></p>
    <p class="sc-word sc-word--a"><i>c</i><i class="x">a</i><i class="x">t</i></p><p class="sc-word sc-word--b"><i>d</i><i>o</i><i>g</i></p>`,
  rush: () => `<ol class="sc-top"><li>Pepperoni</li><li>Cheese</li><li>Mushroom</li><li>Ham</li><li>Sausage</li></ol><span class="sc-fuel"><i></i></span>`,
  beyond: () => '<span class="sc-sky sc-sky--a"></span><span class="sc-sky sc-sky--b"></span><span class="sc-sky sc-sky--c"></span><span class="sc-orb"></span><span class="sc-dune"></span><span class="sc-road"></span>',
  past: () => '<div class="sc-days"><span>Yesterday</span><span>Two days ago</span><span>Three days ago</span></div>',
  same: () => `${ask('Name a pizza topping')}
    <div class="sc-pair"><span class="sc-card"><em>You</em><b class="q">?</b><b class="m">Olives</b><b class="n">Olives</b></span><span class="sc-card"><em>Friend</em><b class="q">?</b><b class="m">Olives</b><b class="n">Ham</b></span></div>`,
  trap: () => `${ask('Name a pizza topping')}
    <p class="sc-trap"><em>Trap</em><b>mushroom</b></p><p class="sc-type"><span>mushroom</span></p>${truck}`,
};

export const sceneHTML = (id) => `<div class="scene scene--${id}" data-step="0" aria-hidden="true">${SCENES[id]()}</div>`;

/**
 * Plays a scene's steps. Loops unless `once`. Returns a stop function.
 * With reduced motion the scene holds on one telling step instead, unless it's the captioned preview.
 */
export function playScene(el, mode, { once = false, reduced = false, onStep = () => {}, onEnd = () => {} } = {}) {
  let timer = 0;
  const { steps } = mode;
  if (reduced && !once) { el.dataset.step = String(Math.min(1, steps.length - 1)); return () => {}; }
  const go = (i) => {
    el.dataset.step = String(i);
    onStep(i, steps[i]);
    const ms = once ? steps[i].ms + 1300 : steps[i].ms;
    timer = setTimeout(() => {
      if (i + 1 < steps.length) go(i + 1);
      else if (once) onEnd();
      else go(0);
    }, ms);
  };
  go(0);
  return () => clearTimeout(timer);
}
