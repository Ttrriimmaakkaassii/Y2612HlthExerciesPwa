#!/usr/bin/env python3
"""Assemble the single-file 3D muscle studio from template + rig metadata + base64 model."""
import base64, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
RIG = ROOT / '3d' / 'human-muscle-rig-1.0.0'
BUILD = ROOT / 'build'
OUT = ROOT / 'muscle-studio-3d.html'

meta = json.load(open(RIG / 'human-muscle-rig.json'))
data = json.load(open(BUILD / 'data.json'))

structs = [{'id': s['id'], 'cell': s['cell'], 'layer': s['layer'], 'base': s['base'],
            'en': s['names']['en'], 'la': s['names'].get('la', ''), 'side': s.get('side', ''),
            'grp': s.get('group', '')}
           for s in meta['structures']]
groups = [{'id': g['id'], 'n': g['names']['en'], 'ss': g['structures']} for g in meta['groups']]
joints = [{'name': j['name'], 'dof': j.get('dof', {}), 'limits': j.get('limits', {})}
          for j in meta['joints']]

app = {
    'STRUCTS': structs,
    'GROUPS': groups,
    'EX': data['EX'],
    'INJURY': data['INJURY'],
    'PREGNANCY': data['PREGNANCY'],
    'REMEDIES': data['REMEDIES'],
    'PAL': {k: meta['palette'][k] for k in ('cells', 'cellPixels', 'rows', 'width', 'height', 'shadeMin')},
    'LAYERS': [{'id': l['id'], 'cells': l['cells'], 'defaultColor': l['defaultColor']} for l in meta['layers']],
    'JOINTMETA': joints,
}

# full-body atlas catalog (open-anatomy-3d / BodyParts3D, CC BY 4.0)
cat = json.load(open(ROOT / 'atlas' / 'catalog.json'))
app['ATLAS'] = [{'key': c['key'], 'label': c['label'], 'system': c['system'],
                 'category': c['category'], 'color': c['color']} for c in cat]

# anatomy reference text for the structure card (Latin name, blood/nerve supply, relations)
info = json.load(open(BUILD / 'atlas-info.json'))
app['ATLASINFO'] = {k: v for k, v in info.items() if not k.startswith('_')}

# the user's own Dropbox video library, inventoried for the Programs tab
progs = json.load(open(BUILD / 'programs.json'))
app['PROGRAMS'] = progs['programs']

tpl = open(BUILD / 'template.html').read()
model_b64 = base64.b64encode(open(RIG / 'human-muscle-rig.glb', 'rb').read()).decode('ascii')

# keep JSON safe inside a script tag
app_json = json.dumps(app, ensure_ascii=False).replace('</', '<\\/')
html = tpl.replace('__APPDATA__', app_json).replace('__MODELB64__', model_b64)
open(OUT, 'w').write(html)

print(f'wrote {OUT}  {OUT.stat().st_size/1e6:.2f} MB  (model {len(model_b64)/1e6:.2f} MB base64)')
