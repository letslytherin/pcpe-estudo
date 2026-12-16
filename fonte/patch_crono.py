
a="  document.getElementById('gbar').style.width=(n/allIds.length*100)+'%';\n}"
assert a in s
s=s.replace(a,"  document.getElementById('gbar').style.width=(n/allIds.length*100)+'%';\n  if(window.__hoje)window.__hoje();\n}",1)
a="host.addEventListener('change'"
assert a in s
s=s.replace(a,"function saveMany(m){Object.assign(done,m);paint();if(!ref){local(true);return;}queue=queue.then(async()=>{try{if(exists)await ref.update({feito:m});else{await ref.set({feito:{...done}});exists=true;}statusEl.textContent='Progresso salvo.';}catch(e){statusEl.textContent='Não consegui salvar agora.';}});}\nwindow.__crono={weeks,get done(){return done},save,saveMany,START};\n"+a,1)
import json as _j
_g=_j.load(open('gran_map.json',encoding='utf-8'))
a="const WEEKS="
assert a in s
_gq=_j.load(open('gran_filtro.json',encoding='utf-8'))
s=s.replace(a,"const GRAN="+_j.dumps(_g,separators=(',',':'))+";window.__gran=GRAN;\nconst GQ="+_j.dumps(_gq,separators=(',',':'))+";window.__gq=GQ;\n"+r'''/* link do Gran já filtrado: Cebraspe, 2019+, nível superior, sem anuladas, desatualizadas e inéditas */
function gqPref(){let p={};try{p=JSON.parse(localStorage.getItem('pcpe-gq-pref')||'{}')||{};}catch(e){}return{me:p.me!==false,pol:!!p.pol,nr:p.v===2?!!p.nr:true};}
function gqUrl(id,pref){const g=GQ[id];if(!g)return GRAN[id]||'';const p=pref||gqPref(),leg=g[2]===1;
  if(g[0][0]==='D')return GRAN[id]||'';
  const q=['tiposProva=1'];if(!leg)q.push('banca=27');if(p.me)q.push('tipo=multipla+escolha');if(p.pol&&!leg)q.push('carreira=17%2C29%2C30%2C98%2C119%2C124');
  q.push('nivel=1','anos=2026%2C2025%2C2024%2C2023%2C2022%2C2021%2C2020%2C2019');if(p.nr)q.push('resolucao=NAORESOLVI');
  q.push('assunto='+g[0].replace(/,/g,'%2C'),'desatualizada=0','anulada=0');
  return'https://questoes.grancursosonline.com.br/aluno/filtro/concursos?'+q.join('&');}
window.__gqUrl=gqUrl;window.__gqPref=gqPref;
/* treino diário e revisão: filtro com os assuntos dos capítulos já marcados como feitos */
function gqDyn(id){const C=window.__crono;if(!C)return'';const w=+id.slice(1,id.indexOf('-'));const wk=C.weeks.find(x=>x.w===w);const it=wk&&wk.items.find(x=>x.id===id);if(!it)return'';
  const disc=/Raciocínio Lógico/.test(it.c)?'Raciocínio Lógico':/Português/.test(it.c)?'Português':'';
  const caps=[];C.weeks.forEach(k=>k.items.forEach(x=>{if(x.kind==='cap'&&GQ[x.id]&&(!disc||x.d===disc))caps.push(x);}));
  let usa=caps.filter(x=>C.done[x.id]);if(!usa.length)usa=caps.filter(x=>x.d===disc).slice(0,2);if(!usa.length)return'';
  const leg=usa.every(x=>GQ[x.id][2]===1),p=gqPref();
  const cs=new Set();for(const x of usa.slice().reverse()){const k=GQ[x.id][0].split(',');if(cs.size&&cs.size+k.length>160)continue;k.forEach(c=>cs.add(c));}const cod=[...cs].join('%2C');
  const q=['tiposProva=1'];if(!leg)q.push('banca=27');if(p.me)q.push('tipo=multipla+escolha');
  q.push('nivel=1','anos=2026%2C2025%2C2024%2C2023%2C2022%2C2021%2C2020%2C2019','resolucao=NAORESOLVI','assunto='+cod,'desatualizada=0','anulada=0');
  return'https://questoes.grancursosonline.com.br/aluno/filtro/concursos?'+q.join('&');}
document.addEventListener('click',ev=>{const a=ev.target.closest('[data-gqdyn]');if(!a)return;ev.preventDefault();ev.stopPropagation();const u=gqDyn(a.dataset.gqdyn);if(u)window.open(u,'_blank','noopener');},true);
/* aulas base de RL no curso PC-PE Agente (Pós-Edital) do Gran: [tópico, aulas, minutos] */
const AULAS_RL={'w8-10':[8,'1, 2, 3, 4, 9, 11, 12 e 14',244],'w9-10':[8,'15, 17, 18 e 19',120],'w10-9':[1,'5, 6 e 7',89],'w5-10':[6,'1, 2, 6 e 7',125],'w10-8':[6,'11, 12 e 13',92],'w3-10':[2,'1 e 7',57],'w2-8':[3,'4 e 6',63],'w2-9':[3,'1',30],'w11-10':[7,'8',31],'w8-9':0,'w4-9':0,'w4-10':0,'w1-11':0};
function aulasRL(id){if(!(id in AULAS_RL))return'';const a=AULAS_RL[id];if(!a)return'<span class="aulas"><b>Sem aula:</b> cai pouco em prova policial. Leia no livro e faça questões.</span>';const h=Math.floor(a[2]/60),m=a[2]%60;return`<span class="aulas"><b>Assista no Gran:</b> tópico ${a[0]}, aula${/\D/.test(a[1])?'s':''} ${a[1]} <i>(${h?h+'h':''}${h?String(m).padStart(2,'0'):m+' min'})</i> <a href="https://www.grancursosonline.com.br/aluno/espaco/meus-cursos" target="_blank" rel="noopener">Abrir meus cursos ↗</a></span>`;}
function glink(id){let rv=(window.__folhas&&window.__folhas[id])?`<button type="button" class="rvlink" data-folha="${id}">Folha de revisão ▸</button>`:'';const lm=window.__livros&&window.__livros.map[id];const lv=lm?`<button type="button" class="lvlink" data-livro="${lm[0]}:${lm[1]}">Ler no livro ▸</button>`:'';rv=aulasRL(id)+lv+rv;if(/-(dia\d|rev)$/.test(id))return rv+`<a class="glink" href="#" data-gqdyn="${id}">Questões no Gran ↗</a><span class="ghint">já filtrado: só os assuntos que você já estudou, sem as resolvidas</span>`;const u=gqUrl(id);if(!u)return rv;const f=GQ[id]&&GQ[id][0][0]!=='D';return rv+`<a class="glink" href="${u}" target="_blank" rel="noopener">Questões no Gran ↗</a><span class="ghint">${f?'já filtrado: Cebraspe, 2019+'+(gqPref().nr?', sem as que você já resolveu':''):'filtre Banca: Cebraspe'}</span>`;}
window.__glink=glink;
'''+a,1)
a="<span class=\"ttl\">${ttl}</span>${filt?`<div class=\"filt\">${filt}</div>`:''}</span></label>`;\n  });"
assert a in s
s=s.replace(a,"<span class=\"ttl\">${ttl}</span>${filt?`<div class=\"filt\">${filt}</div>`:''}${glink(it.id)}</span></label>`;\n  });",1)
# --- data de conclusão de cada tarefa (para o Hoje saber o que foi feito hoje) ---
def _r(a,b,cnt=1):
    global s
    assert a in s,a[:50]
    s=s.replace(a,b) if cnt==0 else s.replace(a,b,cnt)
_r("let ref=null,exists=false,queue=Promise.resolve();",
   "let ref=null,exists=false,queue=Promise.resolve(),quando={};\nfunction hojeISO(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}")
_r("function local(save){try{if(save)localStorage.setItem('crono-pcpe',JSON.stringify(done));else{const v=localStorage.getItem('crono-pcpe');if(v)done=JSON.parse(v)||{};}}catch(e){}}",
   "function local(save){try{if(save){localStorage.setItem('crono-pcpe',JSON.stringify(done));localStorage.setItem('crono-pcpe-quando',JSON.stringify(quando));}else{const v=localStorage.getItem('crono-pcpe');if(v)done=JSON.parse(v)||{};const q=localStorage.getItem('crono-pcpe-quando');if(q)quando=JSON.parse(q)||{};}}catch(e){}}")
_r("  done[id]=v;paint();\n  if(!ref){local(true);return;}",
   "  done[id]=v;quando[id]=v?hojeISO():'';try{localStorage.setItem('crono-pcpe-quando',JSON.stringify(quando));}catch(e){}paint();\n  if(!ref){local(true);return;}")
_r("ref.update({feito:{[id]:v}})","ref.update({feito:{[id]:v},quando:{[id]:quando[id]}})")
_r("await ref.set({feito:{...done}});","await ref.set({feito:{...done},quando:{...quando}});",0)
_r("const f=(snap.data()||{}).feito||{};done={...f};paint();",
   "const f=(snap.data()||{}).feito||{};done={...f};quando={...quando,...((snap.data()||{}).quando||{})};paint();")
_r("window.__crono={weeks,get done(){return done},","window.__crono={weeks,get done(){return done},get quando(){return quando},hojeISO,")
