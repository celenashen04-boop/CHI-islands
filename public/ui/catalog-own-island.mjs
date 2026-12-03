// Empty catalog explanation (UI v3, Cassius's choice B, Dec 3). docs/ui-v3-options/5-empty-catalog.png
// Players never see their own island's seeds in the Seed Catalog. When the
// catalog shows "No seeds from other islands yet." this adds a line saying
// where those seeds are, and a button that opens Island plants.
// It plugs into an existing catalog without editing catalog.mjs.
//
//   import { attachOwnIslandHint } from './ui/catalog-own-island.mjs';
//   attachOwnIslandHint(catalog, { onOpen: () => { catalog.close(); islandPlants.open(); } });

import { el, icon } from './islands-ui.mjs';

const ALL_EMPTY = 'No seeds from other islands yet.';

export function createOwnIslandHint({ onOpen } = {}) {
  const element = el('div', { class: 'ui-catalog__own', hidden: true },
    el('p', { class: 'ui-catalog__empty' }, 'Seeds from your own island are in Island plants.'),
    el('button', { type: 'button', class: 'ui-btn ui-btn--secondary ui-btn--s', onclick: () => onOpen?.() },
      icon('eye'), el('span', { class: 'ui-btn__label' }, 'See your island’s plants')));
  return { element };
}

/** Show the hint under the catalog's empty line, only when the whole catalog (All) is empty. */
export function attachOwnIslandHint(catalog, { onOpen } = {}) {
  const root = catalog.panel ?? catalog.layer ?? catalog;
  const empty = root.querySelector('.ui-catalog__empty');
  if (!empty) throw new Error('attachOwnIslandHint: no .ui-catalog__empty in this catalog');
  const hint = createOwnIslandHint({ onOpen });
  empty.after(hint.element);
  const sync = () => { hint.element.hidden = empty.hidden || empty.textContent.trim() !== ALL_EMPTY; };
  new MutationObserver(sync).observe(empty, { attributes: true, attributeFilter: ['hidden'], childList: true, characterData: true, subtree: true });
  sync();
  return hint;
}
