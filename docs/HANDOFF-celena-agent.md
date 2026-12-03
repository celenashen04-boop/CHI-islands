# Handoff: wire Cassius's UI work into the game

*For Celena's coding agent. Written Dec 3, 2026 on behalf of Cassius Palacio (UI and look). Celena has the repo permissions Cassius lacks, so these steps are hers to run or approve.*

## Context

- **`feat/v2-backend`** is the integration branch: the live game (accounts, Railway storage, the v2 UI, Ray's 3D islands). It has no PR yet.
- **`main`** has 4 commits from Cassius that `feat/v2-backend` does not have yet. All are new files except one README, and they merge into `feat/v2-backend` with **no conflicts** (checked with `git merge-tree`):

  | Commit | What |
  |---|---|
  | `c8f3cec` | App icon, favicon, home-screen icon and web manifest: `public/ui/app-icon/` |
  | `c9a9ae0` | UI v3 option sheets: `docs/ui-v3-options/` |
  | `d92754a` | Cassius's UI v3 decisions: `docs/ui-v3-options/README.md` |
  | `70b1c04` | UI v3 pieces: `public/ui/return-home.mjs`, `home-screen-tip.mjs`, `connection-bar.mjs`, `catalog-own-island.mjs`, `v3.css` |

- Nothing from these commits is wired into the game yet. That is this handoff.
- The UI v3 pieces answer Yuwen's requests in `docs/ui-handoff.md` §14.4 on `feat/v2-backend`. The designs are decided; do not change how they look or read. If something does not fit, ask Cassius.

## Ground rules (from Cassius's workstream)

- No em dashes in code, comments, copy, docs or commit messages. Use periods, commas, colons or parentheses.
- Every new class starts with `ui-`. Keep `ui-` modules free of game logic; wiring lives in `app.mjs`.
- 44 × 44 minimum hit areas, labels on icon-only buttons, visible focus, respect reduced motion.
- Do not edit Ray's island source (`public/island-kit/source/`).

## Step 1 · Bring main into feat/v2-backend

```sh
git fetch origin
git switch feat/v2-backend
git merge origin/main -m "Merge main: app icon and UI v3 pieces from Cassius"
```

Expected: a clean merge that only adds `public/ui/app-icon/`, the five `public/ui/` files above, and `docs/ui-v3-options/`.

## Step 2 · Turn on the app icon

**`public/index.html`**, inside `<head>`:

```html
<link rel="icon" href="/ui/app-icon/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/ui/app-icon/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/ui/app-icon/apple-touch-icon.png">
<link rel="manifest" href="/ui/app-icon/site.webmanifest">
<meta name="theme-color" content="#91a7d3">
<meta name="apple-mobile-web-app-title" content="CHI Island">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
```

**`server.mjs`**: the `/ui/` static route (around line 276) serves `css|mjs|html|svg|png|woff2`. Add `webmanifest` and `ico`:

```js
// regex: ...\.(css|mjs|html|svg|png|woff2|webmanifest|ico)$
// types:
webmanifest: 'application/manifest+json; charset=utf-8', ico: 'image/x-icon',
```

`vercel.json` already routes `/ui/(.*)`, so Vercel needs no change.

## Step 3 · Wire the UI v3 pieces

**`public/index.html`**, after the `game.css` link:

```html
<link rel="stylesheet" href="/ui/v3.css">
```

**`public/app.mjs`**:

```js
import { createReturnHomeButton } from './ui/return-home.mjs';
import { createHomeScreenTip } from './ui/home-screen-tip.mjs';
import { createConnectionBar } from './ui/connection-bar.mjs';
import { attachOwnIslandHint } from './ui/catalog-own-island.mjs';

const world = document.querySelector('.world');
```

1. **Return home** (labelled button in the + spot while visiting; one tap; no confirmation). Reuse the cross from `travelToPlant()`:

   ```js
   const returnHome = createReturnHomeButton({ onReturn: crossHome });
   world.append(returnHome.element);
   async function crossHome() {
     if (crossing || !live) { announce('Connecting to the garden…'); return; }
     crossing = true; returnHome.setBusy(true);
     try { receiveGarden((await post('/api/cross', { island: state.home })).garden, { restorePosition: false }); }
     catch (error) { announce(error.message); }
     finally { crossing = false; returnHome.setBusy(false); }
   }
   ```

   Where the + is hidden for visiting (`seedLauncher.hidden = visiting;`, around line 582), add:

   ```js
   returnHome.setIsland(state.home);
   returnHome.setVisible(visiting);
   ```

2. **Add to Home Screen tip** (iPhone and iPad browsers only, once per device). Call once the player is in the game in landscape (for example after the home island is entered or the session is restored):

   ```js
   const homeTip = createHomeScreenTip();
   world.append(homeTip.element);
   homeTip.maybeShow();   // no-op on desktop, Android, home-screen launches, or after Got it
   ```

3. **Connection bar**, in `connectGarden()` (around line 712):

   ```js
   const connection = createConnectionBar();
   world.append(connection.element);
   stream.addEventListener('error', () => connection.setOffline());   // the old announce() can go
   stream.addEventListener('open', () => connection.setOnline());
   ```

   The bar only shows state. The automatic reconnect after a server restart (Yuwen's note in §14.4) is still a separate fix.

4. **Empty catalog line**, right after `catalog = createSeedCatalog(...)` (around line 369):

   ```js
   attachOwnIslandHint(catalog, { onOpen: () => { catalog.close(); islandPlants.open(); } });
   ```

   It appears only when the whole catalog is empty and hides when filtered to one island. No change to `catalog.mjs`.

**Side bands (§14.4 item 2):** Cassius chose to keep the current fixed colors. Nothing to do.

## Step 4 · Fix the World View legend text

In World View, the legend's "Open to you" and "Locked" are nearly invisible. Cause: `style.css` sets `.world-view{color:#f8f2df}` (cream) and `.ui-world-legend` has a white background but no text color, so the labels inherit cream on white. Fix in `public/ui/panels.css`, in the `.ui-world-legend` rule (around line 224):

```css
color: var(--color-text-primary);
```

## Step 5 · Verify

Run `npm run dev` and open `http://127.0.0.1:4173/?preview=mobile-game` at 932 × 430 (and 640 × 320).

- [ ] The tab shows the coral spiral favicon. `/ui/app-icon/site.webmanifest` returns 200 with `application/manifest+json`.
- [ ] Visiting another island: "Return home" sits where the + was (52 px tall); one tap crosses home and the + comes back.
- [ ] Stop the server while playing: a black "Reconnecting to the garden" bar appears at the top and the top HUD row moves down under it. Start the server: it turns green "Back online" and leaves after 2 seconds.
- [ ] A new player whose island holds the only seeds: the catalog shows "No seeds from other islands yet.", the Island plants line and "See your island’s plants", which opens Island plants. Filtering to one island hides the extra line.
- [ ] World View legend reads clearly.
- [ ] On a real iPhone in Safari: the Play full screen tip appears once; after Got it it does not return. Add to Home Screen shows the island icon named "CHI Island" and opens full screen.
- [ ] No console errors. `npm test` still passes.

## Step 6 · Wrap up

- Commit on `feat/v2-backend` (small commits, no em dashes), push, and redeploy Railway.
- **PR #2 (`ui/v2-look` into `main`)**: everything in it is already in `feat/v2-backend`. Cassius suggests closing it; Celena decides.
- New copy to confirm with the team: "Return home", "Play full screen", "Tap Share, then Add to Home Screen. Open CHI Island from your home screen and log in with I have an ID.", "Reconnecting to the garden", "Back online", "Seeds from your own island are in Island plants.", "See your island’s plants".

## Step 7 · Open source licence (done: MIT is on main and feat/v2-backend)

Cassius added the MIT `LICENSE` file below to both branches on Dec 3. Optionally set `"license": "MIT"` in `package.json`. Kept here for reference.

### Original proposal

The submission form asks for the repository's licence, and a repository with no licence is not open source. At the time, neither `main` nor `feat/v2-backend` had one. Cassius proposes **MIT**: the simplest common licence, the same one three.js uses (the only third-party code, `public/island-kit/THREE-LICENSE.txt`), and it lets judges and others reuse the work. **Confirm with the whole team first**, since it covers everyone's code.

Then add a `LICENSE` file at the repository root with the standard MIT text:

```text
MIT License

Copyright (c) 2026 the CHI Island team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

and set `"license": "MIT"` in `package.json`. Keep `public/island-kit/THREE-LICENSE.txt` as it is. The licence must be on whichever branch the submitted repository link points to (`main`, once `feat/v2-backend` is merged in).

## Question for Celena · one branch from now on?

Cassius asks: **can `feat/v2-backend` be merged into `main`, so everyone works straight on `main` with no more branches?** He cannot do much with branches and would like his work to land in one place.

- **For:** one place where the game lives; no work going stale on side branches (PR #2 is an example).
- **Against:** `main` deploys (Vercel production, and Railway if it points there), so a broken push reaches the live game and the judges. There is no review before a change lands, and two people pushing at once will collide.
- **If yes:** merge `feat/v2-backend` into `main` (it contains old `main`, so the merge is straightforward), test locally before every push, run `git pull --rebase` before pushing, keep commits small, and still use a short-lived branch for anything risky. Close PR #2 and decide what happens to PR #1 (`docs/v2-logic`) and PR #3.
- **If no:** tell Cassius which branch to put his work on.

Either way, please reply to Cassius with the decision.

## References

- `docs/ui-v3-options/README.md`: decisions, option sheets, piece APIs.
- `public/ui/app-icon/README.md`: icon files and what each is for.
- `docs/ui-handoff.md` §14 on `feat/v2-backend`: Yuwen's UI v3 notes.
