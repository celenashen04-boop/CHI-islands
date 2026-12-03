# App icon, favicon and home-screen icon

Chosen by Cassius on Dec 3. It follows the game's look:

- **Home screen and install icons:** Ray's 3D Health & Wellbeing island, rendered with the game's lights on the game's sky gradient (`#738cbf` to `#bdc9eb`).
- **Browser tab:** Ray's Health & Wellbeing badge (the spiral), because the 3D island blurs at 16 px.

| File | Used for |
|---|---|
| `favicon.svg` | Browser tab in current browsers |
| `favicon.ico`, `favicon-16.png`, `favicon-32.png`, `favicon-48.png` | Favicon fallback |
| `apple-touch-icon.png` (180) | iPhone and iPad home screen |
| `icon-192.png`, `icon-512.png` | Android and installed app |
| `icon-maskable-512.png` | Android adaptive icons (island inside the round safe zone) |
| `site.webmanifest` | Name "CHI Island", fullscreen, landscape, sky blue background |
| `source/home-island-render.png` | The 1024 px transparent render the PNGs are made from |

## To turn it on

Nothing uses these files yet. Two small changes, whenever it suits:

1. **`index.html`**, inside `<head>`:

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

2. **Serving `/ui/`:** on `main`, neither `server.mjs` nor `vercel.json` serves `/ui/` yet; `feat/v2-backend` adds both. Its `server.mjs` route serves `css|mjs|html|svg|png|woff2`: add `webmanifest` (type `application/manifest+json`), and `ico` (`image/x-icon`) if the `.ico` is wanted. Its `vercel.json` route already serves everything under `/ui/`.

With both, "Add to Home Screen" on iPhone opens the game full screen with this icon and the name "CHI Island" (UI v3 §14.4, item 3). The hint telling iPhone players to use Add to Home Screen is still to design.
