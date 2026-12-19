/* ---------- COACH: acompanha até a prova com os números dela, nunca promete aprovação ---------- */
(function(){
const host=document.getElementById('coach');if(!host)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const iso=k=>{const x=window.__coachHoje?new Date(window.__coachHoje):new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()+(k||0));return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');};
const dif=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const ler=k=>{try{return JSON.parse(localStorage.getItem('pcpe-progresso-'+k)||'{}')||{};}catch(e){return{};}};
const pl=(n,a,b)=>n+' '+(n===1?a:b);
let st={},doc=null;
const HUM={bem:'Bem',cans:'Cansada',desan:'Desanimada',ans:'Ansiosa',tempo:'Sem tempo'};
/* resposta ao humor + missão: [contas, questões] */
const RESP={
 bem:{m:[5,0],t:['Então vamos aproveitar. Comece pelo mais difícil, enquanto a cabeça está fresca.','Ótimo dia para atacar o que você costuma evitar. Dez minutos nele já contam.','Use essa energia no começo: contas primeiro, o resto vem mais leve.']},
 cans:{m:[2,5],t:['Cansaço não é preguiça. Hoje a missão é menor, e fazer o pouco vale mais que pular o dia.','Hoje é dia de manter o fio, não de render o máximo. Faça o pequeno e vá dormir cedo: o sono também fixa a matéria.']},
 desan:{m:[1,0],t:['Tem dia que pesa mesmo. Faça só uma conta. Uma. Se depois quiser parar, pare sem culpa.','Você não precisa estar com vontade para começar, só precisa começar pequeno. Uma conta e a gente conversa de novo amanhã.','Uma nota ruim mostra o que falta estudar. Ela não diz quem você é nem até onde você vai.']},
 ans:{m:[2,0],t:['Antes de tudo: solte o ar devagar, contando até 6. Faça isso cinco vezes. Depois, só a próxima conta, sem pensar na prova inteira.','Ansiedade olha para março. Você só precisa cuidar de hoje. Solte o ar devagar cinco vezes e faça duas contas.']},
 tempo:{m:[1,5],t:['Dez minutos bastam hoje: uma conta e cinco questões. Dá para fazer na fila ou no ônibus.','Dia corrido também conta. Faça o mínimo e proteja o hábito.']}};
const ABRE=['Um passo por vez. O de hoje está logo abaixo.','Você não precisa estudar tudo hoje. Só a parte de hoje.','Errar aqui é barato. Cada erro de agora é um a menos para cometer na prova.','Constância ganha de intensidade. Pouco todo dia chega longe.','Se travar, diminua o passo, mas não pare.','Entender devagar ainda é entender.','Ninguém vê o seu treino de hoje, mas ele aparece na prova.'];
function fase(d){
  if(d<0)return['Depois da prova','Você chegou até o fim. Descanse antes de conferir qualquer gabarito.'];
  if(d===0)return['É hoje','Leia a última frase primeiro, respire entre uma questão e outra e deixe a difícil para o fim. Você treinou para isto.'];
  if(d===1)return['Véspera','Hoje não se aprende matéria nova. Separe documento com foto e caneta preta transparente, confira o local e durma cedo.'];
  if(d<=7)return['Última semana','Só revisão leve e sono em dia. Nada de assunto novo.'];
  if(d<=21)return['Reta final','Agora é revisar, refazer erros e simular. Confie no que você construiu.'];
  if(d<=45)return['Fechando a matéria','É a fase mais cansativa. Proteja o descanso para chegar inteira.'];
  return['Construindo a base','Ainda é hora de aprender. Nota baixa agora é mapa, não sentença.'];
}
function dados(){
  const h=iso(),q=ler('diaq'),c=ler('contas'),C=window.__crono;
  const qt=Object.entries(q).filter(x=>/^\d{4}-/.test(x[0])),dia=c._dia||{};
  const dias=new Set([...Object.keys(st.at||{}),...qt.filter(x=>+x[1]>0).map(x=>x[0])]);if(dia.d)dias.add(dia.d);
  const dj=ler('direito')._dia||{};if(dj.d)dias.add(dj.d);
  const ant=[...dias].filter(d=>d<h).sort().pop();
  let caps=0;if(C)C.weeks.forEach(w=>w.items.forEach(i=>{if(i.kind==='cap'&&C.done[i.id])caps++;}));
  return{h,qh:+q[h]||0,ch:dia.d===h?dia.n:0,jh:dj.d===h?dj.n:0,tot:qt.reduce((a,x)=>a+(+x[1]||0),0),dom:Object.entries(c).filter(x=>x[0]!=='_dia'&&x[1].l>2).length,dias,sem:[...dias].filter(d=>d>iso(-7)&&d<=h).length,aus:ant?dif(ant,h):0,caps,falta:dif(h,'2027-03-07')};
}
function provas(D){const P=['No simulado, você foi de 20 para 26 acertos em um mês.','Em Português, você foi de 5 para 10 acertos em 12.','Você resolveu sozinha a conta das 600 fichas, igual à que tinha chutado no simulado.'];
  if(D.caps>1)P.push(`Você já estudou ${D.caps} capítulos do edital.`);if(D.tot>=20)P.push(`Você já marcou ${D.tot} questões feitas.`);if(D.dom)P.push(`Você já domina ${pl(D.dom,'assunto','assuntos')} de contas que antes não sabia por onde começar.`);if(D.dias.size>2)P.push(`Você já estudou em ${D.dias.size} dias diferentes.`);return P;}
function render(){
  const D=dados(),hu=(st.hu||{})[D.h],r=RESP[hu],ix=dif('2026-12-01',D.h),de=a=>a[((ix%a.length)+a.length)%a.length],F=fase(D.falta);
  const feito=D.qh>0||D.ch>0||D.jh>0;if(doc&&feito&&!(st.at||{})[D.h]){doc.set({at:{...(st.at||{}),[D.h]:1}});return;}
  let h=`<p class="co-f"><b>${D.falta>0?(D.falta===1?'Falta 1 dia':'Faltam '+D.falta+' dias'):F[0]}</b>${D.falta>0?` · ${esc(F[0])}`:''}</p>`;
  if(D.falta<=7){h+=`<p class="co-t">${esc(F[1])}</p>`;if(D.falta<=1){host.innerHTML=h;return;}}
  else h+=`<p class="co-t">${D.aus>=3&&!feito?`Que bom que você voltou. Foram ${D.aus} dias sem marcar estudo, e tudo bem: não tente compensar, só recomece de hoje.`:esc(de(ABRE))}</p><p class="xsmall muted">${esc(F[1])}</p>`;
  h+=`<p class="co-p"><b>Como você está hoje?</b></p><div class="co-h">${Object.entries(HUM).map(([k,t])=>`<button type="button" data-hu="${k}" aria-pressed="${k===hu}">${t}</button>`).join('')}</div>`;
  if(r){
    const[mc,mq]=r.m,ok=D.ch>=mc&&D.qh>=mq;
    h+=`<p class="co-r">${esc(de(r.t))}</p>`;
    const dif5=[0,1,2,3,4,5,6].filter(k=>['desan','ans'].includes((st.hu||{})[iso(-k)])).length;
    if(dif5>=4)h+=`<p class="xsmall">Você marcou vários dias difíceis nesta semana. Vale conversar com alguém de confiança ou com um psicólogo. Cuidar de você vem antes da prova.</p>`;
    h+=`<p class="co-p"><b>${ok?'Missão cumprida ✓':'Sua missão de hoje'}</b></p><ul class="co-m"><li class="${D.ch>=mc?'ok':''}">${pl(mc,'conta','contas')} no passo a passo <small>${Math.min(D.ch,mc)} de ${mc}</small></li>${mq?`<li class="${D.qh>=mq?'ok':''}">${mq} questões de qualquer matéria <small>${Math.min(D.qh,mq)} de ${mq}</small></li>`:''}</ul>`;
    h+=ok?`<p class="co-r">${hu==='bem'?'Feito. Se ainda tiver fôlego, siga para o Estudo de hoje.':'Feito. Hoje já valeu: o que vier a mais é bônus, e parar aqui também está certo.'}</p>`:D.ch<mc?`<button type="button" class="ct-go" data-co="ir">Ir para as contas</button>`:'';
  }
  h+=`<p class="co-v"><b>Olhe de onde você veio:</b> ${esc(de(provas(D)))}</p>`;
  if(D.dias.size)h+=`<p class="xsmall muted">Estudo marcado em ${pl(D.sem,'dia','dias')} dos últimos 7.</p>`;
  if(host.innerHTML!==h)host.innerHTML=h;
}
host.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.hu)doc.set({hu:{...(st.hu||{}),[iso()]:b.dataset.hu}});
  else if(b.dataset.co)document.getElementById('contas-card').scrollIntoView({block:'start'});});
['click','submit'].forEach(t=>document.getElementById('hoje').addEventListener(t,e=>{if(!host.contains(e.target))setTimeout(render,60);}));
document.getElementById('tb-hoje').addEventListener('click',render);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
doc=window.__st.docStore('progresso/coach',v=>{st=v||{};render();});
render();setTimeout(render,2500);window.__coachRender=render;
})();
