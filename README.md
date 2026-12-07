# Muscle & Movement — 3D Anatomy Studio

An interactive, single-file 3D anatomy and exercise guide. Open `index.html` in any modern
browser — no build step, no server. The anatomical model is embedded in the page, so it works
offline apart from the three.js library loaded from a CDN.

**Live demo:** https://ttrriimmaakkaassii.github.io/muscle-studio-3d/

![Movements](docs/screenshot-movements.png)

## What it does

- **Movements** — 30 exercises (lower body, push, pull, core, full body, mobility). Selecting one
  lights its muscles on a realistic 3D body: **red = prime mover, orange = helper,
  blue = stabilizer**, with step-by-step form, a tip and a caution. Eight movements play the rig's
  own animation clips; the rest use generated motion, so every movement animates.
- **Pose** — 18 joint sliders (spine bend / side bend / twist, head nod and turn, shoulder raise
  forward / out / across / rotation, elbows, wrists, finger grip, knee raise, legs out, hip
  rotation, knees, point toes, toes up, foot inversion), each side or both, with the working
  muscles coloured live and an "active muscles" list underneath.
- **Muscles** — 41 muscle groups plus bones, click to highlight, "Isolate" dims the rest.
- **If hurt / Pregnancy / Remedies** — gentle options and what to avoid; tap a card to see the
  muscles involved on the body.
- **3D controls** — drag to rotate, scroll or pinch to zoom, right-drag to pan, front/back/side
  views, "Skin" toggles the outer body shell, hover any muscle for its name, click to toggle it.

Educational only — not medical advice. Guidance follows standard professional conventions
(e.g. ACOG for prenatal exercise). Consult a professional for individual advice.

## The 3D model

[human-muscle-rig](https://github.com/robin38n/human-muscle-rig) v1.0.0 — a riggable human body
with 261 muscles, bones and tendons on 76 joints, adapted from BodyParts3D. The viewer paints
structure colours through the model's palette texture, so any muscle can be lit individually.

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
