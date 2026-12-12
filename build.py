#!/usr/bin/env python3
"""Builds demo/ (a limited copy) and ABC-Play.html (single file) from the full app.
Run after editing index.html, data.js or images.js:  python3 build.py"""
import json, re, shutil
from pathlib import Path

root = Path(__file__).resolve().parent
read = lambda f: (root / f).read_text(encoding='utf-8')
def write(f, text): (root / f).write_text(text, encoding='utf-8')
def swap(text, old, new, count=1):
    assert text.count(old) == count, f'expected {count} of {old!r}'
    return text.replace(old, new)

# The only content the demo ships. Change these lines to change the demo.
DEMO = {'A': ['Apple', 'Aeroplane', 'Auto'], 'B': ['Ball', 'Banana', 'Butterfly'],
        'C': ['Cat', 'Car', 'Cow'], 'D': ['Dog', 'Duck', 'Diya'], 'E': ['Elephant', 'Egg', 'Eagle']}

index, data, images = read('index.html'), read('data.js'), read('images.js')
IMAGES = json.loads(images[images.index('{'):images.rindex('}') + 1])

demo = root / 'demo'
demo.mkdir(exist_ok=True)
rows, used = [], {}
for letter, names in DEMO.items():
    line = re.search(rf'^{letter}:"(.*)",?$', data, re.M)[1]
    have = {item.split(' ', 1)[1]: item.split(' ', 1)[0] for item in line.split('|')}
    rows.append(f'{letter}:"' + '|'.join(f'{have[n]} {n}' for n in names) + '"')
    used.update({have[n]: IMAGES[have[n]] for n in names})
write('demo/data.js', 'const ALPHABET = {\n' + ',\n'.join(rows) + '\n};\nconst DRAWINGS = {};\n')
write('demo/images.js', images.split('\n')[0] + '\nconst IMAGES=' + json.dumps(used, ensure_ascii=False) + ';\n')

page = swap(index, '<title>ABC Play</title>', '<title>ABC Play Demo</title>')
page = swap(page, 'content="ABC Play">', 'content="ABC Demo">')
page = swap(page, '<h1>A B C</h1>', '<h1>A B C</h1><p style="text-align:center;font-weight:800">Free demo: letters A to E</p>')
page = swap(page, "'abc-progress'", "'abc-demo-progress'", 2)
page = swap(page, '<h2>For parents</h2>', '<h2>For parents</h2>\n  <p>This free demo has letters A to E with a few words each.</p>')
page = swap(page, 'Install ABC Play</button>', 'Install the demo</button>')
page = swap(page, "'ABC Play is installed. ✔'", "'The demo is installed. ✔'")
page = swap(page, 'an ABC Play icon', 'an ABC Demo icon')
write('demo/index.html', page)

manifest = json.loads(read('manifest.webmanifest'))
manifest.update(name='ABC Play Demo', short_name='ABC Demo')
write('demo/manifest.webmanifest', json.dumps(manifest, indent=2))
for f in ['icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'LICENSE-images.txt']:
    shutil.copy(root / f, demo / f)
version = re.search(r"const V='abc-(v\d+)'", read('sw.js'))[1]
sw = read('sw.js')
sw = swap(sw, f"'abc-{version}'", f"'abcdemo-{version}'")
sw = swap(sw, "startsWith('abc-')", "startsWith('abcdemo-')")
sw = swap(sw, "||url.pathname.startsWith(new URL('demo/',registration.scope).pathname)", '')
sw = swap(sw, '  // The demo has its own service worker and cache.\n', '')
write('demo/sw.js', sw)

# Single-file copy of the full app.
one = index
for name, text in (('data', data), ('images', images)):
    one = swap(one, f'<script src="{name}.js"></script>', f'<script>\n{text}</script>')
one = re.sub(r'<link rel="manifest"[^\n]*\n', '', one)
one = swap(one, '<head>', '<head><!--\n' + read('LICENSE-images.txt') + '-->')
write('ABC-Play.html', one)
print('Built demo/ with', len(used), 'pictures, and ABC-Play.html')
