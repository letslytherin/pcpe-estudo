import re
DISC=[('Penal','penal'),('Processo Penal','processo-penal'),('Constitucional','constitucional'),('Administrativo','administrativo'),
      ('Legislação Estadual','legislacao-estadual'),('Informática','informatica'),('Português','portugues'),
      ('Raciocínio Lógico','raciocinio-logico'),('Contabilidade','contabilidade'),('Estatística','estatistica')]
rd=lambda f:open(f,encoding='utf-8').read()
def feed_json():
    import json
    out=[];ch=None;n=0;er=False;cont={}
    for l in (rd('feed.txt')+chr(10)+rd('feed_erros.txt')).splitlines():
        l=l.strip()
        if not l:continue
        if l.startswith('#! '):ch=l[3:].strip();er=True;n=cont.get(ch,0);continue
        if l.startswith('# '):ch=l[2:].strip();er=False;n=0;continue
        p,k,x=l.split('|',2);n+=1;o={'id':ch+('.e' if er else '.')+str(n),'ch':ch,'p':p,'k':k}
        if er:o['err']=1;cont[ch]=n
        if k=='t':o['x']=x
        elif k=='th':o['parts']=[y.strip() for y in x.split(' // ')]
        elif k=='q':
            seg=[y.strip() for y in x.split(' ;; ')];o['x']=seg[0];opts=[]
            for y in seg[1:]:
                if y.startswith('='):o['e']=y[1:]
                else:
                    if y.startswith('*'):o['a']=len(opts);y=y[1:]
                    opts.append(y)
            o['o']=opts;assert 'a' in o and 'e' in o and len(opts)>=2,l
        else:raise ValueError(l)
        out.append(o)
    assert len({o['id'] for o in out})==len(out),'id de post repetido'
    return json.dumps(out,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def folhas_json():
    import json,glob
    out={}
    for f in sorted(glob.glob('folhas/*.json')):
        d=json.load(open(f,encoding='utf-8'))
        for k in ('id','area','titulo','lead','conferido','trilha','nums','mudou','cards','avancado','miolo','peg','fecho','sim','fontes'):
            assert k in d,(f,k)
        assert len(d['nums'])==4 and len(d['trilha'])==4,f
        for q in d['sim']:
            assert len(q['alts'])==5 and 0<=q['g']<5,(f,q['e'][:40])
        out[d['id']]=d
    return json.dumps(out,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def zero_json():
    import json,glob,os
    o={}
    for f in ('trilha1.txt','trilha2.txt'):
        for b in re.split(r'(?m)^@',rd(f))[1:]:
            L=b.strip().splitlines();k=L[0].strip();assert k not in o,k
            d={'z':[],'p':[],'q':[]}
            for l in L[1:]:
                t,x=l[0],l[3:].strip();assert l[1]==':',l
                if t=='Z':d['z']=[y.strip() for y in x.split('¶')]
                elif t=='P':d['p']=[[z.strip() for z in y.split(' = ',1)] for y in x.split(' | ')]
                else:
                    e,w=x.split(' :: ');d['q'].append([1 if t=='C' else 0,e.strip(),w.strip()])
            assert d['z'] and len(d['p'])==3 and len(d['q'])>=3 and len({q[0] for q in d['q']})==2,k
            o[k]=d
    assert set(o)=={os.path.basename(f)[:-5] for f in glob.glob('folhas/w*.json')}
    return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def port_json():
    import json,sys;sys.path.insert(0,'.');sys.dont_write_bytecode=True
    from port import port
    o=port(rd('trilha_port.txt'))
    # (arquivo, tópicos, mínimo por degrau, professor dos PDFs)
    for f,q,mi,pr in [('trilha_rl.txt',13,6,'Pedro Campos'),('trilha_ct.txt',11,6,'Claudio Zorzo'),('trilha_et.txt',9,6,'Thiago Cardoso'),('trilha_pn.txt',15,6,'Douglas Vargas e Thiago Pacheco'),('trilha_pp.txt',12,6,'Douglas Vargas e Thiago Pacheco'),('trilha_co.txt',14,6,'Aragonê Fernandes'),('trilha_ad.txt',14,6,'Diogo Surdi'),('trilha_le.txt',5,6,'Diogo Surdi'),('trilha_in.txt',10,6,'Fabrício Melo')]:
        l=port(rd(f),mi,'l');assert not set(o)&set(l) and len(l)==q,(f,len(l))
        for c in l.values():c['rl']=1;c['pr']=pr
        o.update(l)
    return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def cards_json():
    import json
    o={}
    for l in rd('cards_erros.txt').splitlines():
        l=l.strip()
        if not l or l.startswith('#'):continue
        k,f,v=l.split('|',2);assert k.isdigit() and f and v,l
        o[k]=[f,v]
    return json.dumps(o,ensure_ascii=False).replace('</','<\\/')
def raiox_json():
    import json
    N={'DC':'Direito Constitucional','DA':'Direito Administrativo','DP':'Direito Penal','PP':'Direito Processual Penal','LE':'Legislação Estadual','PT':'Português','IN':'Informática','RL':'Raciocínio Lógico','CT':'Contabilidade Geral','ES':'Estatística'}
    vo=[]
    for l in rd('vocab.txt').splitlines():
        if l.strip() and not l.startswith('#'):
            x=l.strip().split('|');assert len(x)==3,l
            vo.append(x)
    T={v[0] for v in vo};assert len(T)==len(vo),'palavra repetida'
    assert len({v[1] for v in vo})==len(vo),'significado repetido'
    out=[]
    for b in re.split(r'(?m)^=== ',rd('raiox.txt'))[1:]:
        L=b.strip().splitlines();q,d,ch,t=L[0].split('|',3)
        o={'q':q,'d':N[d],'ch':ch,'t':t,'o':[],'v':[]}
        for l in L[1:]:
            if not l.strip() or l.startswith('#'):continue
            k,x=l.split(': ',1)
            if k in 'AI':
                a,w=x.split(' >> ',1);o['tipo']='i' if k=='I' else 'a';o['o'].append({'t':a.lstrip('*'),'w':w,'k':a.startswith('*')})
            elif k=='V':o['v']=[y.strip() for y in x.split(';')]
            elif k=='E':o['x']=x
            elif k in 'SPCN':o[k.lower()]=x
            else:assert k=='K',l
        assert all(o.get(k) for k in 'pcn') and o['v'],q
        assert not set(o['v'])-T,(q,set(o['v'])-T)
        assert o['tipo']=='i' or (len(o['o']) in (4,5) and sum(y['k'] for y in o['o'])==1),q
        out.append(o)
    j=lambda z:json.dumps(z,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
    return 'window.__raiox='+j(out)+';window.__vocab='+j(vo)+';'
def cadernos_json():
    import json
    N={'DC':'Direito Constitucional','DA':'Direito Administrativo','DP':'Direito Penal','PP':'Direito Processual Penal','LE':'Legislação Estadual','PT':'Português','IN':'Informática','RL':'Raciocínio Lógico','CT':'Contabilidade Geral','ES':'Estatística'}
    out=[]
    for b in re.split(r'(?m)^=== ',rd('cadernos.txt'))[1:]:
        L=b.strip().splitlines();d,w=L[0].split('|',1);o={'d':N[d],'w':w,'r':[]}
        for l in L[1:]:
            if not l.strip() or l.startswith('#'):continue
            if l.startswith('R: '):
                c,t,x=l[3:].split('|',2);assert re.match(r'\d+[ab]?\.$',c) and t and x,l
                assert re.search(r'"d": "'+N[d]+r'"[^{}]*"c": "'+re.escape(c)+' |"c": "'+re.escape(c)+r' [^{}]*"d": "'+N[d]+'"',crono),('capítulo não existe',l);o['r'].append({'ch':c,'t':t,'x':x})
            else:
                assert l.startswith('T: ') and 'p' not in o['r'][-1],l
                o['r'][-1]['p']=[[y.strip() for y in z.split(' => ',1)] for z in l[3:].split(' ;; ')];assert all(len(z)==2 and all(z) for z in o['r'][-1]['p']),l
        assert len({r['t'] for r in o['r']})==len(o['r']),(d,'título repetido')
        out.append(o)
    assert len(out)==10;print('cadernos',sum(len(o['r']) for o in out))
    return json.dumps(out,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def prep_json():
    import json
    out=[]
    for b in re.split(r'(?m)^=== ',rd('prep.txt'))[1:]:
        L=b.strip().splitlines();i,t,q,s=L[0].split('|',3)
        l=[[x.split('|')[0],int(x.split('|')[1]),x.split('|')[2]] for x in L[1:] if x.strip()]
        assert all('"id": "'+x[0]+'"' in crono for x in l),i
        assert len({x[0] for x in l})==len(l),i
        out.append({'id':i,'t':t,'q':q,'s':s,'l':l});print('prep',i,sum(x[1] for x in l))
    return json.dumps(out,ensure_ascii=False).replace('</','<\\/')
def red_json():
    import json
    out=[]
    for b in rd('redacao.txt').split('=== ')[1:]:
        L=b.strip().splitlines();i,t=[x.strip() for x in L[0].split('|',1)]
        m={'id':i,'t':t,'tema':'','a':[],'p':[],'r':[]}
        for l in L[1:]:
            if l.startswith('TEMA: '):m['tema']=l[6:]
            elif l.startswith('A: '):m['a'].append(l[3:])
            elif l.startswith('P: '):m['p'].append([x.strip() for x in l[3:].split('|',1)])
            elif l.startswith('R: '):m['r'].append(l[3:])
        out.append(m)
    return json.dumps(out,ensure_ascii=False).replace('</','<\\/')
crono=rd('cronograma-pcpe.html'); base=rd('estatistica-palitinhos.html')

# ---------- CSS das animações, escopado em #anim ----------
css=re.search(r'<style>(.*?)</style>',base,re.S).group(1)
css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
def rules(s):
    out=[];i=0;n=len(s)
    while i<n:
        j=s.find('{',i)
        if j<0:break
        sel=s[i:j].strip();d=1;k=j+1
        while d:
            if s[k]=='{':d+=1
            elif s[k]=='}':d-=1
            k+=1
        out.append((sel,s[j+1:k-1]));i=k
    return out
SKIP={'body','.wrap','header','.eyebrow','h1','.lead','footer'}
def scope(sel):
    if sel==':root':return '#anim'
    if sel==':root:not([data-theme="light"])':return ':root:not([data-theme="light"]) #anim'
    if sel==':root[data-theme="dark"]':return ':root[data-theme="dark"] #anim'
    return ','.join('#anim '+p.strip() for p in sel.split(','))
out=[]
for sel,body in rules(css):
    if sel.startswith('@media'):
        inner=''.join(f'{scope(s)}{{{b}}}' for s,b in rules(body))
        out.append(f'{sel}{{{inner}}}')
    elif sel in SKIP:continue
    else:out.append(f'{scope(sel)}{{{body}}}')
acss='\n'.join(out)
acss+='''
#anim .card{padding:0;gap:0;scroll-margin-top:72px}
#anim{display:flex;flex-direction:column;gap:16px}
#anim .dchips{display:flex;flex-wrap:wrap;gap:8px}
#anim .dchips button{font:600 14px var(--f-body);color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px 12px;cursor:pointer}
#anim .dchips button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--card)}
#anim .dchips button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
#anim .hint{font-size:14px;color:var(--muted)}
.tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:4px;position:sticky;top:0;z-index:5}
.tabs button{font:700 14px var(--f-body);border:0;border-radius:9px;padding:10px 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:transparent;color:var(--muted);cursor:pointer}
.tabs button[aria-selected="true"]{background:var(--accent);color:var(--card)}
.tabs button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.links button{font:600 13px var(--f-body);color:var(--accent);background:var(--accent-soft);border:0;border-radius:999px;padding:6px 11px;cursor:pointer}
[hidden]{display:none!important}
'''+rd('abas_extra.css')+rd('redacao.css')+rd('erros.css')+rd('rodada.css')+rd('feed.css')+rd('caca.css')+rd('revisao.css')+rd('livros.css')+rd('folha.css')+rd('raiox.css')+rd('prep.css')+rd('contas.css')+rd('discursiva.css')+rd('plano.css')+rd('trilha.css').split('@media',1)[0]+rd('deitado.css').replace('repeat(10,','repeat(6,')+'@media (max-width:699px){.tabs{position:static}}'+rd('cadernos.css')+rd('banco.css')+rd('tema.css')

# ---------- JS: motor + cenas de cada disciplina ----------
js=re.search(r'<script>(.*?)</script>',base,re.S).group(1)
engine=js[:js.index('const STAMP=(id')]
blocks=[]
for name,slug in DISC:
    s=rd(f'{slug}-palitinhos.html');a=s.index('const STAMP=(id');b=s.index('/* ---------- montagem')
    blocks.append(f"{{n:{name!r},f:()=>{{\n{s[a:b]}\nreturn SCENES;}}}}")
mount='''
const DISC=[
'''+',\n'.join(blocks)+'''
];
/* ---------- montagem: uma disciplina por vez ---------- */
const cards=document.getElementById('anim-cards'), nav=document.getElementById('anim-nav'), dnav=document.getElementById('anim-disc');
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{const p=e.target._player;if(!p)return;p.visible=e.isIntersecting;
  if(e.isIntersecting&&e.intersectionRatio>=.55&&!p.played&&!REDUCE)p.play();}),{threshold:[0,.55]}):null;
let cur=-1;const cache={};
function show(i){
  if(i===cur)return;cur=i;
  players.forEach(p=>p.tok++);players.length=0;tweens.length=0;if(io)io.disconnect();
  cards.innerHTML='';nav.innerHTML='';
  [...dnav.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i?'true':'false'));
  try{localStorage.setItem('pp-disc',String(i))}catch(e){}
  const SC=cache[i]||(cache[i]=DISC[i].f());
  SC.forEach(sc=>{
    const card=document.createElement('section');card.className='card';card.id='cena-'+sc.id;
    card.innerHTML=`<div class="card-head"><span class="art">${sc.art}</span><h2>${sc.title}</h2></div>
     <div class="stage"></div>
     <div class="player"><p class="cap" aria-live="polite"></p>
      <div class="ctrl"><button class="play" type="button">Assistir</button><div class="bar"><i></i></div></div></div>
     <div class="rule">${sc.rule}</div>`;
    cards.appendChild(card);
    const p=new Player(sc,card);players.push(p);card._player=p;
    if(io)io.observe(card);else p.visible=true;
    const b=document.createElement('button');b.type='button';b.textContent=sc.nav||sc.title;
    b.addEventListener('click',()=>{card.scrollIntoView({behavior:REDUCE?'auto':'smooth',block:'start'});p.play();});
    nav.appendChild(b);
  });
  const sp=document.createElement('button');sp.type='button';sp.className='speed';sp.textContent=SPEEDS[si].t;
  sp.addEventListener('click',()=>{si=(si+1)%SPEEDS.length;sp.textContent=SPEEDS[si].t;try{localStorage.setItem('pp-ritmo',SPEEDS[si].t)}catch(e){}});
  nav.appendChild(sp);
}
DISC.forEach((d,i)=>{const b=document.createElement('button');b.type='button';b.textContent=d.n;b.setAttribute('aria-pressed','false');
  b.addEventListener('click',()=>{show(i);document.getElementById('anim').scrollIntoView({behavior:REDUCE?'auto':'smooth',block:'start'});});dnav.appendChild(b);});
window.__animShow=i=>{if(i==null){let s=0;try{s=+localStorage.getItem('pp-disc')||0}catch(e){}i=cur>=0?cur:Math.min(Math.max(s,0),DISC.length-1);}show(i);};
requestAnimationFrame(loop);
})();
'''
ajs=engine+mount

# ---------- montagem da página única ----------
s=crono
s=s.replace('<title>Cronograma PC-PE Agente</title>','<title>Estudo PC-PE Agente</title>',1)
s=s.replace('<h1>Cronograma até a prova</h1>','<h1>Tudo para a prova da PC-PE</h1>',1)
s=s.replace('</style>',acss+'\n</style>\n<script>\n'+rd('tema.js')+rd('gran_app.js')+'</script>',1)
exec(open('patch_crono.py',encoding='utf-8').read())
exec(open('patch_pod.py',encoding='utf-8').read())
# topo enxuto: os contadores antigos continuam no HTML (o cronograma escreve neles), mas escondidos
s=s.replace('<div class="stats">','<div class="stats" hidden>',1).replace('<div class="bar" aria-hidden="true"><i id="gbar">','<div class="bar" aria-hidden="true" hidden><i id="gbar">',1)
s,_n=re.subn(r'    <p class="muted">Prova objetiva e discursiva em.*?</p>\n','',s,count=1,flags=re.S);assert _n==1
# aba Plano no lugar do cronograma fixo; as semanas antigas ficam escondidas, só como lista de capítulos
_a=s.index('<section class="card">',s.index('</header>'));_b=s.index('  <footer>')
assert 'id="weeks"' in s[_a:_b]
s=s[:_a]+'<div id="plano"></div>\n  <div hidden><section id="weeks"></section></div>\n\n'+s[_b:]
s,_n=re.subn(r'<footer>.*?</footer>','<footer>A ordem de prioridade é uma estimativa do que a Cebraspe costuma cobrar, não uma estatística oficial. Seu progresso fica salvo nesta página.</footer>',s,count=1,flags=re.S);assert _n==1
hdr_end=s.index('</header>')+len('</header>')
tabs='''
  <div class="tabs" role="tablist" aria-label="Seções">
    <button type="button" role="tab" id="tb-hoje" aria-selected="true" aria-controls="hoje">Hoje</button>
    <button type="button" role="tab" id="tb-trilha" aria-selected="false" aria-controls="trilha">Trilha</button>
    <button type="button" role="tab" id="tb-banco" aria-selected="false" aria-controls="banco">Questões</button>
    <button type="button" role="tab" id="tb-crono" aria-selected="false" aria-controls="tab-crono">Plano</button>
    <button type="button" role="tab" id="tb-raiox" aria-selected="false" aria-controls="aba-raiox">Erros</button>
    <button type="button" role="tab" id="tb-feed" aria-selected="false" aria-controls="feed">Feed</button>
    <button type="button" role="tab" id="tb-red" aria-selected="false" aria-controls="redacao">Redação</button>
    <button type="button" role="tab" id="tb-livros" aria-selected="false" aria-controls="livros">Livros</button>
    <button type="button" role="tab" id="tb-notas" aria-selected="false" aria-controls="notas">Notas</button>
    <button type="button" role="tab" id="tb-taf" aria-selected="false" aria-controls="taf">TAF</button>
    <button type="button" role="tab" id="tb-anim" aria-selected="false" aria-controls="anim">Animações</button>
  </div>
  <div id="tab-crono" role="tabpanel" aria-labelledby="tb-crono" hidden style="display:flex;flex-direction:column;gap:20px">'''
s=s[:hdr_end]+tabs+s[hdr_end:]
foot=s.index('  <footer>')
abas='''  </div>
'''+rd('abas_extra.html')+rd('redacao.html')+rd('feed.html')+'''
  <div id="trilha" role="tabpanel" aria-labelledby="tb-trilha" hidden></div>
  <div id="banco" role="tabpanel" aria-labelledby="tb-banco" hidden></div>
  <div id="livros" role="tabpanel" aria-labelledby="tb-livros" hidden></div>
  <div id="anim" role="tabpanel" aria-labelledby="tb-anim" hidden>
    <section class="card tresd"><h2>Constitucional em 3D: Operação Carta Maior</h2><p>Doze casos na cidade. Um panfleto falso diz que a Constituição não vale mais, e você prova o contrário: direitos, remédios, Poderes, competências e segurança pública, com o artigo na tela. Tem treino, simulado, banco de erro e redação.</p><p class="tresd-l"><a class="tresd-b" href="https://letslytherin.github.io/pcpe-estudo/3d-constitucional.html" target="_blank" rel="noopener">Abrir o 3D</a></p></section>
    <section class="card tresd"><h2>Administrativo em 3D: Operação Casa Arrumada</h2><p>Doze repartições fora do lugar. Você descobre quem decide, quem executa e quem fiscaliza: princípios, poderes, atos, improbidade, responsabilidade do Estado e licitações. Tem treino, simulado, banco de erro e redação.</p><p class="tresd-l"><a class="tresd-b" href="https://letslytherin.github.io/pcpe-estudo/3d-administrativo.html" target="_blank" rel="noopener">Abrir o 3D</a></p></section>
    <section class="card tresd"><h2>Legislação Estadual em 3D: Operação Leão do Norte</h2><p>As leis de Pernambuco sumiram das estantes. Você devolve cada uma: segurança pública na Constituição do estado, Estatuto dos Servidores, Estatuto Policial, a lei do delegado e o plano de cargos. Tem treino, simulado, banco de erro e redação.</p><p class="tresd-l"><a class="tresd-b" href="https://letslytherin.github.io/pcpe-estudo/3d-legislacao-estadual.html" target="_blank" rel="noopener">Abrir o 3D</a></p></section>
    <section class="card tresd"><h2>Informática em 3D: Operação Tela Azul</h2><p>Os computadores da cidade travaram. Religue tudo: Windows, Word, Excel, PowerPoint, internet e segurança, com 92 cenas.</p><p class="tresd-l"><a class="tresd-b" href="https://letslytherin.github.io/pcpe-estudo/3d-informatica.html" target="_blank" rel="noopener">Abrir o 3D</a></p></section>
    <section class="card tresd"><h2>Português em 3D: Operação Palavra-Chave</h2><p>Doze casos em que a pista está nas palavras. Elas viram blocos: você vê a crase se juntar, o pronome apontar e a vírgula mudar o sentido. Tem treino, simulado, banco de erro e redação.</p><p class="tresd-l"><a class="tresd-b" href="https://letslytherin.github.io/pcpe-estudo/3d-portugues.html" target="_blank" rel="noopener">Abrir o 3D</a></p></section>
    <section class="card tresd"><h2>Processo Penal em 3D: Operação Passo Certo</h2><p>Doze casos, do primeiro aviso do crime até a soltura. Em cada cena, uma pergunta: a polícia podia fazer isso? Com o artigo na tela e as mudanças de 2025 e 2026. Tem treino, simulado, banco de erro e redação.</p><p class="tresd-l"><a class="tresd-b" href="https://letslytherin.github.io/pcpe-estudo/3d-processo.html" target="_blank" rel="noopener">Abrir o 3D</a></p></section>
    <section class="card tresd"><h2>Direito Penal em 3D: Operação Fio da Lei</h2><p>Doze casos na cidade, um para cada parte do edital. Veja a cena, descubra que crime é e por quê, com o artigo na tela. Já traz as leis novas de 2026. Tem treino, simulado, banco de erro e redação.</p><p class="tresd-l"><a class="tresd-b" href="https://letslytherin.github.io/pcpe-estudo/3d-penal.html" target="_blank" rel="noopener">Abrir o 3D</a></p></section>
    <section class="card tresd"><h2>Raciocínio Lógico em 3D: Operação Álibi</h2><p>Descubra quais histórias dos suspeitos se encaixam. Primeiro a lógica, que é o que mais cai, depois a matemática do edital. Tem treino, simulado, banco de erro e redação.</p><p class="tresd-l"><a class="tresd-b" href="https://letslytherin.github.io/pcpe-estudo/3d-logica.html" target="_blank" rel="noopener">Abrir o 3D</a></p></section>
    <section class="card tresd"><h2>Estatística em 3D: Operação Ponto Quente</h2><p>Use os números para achar onde e quando a quadrilha age. Começa do zero e passa por tudo o que o edital pede. Tem treino, simulado, banco de erro e redação.</p><p class="tresd-l"><a class="tresd-b" href="https://letslytherin.github.io/pcpe-estudo/3d-estatistica.html" target="_blank" rel="noopener">Abrir o 3D</a></p></section>
    <section class="card tresd"><h2>Contabilidade em 3D: Operação Espuma Azul</h2><p>Investigue uma lavanderia de fachada e aprenda os 11 tópicos do edital. Tem treino, simulado, banco de erro e redação.</p><p class="tresd-l"><a class="tresd-b" href="https://letslytherin.github.io/pcpe-estudo/3d-contabilidade.html" target="_blank" rel="noopener">Abrir o 3D</a></p></section>
    <p class="hint">Escolha a disciplina. Cada uma tem cinco cenas curtas com palitinhos; a cena começa sozinha quando aparece na tela, e a regra fica logo abaixo.</p>
    <div class="dchips" id="anim-disc" aria-label="Disciplinas"></div>
    <nav id="anim-nav" aria-label="Cenas"></nav>
    <main id="anim-cards" style="display:flex;flex-direction:column;gap:22px"></main>
  </div>
'''
s=s[:foot]+abas+s[foot:]
tabjs='''
<script>
(function(){
const T=['hoje','trilha','banco','crono','raiox','feed','red','livros','notas','taf','anim'],P={trilha:'trilha',banco:'banco',livros:'livros',hoje:'hoje',raiox:'aba-raiox',crono:'tab-crono',notas:'notas',taf:'taf',red:'redacao',feed:'feed',anim:'anim'};
function tab(w,disc){if(!T.includes(w))w='hoje';T.forEach(k=>{const on=k===w;document.getElementById('tb-'+k).setAttribute('aria-selected',on);document.getElementById(P[k]).hidden=!on;});
  try{localStorage.setItem('pcpe-aba',w)}catch(e){}
  if(w==='anim')requestAnimationFrame(()=>{window.__animShow&&window.__animShow(disc);});
  window.scrollTo({top:0});}
T.forEach(k=>document.getElementById('tb-'+k).addEventListener('click',()=>tab(k)));
window.__tab=tab;
})();
</script>
<script>
'''+rd('abas_extra.js')+'''
</script>
<script>
window.__red='''+red_json()+''';
'''+rd('redacao.js')+'''
</script>
<script>
'''+rd('erros.js')+'''
</script>
<script>
'''+rd('rodada.js')+'''
</script>
<script>
window.__prep='''+prep_json()+''';
'''+rd('prep.js')+'''
</script>
<script>
'''+rd('contas.js')+'''
</script>
<script>
'''+__import__('direito_txt').js()+rd('direito.js')+'''
</script>
<script>
'''+rd('discursiva_temas.js')+rd('discursiva.js')+'''
</script>
<script>
window.__cards='''+cards_json()+''';
'''+rd('revisao.js')+'''
</script>
<script>
'''+rd('plano_motor.js')+rd('plano.js')+rd('ponte.js')+'\nwindow.__cadernos='+cadernos_json()+';\n'+rd('banco.js').replace('__BANCO_V__',__import__('hashlib').sha1(open('../banco.bin','rb').read()).hexdigest()[:10])+rd('cadernos.js')+'''
</script>
<script>
'''+rd('livros.js')+'''
</script>
<script>
'''+rd('folha.js')+'''
</script>
<script>
window.__feed='''+feed_json()+''';
'''+rd('feed.js')+'''
</script>
<script>
window.__zero='''+zero_json()+''';
'''+'window.__port='+port_json()+';\n'+rd('trilha_treinos.js')+rd('trilha_rl.js')+rd('trilha_ct.js')+rd('trilha_et.js')+rd('trilha.js')+'''
</script>
<script>
'''+raiox_json()+'''
'''+rd('raiox.js')+'''
</script>
<script>
'''+ajs+'''
</script>
'''
s=s.rstrip()+'\n'+tabjs
_fi=s.index('<script>')
s=s[:_fi]+'<script>window.__folhas='+folhas_json()+';window.__livros='+rd('livmap.json')+';</script>\n'+s[_fi:]
s=s.replace('</head>','<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@400;600;700&display=swap" rel="stylesheet">\n</head>',1)
open('estudo-pcpe.html','w',encoding='utf-8').write(s)
for k,m in enumerate(re.findall(r'<script>(.*?)</script>',s,re.S)):
    open(f'chk{k}.js','w',encoding='utf-8').write(m)
print(len(s))
