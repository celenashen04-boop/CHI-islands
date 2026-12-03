# UI v3 design options (for Cassius to choose)

Answers to Yuwen's design requests in the UI v3 handoff (`docs/ui-handoff.md` §14.4 on `feat/v2-backend`). Each sheet shows 2 or 3 options mocked on the real game from `feat/v2-backend` at iPhone landscape size (932 × 430). The chosen designs are built as plug-in UI pieces (below), tested inside the game from `feat/v2-backend`. They are new files only; wiring them into the game is the last step.

## Decisions (Cassius, Dec 3)

| Request | Chosen | Notes for building |
|---|---|---|
| 1 · Return home | **B · Labelled button**, no confirmation | Black `ui-btn` with the home icon and "Return home", in the + spot (`#seed-mode` position, `--game-hud-size` tall) while visiting. One tap crosses home; no prompt |
| 2 · Add to Home Screen hint | **A · One-time tip** | Frosted `ui-tip`, bottom center, iPhone browsers only (not when already opened from the home screen). Shows once after the first landscape load; Got it hides it for good on that device |
| 3 · Connection | **B · Bar along the top** | Thin black bar across the top edge with a spinner and "Reconnecting to the garden" while the event stream is down; turns green with "Back online" for about 2 seconds, then slides away. Replaces the message-line text that clears after 4.2 s |
| 4 · Side bands | **A · Fixed colors (today)** | Keep `#91a7d3` in Player View and `#172b37` in World View. Nothing to build |
| 5 · Empty catalog | **B · Line and button** | Under "No seeds from other islands yet.": "Seeds from your own island are in Island plants." plus a secondary button "See your island’s plants" (eye icon) that opens Island plants |

## Built pieces (on main, new files only)

| Piece | File | What it does |
|---|---|---|
| Return home | `public/ui/return-home.mjs` | `createReturnHomeButton({ island, onReturn })` returns `{ element, setVisible, setIsland, setBusy }`. Labelled black button in the + spot; screen readers hear "Return home to {island}" |
| Add to Home Screen tip | `public/ui/home-screen-tip.mjs` | `createHomeScreenTip()` returns `{ element, maybeShow, hide }`. `maybeShow()` shows it only in iPhone and iPad browsers, never from the home screen, and never again after Got it (saved in `localStorage`) |
| Connection bar | `public/ui/connection-bar.mjs` | `createConnectionBar()` returns `{ element, setOffline, setOnline }`. Black bar while offline, green "Back online" for 2 s. Never blocks taps; the top HUD row moves down while it shows, so nothing is covered |
| Empty catalog line | `public/ui/catalog-own-island.mjs` | `attachOwnIslandHint(catalog, { onOpen })` adds the line and button under the catalog's empty state, only when the whole catalog is empty (hidden when filtered to one island). No change to `catalog.mjs` |
| Styles | `public/ui/v3.css` | All four. Load after `game.css` |

Checked in the running game at 932 × 430: one-tap Return home, tip placement clear of the joystick and +, tip shown only on iPhone browsers (not desktop, not Android, not from the home screen), the bar letting taps through and moving the HUD, the catalog line following the filters, reduced motion, and no console errors.

### Wiring (Celena, on `feat/v2-backend`)

`index.html`, after the `game.css` link:

```html
<link rel="stylesheet" href="/ui/v3.css">
```

`app.mjs`:

```js
import { createReturnHomeButton } from './ui/return-home.mjs';
import { createHomeScreenTip } from './ui/home-screen-tip.mjs';
import { createConnectionBar } from './ui/connection-bar.mjs';
import { attachOwnIslandHint } from './ui/catalog-own-island.mjs';

const world = document.querySelector('.world');

// 1 · Return home: the same cross as travelToPlant(), without the walk to a plant.
const returnHome = createReturnHomeButton({ onReturn: crossHome });
world.append(returnHome.element);
async function crossHome() {
  if (crossing || !live) { announce('Connecting to the garden…'); return; }
  crossing = true; returnHome.setBusy(true);
  try { receiveGarden((await post('/api/cross', { island: state.home })).garden, { restorePosition: false }); }
  catch (error) { announce(error.message); }
  finally { crossing = false; returnHome.setBusy(false); }
}
// where the + is hidden for visiting (seedLauncher.hidden = visiting):
returnHome.setIsland(state.home);
returnHome.setVisible(visiting);

// 2 · Add to Home Screen tip: once the player is in the game in landscape.
const homeTip = createHomeScreenTip();
world.append(homeTip.element);
homeTip.maybeShow();

// 3 · Connection bar, in connectGarden():
const connection = createConnectionBar();
world.append(connection.element);
stream.addEventListener('error', () => connection.setOffline());   // keep or drop the old announce()
stream.addEventListener('open', () => connection.setOnline());

// 5 · Empty catalog line, after `catalog = createSeedCatalog(...)`:
attachOwnIslandHint(catalog, { onOpen: () => { catalog.close(); islandPlants.open(); } });
```

The automatic reconnect itself (Yuwen's note) is separate; the bar only shows the state.

## All options

| Request | Sheet | Options |
|---|---|---|
| 1 · Return home button (when visiting) | [1-return-home.png](1-return-home.png) | A square home icon button in the + spot · B labelled "Return home" button in the + spot · C "Return home" on the Visiting chip. Plus: confirm before crossing, or cross on one tap |
| 2 · Add to Home Screen hint (iPhone browsers) | [2-home-screen-hint.png](2-home-screen-hint.png) | A one-time tip in the game · B one line in the rotate prompt · C menu row 06 "Play full screen" |
| 3 · Reconnecting and Back online | [3-connection.png](3-connection.png) | A toast at the top · B thin bar along the top edge · C small status under the ID |
| 4 · Side bands on iPhone Chrome | [4-side-bands.png](4-side-bands.png) | A fixed colors (today) · B follow the scene edges · C black |
| 5 · Empty catalog explanation | [5-empty-catalog.png](5-empty-catalog.png) | A one line · B line plus a button to Island plants · C fuller explanation |

New copy in the chosen designs (to confirm with the team): "Return home", "Play full screen", "Tap Share, then Add to Home Screen. Open CHI Island from your home screen and log in with I have an ID.", "Got it", "Reconnecting to the garden", "Back online", "Seeds from your own island are in Island plants.", "See your island’s plants".

All new copy across the options: "Return home", "Leave {island} and return home?", "Stay here", "Play full screen", "Tap Share, then Add to Home Screen", "Reconnecting", "Trying again every few seconds. Nothing you did is lost.", "Back online", "Your garden is up to date", "Seeds from your own island are in Island plants.", "See your island’s plants".

The app icon for Add to Home Screen is already on `main` in `public/ui/app-icon/`.
