/* ---------- Direito por casos: uma pergunta por vez, depois como na prova, depois "e se mudasse?" ---------- */
(function(){
const T=window.__dir,host=document.getElementById('direito');if(!host||!T)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const iso=k=>{const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()+(k||0));return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const IV=[1,3,7,16,30];
let st={},cur=null,doc=null,ult=null;
/* cada tela vira {p:pergunta, o:[[texto, certa?, porquê]], k:'p'|'f'|'v'} */
function abre(c,guiado){
  const tela=(p,o,k)=>({p,o:mix(o),k});
  const pas=c.s.map(x=>tela(x.p,x.o.map((t,i)=>[t,i===0,x.w]),'p'));
  const f=tela(c.f,c.a,'f'),v=tela(c.v.p,c.v.o.map((t,i)=>[t,i===0,c.v.w]),'v');
  cur={c,t:guiado?[...pas,f,v]:[f,v],pas,i:0,m:[],erro:false,gui:guiado};ult=c.id;
}
const venc=c=>{const s=st[c.id];return s&&s.d&&s.d<=iso();};
function prox(){
  const v=T.filter(c=>venc(c)&&c.id!==ult);if(v.length)return v.sort((a,b)=>st[a.id].d<st[b.id].d?-1:1)[0];
  const n=T.filter(c=>!st[c.id]);if(!n.length)return null;
  const m=ult&&(T.find(c=>c.id===ult)||{}).m;return n.find(c=>c.m!==m)||n[0];
}
function home(){
  const dia=st._dia&&st._dia.d===iso()?st._dia.n:0,dom=T.filter(c=>(st[c.id]||{}).l>=3).length,rev=T.filter(venc).length,p=prox();
  const MS=[...new Set(T.map(c=>c.m))];
  host.innerHTML=`<p>Uma historinha, uma pergunta por vez. Depois a mesma história como na prova.</p><p class="xsmall muted"><b>${dia}</b> ${dia===1?'caso feito':'casos feitos'} hoje (meta: 3) · ${dom} de ${T.length} firmes na memória${rev?` · <b>${rev} para rever</b>`:''}</p>
  ${p?`<button type="button" class="ct-go" data-go="1">${venc(p)?'Rever':'Começar'}: ${esc(p.n)}</button>`:`<p class="co-r">Por hoje não há caso para rever. Volte amanhã.</p>`}
  ${MS.map(m=>`<details class="xmore"><summary>${esc(m)} (${T.filter(c=>c.m===m).length} casos)</summary><div class="dz-l">${T.filter(c=>c.m===m).map(c=>{const s=st[c.id];return`<button type="button" data-c="${c.id}"><b>${esc(c.n)}</b><small>${!s?'novo':s.l>=3?'firme ✓':s.l?'aprendendo':'rever com calma'}</small></button>`;}).join('')}</div></details>`).join('')}`;
}
function draw(foco){
  if(!cur)home();else{
    const{c,t,i,m}=cur,x=t[i],ok=x.o.findIndex(o=>o[1]),res=m.length&&(x.k!=='p'||m.includes(ok));
    const tit=x.k==='f'?'Agora como na prova':x.k==='v'?'E se a história mudasse?':`Passo ${i+1} de ${t.filter(y=>y.k==='p').length}`;
    host.innerHTML=`<p class="xsmall muted">${esc(c.m)} · ${esc(c.n)}</p><p class="rd-cmd">${esc(c.c)}</p><p class="xsmall muted">${tit}</p><p><b>${esc(x.p)}</b></p>
    <div class="dz-i">${x.o.map((o,j)=>{const v=m.includes(j)||(x.k!=='p'&&m.length);const cls=v?(o[1]?'ok':'no'):'';return`<button type="button" data-o="${j}" class="${cls}"${v?' disabled':''}>${x.k==='f'?`<b>${'ABCDE'[j]}</b> `:''}${esc(o[0])}${v&&(x.k==='f'||(x.k==='v'&&m.includes(j)))?`<small>${o[1]?'✓ ':'✗ '}${m.includes(j)&&!o[1]?'Você marcou esta. ':''}${x.k==='f'?esc(o[2]):''}</small>`:''}</button>`;}).join('')}</div>
    ${m.length?`<p class="co-r" role="status">${x.k==='f'?(m.includes(ok)?'<b>Isso!</b> Leia também por que as outras estão erradas.':'<b>Ainda não.</b> Sem problema: veja o porquê de cada uma. Este caso volta amanhã, com os passos.'):`<b>${m.includes(ok)?(m.length>1?'Agora sim.':'Isso!'):x.k==='p'?'Não é essa.':'Ainda não.'}</b> ${esc(x.o[0][2])}`}</p>`:''}
    ${x.k==='v'&&m.length?`<p class="co-r"><b>Regra de bolso:</b> ${esc(c.r)}<br><small>${esc(c.l)}</small></p>`:''}
    <div class="dz-n"><button type="button" class="ct-sai" data-sai="1">Voltar à lista</button>${res?(x.k==='v'?'<button type="button" class="ct-go" data-go="1">Próximo caso</button>':'<button type="button" class="ct-go" data-nx="1">Continuar</button>'):x.k==='f'&&!cur.gui&&!m.length?'<button type="button" class="xbtn2" data-aj="1">Não sei: me mostre os passos</button>':''}</div>`;
  }
  if(foco)document.getElementById('direito-card').scrollIntoView({block:'start'});
}
function grava(certo){
  const s=st[cur.c.id]||{l:0},h=iso(),l=certo?Math.min(5,(s.l||0)+1):0,dia=st._dia&&st._dia.d===h?st._dia.n:0;
  /* repetir no mesmo dia não faz o caso subir de novo */
  const rep=s.u===h&&certo;
  const o={[cur.c.id]:rep?s:{l,d:iso(certo?IV[l-1]:1),u:h},_dia:{d:h,n:dia+1}};
  st={...st,...o};doc&&doc.set(o);
}
host.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.go){const p=prox();if(p){abre(p,!(st[p.id]||{}).l);}else cur=null;draw(1);}
  else if(d.c){abre(T.find(c=>c.id===d.c),!(st[d.c]||{}).l);draw(1);}
  else if(d.sai){cur=null;draw(1);}
  else if(d.aj){cur.t=[...cur.pas,...cur.t];cur.gui=true;draw();}
  else if(d.nx){cur.i++;cur.m=[];draw(1);}
  else if(d.o){const x=cur.t[cur.i],j=+d.o;if(cur.m.includes(j))return;cur.m.push(j);if(x.k==='f')grava(x.o[j][1]);draw();}
});
home();
doc=window.__st.docStore('progresso/direito',v=>{st=v||{};if(!cur)home();});
})();
