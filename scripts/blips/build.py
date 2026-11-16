"""
Rebuilds the Blip Library's sprite sheet and data from the FiveM game references.

    pip install pillow
    python scripts/blips/build.py

Run it when a game update adds blips. It downloads the current sprite list and
images from citizenfx/fivem-docs, rebuilds public/tools/blips/blips.webp, and
rewrites the two data files. Labels, pictures, categories and tags already in
.vitepress/theme/data/blips.json are kept; sprites that are new get a
placeholder entry and are listed at the end so they can be tagged by hand.

Images are cached in scripts/blips/.cache (gitignored), so a rerun only
downloads what is new.
"""
import colorsys
import json
import math
import os
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

from PIL import Image, ImageSequence

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CACHE = os.path.join(os.path.dirname(__file__), '.cache')
DATA = os.path.join(ROOT, '.vitepress', 'theme', 'data')
SHEET = os.path.join(ROOT, 'public', 'tools', 'blips', 'blips.webp')
SOURCE = 'https://raw.githubusercontent.com/citizenfx/fivem-docs/master'

CELL, COLS, GUTTER = 64, 30, 2  # BlipSprite.vue / blips.css assume these
STRIDE = CELL + 2 * GUTTER


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'blip-library-build'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def parse(md):
    blips_part, colour_part = md.split('## Blip colors', 1)
    live = re.sub(r'<!--.*?-->', '', blips_part, flags=re.S)  # commented-out IDs draw nothing
    sprites = [
        {'id': int(m.group(3)), 'name': m.group(4).strip(), 'file': m.group(1)}
        for m in re.finditer(
            r'<img src="/blips/([^"]+)" alt="([^"]+)"></div></div><span><strong>(\d+)</strong><br>([^<]+)</span>', live)
    ]
    colours = [
        {'key': m.group(2).strip(), 'hex': m.group(1).lower(), 'name': m.group(3).strip()}
        for m in re.finditer(
            r'background-color:\s*(#[0-9a-fA-F]{6})\s*"\s*></div><span><strong>([^<]+)</strong><br>([^<]+)</span>',
            colour_part)
    ]
    return sprites, colours


def download(files):
    os.makedirs(CACHE, exist_ok=True)
    todo = [f for f in set(files) if not os.path.exists(os.path.join(CACHE, f))]

    def one(f):
        with open(os.path.join(CACHE, f), 'wb') as out:
            out.write(fetch(f'{SOURCE}/static/blips/{f}'))

    with ThreadPoolExecutor(16) as pool:
        list(pool.map(one, todo))
    print(f'downloaded {len(todo)} new images, {len(set(files)) - len(todo)} cached')


def opaque(im):
    return sum(1 for p in im.getchannel('A').getdata() if p > 128)


def best_frame(path):
    """First frame for stills; for animations the frame showing the most of the sprite."""
    frames = [f.convert('RGBA') for f in ImageSequence.Iterator(Image.open(path))]
    return max(frames, key=opaque) if len(frames) > 1 else frames[0]


def to_cell(im):
    w, h = im.size
    # 32px is the game's own radar size: keep its padding by doubling, fit anything bigger.
    scale = min(CELL / w, CELL / h) if max(w, h) > 32 else 2
    nw, nh = max(1, round(w * scale)), max(1, round(h * scale))
    im = im.resize((nw, nh), Image.LANCZOS)
    cell = Image.new('RGBA', (CELL, CELL), (0, 0, 0, 0))
    cell.paste(im, ((CELL - nw) // 2, (CELL - nh) // 2), im)
    return cell


def is_red_square(im):
    """The reference marks IDs it has no artwork for with a solid red square."""
    px = [p for p in im.getdata() if p[3] > 200]
    if not px or len(px) < 0.6 * im.size[0] * im.size[1]:
        return False
    return sum(1 for p in px if p[0] > 200 and p[1] < 60 and p[2] < 60) / len(px) > 0.9


def own_colours(cell):
    px = [p for p in cell.getdata() if p[3] > 128]
    if not px:
        return False
    sat = 0
    for r, g, b, _ in px:
        _, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        sat += s > 0.35 and v > 0.25
    return sat / len(px) > 0.08


def write_lines(path, rows):
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write('[\n' + ',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in rows) + '\n]\n')


def main():
    sprites, colours = parse(fetch(f'{SOURCE}/content/docs/game-references/blips.md').decode('utf-8'))
    print(f'{len(sprites)} sprites, {len(colours)} colour entries in the reference')
    download([s['file'] for s in sprites])

    known_path = os.path.join(DATA, 'blips.json')
    known = {b['id']: b for b in json.load(open(known_path, encoding='utf-8'))} if os.path.exists(known_path) else {}

    sheet = Image.new('RGBA', (COLS * STRIDE, math.ceil(len(sprites) / COLS) * STRIDE), (0, 0, 0, 0))
    out, untagged = [], []
    for i, s in enumerate(sprites):
        raw = best_frame(os.path.join(CACHE, s['file']))
        cell = to_cell(raw)
        blank = is_red_square(raw) or opaque(cell) == 0
        if not blank:
            sheet.paste(cell, ((i % COLS) * STRIDE + GUTTER, (i // COLS) * STRIDE + GUTTER))
        k = known.get(s['id'])
        if not k or k['name'] != s['name']:
            untagged.append(s)
            k = {'label': s['name'].removeprefix('radar_').replace('_', ' ').capitalize(),
                 'looks': None, 'cat': 'markers', 'tags': []}
        entry = {'id': s['id'], 'name': s['name'], 'label': k['label'], 'looks': None if blank else k['looks'],
                 'cat': k['cat'], 'tags': k['tags'], 'cell': i}
        if blank:
            entry['blank'] = True
        if s['file'].endswith('.gif'):
            entry['anim'] = True
        if not blank and own_colours(cell):
            entry['multi'] = True
        out.append(entry)

    os.makedirs(os.path.dirname(SHEET), exist_ok=True)
    sheet.save(SHEET, 'WEBP', quality=88, alpha_quality=100, method=6)
    write_lines(known_path, out)

    by_id = {}
    for c in colours:
        base = int(c['key'].split()[0])
        e = by_id.setdefault(base, {'id': base, 'hex': None, 'name': None, 'transparent': False, 'variants': []})
        if c['key'].isdigit():
            e.update(hex=c['hex'], name=c['name'], transparent=c['name'].lower().startswith('transparent'))
        else:
            e['variants'].append({'kind': 'friendly' if 'friendly' in c['key'] else 'enemy', 'hex': c['hex'], 'name': c['name']})
    write_lines(os.path.join(DATA, 'blip-colours.json'), [by_id[k] for k in sorted(by_id)])

    print(f'wrote {len(out)} sprites ({sum(1 for e in out if e.get("blank"))} without artwork), '
          f'{len(by_id)} colours, sheet {os.path.getsize(SHEET) // 1024} KB')
    if untagged:
        print(f'\n{len(untagged)} sprites need a label, picture, category and tags in blips.json:')
        for s in untagged:
            print(f"  {s['id']}  {s['name']}")
    return 0


if __name__ == '__main__':
    sys.exit(main())
