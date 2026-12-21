"""Generate 1200x630 social preview images (EN + AR) in brand teal."""
from PIL import Image, ImageDraw, ImageFont
import os
ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "img")
os.makedirs(ROOT, exist_ok=True)
BG, FG, MUTED, ACCENT, BRAND = (14,13,18), (245,243,238), (172,170,180), (60,193,218), (8,146,177)
def _font(*candidates):
    for c in candidates:
        if os.path.exists(c):
            return c
    raise FileNotFoundError(candidates)

SANS_B = _font("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")
SANS = _font("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")
AR_B = _font("/usr/share/fonts/truetype/noto/NotoKufiArabic-Bold.ttf",
             "/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf",
             "/usr/share/fonts/truetype/noto/NotoNaskhArabic-Bold.ttf")
AR = _font("/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf",
           "/usr/share/fonts/truetype/noto/NotoKufiArabic-Bold.ttf",
           "/usr/share/fonts/truetype/noto/NotoNaskhArabic-Bold.ttf")

def base():
    img = Image.new("RGB", (1200, 630), BG)
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(300):  # soft teal glow bottom-right
        a = int(26 * (1 - i/300))
        d.ellipse([1200-150-i*2, 630-80-i*2, 1200+150+i*2, 630+220+i*2], fill=BRAND+(a//6,))
    d.rectangle([36, 36, 1164, 594], outline=BRAND+(160,), width=2)
    return img, d

def en():
    img, d = base()
    d.text((80, 76), "NEDL", font=ImageFont.truetype(SANS_B, 34), fill=FG)
    w = d.textlength("NEDL", font=ImageFont.truetype(SANS_B, 34))
    d.text((80+w, 76), "SALAH", font=ImageFont.truetype(SANS_B, 34), fill=ACCENT)
    d.text((80, 196), "Marketing that helps", font=ImageFont.truetype(SANS_B, 76), fill=FG)
    d.text((80, 288), "your business ", font=ImageFont.truetype(SANS_B, 76), fill=FG)
    w = d.textlength("your business ", font=ImageFont.truetype(SANS_B, 76))
    d.text((80+w, 288), "grow.", font=ImageFont.truetype(SANS_B, 76), fill=ACCENT)
    d.text((80, 430), "Marketing, design, websites, video and content.", font=ImageFont.truetype(SANS, 30), fill=MUTED)
    d.text((80, 478), "One person, remote, UAE and worldwide.", font=ImageFont.truetype(SANS, 30), fill=MUTED)
    d.ellipse([80, 540, 94, 554], fill=ACCENT)
    d.text((108, 532), "nedlsalah.github.io/Web-v1", font=ImageFont.truetype(SANS, 26), fill=MUTED)
    img.save(os.path.join(ROOT, "og-cover.png"), optimize=True)

def ar():
    img, d = base()
    d.text((1120, 76), "NEDLSALAH", font=ImageFont.truetype(SANS_B, 34), fill=ACCENT, anchor="ra")
    d.text((1120, 196), "تسويق يساعد عملك", font=ImageFont.truetype(AR_B, 76), fill=FG, anchor="ra", direction="rtl", language="ar")
    d.text((1120, 300), "على النمو", font=ImageFont.truetype(AR_B, 76), fill=ACCENT, anchor="ra", direction="rtl", language="ar")
    d.text((1120, 440), "تسويق وتصميم ومواقع وفيديو ومحتوى.", font=ImageFont.truetype(AR, 32), fill=MUTED, anchor="ra", direction="rtl", language="ar")
    d.text((1120, 492), "شخص واحد، عن بُعد، في الإمارات وخارجها.", font=ImageFont.truetype(AR, 32), fill=MUTED, anchor="ra", direction="rtl", language="ar")
    d.text((80, 532), "nedlsalah.github.io/Web-v1/ar", font=ImageFont.truetype(SANS, 26), fill=MUTED)
    img.save(os.path.join(ROOT, "og-cover-ar.png"), optimize=True)

en(); ar(); print("og images written")
