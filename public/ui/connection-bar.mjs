// Connection bar (UI v3, Cassius's choice B, Dec 3). docs/ui-v3-options/3-connection.png
// A thin bar along the top edge of the game while the garden connection is down
// ("Reconnecting to the garden"), then "Back online" in green for 2 seconds.
// It never blocks taps. Needs tokens.css and v3.css.
//
//   import { createConnectionBar } from './ui/connection-bar.mjs';
//   const connection = createConnectionBar();
//   document.querySelector('.world').append(connection.element);
//   stream.addEventListener('error', () => connection.setOffline());
//   stream.addEventListener('open', () => connection.setOnline());   // also fine on the first message after an error

import { el } from './islands-ui.mjs';

export function createConnectionBar({ backOnlineMs = 2000 } = {}) {
  const text = el('span', { class: 'ui-connection__text' });
  const element = el('div', { class: 'ui-connection', role: 'status', 'aria-live': 'polite', hidden: true },
    el('span', { class: 'ui-connection__spinner', 'aria-hidden': 'true' }), text);
  let offline = false;
  let timer;

  function setOffline() {
    clearTimeout(timer);
    if (offline && !element.hidden) return;   // already showing; don't re-announce
    offline = true;
    element.dataset.state = 'offline';
    text.textContent = 'Reconnecting to the garden';
    element.hidden = false;
  }

  function setOnline() {
    if (!offline) return;                    // nothing to recover from
    offline = false;
    element.dataset.state = 'online';
    text.textContent = 'Back online';
    clearTimeout(timer);
    timer = setTimeout(() => {
      element.dataset.state = 'leaving';
      timer = setTimeout(() => { element.hidden = true; delete element.dataset.state; }, 250);
    }, backOnlineMs);
  }

  return { element, setOffline, setOnline, get offline() { return offline; } };
}
