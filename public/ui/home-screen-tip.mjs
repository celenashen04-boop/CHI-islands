// Add to Home Screen tip (UI v3, Cassius's choice A, Dec 3). docs/ui-v3-options/2-home-screen-hint.png
// iPhone and iPad browsers cannot play full screen; a home-screen app can.
// Shown once per device, after the game first loads in landscape. Got it hides it for good.
// Never shown when the game is already open from the home screen, or on other devices.
// Needs tokens.css, components.css and v3.css.
//
//   import { createHomeScreenTip } from './ui/home-screen-tip.mjs';
//   const tip = createHomeScreenTip();
//   document.querySelector('.world').append(tip.element);
//   // once the player is in the game and the phone is landscape:
//   tip.maybeShow();

import { el, icon } from './islands-ui.mjs';

const STORAGE_KEY = 'chi-island.home-screen-tip.seen';

/** True on iPhone and iPad browsers (iPadOS reports a Mac with touch). */
export function isAppleMobileBrowser(nav = globalThis.navigator) {
  if (!nav) return false;
  const ua = nav.userAgent || '';
  const appleTouch = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1);
  return appleTouch && !isStandalone(nav);
}

/** True when opened from the home screen. */
export function isStandalone(nav = globalThis.navigator) {
  return Boolean(nav?.standalone) || Boolean(globalThis.matchMedia?.('(display-mode: standalone), (display-mode: fullscreen)').matches);
}

function seen() {
  try { return globalThis.localStorage?.getItem(STORAGE_KEY) === '1'; } catch { return false; }
}
function remember() {
  try { globalThis.localStorage?.setItem(STORAGE_KEY, '1'); } catch { /* private mode: it may show again next time */ }
}

// iOS Share glyph (not in the Figma icon set), drawn like the other 24 px icons.
function shareGlyph() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'ui-home-tip__share');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = '<path d="M12 3v12M8 7l4-4 4 4M7 11H5v10h14V11h-2"/>';
  return svg;
}

export function createHomeScreenTip({ onDismiss, force = false } = {}) {
  const gotIt = el('button', { type: 'button', class: 'ui-btn ui-btn--secondary ui-btn--s' }, el('span', { class: 'ui-btn__label' }, 'Got it'));
  const element = el('aside', { class: 'ui-tip ui-home-tip', 'aria-label': 'Play full screen', hidden: true },
    el('p', { class: 'ui-tip__eyebrow' }, icon('rotate'), 'Play full screen'),
    el('p', { class: 'ui-tip__body' },
      'Tap Share ', shareGlyph(), ', then Add to Home Screen. Open CHI Islands from your home screen and log in with I have an ID.'),
    gotIt);

  function hide() { element.hidden = true; }
  gotIt.addEventListener('click', () => { remember(); hide(); onDismiss?.(); });

  return {
    element,
    /** Show it if this is an iPhone or iPad browser and the tip was never dismissed. Returns whether it showed. */
    maybeShow() {
      if (!force && (seen() || !isAppleMobileBrowser())) return false;
      element.hidden = false;
      return true;
    },
    hide,
  };
}
