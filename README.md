# Y2612 Health Exercises — 3D Anatomy Studio

**Version 3.1** · an interactive 3D anatomy and exercise guide that installs like an app.
Open `index.html` in any modern browser — no build step, no server. The movement rig is embedded in
the page; the Atlas loads `anatomy-male.glb` (7.6 MB) next to it the first time you open its tab.
A service worker caches the app, the three.js library and the atlas model, so once opened it works
offline.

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

## Atlas (v3.0)

New in v3.0: a full anatomical atlas — skin, skeleton, muscles, organs, vessels and nerves as 128
separate structures, with side/front/top section cuts, layer presets, per-structure
hide/fade/isolate and a searchable structure list.

## What's new in v3.1 — structure knowledge, regions, posters, programs

Built after studying Anatomyka (13,000 structures, "related organs, vascular supply, innervation and
syntopy", region isolation, labelling, posters) and the shared Dropbox video library.

- **Every key structure now carries anatomy text.** Tap the heart, liver, kidney, brain, aorta, skull,
  spine, quadriceps and ~30 more for: **Latin name**, **blood supply**, **nerve supply** and
  **relations** (what it sits next to), plus **related structures** as one-tap chips that jump the
  model to them. Text is written from standard anatomy sources; anything not covered says so.
- **Region isolation.** Whole body / Head & neck / Back & spine / Chest / Abdomen / Pelvis / Arms /
  Legs — one tap hides everything outside the region and frames it.
- **Section plates.** Head, Chest, Abdomen and Pelvis plates cut the isolated region sagittally and
  turn the camera square onto the cut, so it reads as an atlas section (brain, nasal cavity, tongue,
  brainstem, cervical spine all visible in the head plate).
- **Posters.** A Poster button renders the current view onto the app's dark background with a caption
  and downloads a PNG; the last six are kept in a gallery in the Atlas tab.
- **Custom colours.** Pick any colour for the selected structure (Anatomyka's personalised colouring);
  Reset restores the anatomical tone.
- **Labels on/off**, independent of the rig's labels.
- **Programs tab.** The shared Dropbox folder was inventoried: **16 video programs** (NeuroGym, Happy
  Rhythms, Back Pain Relief, Healthy Back Challenge, Osteo Yoga ×3, Fix Your Knees, Osteo Feet, Osteo
  Feet Kids, Belly-Fat Osteo Yoga, Fat Burn Yoga, Prostate Relief, Face Lifting, Osteo Vision Fix,
  Gentle Qigong, The Art of Speaking) with file counts, what each trains, a Dropbox link, and
  **Show region on 3D model** which opens the Atlas on that body region. The videos stay in Dropbox.

Version 3.1 in the header badge, title, footer, manifest and README.

## What was new in v3.0 — the Atlas

- **A full anatomical atlas** (new **Atlas** tab): skin, skeleton, muscles, **41 organs**, **blood
  vessels** and **nerves** — 128 separate named structures, 1.0 M triangles — in one model. Every
  structure can be shown, hidden, faded or isolated on its own.
- **Cut the body open.** Side (sagittal), front (coronal) and top (transverse) section planes with a
  slider — slide through the head and the brain, eyes and airway open up, exactly like an atlas
  plate. The cut surfaces are rendered double-sided so the section reads as solid tissue.
- **Layer presets:** See inside (X-ray skin), Organs, Muscles, Vessels, Nerves, Everything.
- **Tap anything** for a card with its name, system, category and what it does (heart, liver, brain,
  pituitary, coronary arteries…), then **Hide**, **Fade**, **Isolate** or **Zoom** to it.
- **Searchable structure list** of all 128 structures, grouped by system, and pinned labels that
  never overlap.
- **Camera:** front/back/left/right, Head / Torso / Pelvis / Whole presets, zoom, a slow turntable
  (Spin) and Big (full screen). Rendering is on demand, so the atlas is light on battery.
- The **Organs** buttons now open the real organ meshes in the Atlas instead of the schematic
  placeholders.
- Atlas model: **open-anatomy-3d** (CC BY 4.0) — adapted from **BodyParts3D** © DBCLS (CC BY 4.0),
  **HuBMAP Human Reference Atlas** (CC BY 4.0) and **MakeHuman** (CC0). Credit is shown in the app
  footer and in the Atlas tab.

**Two honest notes:** in the Atlas the muscles are grouped into 41 regions (that is how the model is
built); the **Movements / Pose / Peel** tabs use the 206-muscle rig when you need single muscles with
movement roles. And the Atlas is a static anatomical pose — the rig is what animates.

## What was new in v2.2

- **Muscles now contract and stretch** — when a movement is selected, posing or stretching, the
  prime movers visibly swell as they shorten (up to ~1 cm of bulge), the antagonists flatten and
  lengthen, stabilizers stay near rest, and everything eases between states instead of snapping.
  A gentle pulse runs while an animation plays, so a working muscle reads as working.
- **Hide / Fade / Isolate, with Latin names** — click any muscle to get a card with its English and
  Latin name and three actions: **Hide** (remove it), **Fade** (make it semi-transparent so you see
  what lies under it) and **Isolate** (dim everything else). Inspired by innerbody.com.
- **Organs fixed inside the body** — the organ layer is now anchored to the skeleton itself (brain
  in the skull, lungs in the ribcage, heart between them, liver, stomach, kidneys, intestines in
  the abdomen, bladder in the pelvis) and each organ can be tapped for what it does. The heart and
  lungs keep their animation.
- **Better muscle look** — deeper, per-muscle colour, glossier surface and stronger key light so
  individual muscles read clearly at close range.
- Version badge in the header, title, footer and manifest.

### From earlier releases

- **Stretch & shorten explorer** — pick any of 31 muscle groups (or tap a muscle on the body) and
  drag one slider: stretch it to the left, shorten it to the right. The mannequin moves through the
  joint range and every muscle is colour-coded by what it is doing:
  **red = shortening, orange = assisting, blue = lengthening, teal = holding, gold = tendon loaded**.
  A panel lists each group by name and the joint angle, with the movement and its tendon.
- **If hurt is now interactive** — tap the spot on the body that hurts (or pick a card) and the app
  selects that area, colours the muscles, and plays a gentle movement (e.g. knee → Glute Bridge,
  shoulder → Face Pull). Each card still lists what to do and what to avoid.
- **Organ view** — the schematic organs sit inside the skeleton, are labelled, and are animated:
  the heart beats (~72/min), the lungs breathe (~15/min), the stomach and intestines move. Tap one
  for what it does. They are labelled as schematic, not to scale.
- **Hide muscles / bones only** — one tap removes all muscles so you can see the skeleton and
  organs inside; tap again to bring the muscles back. The Peel tab still removes muscles one at a
  time.
- **Big really fills the screen** — on phones and desktop the model now fills the whole stage, and
  Big also requests real fullscreen. Camera fitting is based on the whole body, so the head and
  feet stay in frame.
- Version badge in the header, title, footer and manifest.

## What it does

- **Movements** — 30 exercises (lower body, push, pull, core, full body, mobility). Selecting one
  lights its muscles on a realistic 3D body: **red = prime mover, orange = helper,
  blue = stabilizer, violet = antagonist**, with step-by-step form, a tip and a caution. Eight
  movements play the rig's own animation clips; the rest use generated motion, so every movement
  animates — with the roles and names on screen.
- **Pose** — 18 joint sliders (spine bend / side bend / twist, head nod and turn, shoulder raise
  forward / out / across / rotation, elbows, wrists, finger grip, knee raise, legs out, hip
  rotation, knees, point toes, toes up, foot inversion), each side or both, with the working
  muscles coloured live and an "active muscles" list underneath.
- **Stretch** — the stretch/shorten explorer described above.
- **Peel** — take the muscles off one at a time, outside in, each with its name; peel a whole depth
  layer, strip to bones, restore one or all.
- **Muscles** — 41 muscle groups plus bones, click for the muscle card (Latin name, Hide / Fade /
  Isolate), "Hide muscles" and "Organs" give the inside view.
- **If hurt / Pregnancy / Remedies** — body-tap injury guidance and gentle options; tap a card to
  see the muscles involved and play a gentle movement.
- **3D controls** — drag to rotate, scroll or pinch to zoom, right-drag to pan, front/back/side
  views, "Skin" toggles the outer body shell, hover any muscle for its name, double-click to zoom
  where you click.

Educational only — not medical advice. Guidance follows standard professional conventions
(e.g. ACOG for prenatal exercise). Consult a professional for individual advice.

![Peeling the chest muscles](docs/screenshot-peel.png)
![Stretch and shorten](docs/screenshot-stretch.png)
![Schematic organs](docs/screenshot-organs.png)
![If hurt](docs/screenshot-hurt.png)

## Where the muscle facts come from

- Exercise and muscle-role text: [yuhonas/free-exercise-db](https://github.com/yuhonas/free-exercise-db)
  (public domain), cross-checked with standard anatomy references — Wikipedia articles on the
  squat, deadlift, push-up, pull-up, plank, lunge and biceps curl, and the Wikipedia article on
  muscle contraction for the shortening / lengthening / isometric terms.
- UI ideas (muscle card with Latin name, Hide / Fade / Isolate, ghost layers) from
  [innerbody.com](https://www.innerbody.com/).
- The 3D rig: [human-muscle-rig](https://github.com/robin38n/human-muscle-rig) v1.0.0 — a riggable
  human body with 261 muscles, bones and tendons on 76 joints, adapted from BodyParts3D. The viewer
  paints structure colours through the model's palette texture and cuts peeled muscles out of it,
  so any single muscle can be lit or removed without splitting the mesh.
- Organ geometry is drawn procedurally in the app as a schematic teaching layer, not a medical
  model.

## Credits

- human-muscle-rig © 2026 Robin Neubauer, **CC BY 4.0**
- Adapted from BodyParts3D, © The Database Center for Life Science, **CC BY 4.0**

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
