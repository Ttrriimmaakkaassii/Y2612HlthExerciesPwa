#!/usr/bin/env python3
"""Build the v3.1 template: Atlas tab (organs/vessels/nerves, regions, sections, posters)
plus the Programs tab from the shared Dropbox library. Run on the v2.2 template."""
import pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TPL = ROOT / 'build' / 'template.html'
SRC = ROOT / 'build' / 'template.v2.2.html'
block = (ROOT / 'build' / 'atlas-block.js').read_text()
t = SRC.read_text()
orig = len(t)


def sub(old, new, n=1):
    global t
    if old not in t:
        print('MISS:', old[:80].replace('\n', ' | '))
        sys.exit(1)
    t = t.replace(old, new, n)


# ---------------- version strings ----------------
sub('<title>Y2612 Health Exercises — 3D Anatomy Studio v2.2</title>',
    '<title>Y2612 Health Exercises — 3D Anatomy Studio &amp; Atlas v3.1</title>')
sub('<b>Loading 3D anatomy…</b>206 muscles &amp; bones · v2.2',
    '<b>Loading 3D anatomy…</b>206 muscles &amp; bones · v3.1')
sub('<span class="ver">v2.2</span>', '<span class="ver">v3.1</span>')
sub('content="Interactive 3D muscle and movement guide v2.0:',
    'content="Interactive 3D muscle, movement and full-body anatomy atlas v3.1:')

# ---------------- CSS ----------------
CSS = r'''
  /* ---- Atlas ---- */
  #atlasBar{right:12px;top:12px;display:none;flex-direction:column;align-items:flex-end;gap:6px;max-width:250px}
  .atlas-mode #atlasBar{display:flex}
  .atlas-mode #viewbar,.atlas-mode #legend,.atlas-mode #legend2,.atlas-mode #roles,
  .atlas-mode #labels,.atlas-mode #organLabels,.atlas-mode #organNote{display:none!important}
  #atlasBar .vg{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end}
  #atlasBar button{pointer-events:auto;background:rgba(17,26,40,.88);color:var(--ink);border:1px solid var(--line);
    border-radius:8px;padding:5px 9px;font-size:11.5px;cursor:pointer;min-width:30px;font-family:inherit}
  #atlasBar button:hover{border-color:var(--stab)}
  #atlasBar button.on{border-color:var(--helper);color:#ffc98b;background:rgba(232,137,43,.14)}
  #atlasLabels{inset:0;overflow:hidden;display:none}
  .atlas-mode #atlasLabels{display:block}
  .alab{position:absolute;font-size:10px;line-height:1.2;padding:2px 6px;border-radius:5px;background:rgba(8,13,20,.87);
    border:1px solid #3a4c68;border-left-width:3px;color:#eaf1fb;white-space:nowrap;will-change:transform;pointer-events:none}
  #aProgress{left:50%;bottom:34px;transform:translateX(-50%);width:200px;height:3px;background:rgba(255,255,255,.12);
    border-radius:2px;overflow:hidden;display:none;z-index:6}
  #aProgress i{display:block;height:100%;width:5%;background:var(--helper);transition:width .2s}
  #acard{left:14px;top:14px;right:auto;bottom:auto;width:250px;max-height:calc(100% - 28px);overflow:auto}
  #acard .acardTop{display:flex;align-items:center;gap:6px;margin-bottom:2px}
  #acard .sw{width:9px;height:9px;border-radius:50%;flex:none;box-shadow:0 0 8px currentColor}
  #acard .cat{display:block;font-size:10.3px;color:#8fa0b8;margin:1px 0 6px}
  #acard p.what{margin:0 0 8px;font-size:11.4px;line-height:1.45;color:#cfdaea}
  #acard .irows{margin:7px 0 6px;border-top:1px solid var(--line);padding-top:6px;max-height:200px;overflow:auto}
  #acard .irow{display:flex;gap:6px;font-size:10.6px;line-height:1.35;margin-bottom:4px}
  #acard .irow b{flex:none;width:64px;color:#8fa0b8;font-weight:600}
  #acard .irow span{color:#cfdaea}
  #acard .rel .rh{font-size:9.5px;letter-spacing:.7px;text-transform:uppercase;color:#7f92ab;margin:6px 0 4px}
  #acard .rchips{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px}
  #acard .rchips button{font-size:10px;padding:3px 7px;border-radius:999px}
  #acard .crow{display:flex;align-items:center;gap:6px;margin:0 0 7px;font-size:10.5px;color:#8fa0b8}
  #acard .crow input[type=color]{width:26px;height:20px;padding:0;border:1px solid var(--line);background:none;border-radius:5px;cursor:pointer}
  #acard .crow .mini{margin:0;padding:2px 7px}
  #acard .mbtns{display:flex;gap:5px;flex-wrap:wrap}
  #acard .mbtns button[data-a="close"]{margin-left:auto;padding:4px 8px;color:#9fb0c6}
  .sgroup{display:flex;align-items:center;gap:6px;font-size:9.5px;letter-spacing:.9px;text-transform:uppercase;
    color:#7f92ab;margin:12px 0 5px;border-top:1px solid var(--line);padding-top:8px}
  .sgroup:first-child{border-top:0;margin-top:2px}
  .sgroup span{display:flex;align-items:center;gap:6px}
  .sgroup i{width:8px;height:8px;border-radius:2px;display:inline-block}
  .sgroup b{font-weight:600;color:#5f7186;margin-left:auto}
  #aStructList .srow{display:flex;align-items:center;gap:7px;width:100%;text-align:left;background:transparent;
    border:1px solid transparent;border-radius:7px;color:#cfdaea;font-size:11.6px;font-family:inherit;padding:5px 7px;cursor:pointer}
  #aStructList .srow:hover{background:rgba(47,134,216,.1);border-color:rgba(47,134,216,.35)}
  #aStructList .srow.on{background:rgba(232,137,43,.14);border-color:var(--helper);color:#ffc98b}
  #aStructList .srow .dot{width:7px;height:7px;border-radius:50%;flex:none}
  #aSearch{width:100%;background:var(--panel2);border:1px solid var(--line);border-radius:8px;color:var(--ink);
    font-family:inherit;font-size:12px;padding:7px 9px;margin:2px 0 6px;outline:none}
  #aSecRange{width:100%;margin:6px 0 2px}
  .mini{background:rgba(22,32,47,.9);border:1px solid var(--line);color:var(--muted);border-radius:7px;
    padding:4px 9px;font-size:11px;cursor:pointer;font-family:inherit;margin-bottom:4px}
  .mini:hover,#aStructList .srow:hover{border-color:var(--stab)}
  .pgallery{display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 8px}
  .pgallery .pth{position:relative;width:96px}
  .pgallery .pth img{width:96px;height:64px;object-fit:cover;border-radius:7px;border:1px solid var(--line);cursor:pointer;display:block}
  .pgallery .pth button{position:absolute;top:-5px;right:-5px;width:18px;height:18px;border-radius:50%;border:1px solid var(--line);
    background:#111a28;color:#9fb0c6;font-size:11px;line-height:1;cursor:pointer;padding:0}
  .pcard{background:var(--panel2);border:1px solid var(--line);border-radius:10px;padding:10px 11px;margin-bottom:9px}
  .pcard .ptop{display:flex;gap:8px;align-items:baseline;justify-content:space-between}
  .pcard .ptop b{font-size:12.6px;line-height:1.3}
  .pcard .ptag{flex:none;font-size:9.4px;letter-spacing:.5px;text-transform:uppercase;color:#ffc98b;
    border:1px solid rgba(232,137,43,.35);background:rgba(232,137,43,.1);border-radius:999px;padding:2px 7px}
  .pcard .pmeta{font-size:10.4px;color:#7f92ab;margin:3px 0 6px}
  .pcard p{margin:0 0 8px;font-size:11.5px;line-height:1.45;color:#cfdaea}
  .pcard .pbtns{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
  .pcard .pbtns button,.pcard .pbtns a{font-size:11px;font-family:inherit;border:1px solid var(--line);border-radius:7px;
    padding:5px 9px;background:rgba(22,32,47,.9);color:var(--ink);cursor:pointer;text-decoration:none}
  .pcard .pbtns button:hover{border-color:var(--helper);color:#ffc98b}
  .pcard .pbtns a:hover{border-color:var(--stab);color:#8bc2f5}
  @media (max-width:860px){
    #atlasBar{top:8px;right:8px;max-width:190px}
    #atlasBar button{padding:4px 6px;font-size:10px;min-width:24px}
    #acard{width:196px;left:8px;top:8px;padding:7px 8px}
    #acard p.what{font-size:10.6px;line-height:1.35}
    .alab{font-size:9px;padding:1px 4px}
    #aSection button{font-size:10.5px;padding:4px 7px}
  }
'''
i = t.rindex('</style>')
t = t[:i] + CSS + t[i:]

# ---------------- stage markup ----------------
sub('''    <div id="hint" class="overlay">drag = rotate''',
'''    <div id="atlasBar" class="overlay">
      <div class="vg" id="aViews">
        <button data-av="front">Front</button>
        <button data-av="back">Back</button>
        <button data-av="left">Left</button>
        <button data-av="right">Right</button>
      </div>
      <div class="vg">
        <button data-av="head">Head</button>
        <button data-av="torso">Torso</button>
        <button data-av="pelvis">Pelvis</button>
        <button data-av="whole">Whole</button>
      </div>
      <div class="vg">
        <button data-av="zoomout" title="Zoom out">−</button>
        <button data-av="zoomin" title="Zoom in">+</button>
        <button data-av="spin" title="Turn the body slowly">Spin</button>
        <button id="aLabelsBtn" class="on" title="Show or hide the pinned labels">Labels</button>
        <button id="aPosterBtn" title="Save this view as a poster image">Poster</button>
        <button data-av="big">Big</button>
      </div>
    </div>
    <div id="atlasLabels" class="overlay"></div>
    <div id="acard" class="mcard">
      <div class="acardTop"><span class="sw"></span><b></b></div>
      <span class="cat"></span>
      <p class="what"></p>
      <div class="irows"></div>
      <div class="rel"></div>
      <div class="crow"><label for="aColor">Colour</label><input type="color" id="aColor" value="#b5463d"><button id="aColorReset" class="mini">Reset</button></div>
      <div class="mbtns">
        <button data-a="hide">Hide</button>
        <button data-a="fade">Fade</button>
        <button data-a="iso">Isolate</button>
        <button data-a="focus">Zoom</button>
        <button data-a="close">×</button>
      </div>
    </div>
    <div id="aProgress" class="overlay"><i></i></div>
    <div id="hint" class="overlay">drag = rotate''')

# ---------------- tabs ----------------
sub('''      <button data-pane="moves" class="on">Movements</button>
      <button data-pane="pose">Pose</button>''',
'''      <button data-pane="moves" class="on">Movements</button>
      <button data-pane="atlas">Atlas</button>
      <button data-pane="programs">Programs</button>
      <button data-pane="pose">Pose</button>''')

ATLAS_PANE = '''      <section class="pane" id="pane-atlas">
        <p class="hintline">The whole body as separate structures — skin, bones, muscles, organs, vessels and nerves. Switch layers, pick a region, cut it open, then tap anything for its name, blood supply, nerves and what it relates to.</p>
        <p class="hintline" style="margin-top:-4px">Here muscles are grouped (41). For <b>single muscles</b> — 206 of them, with movement roles — use the Movements, Pose and Peel tabs.</p>
        <div class="rowbtns" id="aPresets">
          <button data-preset="inside" class="on">See inside</button>
          <button data-preset="organs">Organs</button>
          <button data-preset="muscles">Muscles</button>
          <button data-preset="vessels">Vessels</button>
          <button data-preset="nerves">Nerves</button>
          <button data-preset="all">Everything</button>
        </div>
        <h4>Region</h4>
        <div class="chips" id="aRegions">
          <button data-region="whole" class="on">Whole body</button>
          <button data-region="head">Head &amp; neck</button>
          <button data-region="back">Back &amp; spine</button>
          <button data-region="chest">Chest</button>
          <button data-region="abdomen">Abdomen</button>
          <button data-region="pelvis">Pelvis</button>
          <button data-region="arms">Arms</button>
          <button data-region="legs">Legs</button>
        </div>
        <h4>Layers</h4>
        <div class="chips" id="aLayers">
          <button data-layer="skin" class="on">Skin</button>
          <button data-layer="skeleton" class="on">Bones</button>
          <button data-layer="muscles" class="on">Muscles</button>
          <button data-layer="organs" class="on">Organs</button>
          <button data-layer="vessels" class="on">Vessels</button>
          <button data-layer="nerves" class="on">Nerves</button>
        </div>
        <div class="rowbtns"><button id="aXrayBtn" class="on">X-ray skin</button><span id="aSkinState" class="hintline"></span></div>
        <h4>Cut through</h4>
        <div class="seg" id="aSection">
          <button data-axis="off" class="on">Off</button>
          <button data-axis="side">Side</button>
          <button data-axis="front">Front</button>
          <button data-axis="top">Top</button>
        </div>
        <input id="aSecRange" type="range" min="0" max="100" value="50" aria-label="Section position">
        <div id="aSectionNote" class="hintline">No cut</div>
        <div class="chips" id="aCuts" style="margin:4px 0 2px">
          <button data-cut="head">Head plate</button>
          <button data-cut="chest">Chest plate</button>
          <button data-cut="abdomen">Abdomen plate</button>
          <button data-cut="pelvis">Pelvis plate</button>
        </div>
        <h4>Posters</h4>
        <div id="aGallery" class="pgallery"></div>
        <h4>Structures <span id="aStatus" class="hintline" style="font-weight:400;text-transform:none;letter-spacing:0"></span></h4>
        <input id="aSearch" type="search" placeholder="Search the atlas…" autocomplete="off">
        <button id="aClearSel" class="mini">Clear selection</button>
        <div class="plist" id="aStructList"></div>
        <p class="hintline" style="margin-top:10px;border-top:1px solid var(--line);padding-top:8px">Atlas model:
          <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener" style="color:#8bc2f5">open-anatomy-3d</a>
          (CC BY 4.0), adapted from BodyParts3D © DBCLS (CC BY 4.0), HuBMAP Human Reference Atlas (CC BY 4.0) and MakeHuman (CC0).
          Each structure is a separate mesh, so layers can be hidden, faded or cut away. Educational only — not medical advice.</p>
      </section>

'''

PROG_PANE = '''      <section class="pane" id="pane-programs">
        <p class="hintline">Your video library from the shared Dropbox folder, inventoried here: <b>16 programs</b>. Each card opens its folder in Dropbox, and <b>Show region on 3D model</b> jumps to that part of the body in the Atlas.</p>
        <p class="hintline" style="margin-top:-4px">The videos stay in Dropbox — this app only links to them and shows which anatomy each program trains.</p>
        <div id="programcards"></div>
        <p class="hintline" style="margin-top:8px;border-top:1px solid var(--line);padding-top:8px">Educational only. These are third-party video courses, not medical treatment; a doctor should assess pain that is new, severe or getting worse.</p>
      </section>

'''

sub('      <section class="pane" id="pane-pose">',
    ATLAS_PANE + PROG_PANE + '      <section class="pane" id="pane-pose">')

# ---------------- footer ----------------
sub('<footer id="credit"><b>Y2612 Health Exercises v2.2</b> · 3D model: human-muscle-rig © 2026 Robin Neubauer, CC BY 4.0 · adapted from BodyParts3D © Database Center for Life Science, CC BY 4.0</footer>',
    '<footer id="credit"><b>Y2612 Health Exercises v3.1</b> · Movement rig: human-muscle-rig © 2026 Robin Neubauer, CC BY 4.0 · Atlas: open-anatomy-3d, BodyParts3D © DBCLS, HuBMAP HRA, MakeHuman · CC BY 4.0 · educational, not medical advice</footer>')

# ---------------- imports ----------------
sub("import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';",
    "import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';\n"
    "import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';")

# ---------------- atlas JS ----------------
sub('// init\nresize();', block + '\n// init\nresize();')

# ---------------- resize hook ----------------
sub('''  renderer.setSize(w, h, false);
  if(pendingFit){''',
'''  renderer.setSize(w, h, false);
  if(aCam) aResize();
  if(pendingFit){''')

# ---------------- render loop ----------------
sub('''  if(mixer) mixer.update(dt);
  controls.update();
  renderer.render(scene, camera);
  if(showLabels && now - lastLabels > 42){ lastLabels = now; updateLabels(); updateOrganLabels(); }''',
'''  if(aActive && aReady){
    tickAtlas(dt);
    if(aDirty){
      renderer.render(aScene, aCam);
      updateAtlasLabels();
      aDirty = false;
    }
    return;
  }
  if(mixer) mixer.update(dt);
  controls.update();
  renderer.render(scene, camera);
  if(showLabels && now - lastLabels > 42){ lastLabels = now; updateLabels(); updateOrganLabels(); }''')

# ---------------- tabs: showPane ----------------
sub('''function buildTabs(){
  document.getElementById('tabs').addEventListener('click', e=>{
    const b = e.target.closest('button'); if(!b) return;
    document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on', x===b));
    const pane = b.dataset.pane;
    document.querySelectorAll('.pane').forEach(x=>x.classList.toggle('on', x.id === 'pane-'+pane));
    setPeelClick(pane === 'peel');
    setStretchMode(pane === 'stretch');
    hurtMode = pane === 'hurt';
    if(!hurtMode) stopProcedural();
    if(pane === 'peel') updatePeelUI();
  });
}''',
'''function buildTabs(){
  document.getElementById('tabs').addEventListener('click', e=>{
    const b = e.target.closest('button'); if(!b) return;
    showPane(b.dataset.pane);
  });
}
function showPane(pane){
  document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on', x.dataset.pane===pane));
  document.querySelectorAll('.pane').forEach(x=>x.classList.toggle('on', x.id === 'pane-'+pane));
  aSetActive(pane === 'atlas');
  if(pane === 'atlas'){ atlasScene(); if(!aReady) loadAtlas(); requestAnimationFrame(aResize); }
  setPeelClick(pane === 'peel');
  setStretchMode(pane === 'stretch');
  hurtMode = pane === 'hurt';
  if(!hurtMode) stopProcedural();
  if(pane === 'peel') updatePeelUI();
  if(pane === 'programs') buildPrograms();
  if(pane === 'atlas') aRenderGallery();
}
function openAtlasTab(preset){
  showPane('atlas');
  if(preset === 'organs'){
    const go = ()=>{ if(aReady){ aPreset('organs'); aSetRegion('whole'); aView([0.12,0.05,1]); } else setTimeout(go, 350); };
    go();
  }
}''')

# ---------------- gate the rig pointer handlers ----------------
sub('''stage.addEventListener('pointermove', e=>{
  if(e.buttons) { tip.style.display='none'; return; }''',
'''stage.addEventListener('pointermove', e=>{
  if(aActive) return;
  if(e.buttons) { tip.style.display='none'; return; }''')
sub('''renderer.domElement.addEventListener('pointerup', e=>{
  if(!downAt) return;''',
'''renderer.domElement.addEventListener('pointerup', e=>{
  if(aActive) return;
  if(!downAt) return;''')
sub('''renderer.domElement.addEventListener('dblclick', e=>{
  const r = stage.getBoundingClientRect();''',
'''renderer.domElement.addEventListener('dblclick', e=>{
  if(aActive) return;
  const r = stage.getBoundingClientRect();''')

# ---------------- organs buttons open the real meshes ----------------
sub('if(ob) ob.onclick = ()=> setOrgans(!organVisible);', "if(ob) ob.onclick = ()=> openAtlasTab('organs');")
sub("else if(t==='organs'){ setOrgans(!organVisible); }", "else if(t==='organs'){ openAtlasTab('organs'); }")

# ---------------- Big refits the atlas ----------------
sub("requestAnimationFrame(()=>{ resize(); fitStage(0.93); });\n  setTimeout(()=>{ if(fullMode){ resize(); fitStage(0.93); } }, 280);",
    "requestAnimationFrame(()=>{ resize(); if(aActive && aReady){ aResize(); aFrame(); } else fitStage(0.93); });\n"
    "  setTimeout(()=>{ if(fullMode){ resize(); if(aActive && aReady){ aResize(); aFrame(); } else fitStage(0.93); } }, 280);")

# ---------------- debug surface ----------------
sub("  get anchors(){return anchorOf}, get depth(){return depthOf},",
    "  get anchors(){return anchorOf}, get depth(){return depthOf},\n"
    "  atlas:{show:showPane, preset:aPreset, select:aSelect, layer:aSetLayer, section:aApplySection, load:loadAtlas, pick:aPick, focus:aFocus, view:aView, clear:aClearSel,\n"
    "    get ready(){return aReady}, get active(){return aActive}, get meshes(){return aMeshes}, get sel(){return aSel}, get layers(){return aLayerOn},\n"
    "    get scene(){return aScene}, get camera(){return aCam}, get controls(){return aCtl}, get xray(){return aXray}, get section(){return aSection},\n"
    "    get region(){return aRegion}, setRegion:aSetRegion, sliceRegion:aSliceRegion, savePoster:aSavePoster, snapshot:aSnapshotURL, get labelsOn(){return aLabelsOn},\n"
    "    get regionOf(){return (k)=>aRegionKeys.get(k)}}, programs:buildPrograms,")

# ---------------- boot ----------------
sub("buildTabs(); buildExercises(); buildPose(); buildMuscles(); buildCards(); buildPeelTab(); buildStretchUI(); setStretchMode(false); setPeelClick(false);",
    "buildTabs(); buildExercises(); buildPose(); buildMuscles(); buildCards(); buildPeelTab(); buildStretchUI(); setStretchMode(false); setPeelClick(false); aBindUI(); buildPrograms(); aRenderGallery();")

TPL.write_text(t)
print(f'template v3.1 built: {orig} -> {len(t)} bytes')
