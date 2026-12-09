#!/usr/bin/env python3
"""Generate 1200x630 OG images for Jangan Klik Dulu."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
W, H = 1200, 630
CREAM = (255, 246, 229)
GREEN = (20, 92, 67)
GREEN2 = (27, 122, 87)
ORANGE = (194, 65, 12)
GOLD = (244, 185, 66)
INK = (33, 49, 42)
MUTED = (67, 88, 77)
WHITE = (255, 253, 247)

FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
]
REG_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
]

def font(size, bold=True):
    paths = FONT_CANDIDATES if bold else REG_CANDIDATES
    for p in paths:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def rounded(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)

def draw_phone(draw, x=790, y=72):
    # phone body
    rounded(draw, (x, y, x+300, y+486), 42, (23,63,53))
    rounded(draw, (x+18, y+28, x+282, y+458), 30, (255,247,230))
    rounded(draw, (x+105, y+10, x+195, y+24), 7, (13,45,37))
    draw.text((x+150, y+58), "HP Ibu", font=font(34), fill=GREEN, anchor="ma")
    # message card
    rounded(draw, (x+42, y+112, x+258, y+202), 20, WHITE, outline=(216,199,165), width=3)
    draw.ellipse((x+62, y+132, x+102, y+172), fill=(242,184,128))
    draw.arc((x+60, y+124, x+104, y+166), 180, 360, fill=(91,58,41), width=10)
    draw.line((x+118, y+140, x+232, y+140), fill=(138,109,75), width=9)
    draw.line((x+118, y+166, x+196, y+166), fill=(138,109,75), width=9)
    # stop pill
    rounded(draw, (x+48, y+228, x+252, y+292), 32, ORANGE)
    draw.text((x+150, y+248), "TAHAN DULU", font=font(23), fill=WHITE, anchor="ma")
    # safe card
    rounded(draw, (x+42, y+318, x+258, y+398), 20, (223,243,231))
    draw.line((x+70, y+358, x+92, y+380), fill=(23,114,69), width=10)
    draw.line((x+92, y+380, x+128, y+336), fill=(23,114,69), width=10)
    draw.line((x+146, y+346, x+228, y+346), fill=(82,112,95), width=8)
    draw.line((x+146, y+372, x+202, y+372), fill=(82,112,95), width=8)
    draw.ellipse((x+132, y+416, x+168, y+452), outline=(185,168,136), width=4)

def base_image():
    img = Image.new("RGB", (W,H), CREAM)
    d = ImageDraw.Draw(img, "RGBA")
    # soft circles / home feel
    d.ellipse((-180,-190,360,350), fill=(244,185,66,90))
    d.ellipse((880,360,1370,850), fill=(27,122,87,55))
    d.ellipse((610,-160,940,170), fill=(194,65,12,28))
    # floor arc
    d.pieslice((-200,430,760,900), 180, 360, fill=(47,125,91,42))
    draw_phone(d)
    return img, d

def save_main():
    img, d = base_image()
    d.text((64,58), "JANGAN KLIK", font=font(76), fill=GREEN)
    d.text((64,138), "DULU!", font=font(76), fill=ORANGE)
    d.text((66,232), "Don't Tap Yet!", font=font(42), fill=INK)
    d.text((66,292), "Satu Hari di HP Ibu", font=font(34), fill=MUTED)
    d.text((66,336), "One Day in Mom's Phone", font=font(30, False), fill=MUTED)
    rounded(d, (64,404,470,470), 33, GREEN)
    d.text((267,420), "POIDH Bounty #1586", font=font(30), fill=WHITE, anchor="ma")
    d.text((66,502), "Spot the signs. Protect your family.", font=font(28, False), fill=MUTED)
    img.save(ROOT/"og.png", optimize=True)

def save_band(band, label_id, label_en):
    img, d = base_image()
    d.text((64,54), "JANGAN KLIK DULU!", font=font(52), fill=GREEN)
    d.text((66,122), "Don't Tap Yet!", font=font(34), fill=ORANGE)
    d.text((64,196), f"Skor {band}", font=font(86), fill=INK)
    d.text((66,302), label_id, font=font(38), fill=GREEN)
    d.text((66,352), label_en, font=font(30, False), fill=MUTED)
    rounded(d, (64,430,470,496), 33, GREEN)
    d.text((267,446), "POIDH Bounty #1586", font=font(30), fill=WHITE, anchor="ma")
    d.text((66,528), "Can you protect Mom's phone?", font=font(28, False), fill=MUTED)
    out = ROOT/"s"/band/"og.png"
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, optimize=True)

if __name__ == "__main__":
    save_main()
    save_band("0-49", "Latihan bareng yuk", "Keep practising together")
    save_band("50-69", "Belajar cepat", "Learning fast")
    save_band("70-84", "Mata elang", "Sharp eye")
    save_band("85-94", "Penjaga keluarga", "Family guardian")
    save_band("95-100", "Penjaga keluarga", "Family guardian")
    print("Wrote og.png and 5 score-band og.png files")
