/* ---------- treinador de discursiva: uma parte por vez ---------- */
(function(){
const T=window.__disc,host=document.getElementById('disc');if(!host||!T)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let st={},cur=null,et=0,buf=null,doc=null,tm=null,msg='';
const PT=[['Introdução',3,5,'Diga qual é o problema e anuncie os três aspectos. Nada de argumento ainda.',['A segurança pública ','Nesse contexto, ','é necessário analisar ']],
 ['Parágrafo 1',6,7,'Responda o aspecto 1. Frase 1: responda usando as palavras dele. Frase 2: explique por quê. Frase 3: feche.',['Em primeiro lugar, ','Isso ocorre porque ','Além disso, ','Assim, ']],
 ['Parágrafo 2',6,7,'Responda o aspecto 2, do mesmo jeito.',['Em segundo lugar, ','Isso ocorre porque ','Ademais, ','Por isso, ']],
 ['Parágrafo 3',6,7,'Responda o aspecto 3. Se pede medidas: quem faz, o quê e para quê.',['Diante disso, ','É necessário que o Estado ','Paralelamente, ','a fim de ']],
 ['Conclusão',3,4,'Retome a ideia principal com outras palavras. Não traga ideia nova.',['Portanto, ','Com essas medidas, ','Dessa forma, ']]];
const tok=s=>(s.toLowerCase().match(/[\p{L}-]+/gu)||[]);
const lin=s=>Math.ceil((s.match(/\S+/g)||[]).length/9.5);
const linT=p=>p.reduce((a,x)=>a+lin(x||''),0);
/* aponta só o que dá para ver sem entender o sentido */
function olhar(s,k,t){
  const o=[],w=tok(s),L=lin(s),P=PT[k],h=r=>w.find(x=>r.includes(x));
  if(!w.length)return[['!','Escreva a primeira frase, mesmo feia. Arrumar é mais fácil que começar.']];
  if(L<P[1])o.push(['!',`Está com cerca de ${L} ${L===1?'linha':'linhas'}; o ideal é de ${P[1]} a ${P[2]}. Acrescente um “porque” ou um exemplo.`]);
  else if(L>P[2]+1)o.push(['!',`Cerca de ${L} linhas; o ideal é de ${P[1]} a ${P[2]}. Corte o que se repete, para caber nas 30.`]);
  else o.push(['✓',`Tamanho bom: cerca de ${L} linhas.`]);
  if(k>0&&k<4){const ks=t.a[k-1][1];o.push(ks.some(x=>w.some(y=>y.startsWith(x)))?['✓','Há palavras do aspecto no texto. Confira se ele foi respondido de verdade.']:['!',`Não achei as palavras do aspecto: “${t.a[k-1][0]}”. Use-as já na primeira frase.`]);}
  const CN=/(^|[^\p{L}])(nesse contexto|nesse sentido|diante d|em primeiro lugar|em segundo lugar|por fim|além disso|ademais|contudo|no entanto|entretanto|por isso|assim|portanto|dessa forma|desse modo|paralelamente|como consequência|porque|pois|uma vez que|por outro lado|em suma|em síntese|embora)/iu;
  o.push(CN.test(s)?['✓','Usou conectivo.']:['!','Falta conectivo. Ligue as frases com “além disso”, “por isso” ou “assim”.']);
  const p1=h(['eu','nós','meu','minha','nosso','nossa','nossos','nossas','acho','acredito','penso','devemos','precisamos','temos','vivemos','podemos']);
  if(p1)o.push(['!',`Tire a primeira pessoa (“${p1}”). Escreva “é necessário”, “observa-se”.`]);
  const gi=h(['pra','pro','né','tipo','cara','galera','bandido','bandidos','vagabundo','vagabundos','tá','coisa','coisas']);
  if(gi)o.push(['!',`“${gi}” pode soar informal ou vago. Veja se cabe uma palavra mais precisa.`]);
  const lg=s.split(/[.!?]+\s/).map(x=>tok(x)).find(x=>x.length>35);
  if(lg)o.push(['!',`A frase que começa com “${lg.slice(0,4).join(' ')}…” tem ${lg.length} palavras. Divida em duas.`]);
  if(/\?/.test(s))o.push(['!','Troque a pergunta por uma afirmação.']);
  if(w.includes('houveram'))o.push(['!','Haver no sentido de existir não vai ao plural: “houve casos”.']);
  if(/(^|\s)h[áa] .{1,25} atrás/i.test(s))o.push(['!','“Há … atrás” repete a ideia. Use só “há dois anos”.']);
  if(/(^|\s)fazem .{1,15} anos/i.test(s))o.push(['!','Tempo decorrido fica no singular: “faz dez anos”.']);
  if(/(^|\s)a n[ií]vel de/i.test(s))o.push(['!','Troque “a nível de” por “em relação a”.']);
  if(/\setc\b/i.test(s))o.push(['!','Evite “etc.”. Cite os itens ou corte.']);
  if(!/[.!?]["”]?\s*$/.test(s))o.push(['!','Falta o ponto final.']);
  return o;
}
const val=b=>{b=b||{};return{p:PT.map((_,i)=>(b.p||[])[i]||''),i:{...(b.i||{})},et:+b.et||0,n:b.n==null?null:b.n,rv:{...(b.rv||{})}};};
const salva=()=>{clearTimeout(tm);if(cur&&doc)doc.set({[cur.id]:buf});};
const depois=()=>{clearTimeout(tm);tm=setTimeout(salva,700);};
const feitas=b=>b?(b.p||[]).filter(x=>x&&x.trim()).length:0;
const ET=['Entender','Ideias','Escrever','Revisar'];
const cmd=t=>`<p class="rd-cmd">Redija um texto dissertativo acerca do tema <b>${esc(t.t)}</b>. Aborde os seguintes aspectos:</p><ol class="rd-asp">${t.a.map((a,i)=>`<li><b>${i+1}</b> ${esc(a[0])}</li>`).join('')}</ol>`;
/* etapas: 0 entender; 1..3 ideias de cada aspecto; 4..8 partes do texto; 9 revisão */
function home(){
  const c=T.find(t=>{const b=st[t.id];return b&&+b.et>0&&b.n==null;});
  host.innerHTML=`<p>Você escreve <b>uma parte por vez</b>, e o app guarda. Cada parte leva uns 10 minutos. Em cinco dias você tem um texto inteiro.</p>${c?`<button type="button" class="ct-go" data-d="${c.id}">Continuar: ${esc(c.n)}</button>`:''}
  <div class="dz-l">${T.map(t=>{const b=st[t.id],f=feitas(b);return`<button type="button" data-d="${t.id}"><b>${esc(t.n)}</b><small>${b&&b.n!=null?`terminado ✓ · sua conferência: ${String(b.n).replace('.',',')} de 30`:f?`${f} de 5 partes escritas`:b&&+b.et>0?'ideias em andamento':'ainda não começou'}</small></button>`;}).join('')}</div>`;
}
function draw(foco){
  if(!cur)home();else tema();
  if(foco)document.getElementById('disc-card').scrollIntoView({block:'start'});
}
function tema(){
  const t=cur,g=et===0?0:et<4?1:et<9?2:3;
  let h=`<p class="dz-t">${esc(t.n)}</p><ol class="dz-e">${ET.map((e,i)=>`<li${i===g?' aria-current="step"':''}><button type="button" data-e="${[0,1,4,9][i]}">${e}</button></li>`).join('')}</ol>${msg?`<p class="co-r" role="status">${msg}</p>`:''}`;
  if(et===0){
    h+=cmd(t)+`<p class="co-r"><b>Em português simples:</b> ${esc(t.c)}</p><p>São <b>três perguntas</b>. Cada uma ganha um parágrafo, na mesma ordem. Esquecer uma é perder um pedaço da nota.</p>`;
  }else if(et<4){
    const k=et-1,A=t.a[k],m=buf.i[k]||[];
    h+=`<p class="xsmall muted">Aspecto ${et} de 3</p><p><b>Quais duas ideias respondem “${esc(A[0])}”?</b></p><div class="dz-i">${ordem(A[2],t.id+k).map(j=>{const x=A[2][j],v=m.includes(j);return`<button type="button" data-i="${j}"${v?` class="${x[1]?'ok':'no'}" disabled`:''}>${esc(x[0])}${v?`<small>${x[1]?'✓ ':'✗ '}${esc(x[2])}</small>`:''}</button>`;}).join('')}</div>`;
    if(A[2].every((x,j)=>!x[1]||m.includes(j)))h+=`<p class="co-r">Achou as duas. São elas que você vai escrever no parágrafo ${et}, com as suas palavras.</p>`;
  }else if(et<9){
    const k=et-4,P=PT[k];
    h+=`<p class="xsmall muted">Parte ${k+1} de 5 · ${P[1]} a ${P[2]} linhas</p><p><b>${P[0]}</b>${k>0&&k<4?`: ${esc(t.a[k-1][0])}`:''}</p><p>${P[3]}</p>${k>0&&k<4?`<p class="co-r"><b>Suas duas ideias:</b><br>${t.a[k-1][2].filter(x=>x[1]).map(x=>'• '+esc(x[0])).join('<br>')}</p>`:''}
    <p class="xsmall muted">Travou? Toque para colocar no texto:</p><div class="dz-c">${P[4].map((c,i)=>`<button type="button" data-c="${i}">${esc(c.trim())}</button>`).join('')}</div>
    <label class="xsmall" for="dz-x">Seu texto</label><textarea id="dz-x" rows="8" autocomplete="off">${esc(buf.p[k])}</textarea><p class="xsmall muted" id="dz-k"></p>
    <button type="button" class="xbtn2" data-o="1">Olhar meu parágrafo</button><div id="dz-m" aria-live="polite"></div>
    <details class="xmore"><summary>Leis que cabem aqui</summary><ul class="rd-ul">${t.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="xsmall muted">Não lembra o número no dia da prova? Escreva “a legislação brasileira prevê”. Melhor sem número do que com o número errado.</p></details><details class="xmore"><summary>Ver o comando</summary>${cmd(t)}</details>`;
  }else{
    const L=linT(buf.p),f=feitas(buf),al=buf.p.flatMap((s,k)=>s.trim()?olhar(s,k,t).filter(x=>x[0]==='!').map(x=>PT[k][0]+': '+x[1]):[]);
    if(f<5)h+=`<p>${5-f===1?'Falta 1 parte':`Faltam ${5-f} partes`}. Volte em <b>Escrever</b> quando quiser; o que já fez está guardado.</p>`;
    h+=`<div class="dz-f">${buf.p.map((s,k)=>s.trim()?`<p>${esc(s)}</p>`:`<p class="muted">[${PT[k][0]}: em branco]</p>`).join('')}</div><p class="xsmall muted">Cerca de ${L} linhas à mão, de 30. ${L>30?'<b>Passou: o que sobra não é lido.</b>':''}</p>`;
    if(al.length)h+=`<p><b>O app reparou:</b></p><ul class="rd-ul">${al.slice(0,8).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
    if(f===5){const rv=buf.rv,Q=['O tema aparece na introdução','Respondi o aspecto 1 e expliquei por quê','Respondi o aspecto 2 e expliquei por quê','Respondi o aspecto 3 por completo','A conclusão fecha sem ideia nova','As frases se ligam umas às outras'],nc=Q.reduce((a,_,i)=>a+(+rv[i]||0),0)*2.5*Math.min(1,L/24),ne=+rv.e||0,np=Math.max(0,Math.round((nc-6*ne/Math.max(1,Math.min(30,L)))*10)/10);
      h+=`<p><b>Confira você mesma</b> (leia em voz alta, devagar):</p><div class="dz-q">${Q.map((q,i)=>`<div><span>${q}</span><span>${['Não','Mais ou menos','Sim'].map((r,v)=>`<button type="button" data-q="${i}" data-v="${v}" aria-pressed="${rv[i]===v}">${r}</button>`).join('')}</span></div>`).join('')}<div><label for="dz-ne">Erros de português que achei</label><input id="dz-ne" type="number" min="0" max="60" inputmode="numeric" value="${ne}"></div></div>`;
      if(Q.every((_,i)=>rv[i]!=null))h+=`<p class="co-r">Pela sua conferência: <b>${String(np).replace('.',',')} de 30</b>. O mínimo para não ser eliminada é 15. É só uma ideia aproximada, não a nota da banca.${L<24?' <b>O texto está curto, e por isso a nota baixou:</b> desenvolva mais os parágrafos.':''}</p><button type="button" class="ct-go" data-fim="${np}">Marcar como terminado</button>`;}
    h+=`<p><button type="button" class="xbtn2" data-copia="1"${f?'':' disabled'}>Copiar o texto</button></p><p class="xsmall muted">O app não entende o sentido do que você escreveu. Para uma correção de verdade, copie e mande para o Claude ou para um professor. Depois passe a limpo à mão, em 30 linhas.</p>`;
  }
  h+=`<div class="dz-n"><button type="button" class="ct-sai" data-sai="1">Trocar de tema</button>${et<9?`<button type="button" class="ct-go" data-prox="1">${et===0?'Entendi, vamos às ideias':et===8?'Ir para a revisão':'Próximo'}</button>`:''}</div>`;
  host.innerHTML=h;msg='';conta();
}
function ordem(a,s){let x=0;for(const c of s)x=(x*31+c.charCodeAt(0))%997;const r=a.map((_,i)=>i);for(let i=r.length-1;i>0;i--){x=(x*17+7)%997;const j=x%(i+1);[r[i],r[j]]=[r[j],r[i]];}return r;}
function conta(){const x=document.getElementById('dz-x'),k=document.getElementById('dz-k');if(x&&k)k.textContent=`Cerca de ${lin(x.value)} linhas nesta parte · ${linT(buf.p)} de 30 no texto todo · salvo sozinho`;}
host.addEventListener('input',e=>{if(e.target.id==='dz-x'){buf.p[et-4]=e.target.value;conta();depois();}});
host.addEventListener('change',e=>{if(e.target.id==='dz-ne'){buf.rv.e=Math.max(0,Math.min(60,+e.target.value||0));salva();draw();}});
host.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.d){cur=T.find(t=>t.id===d.d);buf=val(st[cur.id]);et=buf.et;draw(1);}
  else if(d.sai){salva();cur=null;draw(1);}
  else if(d.e){et=+d.e;if(et===4){const v=buf.p.findIndex(x=>!x.trim());et=4+(v<0?0:v);}buf.et=et;salva();draw(1);}
  else if(d.prox){const era=et;et++;buf.et=et;if(era>=4&&buf.p[era-4].trim())msg=era===8?'Última parte guardada. Agora é só revisar.':'Parte guardada. Se quiser parar aqui hoje, já valeu.';salva();draw(1);}
  else if(d.i){const k=et-1;buf.i[k]=[...(buf.i[k]||[]),+d.i];salva();draw();}
  else if(d.c){const x=document.getElementById('dz-x'),c=PT[et-4][4][+d.c],v=x.value;x.value=v+(v&&!/\s$/.test(v)?' ':'')+c;buf.p[et-4]=x.value;x.focus();conta();depois();}
  else if(d.o){document.getElementById('dz-m').innerHTML=`<ul class="dz-o">${olhar(buf.p[et-4],et-4,cur).map(x=>`<li class="${x[0]==='✓'?'ok':''}">${x[0]==='✓'?'✓':'→'} ${esc(x[1])}</li>`).join('')}</ul>`;salva();}
  else if(d.q){buf.rv[d.q]=+d.v;salva();draw();}
  else if(d.fim){buf.n=+d.fim;msg='Você escreveu uma discursiva inteira. 🎉 Agora copie o texto e peça uma correção.';salva();draw(1);}
  else if(d.copia){const tx=`Tema: ${cur.t}\nAspectos: ${cur.a.map((a,i)=>(i+1)+') '+a[0]).join('; ')}\n\n${buf.p.filter(x=>x.trim()).join('\n\n')}`;
    const ok=()=>{b.textContent='Copiado ✓';},no=()=>{const a=document.createElement('textarea');a.value=tx;document.body.appendChild(a);a.select();let c=false;try{c=document.execCommand('copy');}catch(_){}a.remove();if(c)ok();else b.textContent='Selecione o texto acima e copie';};
    navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(tx).then(ok,no):no();}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)salva();});
window.addEventListener('pagehide',salva);
home();
doc=window.__st.docStore('progresso/redacao',v=>{st=v||{};if(!cur)home();});
})();
