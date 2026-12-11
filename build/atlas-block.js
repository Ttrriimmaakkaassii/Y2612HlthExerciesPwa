
// ---------- ATLAS: full-body anatomy — skin, bones, muscles, organs, vessels, nerves ----------
// Model: open-anatomy-3d (CC BY 4.0), adapted from BodyParts3D © DBCLS (CC BY 4.0),
// HuBMAP Human Reference Atlas (CC BY 4.0) and MakeHuman (CC0). Each structure is a
// separate named mesh, so every layer can be shown, faded, isolated or cut away.
const ATLAS_CAT = APP.ATLAS || [];
const A_INFO = APP.ATLASINFO || {};
const atlasMeta = new Map(ATLAS_CAT.map(c=>[c.key, c]));
const A_SYSNAME = {skin:'Skin', skeleton:'Bones', muscles:'Muscles', organs:'Organs', vessels:'Vessels & blood', nerves:'Nerves'};
const A_SYSCOL = {skin:'#e9b596', skeleton:'#ece5d0', muscles:'#a8544a', organs:'#d98a80', vessels:'#c0392b', nerves:'#f2c14e'};
const A_WHAT = {
  brain:'Control centre: thought, movement, senses and memory.',
  cerebellum:'Coordinates balance and smooth, learned movement.',
  brainstem:'Relays the spinal cord to the brain; controls breathing and heart rate.',
  heart:'Four-chamber pump: about 70 beats a minute at rest, moving ~5 L of blood a minute.',
  lung_l:'Gas exchange — oxygen in, carbon dioxide out.',
  lung_r:'Gas exchange — oxygen in, carbon dioxide out.',
  bronchi:'The airway branches that carry air into each lung.',
  trachea:'Windpipe: carries air from the larynx to the bronchi.',
  larynx:'Voice box: the vocal folds sit here.',
  diaphragm:'The main breathing muscle — it flattens as you inhale.',
  liver:'Processes nutrients, stores energy, breaks down toxins and makes bile.',
  gallbladder:'Stores bile made by the liver and releases it to digest fat.',
  stomach:'Churns food with acid and enzymes, then passes it to the small intestine.',
  small_intestine:'Absorbs most nutrients; about 6 m long, coiled in the abdomen.',
  colon:'Reabsorbs water and salts and forms stool.',
  pancreas:'Makes digestive enzymes and the hormones insulin and glucagon.',
  spleen:'Filters blood and helps the immune response.',
  kidney_l:'Filters blood into urine and balances water and salts.',
  kidney_r:'Filters blood into urine and balances water and salts.',
  bladder:'Stores urine until you void.',
  ureter_l:'Carries urine from the kidney to the bladder.',
  ureter_r:'Carries urine from the kidney to the bladder.',
  esophagus:'Carries swallowed food from the throat to the stomach.',
  thyroid:'Sets the body\u2019s metabolic rate through thyroid hormone.',
  thymus:'Where T-lymphocytes mature; largest in childhood.',
  adrenal_l:'Stress hormones: cortisol and adrenaline.',
  adrenal_r:'Stress hormones: cortisol and adrenaline.',
  pituitary:'Master gland: controls growth, thyroid, adrenals and reproduction.',
  eye_l:'The globe: cornea, lens and retina turn light into nerve signals.',
  eye_r:'The globe: cornea, lens and retina turn light into nerve signals.',
  tongue:'Taste, speech and moving food around the mouth.',
  salivary_glands:'Moisten food and start starch digestion.',
  spinal_cord:'The main nerve cable between brain and body.',
  cranial_nerves:'Twelve pairs of nerves for the face, eyes, hearing, taste and voice.',
  aorta:'The body\u2019s largest artery, arching out of the left ventricle.',
  vena_cava_superior:'Returns blood from the head and arms to the heart.',
  vena_cava_inferior:'Returns blood from the trunk and legs to the heart.',
  coronary_arteries:'Supply the heart muscle itself.',
  pulmonary_vessels:'Carry blood between the heart and the lungs.',
  carotid_l:'Supplies the face and brain on the left.',
  carotid_r:'Supplies the face and brain on the right.',
  skull:'Protects the brain; the jaw and teeth sit on its lower part.',
  spine_cervical:'Seven neck vertebrae carrying the head.',
  spine_thoracic:'Twelve vertebrae that anchor the ribs.',
  spine_lumbar:'Five lower-back vertebrae that carry most body weight.',
  pelvis:'Ring of hip bones and sacrum linking the spine to the legs.',
  ribs_l:'Protect the heart and lungs; move with every breath.',
  ribs_r:'Protect the heart and lungs; move with every breath.',
  sternum:'Breastbone: the front anchor of the ribs.',
  mandible:'Lower jaw — the only movable bone of the skull.',
  femur_l:'Thigh bone: the longest, strongest bone in the body.',
  femur_r:'Thigh bone: the longest, strongest bone in the body.',
  humerus_l:'Upper arm bone, from shoulder to elbow.',
  humerus_r:'Upper arm bone, from shoulder to elbow.',
  scapula_l:'Shoulder blade — glides on the ribcage as the arm lifts.',
  scapula_r:'Shoulder blade — glides on the ribcage as the arm lifts.',
  clavicle_l:'Collarbone, the strut that holds the shoulder out.',
  clavicle_r:'Collarbone, the strut that holds the shoulder out.',
  patella_l:'Kneecap: improves the leverage of the quadriceps.',
  patella_r:'Kneecap: improves the leverage of the quadriceps.',
  teeth:'Cut, tear and grind food.',
  diaphragm_muscle:'Breathing muscle under the lungs.'
};

let aScene = null, aCam = null, aCtl = null, aRoot = null, aHome = null;
let aReady = false, aLoading = false, aActive = false, aFailed = false;
const aMeshes = [], aKeyMesh = new Map(), aKeyMat = new Map(), aKeyCol = new Map(), aKeyBox = new Map();
const aLayerOn = {skin:true, skeleton:true, muscles:true, organs:true, vessels:true, nerves:true};
const aHidden = new Set(), aFaded = new Set();
let aSel = null, aIsolate = false, aXray = true, aSpin = false, aSpinDir = 1;
let aSection = {axis:'off', pos:0.5};
let aLabelsOn = true;
let aRegion = 'whole';
const aRegionKeys = new Map();      // structure key -> region id
let aDirty = true;              // render the atlas only when something changed
const aClip = new THREE.Plane(new THREE.Vector3(-1,0,0), 0);
const aTip = document.getElementById('tip');
const aEl = id => document.getElementById(id);

function aHash(s){ let h=0; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))|0; return Math.abs(h); }

function atlasScene(){
  if(aScene) return;
  aScene = new THREE.Scene();
  aScene.environment = scene.environment;
  aCam = new THREE.PerspectiveCamera(30, 1, 0.01, 60);
  aCtl = new OrbitControls(aCam, renderer.domElement);
  aCtl.enableDamping = true; aCtl.dampingFactor = 0.13;
  aCtl.zoomSpeed = 1.2; aCtl.rotateSpeed = 0.8; aCtl.panSpeed = 0.85;
  aCtl.zoomToCursor = true; aCtl.screenSpacePanning = true;
  aCtl.minDistance = 0.04; aCtl.maxDistance = 6; aCtl.maxPolarAngle = Math.PI*0.995;
  aCtl.enabled = false;
  aCtl.addEventListener('change', ()=>{ aDirty = true; });
  aScene.add(new THREE.HemisphereLight(0xf2f6ff, 0x161d2b, 0.62));
  const k = new THREE.DirectionalLight(0xffffff, 1.9); k.position.set(1.6, 2.5, 2.2); aScene.add(k);
  const f = new THREE.DirectionalLight(0xc9dcff, 0.55); f.position.set(-2.2, 0.2, 1.4); aScene.add(f);
  const r = new THREE.DirectionalLight(0xffd3bd, 1.0); r.position.set(-0.6, 1.6, -2.6); aScene.add(r);
}
function aFrame(){
  const box = new THREE.Box3().setFromObject(aRoot);
  const size = box.getSize(new THREE.Vector3());
  const c = box.getCenter(new THREE.Vector3());
  const half = Math.tan(THREE.MathUtils.degToRad(aCam.fov)/2);
  const dV = (size.y*0.52)/half;
  const dH = (size.x*0.55)/(half*Math.max(0.25, aCam.aspect));
  const dist = Math.max(dV, dH)*1.06;
  aHome = {target:new THREE.Vector3(c.x, c.y, c.z), dist, size:size.clone(), box};
  aCtl.target.copy(aHome.target);
  aCam.position.set(c.x + dist*0.06, c.y + size.y*0.02, c.z + dist);
  aCam.near = Math.max(0.004, dist/160); aCam.far = dist*30; aCam.updateProjectionMatrix();
  aCtl.maxDistance = dist*2.6; aCtl.minDistance = dist*0.02;
  aCtl.update();
  if(aSpin) aDirty = true;
}
function aGroundShadow(box, size){
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const cx = cv.getContext('2d');
  const g = cx.createRadialGradient(64,64,4,64,64,62);
  g.addColorStop(0,'rgba(0,0,0,0.5)'); g.addColorStop(0.45,'rgba(0,0,0,0.22)'); g.addColorStop(1,'rgba(0,0,0,0)');
  cx.fillStyle = g; cx.fillRect(0,0,128,128);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({map:tex, transparent:true, depthWrite:false, opacity:0.8});
  const p = new THREE.Mesh(new THREE.PlaneGeometry(size*1.6, size*1.6), mat);
  p.rotation.x = -Math.PI/2;
  const c = box.getCenter(new THREE.Vector3());
  p.position.set(c.x, box.min.y + 0.003, c.z);
  p.renderOrder = -1;
  aScene.add(p);
}

const A_REGION_LABELS = {whole:'Whole body', head:'Head & neck', back:'Back & spine', chest:'Chest', abdomen:'Abdomen', pelvis:'Pelvis', arms:'Arms', legs:'Legs'};
const A_REGION_SETS = {
  head: ['skull','mandible','teeth','brain','cerebellum','brainstem','pituitary','eye_l','eye_r','salivary_glands','tongue','pharynx','larynx','cranial_nerves','trachea','neck_muscles_l','neck_muscles_r','spine_cervical'],
  chest: ['ribs_l','ribs_r','sternum','spine_thoracic','clavicle_l','clavicle_r','scapula_l','scapula_r','heart','lung_l','lung_r','bronchi','thymus','breast_l','breast_r','pulmonary_vessels','vena_cava_superior','coronary_arteries','diaphragm','chest_muscles_l','chest_muscles_r','intercostals_l','intercostals_r','shoulder_girdle_muscles_l','shoulder_girdle_muscles_r','trapezius_l','trapezius_r','aorta','arteries_thorax','veins_thorax'],
  back: ['back_muscles_l','back_muscles_r','spine_thoracic','spine_lumbar','spine_cervical','trapezius_l','trapezius_r','intercostals_l','intercostals_r','abdominal_muscles','shoulder_girdle_muscles_l','shoulder_girdle_muscles_r'],
  abdomen: ['spine_lumbar','liver','gallbladder','stomach','pancreas','spleen','kidney_l','kidney_r','adrenal_l','adrenal_r','colon','small_intestine','esophagus','ureter_l','ureter_r','abdominal_muscles','back_muscles_l','back_muscles_r','arteries_abdomen','veins_abdomen','vena_cava_inferior'],
  pelvis: ['pelvis','bladder','prostate','reproductive','uterus','vagina','ovary_l','ovary_r','fallopian_tubes','pelvic_floor','hip_l','hip_r','arteries_pelvis','veins_pelvis'],
  arms: ['humerus_l','humerus_r','forearm_l','forearm_r','hand_l','hand_r','deltoid_l','deltoid_r','upper_arm_muscles_l','upper_arm_muscles_r','forearm_muscles_l','forearm_muscles_r','hand_muscles_l','hand_muscles_r','shoulder_l','shoulder_r','elbow_l','elbow_r','wrist_l','wrist_r','arteries_arm_l','arteries_arm_r','veins_arm_l','veins_arm_r'],
  legs: ['femur_l','femur_r','patella_l','patella_r','lower_leg_l','lower_leg_r','foot_l','foot_r','quadriceps_l','quadriceps_r','hamstrings_l','hamstrings_r','gluteal_l','gluteal_r','adductors_l','adductors_r','iliopsoas_l','iliopsoas_r','calf_l','calf_r','shin_muscles_l','shin_muscles_r','foot_muscles_l','foot_muscles_r','hip_l','hip_r','knee_l','knee_r','ankle_l','ankle_r','arteries_leg_l','arteries_leg_r','veins_leg_l','veins_leg_r']
};
function aRegionOf(key){
  if(key === 'skin') return 'whole';
  for(const [reg, list] of Object.entries(A_REGION_SETS)) if(list.includes(key)) return reg;
  const m = key.match(/_(arm|leg)_[lr]$/);
  if(m) return m[1] === 'arm' ? 'arms' : 'legs';
  if(/_head|_neck/.test(key)) return 'head';
  if(/_thorax|_chest/.test(key)) return 'chest';
  if(/_abdomen/.test(key)) return 'abdomen';
  if(/_pelvis/.test(key)) return 'pelvis';
  return 'whole';
}
function aRegionBox(id){
  const box = new THREE.Box3();
  let any = false;
  for(const [key, o] of aKeyMesh){
    if(aRegionKeys.get(key) !== id) continue;
    const b = aKeyBox.get(key);
    if(!b) continue;
    box.union(b); any = true;
  }
  return any ? box : null;
}

function aBuildMaterials(){
  aRoot.updateMatrixWorld(true);
  aRoot.traverse(o=>{
    if(!o.isMesh) return;
    const key = o.name;
    const meta = atlasMeta.get(key);
    const sys = meta ? meta.system : 'muscles';
    let col = new THREE.Color(meta ? meta.color : A_SYSCOL[sys]);
    if(sys === 'muscles'){
      const h = aHash(key);
      col.offsetHSL(((h % 7) - 3) * 0.012, 0.05, -0.045 + ((h % 11) - 5) * 0.011);
    } else if(sys === 'organs'){
      const h = aHash(key);
      col.offsetHSL(0, 0, ((h % 9) - 4) * 0.012);
    }
    const mat = new THREE.MeshStandardMaterial({
      color: col.clone(),
      roughness: sys==='skeleton' ? 0.45 : sys==='vessels' ? 0.32 : sys==='nerves' ? 0.46 : sys==='skin' ? 0.58 : 0.66,
      metalness: 0.0,
      envMapIntensity: sys==='skin' ? 0.75 : 0.5
    });
    if(sys === 'skin'){ mat.clearcoat = 0.18; mat.clearcoatRoughness = 0.5; }
    o.material = mat;
    o.frustumCulled = false;
    o.castShadow = false;
    o.userData.sys = sys;
    o.userData.key = key;
    aMeshes.push(o);
    aKeyMesh.set(key, o);
    aKeyMat.set(key, mat);
    aKeyCol.set(key, col.clone());
    aKeyBox.set(key, new THREE.Box3().setFromObject(o));
    aRegionKeys.set(key, aRegionOf(key));
  });
}

function aApplyLayers(){
  if(!aRoot) return;
  let shown = 0;
  for(const o of aMeshes){
    const key = o.name, sys = o.userData.sys;
    const inRegion = aRegion === 'whole' || aRegionKeys.get(key) === aRegion || key === 'skin';
    const on = aLayerOn[sys] !== false && !aHidden.has(key) && inRegion;
    o.visible = on;
    if(!on) continue;
    shown++;
    const mat = aKeyMat.get(key);
    const faded = aFaded.has(key);
    if(sys === 'skin' && aXray && !faded){
      mat.transparent = true; mat.opacity = 0.14; mat.depthWrite = false;
      mat.roughness = 0.35; mat.envMapIntensity = 0.9;
    } else if(faded){
      mat.transparent = true; mat.opacity = 0.24; mat.depthWrite = false;
    } else {
      mat.transparent = false; mat.opacity = 1; mat.depthWrite = true;
    }
    mat.side = aSection.axis === 'off' ? THREE.FrontSide : THREE.DoubleSide;
    mat.needsUpdate = true;
  }
  const skinEl = aEl('aSkinState');
  if(skinEl) skinEl.textContent = shown + ' structures shown';
  aDirty = true;
}
function aApplySelection(){
  for(const [key, mat] of aKeyMat){
    const base = aKeyCol.get(key);
    if(!base) continue;
    const sel = aSel === key;
    if(sel){
      mat.color.copy(base);
      mat.emissive = base.clone();
      mat.emissiveIntensity = 0.5;
    } else if(aIsolate && aSel){
      mat.color.copy(base).multiplyScalar(0.34);
      mat.emissive = new THREE.Color(0,0,0);
      mat.emissiveIntensity = 0;
    } else {
      mat.color.copy(base);
      mat.emissive = new THREE.Color(0,0,0);
      mat.emissiveIntensity = 0;
    }
    mat.needsUpdate = true;
  }
  aDirty = true;
}
function aApplySection(){
  const on = aActive && aSection.axis !== 'off';
  const box = aHome ? aHome.box : null;
  if(on && box){
    const t = aSection.pos;
    if(aSection.axis === 'side'){
      aClip.normal.set(-1,0,0); aClip.constant = box.min.x + (box.max.x - box.min.x) * t;
    } else if(aSection.axis === 'front'){
      aClip.normal.set(0,0,-1); aClip.constant = box.min.z + (box.max.z - box.min.z) * t;
    } else {
      aClip.normal.set(0,-1,0); aClip.constant = box.min.y + (box.max.y - box.min.y) * t;
    }
    aClip.normalize();
  }
  for(const mat of aKeyMat.values()){
    mat.clippingPlanes = on ? [aClip] : null;
    mat.side = on ? THREE.DoubleSide : THREE.FrontSide;
    mat.needsUpdate = true;
  }
  if(aActive){ renderer.localClippingEnabled = true; }
  aDirty = true;
  const note = aEl('aSectionNote');
  if(note) note.textContent = on ? (aSection.axis === 'side' ? 'Sagittal cut' : aSection.axis === 'front' ? 'Coronal cut' : 'Transverse cut') : 'No cut';
}
function aLayersFromUI(){
  document.querySelectorAll('#aLayers button').forEach(b=>{
    const k = b.dataset.layer;
    b.classList.toggle('on', !!aLayerOn[k]);
  });
}
function aSetLayer(sys, on){
  aLayerOn[sys] = !!on;
  aLayersFromUI();
  aApplyLayers();
}
function aPreset(p){
  if(p === 'inside'){
    aLayerOn.skin = true; aXray = true;
    aLayerOn.skeleton = true; aLayerOn.muscles = false; aLayerOn.organs = true;
    aLayerOn.vessels = true; aLayerOn.nerves = true;
  } else if(p === 'organs'){
    aLayerOn.skin = false; aXray = false;
    aLayerOn.skeleton = true; aLayerOn.muscles = false; aLayerOn.organs = true;
    aLayerOn.vessels = true; aLayerOn.nerves = false;
  } else if(p === 'muscles'){
    aLayerOn.skin = false; aXray = false;
    aLayerOn.skeleton = false; aLayerOn.muscles = true; aLayerOn.organs = false;
    aLayerOn.vessels = false; aLayerOn.nerves = false;
  } else if(p === 'vessels'){
    aLayerOn.skin = false; aXray = false;
    aLayerOn.skeleton = false; aLayerOn.muscles = false; aLayerOn.organs = false;
    aLayerOn.vessels = true; aLayerOn.nerves = false;
  } else if(p === 'nerves'){
    aLayerOn.skin = false; aXray = false;
    aLayerOn.skeleton = false; aLayerOn.muscles = false; aLayerOn.organs = false;
    aLayerOn.vessels = false; aLayerOn.nerves = true;
  } else if(p === 'all'){
    for(const k of Object.keys(aLayerOn)) aLayerOn[k] = true;
    aXray = true;
  }
  aHidden.clear(); aFaded.clear();
  aLayersFromUI();
  aApplyLayers();
  aApplySelection();
  const xb = aEl('aXrayBtn');
  if(xb) xb.classList.toggle('on', aXray);
  aBuildLabelNodes();
}

function aBuildLabelNodes(){
  const host = aEl('atlasLabels'); if(!host) return;
  host.innerHTML = '';
  aLabelEls.clear();
  if(!aRoot) return;
  const keys = [];
  if(!aLabelsOn) return;
  for(const o of aMeshes){
    if(!o.visible) continue;
    const sys = o.userData.sys;
    if(sys === 'organs') keys.push(o.name);
    else if(sys === 'vessels' && !aLayerOn.organs && !aLayerOn.muscles) keys.push(o.name);
  }
  keys.sort((a,b)=>{
    const va = (aKeyBox.get(a) ? aKeyBox.get(a).getSize(new THREE.Vector3()).length() : 0);
    const vb = (aKeyBox.get(b) ? aKeyBox.get(b).getSize(new THREE.Vector3()).length() : 0);
    return vb - va;
  });
  const list = keys.slice(0, 16);
  if(aSel && !list.includes(aSel)) list.unshift(aSel);
  for(const k of list){
    const el = document.createElement('div');
    el.className = 'alab';
    const meta = atlasMeta.get(k);
    el.textContent = meta ? meta.label : k;
    if(meta) el.style.borderColor = meta.color;
    host.appendChild(el);
    aLabelEls.set(k, el);
  }
}
const aLabelEls = new Map();
function updateAtlasLabels(){
  if(!aRoot || !aActive) return;
  const r = stage.getBoundingClientRect();
  const placed = [];
  for(const [key, el] of aLabelEls){
    const o = aKeyMesh.get(key);
    if(!o || !o.visible){ el.style.display = 'none'; continue; }
    const b = aKeyBox.get(key);
    if(!b){ el.style.display = 'none'; continue; }
    const c = b.getCenter(new THREE.Vector3());
    const v = c.clone().project(aCam);
    if(v.z > 1 || v.z < -1){ el.style.display = 'none'; continue; }
    const x = (v.x*0.5+0.5)*r.width, y = (-v.y*0.5+0.5)*r.height;
    if(x < 30 || x > r.width-30 || y < 16 || y > r.height-16){ el.style.display = 'none'; continue; }
    const w = (el.textContent.length * 5.8) + 14, h = 17;
    let clash = false;
    for(const q of placed){
      if(Math.abs(q.x - x) < (q.w + w)/2 + 3 && Math.abs(q.y - y) < (q.h + h)/2 + 2){ clash = true; break; }
    }
    if(clash){ el.style.display = 'none'; continue; }
    placed.push({x, y, w, h});
    el.style.display = 'block';
    el.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%)`;
  }
}

function aPick(clientX, clientY){
  if(!aRoot) return null;
  const r = stage.getBoundingClientRect();
  const nd = new THREE.Vector2(((clientX - r.left)/r.width)*2 - 1, -((clientY - r.top)/r.height)*2 + 1);
  const ray = new THREE.Raycaster();
  ray.setFromCamera(nd, aCam);
  const vis = aMeshes.filter(o=>o.visible && o.material);
  const hits = ray.intersectObjects(vis, false);
  if(!hits.length) return null;
  for(const h of hits){
    const sys = h.object.userData.sys;
    if(sys === 'skin' && (aXray || h.object.material.opacity < 0.9)) continue;
    return {key:h.object.name, sys, point:h.point};
  }
  return {key:hits[0].object.name, sys:hits[0].object.userData.sys, point:hits[0].point};
}

function aFocus(key){
  aDirty = true;
  const o = aKeyMesh.get(key) || aRoot;
  const b = new THREE.Box3().setFromObject(o);
  const c = b.getCenter(new THREE.Vector3());
  const rad = Math.max(0.02, b.getSize(new THREE.Vector3()).length() * 0.5);
  const half = Math.tan(THREE.MathUtils.degToRad(aCam.fov)/2);
  const dist = Math.max(rad*2.4, rad/half*1.35);
  const dir = aCam.position.clone().sub(aCtl.target);
  if(dir.lengthSq() < 1e-5) dir.set(0.2, 0.05, 1);
  dir.normalize();
  aCtl.target.copy(c);
  aCam.position.copy(c).add(dir.multiplyScalar(dist));
  aCam.near = Math.max(0.003, Math.min(aCam.near, dist/200)); aCam.updateProjectionMatrix();
  aCtl.update();
}
function aView(dir, key){
  if(key){ aFocus(key); return; }
  const t = aHome ? aHome.target.clone() : new THREE.Vector3(0,0.95,0);
  const d = aHome ? aHome.dist : 2.4;
  aCtl.target.copy(t);
  aCam.position.copy(t).add(new THREE.Vector3(dir[0], dir[1], dir[2]).normalize().multiplyScalar(d));
  aCtl.update();
}
function aSelect(key, focus){
  aSel = key;
  aDirty = true;
  aApplyLayers();
  aApplySelection();
  const meta = atlasMeta.get(key);
  const card = aEl('acard');
  if(card && meta){
    card.querySelector('b').textContent = meta.label;
    card.querySelector('.cat').textContent = (A_SYSNAME[meta.system] || meta.system) + ' · ' + meta.category;
    card.querySelector('.what').textContent = A_WHAT[key] || 'A separate anatomical structure in this Atlas. Tap Isolate or Fade to see what lies around it.';
    card.querySelector('.sw').style.background = meta.color;
    const info = A_INFO[key] || {};
    const ir = card.querySelector('.irows');
    if(ir){
      const rows = [];
      if(info.la) rows.push(['Latin', info.la]);
      if(info.supply) rows.push(['Blood supply', info.supply]);
      if(info.nerve) rows.push(['Nerve supply', info.nerve]);
      if(info.relations) rows.push(['Relations', info.relations]);
      ir.innerHTML = rows.map(r=>`<div class="irow"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('');
      ir.style.display = rows.length ? 'block' : 'none';
    }
    const rel = card.querySelector('.rel');
    if(rel){
      const list = (info.related || []).filter(k=>aKeyMesh.has(k));
      rel.innerHTML = list.length
        ? `<div class="rh">Related on the model</div><div class="rchips">${list.map(k=>`<button data-rel="${k}">${(atlasMeta.get(k)||{}).label||k}</button>`).join('')}</div>`
        : '';
    }
    const colInp = card.querySelector('#aColor');
    if(colInp) colInp.value = '#' + aKeyCol.get(key).getHexString();
    card.querySelector('.sw').style.background = meta.color;
    card.querySelector('[data-a="hide"]').textContent = aHidden.has(key) ? 'Show' : 'Hide';
    card.querySelector('[data-a="fade"]').textContent = aFaded.has(key) ? 'Solid' : 'Fade';
    card.querySelector('[data-a="iso"]').textContent = aIsolate ? 'Isolate off' : 'Isolate';
    card.style.display = 'block';
  }
  if(focus) aFocus(key);
  const row = document.querySelector(`#aStructList [data-key="${key}"]`);
  if(row){
    document.querySelectorAll('#aStructList .srow').forEach(x=>x.classList.remove('on'));
    row.classList.add('on');
    row.scrollIntoView({block:'nearest'});
  }
  aBuildLabelNodes();
}
function aClearSel(){
  aSel = null;
  aDirty = true; aIsolate = false;
  const card = aEl('acard'); if(card) card.style.display = 'none';
  aApplySelection(); aBuildLabelNodes();
  document.querySelectorAll('#aStructList .srow').forEach(x=>x.classList.remove('on'));
}
function aSetRegion(id){
  if(!aReady) return;
  aRegion = id || 'whole';
  document.querySelectorAll('#aRegions button').forEach(b=>b.classList.toggle('on', b.dataset.region === aRegion));
  aApplyLayers();
  if(aRegion === 'whole'){
    if(aHome){ aCtl.target.copy(aHome.target); if(aActive) aFrame(); }
  } else {
    const box = aRegionBox(aRegion);
    if(box){
      const c = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const rad = Math.max(0.05, Math.max(size.y, size.x)*0.5);
      const half = Math.tan(THREE.MathUtils.degToRad(aCam.fov)/2);
      const d = Math.max(rad/half*1.2, 0.22);
      const dir = aCam.position.clone().sub(aCtl.target);
      if(dir.lengthSq() < 1e-5) dir.set(0.12, 0.05, 1);
      aCtl.target.copy(c);
      aCam.position.copy(c).add(dir.normalize().multiplyScalar(d));
      aCam.near = Math.max(0.003, d/120); aCam.updateProjectionMatrix();
      aCtl.update();
    }
  }
  aDirty = true;
  aBuildLabelNodes();
  const st = aEl('aSectionNote');
  if(st && aSection.axis !== 'off') aSectionNoteRefresh();
}
function aSectionNoteRefresh(){
  const t = aSection.axis === 'side' ? 'Sagittal cut' : aSection.axis === 'front' ? 'Coronal cut' : aSection.axis === 'top' ? 'Transverse cut' : 'No cut';
  const el = aEl('aSectionNote'); if(el) el.textContent = t + (aRegion !== 'whole' ? ' · ' + (A_REGION_LABELS[aRegion]||aRegion) : '');
}
function aSliceRegion(id){
  if(!aHome) return;
  aSetRegion(id);
  const box = aRegionBox(id);
  if(!box) return;
  const w = aHome.box.max.x - aHome.box.min.x;
  const pos = ((box.getCenter(new THREE.Vector3()).x - aHome.box.min.x) / (w || 1));
  aSection = {axis:'side', pos: Math.min(0.95, Math.max(0.05, pos))};
  document.querySelectorAll('#aSection button[data-axis]').forEach(b=>b.classList.toggle('on', b.dataset.axis === 'side'));
  aApplySection();
  // look square at the cut surface so it reads as a plate
  const dirs = {side:[1,0.03,0.05], front:[0.03,0.03,1], top:[0.03,1,0.03]};
  const dir = dirs[aSection.axis] || dirs.side;
  const c = box.getCenter(new THREE.Vector3());
  const dist = aCam.position.distanceTo(aCtl.target) || 0.6;
  aCtl.target.copy(c);
  aCam.position.copy(c).add(new THREE.Vector3(dir[0],dir[1],dir[2]).normalize().multiplyScalar(dist));
  aCtl.update();
  aDirty = true;
}
function aSnapshotURL(){
  if(!aActive || !aReady) return null;
  aDirty = true;
  renderer.render(aScene, aCam);
  try{
    const src = renderer.domElement;
    const out = document.createElement('canvas');
    out.width = src.width; out.height = src.height;
    const cx = out.getContext('2d');
    const g = cx.createRadialGradient(out.width*0.5, out.height*0.1, 20, out.width*0.5, out.height*0.55, out.height*1.1);
    g.addColorStop(0, '#16233a'); g.addColorStop(1, '#0a1019');
    cx.fillStyle = g; cx.fillRect(0, 0, out.width, out.height);
    cx.drawImage(src, 0, 0);
    cx.font = '600 ' + Math.round(out.width*0.016) + 'px system-ui, sans-serif';
    cx.fillStyle = 'rgba(232,238,248,0.55)';
    cx.fillText('Y2612 Health Exercises · Atlas v3.1', Math.round(out.width*0.02), out.height - Math.round(out.height*0.03));
    if(aSel && atlasMeta.get(aSel)){
      cx.fillStyle = 'rgba(255,201,139,0.9)';
      cx.fillText(atlasMeta.get(aSel).label, Math.round(out.width*0.02), out.height - Math.round(out.height*0.062));
    }
    return out.toDataURL('image/png');
  }catch(e){ return null; }
}
function aPosterStore(){ try{ return JSON.parse(localStorage.getItem('y2612-posters') || '[]'); }catch(e){ return []; } }
function aPosterSave(url){
  try{
    const list = aPosterStore();
    list.unshift({url, at: Date.now()});
    localStorage.setItem('y2612-posters', JSON.stringify(list.slice(0, 6)));
  }catch(e){}
  aRenderGallery();
}
function aSavePoster(){
  const url = aSnapshotURL();
  if(!url){ toast('Open the Atlas first'); return; }
  const a = document.createElement('a');
  a.href = url; a.download = 'anatomy-poster-' + new Date().toISOString().slice(0,16).replace(/[:T]/g,'-') + '.png';
  document.body.appendChild(a); a.click(); a.remove();
  aPosterSave(url);
  toast('Poster saved to your downloads');
}
function aRenderGallery(){
  const host = aEl('aGallery'); if(!host) return;
  const list = aPosterStore();
  host.innerHTML = list.length ? '' : '<span class="hintline">No posters yet — open the Atlas, frame a view and press Poster.</span>';
  list.forEach((p, i)=>{
    const d = document.createElement('div'); d.className = 'pth';
    d.innerHTML = `<img src="${p.url}" alt="Saved anatomy poster ${i+1}"><button title="Delete">×</button>`;
    d.querySelector('img').onclick = ()=>{
      const a = document.createElement('a'); a.href = p.url; a.download = 'anatomy-poster.png'; a.click();
    };
    d.querySelector('button').onclick = ()=>{
      const l = aPosterStore().filter((_, j)=> j !== i);
      try{ localStorage.setItem('y2612-posters', JSON.stringify(l)); }catch(e){}
      aRenderGallery();
    };
    host.appendChild(d);
  });
}

// ---------- 3. programs from the shared library ----------
function buildPrograms(){
  const host = document.getElementById('programcards');
  if(!host) return;
  const progs = APP.PROGRAMS || [];
  host.innerHTML = '';
  progs.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'pcard';
    card.innerHTML = `<div class="ptop"><b>${p.title}</b><span class="ptag">${p.tag}</span></div>
      <div class="pmeta">${p.parts} video files · ${(A_REGION_LABELS[p.region]||p.region)}</div>
      <p>${p.blurb}</p>
      <div class="pbtns"><button data-model="1">Show region on 3D model</button><a href="${p.url}" target="_blank" rel="noopener">Open videos in Dropbox ↗</a></div>`;
    card.querySelector('[data-model]').onclick = ()=>{
      showPane('atlas');
      const run = ()=>{ if(!aReady){ setTimeout(run, 400); return; } aPreset('inside'); aSetRegion(p.region); };
      run();
    };
    host.appendChild(card);
  });
}

function aSetActive(on){
  aActive = !!on;
  if(aActive){
    atlasScene();
    if(!aCtl) return;
    if(!aReady && !aLoading) loadAtlas();
    controls.enabled = false;
    aCtl.enabled = true;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.15));
    resize();
    document.body.classList.add('atlas-mode');
    const card0 = aEl('acard');
    if(card0 && aSel) card0.style.display = 'block';
    requestAnimationFrame(()=>{ aResize(); });
    const hint = aEl('hint');
    if(hint) hint.textContent = 'drag = rotate · scroll / pinch = zoom · right-drag = pan · click any structure for its name · Section cuts it open';
    aApplySection();
    aApplyLayers();
  } else {
    if(aCtl) aCtl.enabled = false;
    controls.enabled = true;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.9));
    resize();
    document.body.classList.remove('atlas-mode');
    const card1 = aEl('acard');
    if(card1) card1.style.display = 'none';
    for(const mat of aKeyMat.values()){ mat.clippingPlanes = null; mat.needsUpdate = true; }
    const hint = aEl('hint');
    if(hint) hint.textContent = 'drag = rotate · scroll / pinch = zoom · right-drag = pan · click a muscle for its name · Peel tab: tap to peel';
    const tip = aEl('tip'); if(tip) tip.style.display = 'none';
  }
}
function aResize(){
  if(!aCam) return;
  aDirty = true;
  const w = Math.max(1, stage.clientWidth), h = Math.max(1, stage.clientHeight);
  aCam.aspect = w/h; aCam.updateProjectionMatrix();
}

function atlasProgress(p){
  const bar = aEl('aProgress');
  if(!bar) return;
  if(p === null){ bar.style.display = 'none'; return; }
  bar.style.display = 'block';
  bar.querySelector('i').style.width = Math.round(p*100) + '%';
}
function loadAtlas(){
  if(aReady || aLoading) return;
  aLoading = true;
  atlasScene();
  const box = aEl('aStatus');
  if(box) box.textContent = 'Loading the anatomy atlas (7.6 MB)…';
  atlasProgress(0.05);
  const gl = new GLTFLoader();
  gl.setMeshoptDecoder(MeshoptDecoder);
  gl.load('anatomy-male.glb?v=3.0', gltf=>{
    aRoot = gltf.scene;
    aScene.add(aRoot);
    aBuildMaterials();
    aFrame();
    aGroundShadow(aHome.box, Math.max(aHome.size.x, aHome.size.z));
    aReady = true; aLoading = false;
    atlasProgress(null);
    const st = aEl('aStatus');
    if(st) st.textContent = aMeshes.length + ' structures loaded';
    aBuildStructList();
    aApplyLayers();
    if(aActive){ aApplySection(); aApplyLayers(); }
    aBuildLabelNodes();
    aPreset('inside');
    aView([0.08, 0.03, 1]);
    aDirty = true;
    const load = aEl('loading'); if(load) load.style.display = 'none';
  }, ev=>{
    if(ev && ev.total) atlasProgress(Math.min(0.95, ev.loaded/ev.total));
    else if(ev && ev.loaded) atlasProgress(Math.min(0.95, ev.loaded/8000000));
  }, err=>{
    aLoading = false;
    aFailed = true;
    atlasProgress(null);
    const st = aEl('aStatus');
    if(st) st.textContent = 'Could not load the atlas model — check the connection and reopen this tab.';
    const l = aEl('loading'); if(l) l.style.display = 'none';
    console.warn('atlas load failed', err);
  });
}

function aBuildStructList(){
  const host = aEl('aStructList'); if(!host) return;
  host.innerHTML = '';
  const order = ['skin','skeleton','muscles','organs','vessels','nerves'];
  const groups = new Map(order.map(s=>[s, []]));
  for(const c of ATLAS_CAT) if(aKeyMesh.has(c.key)) (groups.get(c.system) || []).push(c);
  for(const sys of order){
    const arr = groups.get(sys) || [];
    if(!arr.length) continue;
    const h = document.createElement('div');
    h.className = 'sgroup';
    h.innerHTML = `<span><i style="background:${A_SYSCOL[sys]}"></i>${A_SYSNAME[sys]}<b>${arr.length}</b></span>`;
    host.appendChild(h);
    for(const c of arr){
      const b = document.createElement('button');
      b.className = 'srow';
      b.dataset.key = c.key;
      b.dataset.sys = sys;
      b.innerHTML = `<span class="dot" style="background:${c.color}"></span>${c.label}`;
      b.onclick = ()=>{
        if(aLayerOn[sys] === false){ aLayerOn[sys] = true; aLayersFromUI(); }
        aHidden.delete(c.key);
        aSelect(c.key, true);
      };
      host.appendChild(b);
    }
  }
  const search = aEl('aSearch');
  if(search) search.oninput = ()=>{
    const q = search.value.trim().toLowerCase();
    let visibleGroup = null, any = false;
    for(const el of host.children){
      if(el.classList.contains('sgroup')){
        if(visibleGroup) visibleGroup.style.display = visibleGroup._any ? '' : 'none';
        visibleGroup = el; visibleGroup._any = false;
      } else {
        const hit = !q || el.textContent.toLowerCase().includes(q);
        el.style.display = hit ? '' : 'none';
        if(hit){ any = true; if(visibleGroup){ visibleGroup._any = true; } }
      }
    }
    if(visibleGroup) visibleGroup.style.display = visibleGroup._any ? '' : 'none';
    if(!q) for(const el of host.querySelectorAll('.sgroup')) el.style.display = '';
  };
}

function aBindUI(){
  document.getElementById('aLayers').addEventListener('click', e=>{
    const b = e.target.closest('button[data-layer]'); if(!b) return;
    aSetLayer(b.dataset.layer, !aLayerOn[b.dataset.layer]);
  });
  document.querySelectorAll('#aPresets button').forEach(b=>{
    b.onclick = ()=> aPreset(b.dataset.preset);
  });
  const xb = aEl('aXrayBtn');
  if(xb) xb.onclick = ()=>{ aXray = !aXray; xb.classList.toggle('on', aXray); aApplyLayers(); };
  document.querySelectorAll('#aSection button[data-axis]').forEach(b=>{
    b.onclick = ()=>{
      aSection.axis = b.dataset.axis;
      document.querySelectorAll('#aSection button[data-axis]').forEach(x=>x.classList.toggle('on', x===b));
      aApplySection();
    };
  });
  const sec = aEl('aSecRange');
  if(sec) sec.oninput = ()=>{ aSection.pos = +sec.value/100; aApplySection(); };
  document.querySelectorAll('#aViews button[data-av]').forEach(b=>{
    b.onclick = ()=>{
      const v = b.dataset.av;
      if(v === 'spin'){ aSpin = !aSpin; b.classList.toggle('on', aSpin); return; }
      if(v === 'whole'){ aFrame(); return; }
      if(v === 'head'){ aFocus('skull'); return; }
      if(v === 'torso'){ aFocus('ribs_l'); return; }
      if(v === 'pelvis'){ aFocus('pelvis'); return; }
      if(v === 'zoomin' || v === 'zoomout'){
        const f = v === 'zoomin' ? 0.74 : 1.34;
        const off = aCam.position.clone().sub(aCtl.target);
        const len = THREE.MathUtils.clamp(off.length()*f, aCtl.minDistance*1.02, aCtl.maxDistance*0.98);
        aCam.position.copy(aCtl.target).add(off.setLength(len));
        aCtl.update(); return;
      }
      if(v === 'big'){ setBig(!fullMode); return; }
      const dirs = {front:[0,0,1], back:[0,0,-1], left:[-1,0,0], right:[1,0,0], top:[0,1,0.001]};
      if(dirs[v]) aView(dirs[v]);
      aDirty = true;
    };
  });
  document.querySelectorAll('#aRegions button').forEach(b=>{
    b.onclick = ()=> aSetRegion(b.dataset.region);
  });
  document.querySelectorAll('#aCuts button[data-cut]').forEach(b=>{
    b.onclick = ()=> aSliceRegion(b.dataset.cut);
  });
  const pbtn = aEl('aPosterBtn');
  if(pbtn) pbtn.onclick = ()=> aSavePoster();
  const lbtn = aEl('aLabelsBtn');
  if(lbtn) lbtn.onclick = ()=>{ aLabelsOn = !aLabelsOn; lbtn.classList.toggle('on', aLabelsOn); aBuildLabelNodes(); aDirty = true; };
  const colInp = aEl('aColor');
  if(colInp) colInp.oninput = ()=>{
    if(!aSel) return;
    const c = new THREE.Color(colInp.value);
    aKeyCol.set(aSel, c);
    const mat = aKeyMat.get(aSel); if(mat){ mat.color.copy(c); mat.needsUpdate = true; }
    aDirty = true;
  };
  const creset = aEl('aColorReset');
  if(creset) creset.onclick = ()=>{
    if(!aSel) return;
    const meta = atlasMeta.get(aSel); if(!meta) return;
    aKeyCol.set(aSel, new THREE.Color(meta.color));
    aApplySelection(); aDirty = true;
  };
  document.getElementById('acard').addEventListener('click', e=>{
    const relB = e.target.closest('button[data-rel]');
    if(relB){ aSelect(relB.dataset.rel, true); return; }
    const b = e.target.closest('button'); if(!b || !aSel) return;
    const act = b.dataset.a;
    if(act === 'hide'){
      if(aHidden.has(aSel)) aHidden.delete(aSel); else aHidden.add(aSel);
      aApplyLayers(); aSelect(aSel);
    } else if(act === 'fade'){
      if(aFaded.has(aSel)) aFaded.delete(aSel); else aFaded.add(aSel);
      aApplyLayers(); aSelect(aSel);
    } else if(act === 'iso'){
      aIsolate = !aIsolate; aApplySelection(); aSelect(aSel);
    } else if(act === 'focus'){
      aFocus(aSel);
    } else if(act === 'close'){
      aClearSel();
    }
  });
  const clr = aEl('aClearSel');
  if(clr) clr.onclick = ()=> aClearSel();
}

// pointer handling for the atlas canvas
stage.addEventListener('pointermove', e=>{
  if(!aActive || !aReady) return;
  if(e.buttons) return;
  const now = performance.now();
  if(now - aLastHover < 60) return;
  aLastHover = now;
  const hit = aPick(e.clientX, e.clientY);
  if(hit){
    const meta = atlasMeta.get(hit.key);
    aTip.textContent = (meta ? meta.label : hit.key) + '  ·  tap for details';
    const r = stage.getBoundingClientRect();
    aTip.style.left = (e.clientX - r.left) + 'px';
    aTip.style.top = (e.clientY - r.top) + 'px';
    aTip.style.display = 'block';
    renderer.domElement.style.cursor = 'pointer';
  } else { aTip.style.display = 'none'; renderer.domElement.style.cursor = 'grab'; }
});
let aLastHover = 0;
renderer.domElement.addEventListener('pointerup', e=>{
  if(!aActive || !aReady || !aDownAt) return;
  const moved = Math.hypot(e.clientX - aDownAt.x, e.clientY - aDownAt.y);
  aDownAt = null;
  if(moved > 6) return;
  const hit = aPick(e.clientX, e.clientY);
  if(!hit){ aClearSel(); return; }
  aSelect(hit.key, false);
});
let aDownAt = null;
renderer.domElement.addEventListener('pointerdown', e=>{
  if(aActive) aDownAt = {x:e.clientX, y:e.clientY};
});
renderer.domElement.addEventListener('dblclick', e=>{
  if(!aActive || !aReady) return;
  const hit = aPick(e.clientX, e.clientY);
  if(hit){ aSel = hit.key; aFocus(hit.key); aSelect(hit.key, false); }
});
function tickAtlas(dt){
  if(!aActive || !aReady) return;
  if(aSpin){
    aDirty = true;
    const off = aCam.position.clone().sub(aCtl.target);
    const ang = dt * 0.25 * aSpinDir;
    off.applyAxisAngle(new THREE.Vector3(0,1,0), ang);
    aCam.position.copy(aCtl.target).add(off);
  }
  aCtl.update();
}
