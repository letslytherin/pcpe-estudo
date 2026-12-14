# Replanejamento de 13/12/2026: atrasos das semanas 1-4 + ritmo real (9 caps/semana, 5 nas semanas leves).
# Tarefas já feitas ficam onde estão; o que falta vai para as semanas 5 a 15, atrasados primeiro, C por último.
import json, re, collections
F = 'cronograma-pcpe.html'
s = open(F, encoding='utf-8').read()
i = s.index('const WEEKS=') + 12; j = s.index(';\n', i)
W = json.loads(s[i:j])
DONE = {"w1-0","w1-1","w1-2","w1-3","w1-4","w1-5","w1-8","w2-0","w3-0","w3-1","w1-9","w5-1","w5-0","w4-0","w8-0",
        "w1-11","w8-1","w4-5","w8-11","w9-11","w10-10","w3-8","w10-11","w11-11","w2-2","w3-4","w3-5"}
late, fut, novo = [], [], {}
for w, its in W.items():
    w = int(w)
    if w <= 4:
        novo[w] = [x for x in its if 'pr' not in x or x['id'] in DONE]
        late += [x for x in its if 'pr' in x and x['id'] not in DONE]
    else:
        fut += [x for x in its if 'pr' in x]
assert not any(x['id'] in DONE for x in fut if False)
# capítulos já feitos que estavam em semanas futuras: guardados na semana 4 (histórico)
feitos_fut = [x for x in fut if x['id'] in DONE]; fut = [x for x in fut if x['id'] not in DONE]
novo[4] += feitos_fut
def num(x): m = re.match(r'(\d+)([ab]?)', x['c']); return (int(m.group(1)), m.group(2))
# atrasados: round-robin entre as matérias, cada uma na ordem dos capítulos
def rr(lst):
    q = collections.OrderedDict()
    for x in sorted(lst, key=lambda x: ({'Direito Penal':0,'Contabilidade Geral':1,'Direito Constitucional':2,'Raciocínio Lógico':3,'Português':4}.get(x['d'],9), num(x))):
        q.setdefault(x['d'], []).append(x)
    out = []
    while any(q.values()):
        for k in q:
            if q[k]: out.append(q[k].pop(0))
    return out
ab = [x for x in late if x['pr'] != 'C']; cc = [x for x in late if x['pr'] == 'C']
fab = [x for x in fut if x['pr'] != 'C']; fcc = [x for x in fut if x['pr'] == 'C']
fila = rr(ab) + fab + cc + fcc
CAP = {5:9, 6:5, 7:5, 8:9, 9:9, 10:9, 11:9, 12:9, 13:5, 14:9, 15:99}
LEVE = {6, 7, 13}
def dia(w):
    return [{'id': f'w{w}-dia{d}', 'kind': 'fix', 'day': d, 'tag': 'Treino diário',
             'c': f'10 questões de {"Português" if d % 2 == 0 else "Raciocínio Lógico"} sobre o que você já estudou',
             'a': f'Disciplina: {"Português" if d % 2 == 0 else "Raciocínio Lógico"} · Excluir resolvidas'} for d in range(6)]
fechadas = []
foco = {}
for w in range(5, 16):
    caps = fila[:CAP[w]]; fila = fila[CAP[w]:]
    if not caps: break
    cont = collections.Counter(x['d'].replace('Direito ', '').replace(' Geral', '') for x in caps)
    foco[w] = ' e '.join(k for k, _ in cont.most_common(2))
    extra = [] if w in LEVE else dia(w)
    extra.append({'id': f'w{w}-rev', 'kind': 'fix', 'day': 5, 'tag': 'Revisão',
                  'c': '20 questões misturadas dos capítulos já estudados, mais os erros prontos do caderno',
                  'a': 'Gran: várias disciplinas no mesmo filtro · Excluir resolvidas'})
    novo[w] = caps + extra
assert not fila, len(fila)
s = s[:i] + json.dumps({str(k): novo[k] for k in sorted(novo)}, ensure_ascii=False) + s[j:]
# títulos e notas das semanas
NOTA = 'Todo dia: 10 questões de Português ou Raciocínio Lógico. Sábado: revisão do que já estudou.'
def troca_meta(w, t, note):
    global s
    m = re.search(r"([,{\n] ?)" + str(w) + r":\{t:'[^']*'(,note:'[^']*')?", s)
    assert m, w
    s = s[:m.start()] + m.group(1) + f"{w}:{{t:'{t}',note:'{note}'" + s[m.end():]
for w in (5, 8, 9, 10, 11): troca_meta(w, 'Foco: ' + foco[w], NOTA)
troca_meta(6, 'Natal: semana leve · ' + foco[6], 'Cerca de 8 horas: 5 capítulos e uma revisão leve.')
troca_meta(7, 'Ano-Novo: semana leve · ' + foco[7], 'Cerca de 8 horas: 5 capítulos e uma revisão leve.')
troca_meta(12, 'Fechar a matéria · ' + foco[12], NOTA + ' Ainda tem capítulo novo nesta semana.')
troca_meta(13, 'Carnaval: semana leve · ' + foco[13], 'Cerca de 8 horas: 5 capítulos e a revisão dos erros.')
troca_meta(14, 'Pontos fracos · ' + foco[14], NOTA)
troca_meta(15, 'Reta final 1 · ' + foco[15], 'Os capítulos de prioridade C desta semana podem ser estudados só pela folha de revisão, se o tempo apertar.')
# tarefas fixas: tirar a discursiva duplicada (as semanas com capítulos já ganham uma) e o que os capítulos substituem
def tira(linha):
    global s
    assert linha in s, linha[:60]; s = s.replace(linha, '', 1)
tira("\n  ['Discursiva','Uma discursiva da lista de temas',''],")  # semana 6
for _ in range(3): tira("\n  ['Discursiva','Uma discursiva','']")
tira("\n  ['P2','40 questões novas de Português (prioridade A)','Mesmos assuntos A · Excluir resolvidas'],")
tira("\n  ['P2','40 questões novas de Informática e Raciocínio Lógico (prioridade A)','Mesmos assuntos A · Excluir resolvidas'],")
tira("\n  ['P2','30 questões novas de Contabilidade e Estatística (prioridade A)','Mesmos assuntos A · Excluir resolvidas'],")
s = re.sub(r",(\]\]\})", r"\1", s)  # vírgula sobrando antes do fim da lista
open(F, 'w', encoding='utf-8').write(s)
for w in range(5, 16):
    print(w, foco.get(w), [x['d'][:10] + ' ' + x['c'][:22] + ' ' + x['pr'] for x in novo.get(w, []) if 'pr' in x])
