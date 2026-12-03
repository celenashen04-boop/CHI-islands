# UI v3 design options (for Cassius to choose)

Answers to Yuwen's design requests in the UI v3 handoff (`docs/ui-handoff.md` §14.4 on `feat/v2-backend`). Each sheet shows 2 or 3 options mocked on the real game from `feat/v2-backend` at iPhone landscape size (932 × 430). Nothing here is built yet: once Cassius picks, the chosen design gets built against `feat/v2-backend`.

| Request | Sheet | Options |
|---|---|---|
| 1 · Return home button (when visiting) | [1-return-home.png](1-return-home.png) | A square home icon button in the + spot · B labelled "Return home" button in the + spot · C "Return home" on the Visiting chip. Plus: confirm before crossing, or cross on one tap |
| 2 · Add to Home Screen hint (iPhone browsers) | [2-home-screen-hint.png](2-home-screen-hint.png) | A one-time tip in the game · B one line in the rotate prompt · C menu row 06 "Play full screen" |
| 3 · Reconnecting and Back online | [3-connection.png](3-connection.png) | A toast at the top · B thin bar along the top edge · C small status under the ID |
| 4 · Side bands on iPhone Chrome | [4-side-bands.png](4-side-bands.png) | A fixed colors (today) · B follow the scene edges · C black |
| 5 · Empty catalog explanation | [5-empty-catalog.png](5-empty-catalog.png) | A one line · B line plus a button to Island plants · C fuller explanation |

New copy in these options (to confirm with the team once chosen): "Return home", "Leave {island} and return home?", "Stay here", "Play full screen", "Tap Share, then Add to Home Screen", "Reconnecting", "Trying again every few seconds. Nothing you did is lost.", "Back online", "Your garden is up to date", "Seeds from your own island are in Island plants.", "See your island’s plants".

The app icon for Add to Home Screen is already on `main` in `public/ui/app-icon/`.
