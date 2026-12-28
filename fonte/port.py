# lê trilha_port.txt: aula em passos, exemplo, o que gravar e os exercícios de cada degrau
import re
def port(txt,mi=8,ex=''):
    o={};c=g=None
    for n,l in enumerate(txt.splitlines(),1):
        l=l.strip()
        if not l or l.startswith('# '):continue
        if l[0]=='@':
            k,a,b=[x.strip() for x in (l[1:]+'||').split('|')[:3]];assert k not in o,k;c=o[k]={'pg':[a,'' if b=='nenhuma' else b],'g':{},'t':[]};g=None;continue
        if l[0]=='#':
            v=int(l[1:]);g=c['g'][v]={};q=None;continue
        if ' => ' in l:
            e,r=l.split(' => ',1);r,w=r.split(' :: ',1);a=[x.strip() for x in r.split(' || ')]
            assert len(set(a))==len(a) and e and w,(n,l);q['p'].append([e.strip(),a[0],w.strip()]+([a[1:]] if len(a)>1 else []));continue
        t,x=l[0],l[3:].strip();assert l[1:3]==': ' and t in 'APXGQL',(n,l)
        if t in 'AL':g[t.lower()]=x
        elif t=='X':g['x']=[y.strip() for y in x.split(' :: ')];assert len(g['x'])==2,(n,l)
        elif t in 'PG':g[t.lower()]=[y.strip() for y in x.split(' | ')]
        else:q={'v':v,'q':x,'p':[]};c['t'].append(q)
    for k,c in o.items():
        assert set(c['g'])=={1,2,3},k
        for v,g in c['g'].items():
            assert set(g)=={'a','p','x','g'}|set(ex),(k,v);Q=[q for q in c['t'] if q['v']==v];tot=sum(len(q['p']) for q in Q);assert len(Q)>=1 and tot>=mi,(k,v,tot)
            es=[p[0] for q in Q for p in q['p']];assert len(set(es))==len(es),(k,v,[e for e in es if es.count(e)>1])
        for q in c['t']:
            cl={p[1] for p in q['p']}
            assert all(len(p)==4 for p in q['p']) or (all(len(p)==3 for p in q['p']) and len(cl)>1),(k,q['q'])
    return o
