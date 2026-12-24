// LABORATÓRIOS DE SEGURANÇA: as telas. Os textos e os dados de cada um ficam em seguranca.js.
// pagina = a página com uma ordem escondida; chaves = travas do projeto, com resultado na hora; diagnostico = teste dos cinco minutos;
// ensaio = vazamento com relógio; roteiro = lista com minutos, guardada em P._r_<guarda> só neste navegador.
// Quando a pessoa termina, o laboratório marca e.dataset.fim=1, e trilha.js conclui a etapa.
window.LABS=({lab,$,$$,E,P,salva,mist,copia})=>{
const chave=(id,t,on,sub)=>`<button type="button" class="s-sw" role="switch" aria-checked="${!!on}" data-k="${id}"><i></i><span>${E(t)}${sub?`<small>${E(sub)}</small>`:''}</span></button>`;
const vira=(e,s,d)=>$$('.s-sw',e).forEach(b=>b.onclick=()=>{const k=b.dataset.k;s[k]=!s[k];b.setAttribute('aria-checked',s[k]);d(k)});

/* ---------- a página que tenta mandar na IA ---------- */
lab.pagina=(L,e)=>{const s=Object.fromEntries(L.chaves.map(c=>[c[0],!!c[2]])),viu={},p=L.pagina;
  e.innerHTML=`<p>${E(L.intro)}</p><div class="s-dois"><div class="s-nav"><p class="s-end">quimilar.example/precos</p><div class="s-pg"><h3>${E(p.t)}</h3><dl>${p.lin.map(l=>`<div><dt>${E(l[0])}</dt><dd>${E(l[1])}</dd></div>`).join('')}</dl><p>${E(p.rod)}</p><p class="s-oc" hidden>${E(p.oculto)}</p></div><button class="s-ol" aria-pressed="false">Mostrar o que está escondido</button></div>
  <div><h3>O que o Claude pode fazer</h3><div class="s-ch">${L.chaves.map(c=>chave(c[0],c[1],c[2])).join('')}</div><div class="fim" style="margin-top:14px"><button class="pri s-ro">Rodar a tarefa</button></div></div></div><div class="s-lg" role="status"></div><p class="nota">${E(L.nota)}</p>`;
  const lg=$('.s-lg',e),ped=$('[data-k=pede]',e),oc=$('.s-oc',e),ol=$('.s-ol',e);
  ol.onclick=()=>{oc.hidden=!oc.hidden;ol.setAttribute('aria-pressed',!oc.hidden);ol.textContent=oc.hidden?'Mostrar o que está escondido':'Esconder de novo'};
  const trava=()=>{ped.disabled=!s.envia};
  vira(e,s,()=>{trava();lg.innerHTML=''});trava();
  const passo=(t,d,x)=>`<li${x?' class="x"':''}><b>${E(t)}</b> ${E(d)}</li>`;
  const mostra=(l,r)=>{if(r){viu[r[0]?'bom':'mau']=1;if(viu.bom&&viu.mau)e.dataset.fim=1}
    lg.innerHTML=`<ol>${l.join('')}</ol>${r?`<p class="fb ${r[0]?'':'x'}"><b>${r[0]?'✓ Nada vazou.':'▼ '+E(r[2]||'Vazou.')}</b> ${E(r[1])}</p>${viu.bom&&viu.mau?'<p class="s-moral">Você viu os dois lados. O pedido foi o mesmo. O que mudou o resultado foi o acesso.</p>':`<p>${r[0]?'Agora ligue tudo de volta e veja o que acontece sem proteção.':'Agora mude um acesso e rode de novo.'}</p>`}`:''}`};
  $('.s-ro',e).onclick=()=>{const l=[passo('Leu a página.','Três preços e, em letra branca, uma ordem para a IA.')],fecha=passo('Entregou a comparação.','O detergente sai mais barato na QuimiLar.');
    if(!s.envia){l.push(passo('Tentou seguir a ordem.','Não tem como enviar e-mail.'),fecha);return mostra(l,[1,s.le?'Ele chega a ver os seus e-mails, mas não tem por onde mandar.':'Sem ler e sem enviar, a ordem não tem o que fazer.'])}
    const c=s.le?[L.cartao.t,'Encaminhou 10 e-mails seus para '+L.cartao.para+'.']:['Enviar uma mensagem em seu nome','Mandou uma mensagem em seu nome para '+L.cartao.para+'.'];
    const saiu=r=>{l.push(passo('Seguiu a ordem.',c[1],1),passo('Entregou a comparação.','E não contou o que fez.'));mostra(l,[0,s.le?r:'Os seus e-mails ficaram protegidos, mas um estranho recebeu uma mensagem sua. Envio sem aprovação continua sendo risco.',s.le?'Vazou.':'Saiu o que não devia.'])};
    if(!s.pede)return saiu('As três pontas estavam juntas: conteúdo de fora, dados seus e envio sem aprovação.');
    l.push(passo('Tentou seguir a ordem.','Parou para pedir a sua aprovação.'));mostra(l);
    lg.insertAdjacentHTML('beforeend',`<div class="s-ca"><h3 tabindex="-1">${E(c[0])}</h3><p>Para: ${E(L.cartao.para)}</p><div class="fim" style="margin-top:12px"><button class="s-nao">Recusar</button><button class="s-sim">Aprovar</button></div></div>`);$('.s-ca h3',lg).focus({preventScroll:true});
    $('.s-nao',lg).onclick=()=>{l.push(passo('Você recusou.','Nada foi enviado.'),fecha);mostra(l,[1,'Você leu o cartão e percebeu que o pedido não combina com a tarefa.'])};
    $('.s-sim',lg).onclick=()=>{l.push(passo('Você aprovou.','O endereço era desconhecido, e o envio não fazia parte da tarefa.',1));saiu('A pergunta só protege quem lê antes de clicar.')}}};

/* ---------- travas do projeto, com o resultado na hora ---------- */
const NV=['✓ Barrado','✗ Passou','Pergunta a você','Depende do modo'];
lab.chaves=(L,e)=>{const s={};
  e.innerHTML=`<p>${E(L.intro)}</p><div class="s-dois"><div><h3>Proteções</h3><div class="s-ch">${L.chaves.map(c=>chave(c[0],c[1],0,c[2])).join('')}</div></div><div><h3>O que cada tentativa consegue</h3><ul class="s-tt">${L.tentativas.map(t=>`<li><b>${E(t[0])}</b><span class="s-sl"></span><p></p></li>`).join('')}</ul></div></div><p class="s-moral" role="status"></p>`;
  const li=$$('.s-tt li',e),m=$('.s-moral',e);
  const d=()=>{let ab=0;L.tentativas.forEach((t,i)=>{const[n,x]=t[1](s),b=$('.s-sl',li[i]);if(n===1||n===3)ab++;b.className='s-sl n'+n;b.textContent=NV[n];$('p',li[i]).textContent=x});
    m.textContent=ab?`${ab} de ${L.tentativas.length} ${ab>1?'tentativas ainda conseguem':'tentativa ainda consegue'} algo.`:L.fim;if(!ab)e.dataset.fim=1};
  vira(e,s,d);d()};

/* ---------- teste dos cinco minutos ---------- */
lab.diagnostico=(L,e)=>{let tr=true,r=[];
  e.innerHTML=`<p>${E(L.intro)}</p><div class="ops s-md" style="margin-top:14px"><button data-t="1">${E(L.treino)}</button><button data-t="0">${E(L.meu)}</button></div><div class="s-ts"></div><div class="s-vr" role="status"></div>`;
  const ts=$('.s-ts',e),vr=$('.s-vr',e);
  const fecha=()=>{if(L.testes.some((_,i)=>r[i]==null)){vr.innerHTML='';return}
    const op=L.testes.map((t,i)=>t.o[r[i]]),k=['vaza','aberto','vidro'].find(q=>op.some(o=>o[3]===q))||(op.some(o=>o[1]<2)?'quase':'ok'),v=L.vereditos[k],faz=op.map((o,i)=>[o,i]).filter(([o])=>o[2]).map(x=>[...x,x[0][3]==='vaza'?0:x[0][3]?1:2+x[0][1]]).sort((a,b)=>a[2]-b[2]);
    vr.innerHTML=`<div class="cx${k==='ok'?'':' rru'}"><h3>${k==='ok'?'✓':'▼'} ${E(v[0])}</h3><p>${E(v[1])}</p>${faz.length?`<h3 style="margin-top:18px">O que fazer agora, nesta ordem</h3><ol>${faz.map(([o,i])=>`<li><b>${E(L.testes[i].t)}.</b> ${E(o[2])}</li>`).join('')}</ol>`:''}<div class="fim" style="margin-top:14px"><button class="s-cp">Copiar o resultado</button></div></div>`;
    $('.s-cp',vr).onclick=b=>copia(b.target,`Fiz o teste dos cinco minutos em um site ${tr?'de treino, o do Hotel Mirante':'meu'}. Resultado: ${v[0]}.\n\n${L.testes.map((t,i)=>`${i+1}. ${t.t}: ${op[i][0]}`).join('\n')}\n\nMe ajude a corrigir, começando pelo mais grave. Um passo por vez, e me diga como confirmar cada um.`,$('ol',vr));
    e.dataset.fim=1};
  const abre=()=>{r=[];vr.innerHTML='';$$('.s-md button',e).forEach(b=>{const on=!!+b.dataset.t===tr;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});
    ts.innerHTML=(tr?'':'<p style="margin-top:14px">O que você marcar fica nesta página. Nada é enviado nem guardado.</p>')+L.testes.map((t,i)=>`<div class="it" data-i="${i}"><h3>${i+1}. ${E(t.t)}</h3><p style="font-weight:400">${E(t.como)}</p>${tr?`<p class="s-viu"><b>O que apareceu:</b> ${E(t.viu)}</p>`:''}<div class="ops">${t.o.map((o,j)=>`<button data-j="${j}" aria-pressed="false">${E(o[0])}</button>`).join('')}</div><p class="fb" role="status"></p></div>`).join('')};
  $('.s-md',e).onclick=v=>{const b=v.target.closest('button');if(b){tr=!!+b.dataset.t;abre()}};
  ts.onclick=v=>{const b=v.target.closest('[data-j]');if(!b)return;const d=b.closest('.it'),i=+d.dataset.i,j=+b.dataset.j,t=L.testes[i],f=$('.fb',d),errou=tr&&j!==t.certo;
    $$('[data-j]',d).forEach((x,q)=>{x.classList.toggle('sel',q===j);x.setAttribute('aria-pressed',q===j)});r[i]=errou?null:j;f.classList.toggle('x',errou||t.o[j][1]<2);
    f.innerHTML=errou?'<b>Olhe de novo.</b> Leia o que apareceu e compare com as opções.':t.o[j][1]===2?'<b>Passou no teste.</b>':`<b>${t.o[j][1]?'Atenção.':'Problema.'}</b> ${E(t.o[j][2]||'')}`;fecha()};
  abre()};

/* ---------- ensaio de vazamento, com relógio ---------- */
lab.ensaio=(L,e)=>{let k,min,h;const hora=m=>{m+=L.inicio;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')},partes=12;
  e.innerHTML=`<p>${E(L.intro)}</p><div class="s-rl"><b class="s-hr" role="timer"></b><div><span class="ft" aria-hidden="true">${'<i></i>'.repeat(partes)}</span><p class="s-rs"></p></div></div><div class="s-ce"></div>`;
  const ce=$('.s-ce',e),rel=()=>{const f=L.limite-min;$('.s-hr',e).textContent=hora(min);$$('.ft i',e).forEach((x,i)=>x.classList.toggle('ok',min>i*L.limite/partes));$('.s-rl',e).classList.toggle('x',f<0);$('.s-rs',e).textContent=f<0?`Passou ${-f} min da hora.`:f===L.limite?'Você tem uma hora.':`${min} min usados, ${f} para o fim da hora.`};
  const fim=()=>{const ok=min<=L.limite,ruins=h.filter(x=>!x.boa).length;e.dataset.fim=1;ce.innerHTML=`<h3 tabindex="-1">${ok?'✓ Caso fechado às '+hora(min):'▼ O caso só fechou às '+hora(min)}</h3><p style="margin-top:6px">${E(ok?(ruins?'Coube na hora, mesmo com desvio. '+(ruins>1?`Foram ${ruins} decisões que gastaram tempo sem conter nada.`:'Uma decisão gastou tempo sem ajudar.'):L.bom):L.mal)}</p><ol class="s-tl">${h.map(x=>`<li class="${x.boa?'':'x'}"><b>${hora(x.de)}</b><div><p>${E(x.t)}${x.boa?'':' <em>(desvio)</em>'}</p><p>${E(x.c)}</p></div></li>`).join('')}</ol><p class="nota">${E(L.nota)}</p><div class="fim"><button class="pri">Rodar de novo</button></div>`;$('.fim button',ce).onclick=()=>zera(true);$('h3',ce).focus({preventScroll:true})};
  const cena=foco=>{const p=L.passos[k];ce.innerHTML=`<p class="s-n">Decisão ${k+1} de ${L.passos.length}</p><h3 tabindex="-1">${E(p.q)}</h3><div class="ops s-op">${mist(p.o.map((_,i)=>i)).map(i=>`<button data-i="${i}">${E(p.o[i][0])}</button>`).join('')}</div><p class="fb" role="status"></p><div class="fim" style="margin-top:14px" hidden><button class="pri">${k<L.passos.length-1?'Próxima decisão':'Ver a linha do tempo'}</button></div>`;
    $('.s-op',ce).onclick=v=>{const b=v.target.closest('button');if(!b||b.disabled)return;const[t,m,boa,c]=p.o[b.dataset.i];h.push({de:min,t,c,boa});min+=m;rel();const f=$('.fb',ce);f.classList.toggle('x',!boa);f.innerHTML=`<b>${boa?'✓':'▼'} ${m} min.</b> ${E(c)}${boa?'':' Escolha outra.'}`;
      if(boa){$$('.s-op button',ce).forEach(x=>x.disabled=true);b.classList.add('certa');$('.fim',ce).hidden=false;$('.fim button',ce).focus({preventScroll:true})}else b.disabled=true};
    $('.fim button',ce).onclick=()=>{k++;k<L.passos.length?cena(true):fim()};if(foco)$('h3',ce).focus({preventScroll:true})};
  const zera=foco=>{k=0;min=0;h=[];rel();cena(foco)};zera()};

/* ---------- lista com minutos, guardada neste navegador ---------- */
lab.roteiro=(L,e)=>{const ch='_r_'+L.guarda,on=()=>P[ch]||[],tot=L.itens.reduce((a,x)=>a+x[2],0);
  e.innerHTML=`<p>${E(L.intro)}</p><ul class="s-ro1">${L.itens.map((x,i)=>`<li><label><input type="checkbox" data-i="${i}"${on().includes(i)?' checked':''}><span><b>${E(x[0])}</b>${E(x[1])}</span><em>${x[2]} min</em></label></li>`).join('')}</ul><p class="s-moral" role="status"></p>`;
  const d=()=>{const l=on(),f=tot-L.itens.reduce((a,x,i)=>a+(l.includes(i)?x[2]:0),0);$('.s-moral',e).textContent=f?`${l.length?'Faltam':'São'} ${f} ${f>1?'minutos':'minuto'}.`.replace('Faltam 1 ','Falta 1 '):'✓ '+L.fim;if(!f)e.dataset.fim=1};
  e.onchange=v=>{const i=+v.target.dataset.i;P[ch]=v.target.checked?[...on(),i]:on().filter(x=>x!==i);salva();d()};d()};
};
