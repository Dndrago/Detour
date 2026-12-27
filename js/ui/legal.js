// The footer's two moving parts: the tips link, and the button that changes an ad choice.
import { openAdChoice } from './ads.js';

export function mountLegal({ tips = null, ads = null } = {}) {
  document.querySelectorAll('[data-tips]').forEach((a) => {
    a.hidden = !tips;
    if (tips) a.href = tips;
  });
  document.querySelectorAll('[data-ad-choice]').forEach((b) => {
    b.hidden = !ads;
    b.onclick = openAdChoice;
  });
}
