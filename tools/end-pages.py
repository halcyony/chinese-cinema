"""Give every list an ending. An app that asks for more titles after the last
one (catalog/<type>/<id>/skip=<n>.json) gets an empty page, not a 404 that it
shows as an error. Also for every 100, the usual page size, up to one past the end.

python3 tools/end-pages.py [addon folder ...]   (default: both)
Run it after the lists are built."""
import glob, json, os, shutil, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for addon in sys.argv[1:] or [f'{root}/addon', f'{root}/mypicks/addon']:
    lists = glob.glob(f'{addon}/catalog/*/*.json')
    for path in lists:
        metas = json.load(open(path, encoding='utf-8'))['metas']
        folder = path[:-5]
        shutil.rmtree(folder, ignore_errors=True)
        os.makedirs(folder)
        for skip in {len(metas), *range(100, len(metas) + 200, 100)} - {0}:
            with open(f'{folder}/skip={skip}.json', 'w', encoding='utf-8') as f:
                json.dump({'metas': metas[skip:]}, f, ensure_ascii=False, separators=(',', ':'))
    print(addon, len(lists), 'lists')
