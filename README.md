# Y2612 Health Exercises — 3D Anatomy Studio

**Version 2.0** · an interactive 3D anatomy and exercise guide that installs like an app.
Open `index.html` in any modern browser — no build step, no server. The anatomical model is
embedded in the page, and a service worker caches the app and its three.js library, so once
opened it works offline.

## Install it as an app

- **Android / Chrome / Edge:** open the live link, then menu → *Install app* (or the install icon in
  the address bar).
- **iPhone / iPad:** open the link in Safari → Share → *Add to Home Screen*.
- **Desktop:** open the link in Chrome or Edge and click the install icon at the right of the
  address bar.

It opens full screen, keeps working with no connection, and remembers nothing about you — there is
no account and no tracking.

**Live app (installable PWA):** https://ttrriimmaakkaassii.github.io/Y2612HlthExerciesPwa/

![Movements](docs/screenshot-movements.png)

## What's new in v2.0

- **Peel** — take the muscles off one at a time, outside in. Tap a muscle on the body or in the
  searchable list of all 206 muscles; it fades away and you see the bone, tendon and deeper
  muscles underneath. "Peel outer layer" removes a whole depth layer, "Strip to bones" clears
  everything, and you can restore one muscle or all of them. Every peel is named on screen.
- **Muscle roles, always visible** — prime movers, helpers, stabilizers **and antagonists**
  (the muscles that lengthen under control) are named in a panel beside the model and on the
  body itself while a movement plays or you move a joint.
- **The model is bigger and zoomable** — zoom buttons, scroll-wheel / pinch zoom down to a close-up
  of a single muscle, double-click to zoom where you click, and a **Big** button that hides the
  side panel so the body fills the window.
- **More reactive and more realistic** — colour changes are immediate, the camera damps faster,
  the scene uses a studio environment map for natural shading, hover names appear instantly, and
  the overlay labels follow the pose.
- The version number is shown at the top of the app.

## What it does

- **Movements** — 30 exercises (lower body, push, pull, core, full body, mobility). Selecting one
  lights its muscles on a realistic 3D body: **red = prime mover, orange = helper,
  blue = stabilizer, violet = antagonist**, with step-by-step form, a tip and a caution. Eight
  movements play the rig's own animation clips; the rest use generated motion, so every movement
  animates — with the roles and names still on screen.
- **Pose** — 18 joint sliders (spine bend / side bend / twist, head nod and turn, shoulder raise
  forward / out / across / rotation, elbows, wrists, finger grip, knee raise, legs out, hip
  rotation, knees, point toes, toes up, foot inversion), each side or both, with the working
  muscles coloured live and an "active muscles" list underneath.
- **Peel** — the layer-by-layer dissection described above.
- **Muscles** — 41 muscle groups plus bones, click to highlight, "Isolate" dims the rest.
- **If hurt / Pregnancy / Remedies** — gentle options and what to avoid; tap a card to see the
  muscles involved on the body.
- **3D controls** — drag to rotate, scroll or pinch to zoom, right-drag to pan, front/back/side
  views, "Skin" toggles the outer body shell, hover any muscle for its name, click to toggle it.

Educational only — not medical advice. Guidance follows standard professional conventions
(e.g. ACOG for prenatal exercise). Consult a professional for individual advice.

![Peeling the chest muscles](docs/screenshot-peel.png)

## The 3D model

[human-muscle-rig](https://github.com/robin38n/human-muscle-rig) v1.0.0 — a riggable human body
with 261 muscles, bones and tendons on 76 joints, adapted from BodyParts3D. The viewer paints
structure colours through the model's palette texture and cuts peeled muscles out of it, so any
single muscle can be lit or removed without splitting the mesh.

- human-muscle-rig © 2026 Robin Neubauer, **CC BY 4.0**
- Adapted from BodyParts3D, © The Database Center for Life Science, **CC BY 4.0**
- Exercise text based on [yuhonas/free-exercise-db](https://github.com/yuhonas/free-exercise-db)
  (public domain)

## Files

| Path | What |
| --- | --- |
| `index.html` | The whole app, self-contained (8 MB: model + UI + data) |
| `build/template.html` | App source before the data and model are injected |
| `build/build.py` | Assembles `index.html` from the template, rig metadata and base64 model |
| `build/data.json` | Exercise, injury, pregnancy and remedy content |
| `manifest.webmanifest` | PWA manifest (name, icons, standalone display) |
| `sw.js` | Service worker: offline cache for the app and the three.js CDN files |
| `icons/` | App icons (192, 512, maskable 512) |
| `docs/` | Screenshots |

## Rebuild

```bash
# 1. Download the rig release (10 MB)
curl -LO https://github.com/robin38n/human-muscle-rig/releases/download/v1.0.0/human-muscle-rig-1.0.0.zip
unzip human-muscle-rig-1.0.0.zip -d 3d

# 2. Build (expects ../3d/human-muscle-rig-1.0.0 relative to build/)
python3 build/build.py   # writes muscle-studio-3d.html
```

## Licence

App code: MIT. Bundled 3D assets keep their CC BY 4.0 licence above — attribution is shown in
the app footer and must stay if you reuse them.
