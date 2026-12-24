/* ---------- PONTE COM O WIDGET: leva e traz só as metas marcadas. O endereço fica no aparelho, nunca neste código (o site é público) ---------- */
(function(){
const M=window.__motor,PL=window.__plano,C=window.__crono,card=document.getElementById('ponte-card');if(!M||!PL||!C||!card)return;
const KEY='pcpe-ponte',BASE='https://script.google.com/macros/s/',hoje=()=>PL.dia().d;
let P={};const ler=()=>{try{P=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){P={};}},guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}};
ler();P.inc=P.inc||{};
let msg='',indo=false,deNovo=false,tm=0;
const curto=id=>id.slice(1),wid=id=>'w'+id;
/* passo do app <-> passo do widget */
/* o widget não conhece o passo do 3D: para ele, é estudar o capítulo. O nome do passo (t3d...) diz a diferença na volta */
const enxuto=p=>{const o={i:p.i,t:p.t==='t3d'?'ler':p.t,m:p.m};if(p.t==='aula')o.n=p.a.length;else if(typeof p.n==='number')o.n=p.n;
  if(p.t==='folhas')o.c=p.c.map(curto);else if(p.c)o.c=curto(p.c);if(p.f)o.f=1;if(p.k)o.k=p.k;if(p.t==='sim')o.s=M.SIMS.findIndex(s=>s[1]===p.s);return o;};
const igual=(a,b)=>{const x=enxuto(a);return x.t===b.t&&String(x.c||'')===String(b.c||'')&&(x.s==null||x.s===b.s);};
function S(){
  const e=PL.estado(),o={done:{},vis:{},lido:{},qf:{}};
  C.weeks.forEach(w=>w.items.forEach(i=>{if(i.kind!=='cap')return;const k=curto(i.id);if(e.done[i.id]){o.done[k]=1;return;}
    const v=(M.AULAS[i.id]||[]).filter(x=>e.vis[M.ak(x)]).length;if(v)o.vis[k]=v;if(e.lido[i.id])o.lido[k]=1;if(+e.qf[i.id])o.qf[k]=+e.qf[i.id];}));
  M.SIMS.forEach((s,i)=>{if(e.done[s[1]])o.done['s'+i]=1;});return o;
}
/* traz o que o widget marcou */
function junta(r){
  const h=hoje();let n=0;
  Object.keys(r.dias||{}).filter(d=>d<=h).sort().forEach(d=>{
    const x=r.dias[d],I=P.inc[d]=P.inc[d]||{},meu=PL.guardado(d);
    Object.keys(x.m||{}).forEach(id=>{const v=x.m[id]?1:0,a=I[id]?1:0;if(v===a)return;
      const w=(x.p||[]).find(p=>p.i===id);
      const D=d===h?PL.dia():meu,p=D&&w?(D.p.find(q=>q.i===id&&igual(q,w))||D.p.find(q=>q.t!=='t3d'&&igual(q,w))):null;
      if(p){const l=D.ok[p.i]?1:0;if(d===h){if(l===a&&l!==v){PL.marca(p.i,!!v);n++;}}else if(l!==v&&w){PL.efeito(d,w,v);n++;}I[id]=v;}
      else if(w){PL.efeito(d,w,v);n++;I[id]=v;}
      else I[id]=v;
    });});
  Object.keys(P.inc).sort().slice(0,-12).forEach(d=>delete P.inc[d]);
  return n;
}
async function vai(corpo){const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);
  try{const r=await fetch(BASE+P.u+'/exec',corpo?{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(corpo),signal:c.signal}:{signal:c.signal,cache:'no-store'});
    const j=await r.json();if(!j.ok)throw 0;return j;}finally{clearTimeout(t);}}
async function sinc(){
  if(!P.u)return;if(indo){deNovo=true;return;}indo=true;const u=P.u;
  try{
    const n=junta(await vai());guarda();
    const D=PL.dia(),I=P.inc[D.d]=P.inc[D.d]||{},m={};
    D.p.forEach(p=>{const l=D.ok[p.i]?1:0;if(l!==(I[p.i]||0))m[p.i]=l;});
    const inc=JSON.parse(JSON.stringify(P.inc));Object.assign(inc[D.d],m);
    const corpo={app:1,d:D.d,p:D.p.map(enxuto),m,S:S(),inc},h=JSON.stringify([corpo.d,corpo.p,corpo.S,inc]);
    if(h!==P.h){await vai(corpo);if(P.u!==u)return;P.inc=inc;P.h=h;}
    P.em=Date.now();guarda();msg=n?(n===1?'1 meta marcada no widget entrou aqui.':n+' metas marcadas no widget entraram aqui.'):'';
  }catch(e){msg=navigator.onLine===false?'Sem internet. Sincroniza quando ela voltar.':'Não consegui falar com o widget agora. Tento de novo sozinho.';}
  finally{indo=false;tela();if(deNovo){deNovo=false;logo();}}
}
const logo=()=>{if(!P.u)return;clearTimeout(tm);tm=setTimeout(sinc,1200);};
function tela(){
  const q=P.em?new Date(P.em).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
  const o=P.u?`<p><b>Ligado ao widget.</b>${q?' Última sincronização: '+q+'.':' Sincronizando…'}</p>${msg?`<p>${msg}</p>`:''}<p class="xsmall muted">O que você marca aqui vai para o widget, e o que marca no widget entra aqui quando o app abre. O widget pode levar alguns minutos: se ele tiver a setinha no alto, toque nela para atualizar na hora. Só as metas do plano passam, sem nome nem notas.</p><div class="ps-b"><button type="button" class="xbtn2" data-ponte="ja">Sincronizar agora</button><button type="button" class="xbtn2" data-ponte="fim">Desligar neste aparelho</button></div>`
    :`<p>Cole aqui o endereço da ponte, só no aparelho principal (o tablet).</p>${msg?`<p>${msg}</p>`:''}<div class="xform" style="grid-template-columns:1fr"><label>Endereço da ponte<input type="text" id="ponte-u" autocomplete="off" spellcheck="false"></label><button type="button" data-ponte="liga">Ligar</button></div>`;
  const b=card.querySelector('#ponte');if(b._h!==o){b._h=o;b.innerHTML=o;}
}
const codigo=t=>(String(t).match(/AKfyc[\w-]{40,120}/)||[])[0];
function liga(t){const u=codigo(t);if(!u){msg='Esse endereço não parece o da ponte.';tela();return false;}
  if(P.u!==u)P={u,inc:{}};msg='';guarda();tela();sinc();return true;}
card.addEventListener('click',e=>{const b=e.target.closest('[data-ponte]');if(!b)return;const k=b.dataset.ponte;
  if(k==='ja'){msg='Sincronizando…';tela();sinc();}
  else if(k==='liga')liga(card.querySelector('#ponte-u').value);
  else if(confirm('Desligar a sincronização neste aparelho? Seu progresso continua aqui.')){P={inc:{}};msg='';guarda();tela();}});
function doLink(){if(!/^#ponte=/.test(location.hash))return;const h=location.hash;history.replaceState(null,'',location.pathname+location.search);
  if(liga(h)){window.__tab('hoje');card.querySelector('details').open=true;setTimeout(()=>card.scrollIntoView({block:'center'}),300);}}
window.addEventListener('hashchange',doLink);
PL.aoMudar(logo);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)logo();else if(P.u&&tm){clearTimeout(tm);sinc();}});
window.addEventListener('online',logo);
setInterval(()=>{if(!document.hidden&&P.u)sinc();},120000);
tela();doLink();logo();window.__ponte={sinc,S,junta,get P(){return P;}};
})();
