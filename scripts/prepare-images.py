"""Download curated editorial imagery and encode local responsive website assets."""
import concurrent.futures
import argparse
import json
from pathlib import Path
import urllib.request
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / '.image-tools'))
DEST = ROOT / 'public' / 'images'
PHOTOS = {
    'software': ('1461749280684-dccba630e2f6', 'Software development on a computer screen'),
    'infrastructure': ('1558494949-ef010cbdcc31', 'Server racks and network infrastructure'),
    'security': ('1550751827-4bd374c3f58b', 'Digital security and illuminated computing equipment'),
    'surveillance': ('1557597774-9d273605dfa9', 'Security surveillance camera'),
    'team': ('1521737711867-e3b97375f902', 'Professionals collaborating around a table'),
    'workspace': ('1497366811353-6870744d04b2', 'Contemporary office workspace'),
    'education': ('1760348082205-8bda5fbdd7b5', 'Graduation celebration with family and friends; Mattia Revelant / Unsplash'),
    'healthcare': ('1519494026892-80bbd2d6fd0d', 'Hospital and healthcare environment'),
    'retail': ('1441986300917-64674bd600d8', 'Retail shop interior'),
    'agriculture': ('1500382017468-9049fed747ef', 'Cultivated agricultural landscape'),
    'architecture': ('1486406146926-c627a92ad1ab', 'Modern commercial architecture'),
    'logistics': ('1586528116311-ad8dd3c8310d', 'Warehouse storage and logistics'),
    'hospitality': ('1566073771259-6a8506099945', 'Hotel and hospitality setting'),
    'sports': ('1461896836934-ffe607ba8211', 'Athletes running on a track'),
    'construction': ('1504307651254-35680f356dfd', 'Construction professionals at work'),
    'energy': ('1473341304170-971dccb5ac1e', 'Electricity transmission infrastructure'),
    'analytics': ('1551288049-bebda4e38f71', 'Business analytics dashboard on a screen'),
    'creative': ('1558655146-9f40138edfeb', 'Graphic design and visual communication materials'),
}


def download(item):
    name, (photo_id, description) = item
    source = f'https://images.unsplash.com/photo-{photo_id}'
    for suffix, width in [('', 1440), ('-small', 640)]:
        destination = DEST / f'{name}{suffix}.webp'
        if destination.exists():
            continue
        request = urllib.request.Request(
            f'{source}?auto=format&fit=crop&w={width}&q=78&fm=webp',
            headers={'User-Agent': 'RAM-TECH-local-asset-preparation/1.0'},
        )
        with urllib.request.urlopen(request, timeout=45) as response:
            data = response.read()
            if response.headers.get_content_type() != 'image/webp':
                raise ValueError(f'Unexpected image format for {name}')
        destination.write_bytes(data)
    return {'file': f'{name}.webp', 'source': source, 'description': description,
            'usage': 'Illustrative stock imagery; does not depict RAM TECH employees, clients or completed work.'}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--hero-source', type=Path, help='Generated hero image to encode; omitted when local hero assets already exist.')
    args = parser.parse_args()
    DEST.mkdir(parents=True, exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        pending = {pool.submit(download, item): item[0] for item in PHOTOS.items()}
        sources = []
        failures = []
        for future in concurrent.futures.as_completed(pending):
            try:
                sources.append(future.result())
            except Exception as error:
                failures.append(f'{pending[future]}: {error}')
        if failures:
            raise SystemExit('\n'.join(failures))
    if args.hero_source:
        from PIL import Image
        with Image.open(args.hero_source) as original:
            for suffix, width in [('', 1440), ('-small', 640)]:
                image = original.copy()
                image.thumbnail((width, width))
                image.save(DEST / f'digital-architecture{suffix}.webp', 'WEBP', quality=84)
    elif not all((DEST / f'digital-architecture{suffix}.webp').exists() for suffix in ['', '-small']):
        raise SystemExit('Supply --hero-source with a generated hero image to prepare the missing digital architecture assets.')
    sources.append({'file': 'digital-architecture.webp', 'source': 'OpenAI built-in Image Generation',
                    'prompt': 'Refined cinematic 3D digital architecture landscape: thin illuminated cyan and blue fiber-optic connections between dark metallic server monoliths, glass layers and precision engineering detail. Midnight navy, restrained cyan lights, realistic materials. Wide 16:9 composition, calm dark left 55 percent for white text, detail on right and bottom. No text, logos, humans, watermarks or borders.'})
    (DEST / 'image-sources.json').write_text(json.dumps(sources, indent=2), encoding='utf-8')
    print(f'Prepared {len(sources)} image sets in {DEST}')
