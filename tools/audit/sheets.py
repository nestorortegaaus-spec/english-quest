# Hojas de contacto para la auditoría: cada dibujo con su palabra en inglés y en castellano, 48 por hoja.
# Uso: python3 tools/audit/sheets.py out/newart.json out/
import json, sys, os
from PIL import Image, ImageDraw, ImageFont
items = json.load(open(sys.argv[1])); out = sys.argv[2]
try: f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 13)
except Exception: f = ImageFont.load_default()
C, R, S = 8, 6, 150
for si in range(0, len(items), C * R):
    sh = Image.new('RGB', (C * S, R * (S + 34)), 'white'); dr = ImageDraw.Draw(sh)
    for j, it in enumerate(items[si:si + C * R]):
        x, y = (j % C) * S, (j // C) * (S + 34)
        try:
            im = Image.open(it['f']).convert('RGBA'); im.thumbnail((S - 10, S - 10))
            bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); sh.paste(bg.convert('RGB'), (x + 5, y + 2))
        except Exception: dr.text((x + 5, y + 40), 'NO ABRE', fill='red', font=f)
        dr.text((x + 4, y + S - 2), f"{si + j}. {it['en']}"[:20], fill='black', font=f)
        dr.text((x + 4, y + S + 14), (it.get('es') or '')[:20], fill=(90, 90, 90), font=f)
    sh.save(os.path.join(out, f'sheet_{si // (C * R):02d}.png'))
