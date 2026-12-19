"""direito.txt -> window.__dir (falha se um caso estiver incompleto)"""
import json
def carrega(p='direito.txt'):
    R=[];c=None
    def porque(s):
        a,b=s.rsplit(' => ',1);return a.strip(),b.strip()
    for n,l in enumerate(open(p,encoding='utf8'),1):
        l=l.strip()
        if not l:continue
        if l[0]=='@':
            i,m,t,a=l[1:].split('|');c=dict(id=i,m=m,n=t,l=a,s=[],a=[]);R.append(c);continue
        k,v=(l[0],l[1:].strip()) if l[0] in '*-' else l.split(':',1);v=v.strip()
        if k=='C':c['c']=v
        elif k=='F':c['f']=v
        elif k=='R':c['r']=v
        elif k in '?V':
            q,w=porque(v);o=[x.strip() for x in q.split(' | ')];d=dict(p=o[0],o=o[1:],w=w);assert len(d['o'])>1,n
            if k=='V':c['v']=d
            else:c['s'].append(d)
        elif k in '*-':
            t,w=porque(v);c['a'].append([t,k=='*',w])
        else:raise SystemExit(f'linha {n}: {l}')
    for c in R:
        assert len(c['a'])==5 and sum(x[1] for x in c['a'])==1 and c['s'] and all(k in c for k in 'cfrv'),c['id']
    assert len({c['id'] for c in R})==len(R)
    return R
def js():
    return 'window.__dir='+json.dumps(carrega(),ensure_ascii=False).replace('</','<\\/')+';\n'
if __name__=='__main__':
    R=carrega();print(len(R),'casos')
