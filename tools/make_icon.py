"""Draws the Rowfire icon: a wall row (wood, stone, iron) firing lasers up at a slime.

  python tools/make_icon.py
Writes store/icon-512.png, the adaptive-icon layers and legacy mipmaps.
"""
import math
import os

from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RES = os.path.join(ROOT, 'app', 'src', 'main', 'res')
INK = (40, 22, 30)


def lerp(a, b, t):
    t = max(0.0, min(1.0, t))
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(len(a)))


def background(S):
    im = Image.new('RGBA', (S, S))
    d = ImageDraw.Draw(im)
    top, mid, bot = (40, 52, 110), (92, 60, 140), (255, 120, 60)
    for y in range(S):
        t = y / S
        col = lerp(top, mid, t / 0.6) if t < 0.6 else lerp(mid, bot, (t - 0.6) / 0.4)
        d.line([(0, y), (S, y)], fill=col + (255,))
    glow = Image.new('RGBA', (S, S))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([S * 0.1, S * 0.05, S * 0.9, S * 0.75], fill=(255, 190, 90, 90))
    glow = glow.filter(ImageFilter.GaussianBlur(S * 0.12))
    return Image.alpha_composite(im, glow)


def block(d, x, y, s, kind):
    r = int(s * 0.16)
    ow = max(2, int(s * 0.07))
    d.rounded_rectangle([x - ow, y - ow, x + s + ow, y + s + ow], r + ow, fill=INK + (255,))
    if kind == 'wood':
        d.rounded_rectangle([x, y, x + s, y + s], r, fill=(205, 140, 75, 255))
        for i in (1, 2):
            d.line([(x + 2, y + s * i / 3), (x + s - 2, y + s * i / 3)], fill=(110, 60, 20, 255), width=max(2, int(s * 0.05)))
        d.rectangle([x + r, y + s * 0.05, x + s - r, y + s * 0.12], fill=(240, 190, 120, 255))
        for (a, b) in [(0.18, 0.18), (0.82, 0.18), (0.18, 0.82), (0.82, 0.82)]:
            d.ellipse([x + s * a - s * 0.05, y + s * b - s * 0.05, x + s * a + s * 0.05, y + s * b + s * 0.05], fill=(90, 50, 20, 255))
    elif kind == 'stone':
        d.rounded_rectangle([x, y, x + s, y + s], r, fill=(170, 182, 198, 255))
        w = max(2, int(s * 0.05))
        d.line([(x, y + s / 2), (x + s, y + s / 2)], fill=(80, 88, 104, 255), width=w)
        d.line([(x + s * 0.55, y), (x + s * 0.55, y + s / 2)], fill=(80, 88, 104, 255), width=w)
        d.line([(x + s * 0.25, y + s / 2), (x + s * 0.25, y + s)], fill=(80, 88, 104, 255), width=w)
        d.line([(x + s * 0.8, y + s / 2), (x + s * 0.8, y + s)], fill=(80, 88, 104, 255), width=w)
        d.rectangle([x + s * 0.08, y + s * 0.07, x + s * 0.45, y + s * 0.14], fill=(225, 232, 240, 255))
    else:
        d.rounded_rectangle([x, y, x + s, y + s], r, fill=(115, 130, 152, 255))
        d.polygon([(x + s * 0.15, y + s), (x + s * 0.5, y), (x + s * 0.68, y), (x + s * 0.33, y + s)], fill=(175, 190, 210, 255))
        d.rounded_rectangle([x + s * 0.14, y + s * 0.14, x + s * 0.86, y + s * 0.86], int(s * 0.08), outline=(40, 48, 62, 255), width=max(2, int(s * 0.04)))
        for (a, b) in [(0.24, 0.24), (0.76, 0.24), (0.24, 0.76), (0.76, 0.76)]:
            d.ellipse([x + s * a - s * 0.06, y + s * b - s * 0.06, x + s * a + s * 0.06, y + s * b + s * 0.06], fill=(220, 228, 238, 255))


def slime(im, cx, cy, s):
    d = ImageDraw.Draw(im)
    ow = int(s * 0.06)
    body = [cx - s * 0.5, cy - s * 0.45, cx + s * 0.5, cy + s * 0.4]
    d.ellipse([body[0] - ow, body[1] - ow, body[2] + ow, body[3] + ow], fill=INK + (255,))
    d.ellipse(body, fill=(95, 214, 74, 255))
    d.ellipse([cx - s * 0.3, cy - s * 0.35, cx - s * 0.1, cy - s * 0.22], fill=(200, 255, 190, 255))
    for dx in (-0.18, 0.18):
        ex = cx + dx * s
        d.ellipse([ex - s * 0.12, cy - s * 0.14, ex + s * 0.12, cy + s * 0.12], fill=(255, 255, 255, 255))
        d.ellipse([ex - s * 0.065, cy - s * 0.05, ex + s * 0.065, cy + s * 0.09], fill=(25, 25, 40, 255))
    # surprised mouth
    d.ellipse([cx - s * 0.06, cy + s * 0.14, cx + s * 0.06, cy + s * 0.27], fill=(25, 25, 40, 255))


def foreground(S, full):
    im = Image.new('RGBA', (S, S))
    s = S * 0.2
    x0 = S * 0.5 - s * 1.5 - S * 0.02
    y0 = S * 0.66
    gap = S * 0.02
    beams = [(255, 181, 71), (95, 227, 255), (255, 92, 225)]
    kinds = ['wood', 'stone', 'iron']
    # lasers
    bl = Image.new('RGBA', (S, S))
    bd = ImageDraw.Draw(bl)
    for i in range(3):
        cx = x0 + i * (s + gap) + s / 2
        bd.rectangle([cx - s * 0.3, 0, cx + s * 0.3, y0], fill=beams[i] + (210,))
    bl = bl.filter(ImageFilter.GaussianBlur(S * 0.012))
    im = Image.alpha_composite(im, bl)
    cd = ImageDraw.Draw(im)
    for i in range(3):
        cx = x0 + i * (s + gap) + s / 2
        cd.rectangle([cx - s * 0.1, 0, cx + s * 0.1, y0], fill=(255, 255, 255, 235))
    # the slime being zapped in the middle beam
    slime(im, S * 0.5, S * 0.3, S * 0.3)
    d = ImageDraw.Draw(im)
    for (x, y, k) in [(0.26, 0.2, 0.04), (0.74, 0.16, 0.035), (0.7, 0.42, 0.03), (0.3, 0.44, 0.025)]:
        k2 = k * 0.3
        P = lambda a, b: (a * S, b * S)
        d.polygon([P(x, y - k), P(x + k2, y - k2), P(x + k, y), P(x + k2, y + k2), P(x, y + k), P(x - k2, y + k2), P(x - k, y), P(x - k2, y - k2)], fill=(255, 255, 255, 245))
    for i in range(3):
        block(d, x0 + i * (s + gap), y0, s, kinds[i])
    return im


def scale_center(im, f):
    S = im.size[0]
    n = int(S * f)
    out = Image.new('RGBA', (S, S))
    out.paste(im.resize((n, n), Image.LANCZOS), ((S - n) // 2, (S - n) // 2))
    return out


def main():
    os.makedirs(os.path.join(ROOT, 'store'), exist_ok=True)
    big = 1024
    store = Image.alpha_composite(background(big), foreground(big, full=True))
    store.convert('RGB').resize((512, 512), Image.LANCZOS).save(os.path.join(ROOT, 'store', 'icon-512.png'))
    nod = os.path.join(RES, 'drawable-nodpi')
    os.makedirs(nod, exist_ok=True)
    fg = scale_center(foreground(big, full=False), 0.78).resize((432, 432), Image.LANCZOS)
    fg.save(os.path.join(nod, 'ic_launcher_fg.png'))
    background(432).convert('RGB').save(os.path.join(nod, 'ic_launcher_bg.png'))
    icon = Image.alpha_composite(background(big), scale_center(foreground(big, full=False), 0.86))
    sizes = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}
    for k, v in sizes.items():
        dd = os.path.join(RES, 'mipmap-' + k)
        os.makedirs(dd, exist_ok=True)
        icon.convert('RGB').resize((v, v), Image.LANCZOS).save(os.path.join(dd, 'ic_launcher.png'))
    print('icons written')


main()
