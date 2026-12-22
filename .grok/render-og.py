#!/usr/bin/env python3
"""Flat poster share card for Lienzo. Exact 1200×630, palette-locked."""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
INK = (0x12, 0x11, 0x0F)
CREAM = (0xF6, 0xF1, 0xE7)
AMBER = (0xE8, 0xA3, 0x17)

REG = "/workspace/.grok/fonts/InstrumentSerif-Regular.ttf"
ITAL = "/workspace/.grok/fonts/InstrumentSerif-Italic.ttf"

im = Image.new("RGB", (W, H), INK)
d = ImageDraw.Draw(im)

# Amber L-stretcher around a cream sheet, with a line of ink between them.
left, top, right, bottom = 78, 58, 1122, 572
thick = 48
gap = 16
d.rectangle((left, top, left + thick, bottom), fill=AMBER)
foot_top = bottom - thick
d.rectangle((left, foot_top, right, bottom), fill=AMBER)
sheet = (left + thick + gap, top, right, foot_top - gap)
d.rectangle(sheet, fill=CREAM)


def crop(x, y, hx, hy):
    arm, t = 20, 2
    if hx > 0:
        d.rectangle([x, y, x + arm, y + t], fill=AMBER)
    else:
        d.rectangle([x - arm, y, x, y + t], fill=AMBER)
    if hy > 0:
        d.rectangle([x, y, x + t, y + arm], fill=AMBER)
    else:
        d.rectangle([x, y - arm, x + t, y], fill=AMBER)


m = 28
crop(m, m, 1, 1)
crop(W - m, m, -1, 1)
crop(m, H - m, 1, -1)
crop(W - m, H - m, -1, -1)

title = "Lienzo"
sub = "estudio gráfico"

# Wordmark spans a little over half the card, still inside the sheet.
target_w = 680
size = 120
title_font = ImageFont.truetype(REG, size)
while size < 420:
    nxt = ImageFont.truetype(REG, size + 2)
    bb = d.textbbox((0, 0), title, font=nxt)
    if bb[2] - bb[0] > target_w:
        break
    size += 2
    title_font = nxt

sub_font = ImageFont.truetype(ITAL, 42)
tb = d.textbbox((0, 0), title, font=title_font)
sb = d.textbbox((0, 0), sub, font=sub_font)
tw, th = tb[2] - tb[0], tb[3] - tb[1]
sw, sh = sb[2] - sb[0], sb[3] - sb[1]
rule_w, rule_h, gap1, gap2 = 128, 4, 22, 18
block_h = th + gap1 + rule_h + gap2 + sh

sx0, sy0, sx1, sy1 = sheet
scx = (sx0 + sx1) / 2
scy = (sy0 + sy1) / 2
block_top = scy - block_h / 2

title_x = scx - tw / 2 - tb[0]
title_y = block_top - tb[1]
d.text((title_x, title_y), title, font=title_font, fill=INK)

rule_y = block_top + th + gap1
d.rectangle([scx - rule_w / 2, rule_y, scx + rule_w / 2, rule_y + rule_h], fill=AMBER)

sub_x = scx - sw / 2 - sb[0]
sub_y = rule_y + rule_h + gap2 - sb[1]
d.text((sub_x, sub_y), sub, font=sub_font, fill=INK)

ink_box = d.textbbox((title_x, title_y), title, font=title_font)
sub_box = d.textbbox((sub_x, sub_y), sub, font=sub_font)
print("title_font", size)
print("title_box", tuple(round(v, 1) for v in ink_box), "w", round(ink_box[2] - ink_box[0], 1), "frac", round((ink_box[2] - ink_box[0]) / W, 3))
print("sub_box", tuple(round(v, 1) for v in sub_box))
print("sheet", sheet)
print(
    "pads",
    {
        "card_l": round(ink_box[0], 1),
        "card_r": round(W - ink_box[2], 1),
        "card_t": round(ink_box[1], 1),
        "card_b": round(H - sub_box[3], 1),
        "sheet_l": round(ink_box[0] - sheet[0], 1),
        "sheet_r": round(sheet[2] - ink_box[2], 1),
        "sheet_t": round(ink_box[1] - sheet[1], 1),
        "sheet_b": round(sheet[3] - sub_box[3], 1),
    },
)

im.save("/workspace/.grok/og-raw.png", "PNG")
print("wrote /workspace/.grok/og-raw.png")
