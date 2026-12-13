# Converte os guias de estudo (epub, autorais) em livros/<slug>.json para a aba Livros
# e gera livmap.json: id do cronograma -> [livro, capítulo].
import zipfile, glob, re, json, os, unicodedata
RAIZ = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'livros'))
os.makedirs(OUT, exist_ok=True)
NOME = {'01': 'Legislação Estadual', '02': 'Direito Constitucional', '03': 'Direito Administrativo', '04': 'Direito Penal',
        '05': 'Direito Processual Penal', '06': 'Português', '07': 'Informática', '08': 'Raciocínio Lógico',
        '09': 'Contabilidade Geral', '10': 'Estatística'}
def slug(s): return re.sub(r'[^a-z]+', '-', unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()).strip('-')
indice = []; mapa_num = {}
for f in sorted(glob.glob(os.path.join(RAIZ, '[01]*', '*.epub'))):
    pasta = os.path.basename(os.path.dirname(f)); nome = NOME[pasta[:2]]; sl = slug(nome)
    z = zipfile.ZipFile(f)
    toc = re.findall(r'href="([^"]+)">([^<]+)</a>', z.read('OEBPS/nav.xhtml').decode('utf-8'))
    caps = []
    for href, tit in toc:
        x = z.read('OEBPS/' + href).decode('utf-8')
        body = re.search(r'<body[^>]*>(.*)</body>', x, re.S).group(1).strip()
        body = re.sub(r'^<h1>.*?</h1>\s*', '', body, flags=re.S)
        assert '<script' not in body.lower() and '<img' not in body.lower(), (f, href)
        body = re.sub(r'\s*\n\s*', '\n', body)
        caps.append({'t': tit.strip(), 'h': body})
        m = re.match(r'(\d+)\.', tit.strip())
        if m: mapa_num[(nome, int(m.group(1)))] = (sl, len(caps) - 1)
    json.dump({'id': sl, 'n': nome, 'caps': caps}, open(os.path.join(OUT, sl + '.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, separators=(',', ':'))
    indice.append({'id': sl, 'n': nome, 'caps': [c['t'] for c in caps]})
weeks = json.load(open('crono_weeks.json', encoding='utf-8'))
livmap = {}
for w, its in weeks.items():
    for i, it in enumerate(its):
        m = re.match(r'(\d+)', it['c'])
        k = (it['d'], int(m.group(1))) if m else None
        if k in mapa_num: livmap[f'w{w}-{i}'] = list(mapa_num[k])
json.dump({'idx': indice, 'map': livmap}, open('livmap.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(indice), 'livros;', len(livmap), 'tarefas do cronograma com capítulo')
sem = sorted({it['d'] + ' | ' + it['c'] for w, its in weeks.items() for i, it in enumerate(its) if f'w{w}-{i}' not in livmap})
print('sem livro:', len(sem)); print('\n'.join(sem[:40]))
