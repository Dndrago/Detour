// "Your garage": colours for the Premium car. Each tap changes the car on the road behind straight away.
import { CHOICES, readGarage } from '../game/garage.js';

const ROWS = [['paint', 'Paint'], ['glow', 'Glow'], ['flame', 'Flames']];

/** `engine`: whether to show the engine sound switch. */
export function garageHTML(garage, { engine = true } = {}) {
  const g = readGarage(garage);
  return `<div class="garage-picks">${ROWS.map(([key, title]) => `<fieldset class="picks"><legend>${title}</legend><div class="picks__row">${CHOICES[key].map((c) => `
    <label class="pick-dot" title="${c.name}"><input type="radio" name="g-${key}" value="${c.id}" data-pick-look="${key}"${g[key] === c.id ? ' checked' : ''}><span class="pick-dot__c${c.color ? '' : ' is-off'}" style="--c:${c.color || 'transparent'}"></span><span class="sr-only">${c.name}</span></label>`).join('')}</div></fieldset>`).join('')}
    ${engine ? `<label class="picks__engine"><span>Engine sound</span><span class="switch"><input type="checkbox" role="switch" data-pick-engine${g.engine ? ' checked' : ''}></span></label>` : ''}</div>`;
}

/** Calls onPick({ paint: 'red' }) with whatever was just changed. */
export function wireGarage(root, onPick) {
  root.addEventListener('change', (e) => {
    const { pickLook } = e.target.dataset;
    if (pickLook) onPick({ [pickLook]: e.target.value }); else if ('pickEngine' in e.target.dataset) onPick({ engine: e.target.checked });
  });
}
