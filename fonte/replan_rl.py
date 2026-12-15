"""15/12/2026: adianta lógica. Só troca os capítulos de RL entre as vagas de RL já existentes (semana 5 em diante)."""
import json,re
p='cronograma-pcpe.html'; t=open(p,encoding='utf-8',newline='').read()
i=t.index('const WEEKS=')+12; W,n=json.JSONDecoder().raw_decode(t[i:])
ORD=['w8-10','w10-9','w9-10','w5-10','w10-8','w3-10','w2-8','w2-9','w11-10','w8-9','w4-9','w4-10']
sl=[(w,k) for w in sorted(W,key=int) if int(w)>=5 for k,x in enumerate(W[w]) if x.get('d','').startswith('Racioc') and 'dia' not in x['id']]
it={W[w][k]['id']:W[w][k] for w,k in sl}; assert sorted(it)==sorted(ORD),(it.keys())
antes=sorted(x['id'] for w in W.values() for x in w)
for (w,k),o in zip(sl,ORD): W[w][k]=it[o]; print('semana',w,it[o]['c'])
assert antes==sorted(x['id'] for w in W.values() for x in w)
open(p,'w',encoding='utf-8',newline='').write(t[:i]+json.dumps(W,ensure_ascii=False)+t[i+n:])
