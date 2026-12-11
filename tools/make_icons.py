"""Make the SAADI app icons: the white SAADI logo (lifted from the SAADI Hub's pink icon) on SAADI purple.
Run from the repo root: python -I tools/make_icons.py ../SAADIHUB/icon-512.png"""
import sys
from PIL import Image, ImageDraw

src = Image.open(sys.argv[1]).convert('RGB').resize((512, 512))
# The logo is white on pink (#F20779-ish): the green channel goes 7 -> 255, so it gives the logo's alpha.
alpha = src.getchannel('G').point(lambda g: max(0, min(255, round((g - 10) * 255 / 245))))
logo = Image.new('RGBA', (512, 512), (255, 255, 255, 0)); logo.putalpha(alpha)
logo.save('img/saadi-logo-512.png')

def bg(size):
    top, bot = (0x6A, 0x2A, 0x8C), (0x2C, 0x0E, 0x40)
    im = Image.new('RGBA', (size, size)); d = ImageDraw.Draw(im)
    for y in range(size):
        t = y / (size - 1); d.line([(0, y), (size, y)], fill=tuple(round(a + (b - a) * t) for a, b in zip(top, bot)) + (255,))
    # the 7-colour bar along the top
    cols = ['#E84187', '#F8D438', '#E88230', '#0071B3', '#01AFB8', '#6AA525', '#90276A']
    h = max(4, size // 28)
    for i, c in enumerate(cols):
        d.rectangle([round(i * size / 7), 0, round((i + 1) * size / 7), h], fill=c)
    return im

def icon(size, scale):
    im = bg(size); s = round(size * scale); lg = logo.resize((s, s), Image.LANCZOS)
    im.alpha_composite(lg, ((size - s) // 2, (size - s) // 2 + size // 40)); return im.convert('RGB')

icon(512, 1.0).save('img/icon-512.png'); icon(192, 1.0).save('img/icon-192.png')
icon(512, 0.78).save('img/icon-maskable-512.png'); icon(180, 1.0).save('img/apple-touch-icon.png')
icon(32, 1.0).save('img/favicon-32.png')
print('icons written')
