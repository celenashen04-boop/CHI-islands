// Return home button (UI v3, Cassius's choice B, Dec 3). docs/ui-v3-options/1-return-home.png
// While the player visits another island the + is hidden, so this labelled
// button takes its spot. One tap crosses home; there is no confirmation.
// Needs tokens.css, components.css and v3.css; uses the --game-hud-* variables from game.css.
//
//   import { createReturnHomeButton } from './ui/return-home.mjs';
//   const returnHome = createReturnHomeButton({ island: state.home, onReturn: () => crossHome() });
//   document.querySelector('.world').append(returnHome.element);
//   // wherever the + is hidden for visiting (app.mjs: seedLauncher.hidden = visiting):
//   returnHome.setVisible(visiting);

import { el, icon, islandUi } from './islands-ui.mjs';

export function createReturnHomeButton({ island = 0, onReturn } = {}) {
  const element = el('button', {
    type: 'button',
    class: 'ui-btn ui-return-home',
    hidden: true,
    onclick: () => onReturn?.(),
  }, icon('home'), el('span', { class: 'ui-btn__label' }, 'Return home'));

  function setIsland(id) {
    // The accessible name keeps the visible words first, then names the island.
    element.setAttribute('aria-label', `Return home to ${islandUi(id).name}`);
  }
  setIsland(island);

  return {
    element,
    setIsland,
    setVisible(visible) { element.hidden = !visible; },
    setBusy(busy) { element.disabled = Boolean(busy); element.toggleAttribute('aria-busy', Boolean(busy)); },
  };
}
