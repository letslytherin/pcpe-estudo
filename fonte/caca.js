/* ---------- caça ao erro: frases no estilo da banca, certo ou errado, com confiança ---------- */
(function(){
const $=id=>document.getElementById(id);
const F=window.__folhas||{};if(!$('caca'))return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bold=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const plain=s=>String(s||'').replace(/\*\*/g,'');
const INT=[1,3,7,15,30];
const SESSAO=12;
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const hoje=()=>iso(new Date());
const mais=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d);};
const CURTO={'Direito Constitucional':'Constitucional','Direito Administrativo':'Administrativo','Direito Penal':'Penal','Direito Processual Penal':'Processo Penal','Legislação Estadual':'Leg. Estadual','Contabilidade Geral':'Contabilidade'};

/* banco de frases: as pegadinhas das folhas (erradas) e as regras-chave dos cartões (certas) */
const ITENS=[];
for(const ch in F){const d=F[ch];
  (d.peg||[]).forEach((p,i)=>ITENS.push({id:ch+'p'+i,ch,certo:false,x:plain(p[0]),v:p[1],area:d.area}));
  (d.cards||[]).forEach((c,i)=>{if(!c||!c.t||!c.key)return;const k=plain(c.key).trim();if(k.length<12||k.length>220)return;
    ITENS.push({id:ch+'c'+i,ch,certo:true,x:c.t+': '+(/^.[a-zà-ú]/.test(k)?k.charAt(0).toLowerCase()+k.slice(1):k),v:bold(c.key)+(c.fonte?' <i>('+esc(c.fonte)+')</i>':''),area:d.area,html:true});});
}
if(!ITENS.length){$('caca-card')&&($('caca-card').hidden=true);return;}
const BY={};ITENS.forEach(it=>BY[it.id]=it);

let fila=[],pos=0,fase='ler',marcadas=new Set(),resp=null,conf=null,feitosAgora=0,ativo=false;
let pronto=false;
let st={r:{},h:{}};
const norm=v=>({r:{},h:{},...(v||{})});
const sdoc=window.__st?window.__st.docStore('progresso/caca',v=>{st=norm(v);if(pronto&&!ativo)resumo();}):{set(o){st=norm({...st,...o});}};

function chMap(){
  const C=window.__crono,m={};if(!C)return{m,wi:0};
  const now=new Date();now.setHours(0,0,0,0);const wi=Math.max(0,Math.floor((now-C.START)/864e5/7));
  C.weeks.forEach((wk,i)=>wk.items.forEach(it=>{if(it.kind==='cap')m[it.id]={d:it.d,c:it.c,wi:i,done:!!C.done[it.id]};}));
  return{m,wi};
}
/* hash estável pra variar a ordem sem sortear de novo a cada recarga */
const hs=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
function sessao(){
  const h=hoje(),{m,wi}=chMap();
  const rev=[],nov=[];let feitos=0;
  ITENS.forEach(it=>{const r=st.r[it.id];if(r&&r.u===h){feitos++;return;}
    if(r){if(r.n<=h&&r.b<5)rev.push(it);return;}
    const c=m[it.ch];if(!c)return;
    let w=c.done?3:c.wi<wi?2:c.wi===wi?1.5:0;
    if(window.__errChaps&&window.__errChaps.has(it.ch))w+=1.5;
    if(w)nov.push({it,w:w+(hs(it.id+h)%1000)/1000});});
  rev.sort((a,b)=>st.r[a.id].n.localeCompare(st.r[b.id].n));
  nov.sort((a,b)=>b.w-a.w);
  /* mistura: cerca de 6 erradas para 4 certas, como na prova */
  const er=nov.filter(x=>!x.it.certo).map(x=>x.it),ce=nov.filter(x=>x.it.certo).map(x=>x.it);
  const novos=[];while(novos.length<SESSAO&&(er.length||ce.length)){const pegaCerto=ce.length&&(!er.length||hs(novos.length+h)%10<4);novos.push(pegaCerto?ce.shift():er.shift());}
  const livres=Math.max(0,SESSAO-feitos);
  const nRev=Math.min(rev.length,livres),nNov=Math.min(novos.length,livres-nRev);
  return{fila:rev.slice(0,nRev).concat(novos.slice(0,nNov)),nRev,nNov,feitos};
}
function stats(){
  const L=Object.entries(st.h||{}).filter(([d])=>d>=mais(-6));
  let sei=0,chute=0,erro=0;L.forEach(([,v])=>{sei+=v.s||0;chute+=v.c||0;erro+=v.x||0;});
  const t=sei+chute+erro;if(!t)return '';
  const pc=n=>Math.round(n*100/t)+'%';
  return `<p class="muted xsmall">Últimos 7 dias, ${t} frases: <b class="cc-s">${pc(sei)} acertou sabendo explicar</b> · <b class="cc-c">${pc(chute)} acertou no feeling</b> · <b class="cc-x">${pc(erro)} errou</b>.</p>`;
}
function resumo(){
  const s=sessao();
  if(!s.fila.length){
    $('caca').innerHTML=`<p class="rev-ok">${s.feitos?`✓ Caça de hoje feita: ${s.feitos} ${s.feitos===1?'frase':'frases'}.`:'Nada por hoje. Marque capítulos como feitos para liberar mais frases.'}</p>${stats()}`;return;}
  $('caca').innerHTML=`<p>Hoje: <b>${s.fila.length}</b> ${s.fila.length===1?'frase':'frases'} no estilo da banca${s.nRev?` · ${s.nRev} de volta`:''}.</p>
    <p class="muted xsmall">Leia devagar, toque na palavra que estragou a frase e diga se ela está certa ou errada. Antes do gabarito, diga se sabe explicar: acerto no feeling não conta como saber e a frase volta antes.</p>${stats()}
    <button type="button" class="rev-go" id="cc-start">Começar a caça</button>`;
  $('cc-start').addEventListener('click',()=>{fila=s.fila;pos=0;feitosAgora=0;ativo=true;novo();mostra();});
}
function novo(){fase='ler';marcadas=new Set();resp=null;conf=null;}
function tag(it){const {m}=chMap(),c=m[it.ch];return c?`${CURTO[c.d]||c.d} · cap. ${esc(String(c.c).split(' ')[0].replace(/\.$/,''))}`:esc(it.area||'');}
function frase(it){
  return it.x.split(/\s+/).map((w,i)=>`<button type="button" class="cc-w${marcadas.has(i)?' on':''}" data-w="${i}"${fase==='fim'?' disabled':''}>${esc(w)}</button>`).join(' ');
}
function mostra(){
  if(pos>=fila.length){ativo=false;$('caca').innerHTML=`<p class="rev-ok">✓ Caça feita: ${feitosAgora} ${feitosAgora===1?'frase':'frases'}.</p>${stats()}<p class="muted xsmall">As que você errou ou acertou no feeling voltam logo.</p>`;setTimeout(()=>{if(!ativo)resumo();},3000);return;}
  const it=fila[pos],r=st.r[it.id];
  let baixo='';
  if(fase==='ler')baixo=`<p class="muted xsmall">${marcadas.size?'Marcou. Agora decida:':'Toque nas palavras que você acha que estão erradas (se achar alguma).'}</p>
    <div class="rev-acts"><button type="button" class="cc-b" data-ce="1">Está certa</button><button type="button" class="cc-b" data-ce="0">Está errada</button></div>`;
  else if(fase==='conf')baixo=`<p class="cc-q">Você respondeu <b>${resp?'certa':'errada'}</b>. Antes de ver: você sabe explicar por quê?</p>
    <div class="cc-conf"><button type="button" data-cf="s">Sei explicar</button><button type="button" data-cf="a">Acho que é</button><button type="button" data-cf="c">Chutei</button></div>`;
  else{
    const ok=resp===it.certo;
    const nota=!ok?'Errou.':conf==='s'?'Acertou e sabia.':'Acertou, mas no feeling.';
    const mk=[...marcadas].sort((a,b)=>a-b).map(i=>it.x.split(/\s+/)[i]).join(' ');
    baixo=`<div class="cc-res ${ok?(conf==='s'?'ok':'meio'):'bad'}"><b>${nota} A frase está ${it.certo?'CERTA':'ERRADA'}.</b>
      <div class="rev-v">${it.certo?'É a regra: ':'O certo: '}${it.html?it.v:bold(it.v)}</div>
      ${!it.certo&&mk?`<p class="xsmall">Você marcou: <b>${esc(mk)}</b>. Confira com o certo acima.</p>`:''}
      ${!it.certo&&ok?`<p class="xsmall">Marcou o trecho que estava errado?</p><div class="rev-acts"><button type="button" class="rev-no" data-fim="0">Não acertei o ponto</button><button type="button" class="rev-yes" data-fim="1">Acertei o ponto</button></div>`
        :`<div class="rev-acts" style="grid-template-columns:1fr"><button type="button" class="rev-go" data-fim="1">Próxima</button></div>`}
    </div>`;
  }
  $('caca').innerHTML=`<div class="rev-box">
    <div class="rev-top"><span class="er-disc">${tag(it)}</span><span class="muted xsmall">${pos+1} de ${fila.length}${r?'':' · nova'}</span></div>
    <p class="cc-f">${frase(it)}</p>${baixo}
    ${fase==='fim'&&F[it.ch]?`<button type="button" class="rvlink" data-folha="${it.ch}">Abrir a folha deste capítulo ▸</button>`:''}
  </div><button type="button" class="rev-sair" id="cc-sair">Parar por hoje</button>`;
}
function grava(it,ponto){
  const ok=resp===it.certo,sei=ok&&conf==='s'&&ponto;
  const cur=st.r[it.id]||{b:-1};
  const b=sei?Math.min(cur.b+1,4):ok?Math.max(cur.b,0):0;
  const n=sei?mais(INT[b]):mais(1);
  const h=hoje(),dia={...(st.h[h]||{})};const k=!ok?'x':sei?'s':'c';dia[k]=(dia[k]||0)+1;
  const keepH={};Object.keys(st.h||{}).filter(d=>d>=mais(-30)).forEach(d=>keepH[d]=st.h[d]);keepH[h]=dia;
  sdoc.set({r:{...st.r,[it.id]:{b,n,u:h}},h:keepH});
}
$('caca').addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t||!ativo)return;
  if(t.id==='cc-sair'){ativo=false;resumo();return;}
  const it=fila[pos];
  if(t.dataset.w!=null&&fase!=='fim'){const i=+t.dataset.w;if(marcadas.has(i))marcadas.delete(i);else marcadas.add(i);t.classList.toggle('on');
    const p=$('caca').querySelector('.rev-box > p.muted');if(p&&fase==='ler')p.textContent=marcadas.size?'Marcou. Agora decida:':'Toque nas palavras que você acha que estão erradas (se achar alguma).';return;}
  if(t.dataset.ce!=null){resp=t.dataset.ce==='1';fase='conf';mostra();return;}
  if(t.dataset.cf){conf=t.dataset.cf;fase='fim';mostra();return;}
  if(t.dataset.fim!=null){grava(it,t.dataset.fim==='1');pos++;feitosAgora++;novo();mostra();}
});
window.__cacaRender=()=>{if(!ativo)resumo();};
pronto=true;resumo();
})();
