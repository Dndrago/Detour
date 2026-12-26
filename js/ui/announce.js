// One polite live region per page for answer results and state changes.
let region = null;

function ensure() {
  if (region) return region;
  region = document.createElement('div');
  region.className = 'sr-only';
  region.setAttribute('aria-live', 'polite');
  region.setAttribute('aria-atomic', 'true');
  document.body.appendChild(region);
  return region;
}

export function announce(text) {
  const el = ensure();
  el.textContent = '';
  // A tick later so screen readers notice a repeat of the same message.
  setTimeout(() => { el.textContent = text; }, 40);
}
