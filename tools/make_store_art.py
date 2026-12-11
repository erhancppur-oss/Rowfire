"""Builds Play Store art from emulator captures in store/raw:  python tools/make_store_art.py

Captures come from a debug build:  adb shell am start -n com.maximasoft.rowfire/.MainActivity --es hash demo63.12.fire[.tr]
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, 'store', 'raw')
OUT = os.path.join(ROOT, 'store')
INK = (36, 20, 40)
FONT = 'C:/Windows/Fonts/seguibl.ttf'


def font(sz):
    return ImageFont.truetype(FONT, sz)


def grad(W, H, cols):
    im = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(im)
    for y in range(H):
        t = y / (H - 1) * (len(cols) - 1)
        i = min(int(t), len(cols) - 2)
        f = t - i
        c = tuple(int(cols[i][k] + (cols[i + 1][k] - cols[i][k]) * f) for k in range(3))
        d.line([(0, y), (W, y)], fill=c)
    return im


def rays(im, cx, cy, n=18, alpha=30):
    W, H = im.size
    lay = Image.new('RGBA', im.size)
    d = ImageDraw.Draw(lay)
    R = max(W, H) * 1.5
    for i in range(n):
        a0, a1 = i / n * 2 * math.pi, (i + 0.5) / n * 2 * math.pi
        d.polygon([(cx, cy), (cx + math.cos(a0) * R, cy + math.sin(a0) * R), (cx + math.cos(a1) * R, cy + math.sin(a1) * R)], fill=(255, 255, 255, alpha))
    return Image.alpha_composite(im.convert('RGBA'), lay)


def toy_text(d, xy, text, f, fill, stroke=10, anchor='mm', shadow=8):
    x, y = xy
    d.text((x, y + shadow), text, font=f, fill=INK, anchor=anchor, stroke_width=stroke, stroke_fill=INK)
    d.text((x, y), text, font=f, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=INK)


SHOTS = {
    'en': [
        ('demo63.12.fire', 'FILL THE ROW,\nFIRE THE LASERS!'),
        ('demo3.6.fire', 'BUILD YOUR WALL\nBLOCK BY BLOCK'),
        ('demo27.12.fire', 'WOOD, STONE\n& IRON BLOCKS'),
        ('demo20.40', 'STOP THE MONSTER\nWAVES'),
        ('levels', '100 LEVELS IN\n10 WORLDS'),
        ('shop', 'BOOSTERS &\nUPGRADES'),
        ('menu', 'EASY TO LEARN,\nHARD TO PUT DOWN'),
    ],
    'tr': [
        ('demo63.12.fire.tr', 'SATIRI DOLDUR,\nLAZERİ ATEŞLE!'),
        ('demo3.6.fire.tr', 'DUVARINI BLOK\nBLOK ÖR'),
        ('demo27.12.fire.tr', 'TAHTA, TAŞ VE\nDEMİR BLOKLAR'),
        ('demo20.40.tr', 'CANAVAR\nDALGALARINI DURDUR'),
        ('levels.tr', '10 DÜNYADA\n100 BÖLÜM'),
        ('shop.tr', 'GÜÇLENDİRİCİLER\nVE GELİŞTİRMELER'),
        ('menu.tr', 'ÖĞRENMESİ KOLAY,\nBIRAKMASI ZOR'),
    ],
}
PALETTES = [[(255, 140, 70), (120, 60, 160)], [(70, 110, 220), (40, 30, 90)], [(255, 120, 60), (255, 200, 90)], [(90, 70, 190), (255, 110, 120)]]


def screenshots(lang):
    os.makedirs(os.path.join(OUT, 'screenshots', lang), exist_ok=True)
    W, H = 1080, 1920
    for i, (name, cap) in enumerate(SHOTS[lang], 1):
        bg = grad(W, H, PALETTES[i % len(PALETTES)])
        bg = rays(bg, W / 2, 230, alpha=34)
        d = ImageDraw.Draw(bg)
        lines = cap.split('\n')
        for k, ln in enumerate(lines):
            toy_text(d, (W / 2, 110 + k * 108), ln, font(88 if len(ln) <= 15 else 68), (255, 210, 63) if k == 0 else (255, 255, 255), stroke=9, shadow=8)
        shot = Image.open(os.path.join(RAW, name + '.png')).convert('RGB')
        shot = shot.crop((0, 0, shot.size[0], shot.size[1] - 162))  # drop the banner strip
        top = 320
        sh = H - top - 46
        sw = int(shot.size[0] * sh / shot.size[1])
        shot = shot.resize((sw, sh), Image.LANCZOS)
        x = (W - sw) // 2
        frame = Image.new('RGBA', (sw + 36, sh + 36), (0, 0, 0, 0))
        ImageDraw.Draw(frame).rounded_rectangle([0, 0, sw + 35, sh + 35], radius=46, fill=INK + (255,))
        bg.alpha_composite(frame, (x - 18, top - 18 + 12))
        bg.alpha_composite(frame, (x - 18, top - 18))
        mask = Image.new('L', (sw, sh))
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, sw - 1, sh - 1], radius=32, fill=255)
        bg.paste(shot, (x, top), mask)
        bg.convert('RGB').save(os.path.join(OUT, 'screenshots', lang, f'{i:02d}-{name}.png'))
    print('screenshots done', lang)


def feature():
    W, H = 1024, 500
    bg = grad(W, H, [(40, 52, 110), (92, 60, 140), (255, 120, 60)])
    bg = rays(bg, 800, 250, n=20, alpha=38)
    shot = Image.open(os.path.join(RAW, 'demo63.12.fire.png')).convert('RGB')
    shot = shot.crop((0, 0, 1080, 2048)).resize((230, 436), Image.LANCZOS)
    card = Image.new('RGBA', (254, 460), INK + (255,))
    m = Image.new('L', (230, 436))
    ImageDraw.Draw(m).rounded_rectangle([0, 0, 229, 435], 18, fill=255)
    card.paste(shot, (12, 12), m)
    cm = Image.new('L', card.size)
    ImageDraw.Draw(cm).rounded_rectangle([0, 0, card.size[0] - 1, card.size[1] - 1], 26, fill=255)
    card.putalpha(cm)
    card = card.rotate(-6, expand=True, resample=Image.BICUBIC)
    bg.alpha_composite(card, (700, 10))
    icon = Image.open(os.path.join(OUT, 'icon-512.png')).convert('RGBA').resize((150, 150), Image.LANCZOS)
    im = Image.new('L', (150, 150))
    ImageDraw.Draw(im).rounded_rectangle([0, 0, 149, 149], 34, fill=255)
    icon.putalpha(im)
    sh = Image.new('RGBA', (158, 158), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle([0, 0, 157, 157], 38, fill=INK + (255,))
    bg.alpha_composite(sh, (52, 38))
    bg.alpha_composite(icon, (56, 42))
    d = ImageDraw.Draw(bg)
    toy_text(d, (230, 112), 'ROWFIRE', font(96), (255, 227, 77), stroke=8, shadow=8, anchor='lm')
    toy_text(d, (60, 290), 'BUILD THE WALL.', font(58), (255, 255, 255), stroke=7, shadow=6, anchor='lm')
    toy_text(d, (60, 370), 'FILL THE ROW. FIRE!', font(64), (255, 140, 60), stroke=8, shadow=7, anchor='lm')
    bg.convert('RGB').save(os.path.join(OUT, 'feature-1024x500.png'))
    print('feature done')


screenshots('en')
screenshots('tr')
feature()
