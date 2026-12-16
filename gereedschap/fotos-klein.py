"""Maakt van elke grote foto een versie van 1080 px breed, voor de telefoon.

De browser kiest zelf: een telefoon haalt de kleine, een computer de grote.
Draai dit na het toevoegen of vervangen van een foto in assets/foto.
"""
from pathlib import Path
from PIL import Image

MAP = Path(__file__).resolve().parent.parent / 'thema' / 'kombij' / 'assets' / 'foto'
KLEIN = MAP / 'klein'
KLEIN.mkdir(exist_ok=True)
BREED = 1080

for foto in sorted(MAP.glob('*.webp')):
    uit = KLEIN / foto.name
    with Image.open(foto) as im:
        if im.width <= BREED + 200:
            if uit.exists():
                uit.unlink()
            continue
        if uit.exists() and uit.stat().st_mtime >= foto.stat().st_mtime:
            continue
        hoog = round(im.height * BREED / im.width)
        im.convert('RGB').resize((BREED, hoog), Image.LANCZOS).save(uit, 'WEBP', quality=72, method=6)
        print(f'{foto.name}: {foto.stat().st_size // 1024} kB -> {uit.stat().st_size // 1024} kB')

for oud in KLEIN.glob('*.webp'):
    if not (MAP / oud.name).exists():
        oud.unlink()
