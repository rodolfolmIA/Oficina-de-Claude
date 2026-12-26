// BANCADA: a tela das ferramentas que o aluno usa com o próprio caso.
// As regras ficam em regras.js (modelo e esforço) e em regras-mais.js (as outras). Aqui só se lê o que foi escrito e se desenha a resposta.
// O que a pessoa escreve fica na memória da página, para não se perder entre a aula e a bancada. Não é enviado nem guardado.
window.BANCADA=({C,$,$$,E,X,copia,app,ico})=>{
const R=window.REGRAS,RM=window.REGRASMAIS,num=X._t.le,clona=x=>JSON.parse(JSON.stringify(x));
const LOCAL='O que você escreve fica só nesta tela: não é enviado nem guardado.';
const MOD={id:'modelos',aula:'modelos',n:'Qual modelo e qual esforço?',f:'Escreva o que você quer pedir. A ferramenta indica o modelo e o esforço, diz por quê e entrega o pedido pronto.',
  tr:'Traga três tarefas suas: uma rápida, uma de trabalho e uma difícil. Rode uma delas na indicação e depois um nível abaixo. Se as respostas forem iguais, fique com o de baixo.'};
const FS=[MOD,...RM.FERRAS],acha=id=>FS.find(f=>f.id===id),aula=id=>C.aulas.find(a=>a.id===id);
// aula que usa a ferramenta de outra, com o que já vem marcado
const MARCADO={microsoft:{b:0},google:{b:1}};
// aulas sem ferramenta própria: qual das outras ajuda a levar o assunto para um caso seu
const PERTO={conheca:['lugares','modelos'],fluencia:['conversar','boas-praticas'],artifacts:['lugares'],conectores:['lugares'],tarefas:['lugares'],duet:['duet-seguranca'],'duet-dia':['duet-seguranca'],'duet-ideias':['duet-seguranca'],
  code:['modelos'],'code-avancado':['modelos'],'github-claude':['modelos'],'seguranca-codigo':['modelos'],'seguranca-empresa':['seguranca-diaria'],
  'office-excel':['boas-praticas'],'office-textos':['conversar'],'office-outlook':['seguranca-diaria'],administrativo:['organizacao'],'duet-escritorio':['duet-seguranca'],financeiro:['boas-praticas'],faturamento:['boas-praticas'],estoque:['boas-praticas']};
const daAula=a=>FS.find(f=>f.aula===a.id)||FS.find(f=>f.mais?.includes(a.id));
const MEM={};   // o que foi preenchido nesta visita, por ferramenta

/* ---------- peças ---------- */
const rola=e=>e.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const mN=v=>v==null||Number.isNaN(v)?'':v.toLocaleString('pt-BR',{maximumFractionDigits:2});
const CH=/\[[^\[\]\n]{2,}\]/g,faltam=t=>(t.match(CH)||[]).length;
const h=(n,t,c)=>`<h${n} class="${c}"${c==='b-tit'?' tabindex="-1"':''}>${E(t)}</h${n}>`;
// botões de escolha: por dentro são campos de formulário, então funcionam no teclado e no leitor de tela
const chips=(nome,ops,v,tipo='radio')=>`<div class="b-op">${ops.map(([k,t])=>`<label><input type="${tipo}" name="${nome}" id="${nome}-${k}" value="${k}"${(tipo==='radio'?String(v)===String(k):v?.includes(k))?' checked':''}><span>${E(t)}</span></label>`).join('')}</div>`;
const placa=(r,N,mais='')=>`<div class="b-pl ${mais?'am2':r.cor||''}"><p class="b-rot">${E(r.rot)}</p>${h(N,r.tit,'b-tit')}${mais}${r.sub?`<p>${E(r.sub)}</p>`:''}</div>`;
const passos=(ps,N)=>ps?`<div class="b-m">${h(N,'Os cinco passos da bancada','b-h')}<ol class="b-ps">${ps.map(p=>`<li><b>${E(p[0])}</b><span>${E(p[1])}</span></li>`).join('')}</ol></div>`:'';
const COP='<button type="button" class="pri" data-cop>Copiar</button>';
const editavel=(t,rotulo)=>`<textarea class="b-ed" rows="2" aria-label="${E(rotulo)}">${E(t)}</textarea><p class="b-fal" role="status"></p><div class="ops">${COP}<button type="button" data-px hidden>Preencher o próximo campo</button></div>`;
const PC=[
  ['p',b=>`<p>${E(b.p)}</p>`],
  ['l',b=>`<ul class="b-l">${b.l.map(x=>`<li>${E(x)}</li>`).join('')}</ul>`],
  ['n',b=>`<ol class="b-l">${b.n.map(x=>`<li>${E(x)}</li>`).join('')}</ol>`],
  ['tab',b=>X.tab(b.tab[0],b.tab[1])],
  ['ti',b=>`<ul class="b-ti">${b.ti.map(([ok,r,d])=>`<li class="${ok?'ok':''}"><b aria-hidden="true">${ok?'✓':'○'}</b><div><b><span class="leitor">${ok?'Tem: ':'Falta: '}</span>${E(r)}</b>${d?`<p>${E(d)}</p>`:''}</div></li>`).join('')}</ul>`],
  ['ck',b=>`<ul class="ck">${b.ck.map(x=>`<li><label><input type="checkbox"><span>${E(x)}</span></label></li>`).join('')}</ul>`],
  ['cm',(b,S,l=b.cm.filter(c=>!c[3]||S.cm[c[0]]||S.em===c[0]))=>`${l.length?`<div class="b-cm">${l.map(([k,q,ph])=>`<div><label for="b-m-${k}">${E(q)}</label><textarea id="b-m-${k}" data-m="${k}" rows="2" placeholder="${E('Exemplo: '+ph)}">${E(S.cm[k]||'')}</textarea></div>`).join('')}</div>`:''}<div class="b-cx"><div class="cxt"></div><div class="ops">${COP}</div></div>`],
  ['nm',b=>`<div class="ops">${b.nm.map(x=>`<button type="button" data-nm="${E(x)}">Esconder ${E(x)}</button>`).join('')}</div>`],
  ['cp',b=>b.arq?`<div class="b-cod" tabindex="0">${E(b.cp)}</div><div class="ops">${COP}<button type="button" class="bx" data-arq hidden>Baixar ${E(b.arq[0])}</button>${b.zip?`<button type="button" class="bx" data-zip hidden>Baixar em ZIP, para enviar ao Claude</button>`:''}</div><p class="av" role="status"></p>`:`<div class="b-cx"><div class="cxt">${E(b.cp)}</div><div class="ops">${COP}</div></div>`],
  ['ed',(b,S)=>editavel(S.ed[b.t]?.de===b.ed?S.ed[b.t].tx:b.ed,b.t)],
  ['lk',b=>`<ul class="tl">${b.lk.map(([t,u])=>`<li><a href="${E(u)}">${E(t)}</a></li>`).join('')}</ul>`]];
// blocos curtos vão de dois em dois; tabela, texto para copiar e o que sobra sozinho ocupam a linha inteira
const larga=b=>!!(b.lar||b.tab||b.ed!=null||b.cp!=null||b.cm||b.nm||!b.t);
function blocos(bl,S,N){let par=0;return`<div class="b-bl">${bl.map((b,i)=>{const px=bl[i+1];let l=larga(b);if(l)par=0;else{par++;l=par%2===1&&(!px||larga(px))}
  return`<div class="b-b${l?' lar':''}" data-b="${i}">${b.t?h(N,b.t,'b-h'):''}${b.h||''}${PC.map(([k,f])=>b[k]!=null?f(b,S):'').join('')}</div>`}).join('')}</div>`}
// texto editável: guarda o que a pessoa mudou, conta os [campos] vazios e leva até o próximo
function ligaTexto(d,b,S){const a=$('.b-ed',d),st=$('.b-fal',d),px=$('[data-px]',d),tinha=faltam(b.ed);
  const ve=()=>{const n=faltam(a.value);st.textContent=n?`Falta preencher ${n} ${n>1?'campos':'campo'} entre colchetes.`:tinha?'Sem campo em branco. Pode copiar.':'';px.hidden=!n;a.style.height='auto';a.style.height=a.scrollHeight+4+'px'};
  a.oninput=()=>{S.ed[b.t]={de:b.ed,tx:a.value};ve()};
  px.onclick=()=>{const t=a.value,de=a.selectionEnd||0,l=[...t.matchAll(CH)],m=l.find(x=>x.index>=de)||l[0];a.focus();a.setSelectionRange(m.index,m.index+m[0].length)};
  $('[data-cop]',d).onclick=e=>copia(e.target,a.value);ve()}
function ligaBlocos(re,bl,S){$$('[data-b]',re).forEach(d=>{const b=bl[+d.dataset.b],c=$('.cxt',d);
  if(b.ed!=null)ligaTexto(d,b,S);
  if(b.cm){const j=()=>c.textContent=b.junta(S.cm);$$('[data-m]',d).forEach(a=>a.oninput=()=>{S.cm[a.dataset.m]=a.value;j()});j();$('[data-cop]',d).onclick=e=>copia(e.target,c.textContent,c)}
  if(b.cp!=null){$('[data-cop]',d).onclick=e=>copia(e.target,b.cp,c||$('.b-cod',d));
    const av=$('.av',d),baixa=async(nome,dado)=>{try{await X.salvaArq(nome,dado);av.textContent='Arquivo pronto.'}catch(x){av.textContent=X.erroArq(x,'Não foi possível salvar aqui. Use “Copiar” e cole em um arquivo de texto.')}};
    if(b.arq)$('[data-arq]',d).onclick=()=>baixa(...b.arq);if(b.zip)$('[data-zip]',d).onclick=()=>baixa(b.zip[0],zipa(b.zip[1]))}});
  $$('.bx',re).forEach(b=>b.hidden=!X.podeBaixar())}
// o resultado inteiro em texto corrido
const corrido=(F,S,r)=>[F.n,`${r.rot}: ${r.tit}. ${r.sub||''}`.trim(),...r.bl.map(b=>[b.t,b.p,b.l?.map(x=>'- '+x).join('\n'),b.n?.map((x,i)=>i+1+'. '+x).join('\n'),b.tab?.[1].map(l=>'- '+l.map((c,i)=>`${b.tab[0][i]}: ${c}`).join('; ')).join('\n'),b.ti?.map(x=>(x[0]?'✓ ':'○ ')+x[1]).join('\n'),b.ck?.map(x=>'[ ] '+x).join('\n'),b.cp,b.ed!=null?(S.ed[b.t]?.de===b.ed?S.ed[b.t].tx:b.ed):'',b.junta?.(S.cm)].filter(Boolean).join('\n')).filter((x,i)=>!r.bl[i].lk||r.bl[i].t),r.ps&&'Os cinco passos da bancada\n'+r.ps.map((p,i)=>`${i+1}. ${p[0]}: ${p[1]}`).join('\n')].filter(Boolean).join('\n\n');

/* ---------- arquivo .zip sem compressão, para a skill ---------- */
const TCRC=Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^c>>>1:c>>>1;return c>>>0});
const crc=b=>{let c=~0;for(const x of b)c=TCRC[(c^x)&255]^c>>>8;return~c>>>0};
function zipa(arqs){const en=new TextEncoder(),d=new Date(),hora=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,dia=d.getFullYear()-1980<<9|d.getMonth()+1<<5|d.getDate(),corpo=[],indice=[];let pos=0;
  const cab=(...c)=>{const v=new DataView(new ArrayBuffer(c.reduce((s,x)=>s+x[0],0)));let i=0;c.forEach(([t,n])=>{t===2?v.setUint16(i,n,true):v.setUint32(i,n,true);i+=t});return new Uint8Array(v.buffer)};
  arqs.forEach(([nome,texto])=>{const n=en.encode(nome),b=en.encode(texto),igual=[[2,20],[2,0x800],[2,0],[2,hora],[2,dia],[4,crc(b)],[4,b.length],[4,b.length],[2,n.length],[2,0]],l=cab([4,0x04034b50],...igual);
    corpo.push(l,n,b);indice.push(cab([4,0x02014b50],[2,20],...igual,[2,0],[2,0],[2,0],[4,0],[4,pos]),n);pos+=l.length+n.length+b.length});
  const t=indice.reduce((s,x)=>s+x.length,0);return new Blob([...corpo,...indice,cab([4,0x06054b50],[2,0],[2,0],[2,arqs.length],[2,arqs.length],[4,t],[4,pos],[2,0])],{type:'application/zip'})}

/* ---------- ferramenta comum: campos, exemplos e resposta ---------- */
const nova=c=>Object.fromEntries(c.cols.filter(q=>q.v!==undefined).map(q=>[q.k,q.v]));
const inicial=(F,pre)=>{const v={};F.cp.forEach(c=>{if(c.tp==='lista')v[c.k]=Array.from({length:c.ini||2},()=>nova(c));else if(c.tp==='marca')v[c.k]=[];else if(c.v!==undefined)v[c.k]=c.v});return Object.assign(v,pre)};
// v=valores, to=campos em que a pessoa mexeu, li=campos lidos do texto, ed e cm=textos editados no resultado, ex=veio de um exemplo
const novo=(F,pre)=>({v:inicial(F,pre),pre,to:{},li:{},ed:{},cm:{},r:null,ex:false});
const linha=(c,l,i,n)=>`<li data-i="${i}"${c.cols.length>3?' class="lg"':''}>${c.cols.map(q=>{const id=`b-${c.k}-${i}-${q.k}`,v=l[q.k];return q.tp==='sim'?`<label class="b-sn"><input type="checkbox" id="${id}" data-c="${q.k}"${v?' checked':''}><span>${E(q.t)}</span></label>`
  :`<div class="${q.tp==='linha'?'b-q0':'b-q1'}"><label for="${id}">${E(q.t)}${q.tp==='linha'?' '+(i+1):''}</label>${q.tp==='sel'?`<select id="${id}" data-c="${q.k}">${q.op.map((o,j)=>`<option value="${j}"${v===j?' selected':''}>${E(o)}</option>`).join('')}</select>`:`<input id="${id}" data-c="${q.k}" value="${E(q.tp==='num'?mN(v):v||'')}"${q.tp==='num'?' class="b-n" inputmode="decimal"':` placeholder="${E(q.ph||'')}"`} autocomplete="off">`}</div>`}).join('')}<button type="button" data-tira aria-label="Tirar ${E(c.cols[0].t.toLowerCase())} ${i+1}"${n<2?' hidden':''}>Tirar</button></li>`;
const campo=(c,S)=>{const id='b-'+c.k,v=S.v[c.k],ops=c.op&&c.op.map((o,i)=>Array.isArray(o)?o:[i,o]),r=E(c.t)+(c.op1?' <small>opcional</small>':'')+(S.li[c.k]?' <small class="b-lido">lido na sua frase</small>':'');
  return(c.tp==='texto'?`<label for="${id}">${r}</label><textarea id="${id}" rows="${c.n||3}" placeholder="${E(c.ph||'')}">${E(v||'')}</textarea>`
  :c.tp==='linha'?`<label for="${id}">${r}</label><input id="${id}" value="${E(v||'')}" placeholder="${E(c.ph||'')}" autocomplete="off">`
  :c.tp==='numero'?`<label for="${id}">${r}</label><input id="${id}" class="b-n" inputmode="${c.dec?'decimal':'numeric'}" value="${E(mN(v))}" autocomplete="off">`
  :`<fieldset><legend>${r}</legend>${c.tp==='lista'?`<ol class="b-li">${v.map((l,i)=>linha(c,l,i,v.length)).join('')}</ol><div class="ops"><button type="button" data-mais${v.length>=c.max?' hidden':''}>Adicionar ${E(c.cols[0].t.toLowerCase())}</button>${c.sug?`<button type="button" data-sug>${E(c.sug)}</button>`:''}</div>`:chips(id,ops,v,c.tp==='marca'?'checkbox':'radio')}</fieldset>`)+'<p class="b-f" role="alert"></p>'};
const exemplos=(ex,ou=true)=>`<div class="b-ex${ou?'':' al'}"><span>${ou?'Ou veja um exemplo:':'Comece por um exemplo:'}</span>${ex.map((x,i)=>`<button type="button" data-ex="${i}">${E(x)}</button>`).join('')}</div>`;

function geral(q,F,N,pre){
  let S=MEM[F.id]||(MEM[F.id]=novo(F,pre)),esR=0,esL=0;const txt=F.cp.find(c=>c.tp==='texto'),de=k=>F.cp.find(c=>c.k===k),onde=k=>$(`[data-k="${k}"]`,q);
  const cheio=c=>/texto|lista|marca/.test(c.tp)||c.tp==='linha'||c.tp==='escolha'&&c.op.join('').length>64;
  const exs=exemplos(F.ex.map(x=>x[0]),/texto|linha/.test(F.cp[0].tp)),alto=!/texto|linha/.test(F.cp[0].tp);
  q.innerHTML=`<form class="b-fo" novalidate>${alto?exs:''}${F.cp.map(c=>`<div class="b-c${cheio(c)?' lar':''}${c.tp==='numero'?' b-nu':''}" data-k="${c.k}"></div>${!alto&&c===F.cp[0]?exs:''}`).join('')}<div class="ops lar"><button class="pri">${E(F.bt)}</button><button type="button" data-limpa>Limpar</button></div></form><p class="nota">${E(F.local||LOCAL)}</p><div class="b-re"></div>`;
  const re=$('.b-re',q),pinta=k=>onde(k).innerHTML=campo(de(k),S),ve=()=>F.cp.forEach(c=>{if(c.se)onde(c.k).hidden=!c.se(S.v)}),tudo=()=>{F.cp.forEach(c=>pinta(c.k));ve()};
  // o texto já responde parte das perguntas: marca o que leu, sem passar por cima do que a pessoa escolheu
  const leitura=()=>{clearTimeout(esL);if(!F.le||!txt)return;const x=F.le(S.v[txt.k]||'')||{},z=inicial(F,S.pre);F.cp.forEach(c=>{const k=c.k,n=x[k];if(c===txt||S.to[k])return;
    if(n!=null&&!(Array.isArray(n)&&!n.length)){if(!S.li[k]||JSON.stringify(n)!==JSON.stringify(S.v[k])){S.v[k]=n;S.li[k]=1;pinta(k)}}else if(S.li[k]){delete S.li[k];S.v[k]=z[k];pinta(k)}});ve()};
  const roda=foco=>{clearTimeout(esR);leitura();const ruim=F.cp.find(c=>c.tp==='numero'&&!(c.op1&&S.v[c.k]===undefined)&&!(S.v[c.k]>=c.min&&S.v[c.k]<=c.max)),r=ruim?{falta:[ruim.k,`Escreva um número de ${mN(ruim.min)} a ${mN(ruim.max)}.`]}:F.faz(S.v);
    if(r.falta){S.r=null;re.innerHTML='';if(foco){const d=onde(r.falta[0]);$('.b-f',d).textContent=r.falta[1];($$('input,textarea,select',d).find(i=>!i.value&&i.type!=='checkbox')||$('input,textarea,select',d))?.focus()}return}
    const J=r=>JSON.stringify([r,...r.bl.map(b=>b.junta?.(S.cm))]);if(!foco&&re.firstChild&&S.r&&J(r)===J(S.r)){S.r=r;return}
    const at=re.contains(document.activeElement)?document.activeElement:null,lista=()=>$$('button,input,textarea,a,h2,h3',re),ix=at?lista().indexOf(at):-1,sel=at&&at.selectionStart!=null?[at.selectionStart,at.selectionEnd]:null;
    S.r=r;S.em=at?.dataset.m;re.innerHTML=placa(r,N)+blocos(r.bl,S,N+1)+passos(r.ps,N+1)+(F.local?'':'<div class="ops"><button type="button" data-tudo>Copiar o resultado inteiro</button></div>');ligaBlocos(re,r.bl,S);if(ix>=0){const n=at.id?document.getElementById(at.id):lista()[ix];if(n&&n.tagName===at.tagName){n.focus({preventScroll:true});if(sel)try{n.setSelectionRange(...sel)}catch{}}}
    if(foco){rola(re);$('.b-tit',re).focus({preventScroll:true});if(!S.ex)q.dispatchEvent(new CustomEvent('pronto',{bubbles:true}))}};
  const le=e=>{const t=e.target,d=t.closest('[data-k]');if(!d)return;const c=de(d.dataset.k),k=c.k;
    if(c.tp==='lista'){const l=t.closest('li'),y=c.cols.find(x=>x.k===t.dataset.c);if(!l||!y)return;const n=y.tp==='num'?num(t.value):0;S.v[k][+l.dataset.i][y.k]=y.tp==='sim'?+t.checked:y.tp==='sel'?+t.value:y.tp==='num'?(Number.isNaN(n)?undefined:n):t.value}
    else S.v[k]=c.tp==='escolha'?+t.value:c.tp==='marca'?$$('input:checked',d).map(x=>x.value):c.tp==='numero'?(t.value.trim()?num(t.value):undefined):t.value;
    S.to[k]=1;S.ex=false;if(S.li[k]){delete S.li[k];$('.b-lido',d)?.remove()}$('.b-f',d).textContent='';ve();
    if(c===txt&&F.le){clearTimeout(esL);esL=setTimeout(leitura,450)}
    if(S.r){clearTimeout(esR);esR=setTimeout(()=>roda(0),500)}};
  const fo=$('form',q);fo.oninput=le;fo.onchange=e=>{if(/^(select-one|checkbox|radio)$/.test(e.target.type))le(e)};fo.onsubmit=e=>{e.preventDefault();roda(1)};
  fo.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();roda(1)}};
  q.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset,d=b.closest('[data-k]');
    if(D.ex!=null){S=MEM[F.id]=novo(F,pre);Object.assign(S.v,clona(F.ex[+D.ex][1]));F.cp.forEach(c=>S.to[c.k]=1);S.ex=true;tudo();roda(1)}
    else if(D.limpa!=null){S=MEM[F.id]=novo(F,pre);tudo();re.innerHTML='';$('input,textarea',fo).focus()}
    else if(D.tudo!=null)copia(b,corrido(F,S,S.r));
    else if(D.nm!=null){const k=S.r.bl.find(x=>x.nm).k,ja=(S.v[k]||'').trim().replace(/,$/,'');S.v[k]=ja?ja+', '+D.nm:D.nm;S.to[k]=1;pinta(k);roda(0);($('[data-nm]',re)||$('.b-tit',re)).focus({preventScroll:true})}
    else if(d){const c=de(d.dataset.k),k=c.k,L=S.v[k],foca=i=>$$('li',d)[Math.max(0,Math.min(i,S.v[k].length-1))]?.querySelector('input').focus();
      if(D.mais!=null){L.push(nova(c));pinta(k);foca(L.length-1)}
      else if(D.tira!=null){const i=+b.closest('li').dataset.i;L.splice(i,1);pinta(k);foca(i)}
      else if(D.sug!=null){if(txt&&!(S.v[txt.k]||'').trim()){$('.b-f',onde(txt.k)).textContent='Escreva primeiro qual é o projeto.';$('textarea',onde(txt.k)).focus();return}
        const tem=L.filter(x=>(x.n||'').trim()),vem=F.sugere(S.v)[k].filter(x=>!tem.some(y=>R.limpa(y.n)===R.limpa(x.n)));S.v[k]=[...tem,...vem].slice(0,c.max);pinta(k);foca(tem.length)}
      S.to[k]=1;S.ex=false;if(S.r)roda(0)}};
  tudo();if(S.r)roda(0)}

/* ---------- a primeira ferramenta: modelo e esforço ---------- */
const NM=R.MOT.map(m=>m.nome),NV=R.NIV.map(n=>n[0]),visto=window.FATOS.grupos.find(g=>g.id==='modelos').visto,idApi=k=>'claude-'+R.versao(k).toLowerCase().replace(/[ .]/g,'-');
const EXM=[['Classificar avaliações','Classificar 8 mil avaliações de clientes em positiva, neutra ou negativa'],['Remarcar a reunião','Escrever um e-mail remarcando a reunião de quinta'],['Vendas do semestre','Mostrar quais produtos caíram de venda neste semestre'],['Três propostas','Comparar três propostas de fornecedor e recomendar uma para a diretoria'],['Contrato de 60 páginas','Revisar um contrato de 60 páginas com anexos, sem ser da área jurídica'],['Sistema de agendamento','Criar um sistema de agendamento para uma clínica, com login e lembretes'],['Estratégia de cinco anos','Definir a estratégia de fornecedores para os próximos cinco anos']];
const GEN=[['classificar','A mesma regra em muitos itens'],['mensagem','Um texto curto'],['explicar','Aprender ou entender algo'],['documento','Um documento, uma planilha ou uma análise'],['codigo','Um programa ou uma página'],['estrategia','Uma decisão grande ou um projeto longo']];
// as duas réguas aparecem sempre inteiras: os quatro modelos e os cinco níveis
const reguas=(m,e)=>`<div class="b-es" role="img" aria-label="Modelo ${NM[m]}, o ${m+1}º de 4, do mais leve ao mais capaz. Esforço ${NV[e]}, o ${e+1}º de 5."><div style="--n:4">${NM.map((x,i)=>`<span class="${i===m?'on':''}">${x}</span>`).join('')}</div><div class="fi" style="--n:5">${NV.map((x,i)=>`<span class="${i===e?'on':i<e?'ok':''}">${x}</span>`).join('')}</div></div>`;
const opcoes=(l,v,vazio)=>`<option value="">${vazio}</option>`+l.map((x,i)=>`<option value="${i}"${String(v)===String(i)?' selected':''}>${x}</option>`).join('');
const todas=v=>`<option value="">Escolher em uma lista</option>`+Object.entries(R.AREAS).map(([k,n])=>`<optgroup label="${E(n)}">${R.TIPOS.filter(t=>t.ar===k).map(t=>`<option value="${t.id}"${t.id===v?' selected':''}>${E(t.n)}</option>`).join('')}</optgroup>`).join('');
const LIDO={caminho:c=>'caminho '+c,tamanho:c=>'tamanho: '+c,erro:c=>c[0]==='c'&&c!=='custa caro'?'erro fácil de corrigir':'erro que '+c,volume:c=>'volume: '+c,prioridade:c=>'prioridade: '+c};
const novoM=()=>({modo:0,de:0,txt:'',p:{},x:null,tipo:null,aj:{},pl:'',u:{},r:null,ed:{},cm:{}});

function modelos(q,F,N){
  const S=MEM.modelos||(MEM.modelos=novoM());
  q.innerHTML=`<fieldset class="b-c b-md"><legend class="leitor">O que você precisa?</legend>${chips('b-modo',[[0,'Vou começar uma tarefa'],[1,'Já tentei e não ficou bom']],S.modo)}</fieldset><div class="b-pn"></div>`;
  const pn=$('.b-pn',q),abre=()=>S.modo?tentei(pn,S,N,q):comeca(pn,S,N,q);
  $('.b-md',q).onchange=e=>{S.modo=+e.target.value;abre()};abre()}

function comeca(pn,S,N,q){
  pn.innerHTML=`<form class="b-fo" novalidate><div class="b-c lar"><label for="b-t">O que você quer fazer ou pedir?</label><textarea id="b-t" rows="3" placeholder="Exemplo: comparar três propostas de fornecedor e recomendar uma para a diretoria">${E(S.txt)}</textarea><p class="b-f" role="alert"></p></div>
  ${exemplos(EXM.map(x=>x[0]))}
  <fieldset class="b-c lar b-pp"><legend>Quer dar um palpite antes? <small>opcional</small></legend><select id="b-pm" aria-label="Seu palpite de modelo">${opcoes(NM,S.p.m,'Modelo')}</select> <select id="b-pe" aria-label="Seu palpite de esforço">${opcoes(NV,S.p.e,'Esforço')}</select></fieldset>
  <div class="ops lar"><button class="pri">Indicar modelo e esforço</button><button type="button" data-limpa>Limpar</button></div></form><p class="nota">${LOCAL}</p><div class="b-re"></div>`;
  const re=$('.b-re',pn),ta=$('#b-t',pn);let meu=!S.de,base='';
  const foco=()=>{rola(re);$('.b-tit',re)?.focus({preventScroll:true})};
  const roda=f=>{const x=S.x=R.entende(S.txt);S.tipo=x.tipo;S.aj={};
    if(x.vazio){S.x=null;re.innerHTML='';if(f){$('.b-f',pn).textContent='Escreva a tarefa em uma frase, do seu jeito.';ta.focus()}return}
    mostra();if(f){foco();if(meu&&S.tipo&&!x.invade)q.dispatchEvent(new CustomEvent('pronto',{bubbles:true}))}};
  const decide=()=>R.decide(R.tipo(S.tipo),{...S.x.aj,...S.aj});
  function mostra(){const x=S.x;
    if(x.invade){re.innerHTML=placa({cor:'vm',rot:'Antes de continuar',tit:'Só no que é seu',sub:'Entrar na conta, no aparelho ou nas mensagens de outra pessoa sem autorização é crime. Para testar um sistema seu, escreva assim: “Procurar falhas de segurança no meu sistema”.'},N);return}
    if(!S.tipo){re.innerHTML=`<div class="b-pl"><p class="b-rot">Falta uma pista</p>${h(N,'Ainda não reconheci essa tarefa','b-tit')}<p>Com qual destas ela se parece? Escolha a mais próxima.</p></div><div class="b-ns"><div class="ops">${x.parecidos.map(i=>`<button type="button" data-tipo="${i}">${E(R.tipo(i).n)}</button>`).join('')}${GEN.filter(g=>!x.parecidos.includes(g[0])).map(([i,n])=>`<button type="button" data-tipo="${i}">${E(n)}</button>`).join('')}</div><label class="b-sl">Ou veja todas: <select id="b-tp">${todas('')}</select></label></div>`;return}
    // esqueleto: o que muda com os ajustes é refeito em atualiza(), sem tirar o foco de quem está escolhendo
    const t=R.tipo(S.tipo),d=decide(),ped=base=R.pedido(S.txt,d);
    re.innerHTML=`<div data-z="placa"></div><div data-z="avisos"></div>
    <div class="b-bl"><div class="b-b"><div data-z="porque"></div></div><div class="b-b">${h(N+1,'Entendi assim','b-h')}<p><b>${E(t.n)}.</b> Não é isso? Troque:</p><div class="ops b-tr">${x.parecidos.filter(i=>i!==S.tipo).map(i=>`<button type="button" data-tipo="${i}">${E(R.tipo(i).n)}</button>`).join('')}</div><label class="b-sl"><span class="leitor">Escolher outra tarefa</span><select id="b-tp">${todas(S.tipo)}</select></label></div>
    <div class="b-b lar b-aj">${h(N+1,'Ajuste ao seu caso','b-h')}<p>Mude uma resposta de cada vez e veja o que acontece com a indicação.</p><div class="b-fo" data-z="ajustes"></div><p class="b-ag" role="status"></p></div>
    <div class="b-b lar" data-ped>${h(N+1,'O pedido pronto','b-h')}${editavel(S.ed.pedido?.de===ped?S.ed.pedido.tx:ped,'O pedido pronto')}</div>
    <div class="b-b" data-z="depois"></div><div class="b-b" data-z="trocar"></div></div>
    <div data-z="passos"></div>
    <details><summary>Veja a conta da régua</summary><div data-z="conta"></div></details>
    <details><summary>Peça uma segunda opinião ao Claude</summary><div class="b-cx"><div class="cxt" data-seg></div><div class="ops"><button type="button" class="pri ia" hidden>Perguntar ao Claude aqui</button><button type="button" data-cs>Copiar a pergunta</button></div><p class="nota ia" hidden>Se você perguntar por aqui, a pergunta acima é enviada ao Claude.</p><p class="av" role="status"></p></div><div class="cor" hidden><b>Resposta do Claude</b><div class="cxt"></div><div class="ops"><button type="button" class="pa">Parar</button></div></div></details>`;
    const r=R.comum(t),v={...r,...x.aj,...S.aj};
    $('[data-z=ajustes]',re).innerHTML=Object.entries(R.PERG).map(([k,p])=>`<fieldset class="b-c"><legend>${E(p.t)}</legend>${chips('b-a-'+k,p.op.map((o,i)=>[p.v?p.v[i]:i,o]),v[k])}</fieldset>`).join('')+`<fieldset class="b-c"><legend>Qual é o seu plano?</legend>${chips('b-plano',R.PLANOS,S.pl)}</fieldset>`;
    ligaTexto($('[data-ped]',re),{t:'pedido',ed:ped},S);
    const seg=$('[data-seg]',re),av=$('details .av',re);$('[data-cs]',re).onclick=e=>copia(e.target,seg.textContent,seg);
    X.pedeIa({bi:$('.ia',re),co:$('.cor',re),av,ped:()=>seg.textContent,lendo:'Pensando na sua tarefa…'});atualiza()}
  function atualiza(falar){const x=S.x,d=decide(),t=d.t,M=NM[d.i],V=NV[d.e],np=S.pl?R.noPlano(d,S.pl):null,z=(k,html)=>{const e=$(`[data-z=${k}]`,re);if(e.dataset.h!==html){e.dataset.h=html;e.innerHTML=html}};
    const pa=S.p,pal=pa.m!==undefined&&pa.m!==''&&pa.e!==undefined&&pa.e!==''?R.compara({m:R.MOT[+pa.m].k,e:+pa.e},d):null,li=x.sinais.filter(s=>R.PERG[s[0]]&&S.aj[s[0]]===undefined).map(([k,o])=>`“${o}” (${LIDO[k](R.PERG[k].c[R.PERG[k].v?R.PERG[k].v.indexOf(x.aj[k]):x.aj[k]])})`);
    z('placa',placa({rot:'Comece com',tit:`${M}, esforço ${V}`,sub:`Versão atual: ${R.versao(d.m)}, conferida em ${visto}.`},N,reguas(d.i,d.e)));
    z('avisos',(pal?`<p class="b-av ${pal[0]?'ok':''}"><b>Seu palpite: ${NM[pa.m]}, esforço ${NV[pa.e]}.</b> ${E(pal[1])}</p>`:'')+(np?`<p class="b-av"><b>${E(np.t)}:</b> ${E(np.p[0].toLowerCase()+np.p.slice(1))}</p>`:'')+x.avisos.map(a=>`<p class="b-av"><b>${E(a[0])}.</b> ${E(a[1])}</p>`).join(''));
    z('porque',`${h(N+1,'Por que esta combinação','b-h')}<p>${E(t.pq)}</p><p>${E(R.POR[d.m])}</p><p>${E(R.porEsforco(d))}</p>${li.length?`<p class="nota">Li na sua frase: ${E(li.join('; '))}.</p>`:''}`);
    z('passos',passos(R.passos(d),N+1));
    const novoP=R.pedido(S.txt,d);if(novoP!==base){const a=$('[data-ped] .b-ed',re),mexeu=a.value!==base;base=novoP;if(!mexeu){a.value=novoP;delete S.ed.pedido;ligaTexto($('[data-ped]',re),{t:'pedido',ed:novoP},S)}}
    const px=s=>R.proximo(d.m,d.e,s);
    z('depois',`${h(N+1,'Se não ficar bom','b-h')}<dl class="b-dl">${[['Parou no meio ou não conferiu',px('parou').faz],['Tentou de verdade e errou',px('errou').faz],['Entendeu outra coisa','Fique onde está e reescreva o pedido.'],['Ficou bom, mas demorou',px('demorou').faz]].map(l=>`<div><dt>${E(l[0])}</dt><dd>${E(l[1])}</dd></div>`).join('')}</dl>`);
    z('trocar',`${h(N+1,'Onde trocar','b-h')}<dl class="b-dl"><div><dt>No site e no aplicativo</dt><dd>Toque no nome do modelo, ao lado do botão de enviar, e escolha ${M}. Em “Esforço”, marque ${V}.</dd></div><div><dt>No Claude Code</dt><dd><code>/model ${d.m}</code> e <code>/effort ${R.NIV[d.e][1]}</code></dd></div><div><dt>Na API</dt><dd><code>"model": "${idApi(d.m)}"</code><br><code>"output_config": {"effort": "${R.NIV[d.e][1]}"}</code></dd></div></dl>`);
    const fx=(a,b)=>b>90?`${a} ou mais`:a===0?`até ${b}`:`de ${a} a ${b}`;
    z('conta',`${X.tab(['Pergunta','Resposta','Pontos'],[...d.pts.map(p=>[p[0],p[1],(p[2]>0?'+':'')+p[2]]),['Total','',String(d.soma)]])}<p>${R.FAIXAS.map(([a,b],i)=>`${NM[i]}: ${fx(a,b)}`).join('. ')} pontos.</p><p>O esforço parte do padrão do ${M}, o ${NV[R.MOT[d.i].padrao]}.${d.ajustes.length?' '+d.ajustes.map(a=>`${a[0]>0?'Subiu':'Desceu'} ${Math.abs(a[0])>1?'dois níveis':'um nível'}: ${E(a[1])}.`).join(' '):' Nada pediu para subir nem descer.'}${d.cortou?' A régua não passa daí sem teste.':''}</p><p class="nota">Esta régua é do curso. Ela resume as orientações oficiais em poucas perguntas. Quem decide é o teste com a sua tarefa.</p>`);
    $('[data-seg]',re).textContent=R.segunda(S.txt,d);
    if(falar)$('.b-ag',re).textContent=`Agora: ${M}, esforço ${V}.`}
  const fo=$('form',pn);fo.oninput=e=>{const t=e.target;if(t===ta){S.txt=t.value;meu=true;S.de=0;$('.b-f',pn).textContent=''}else if(t.id==='b-pm'||t.id==='b-pe'){S.p[t.id==='b-pm'?'m':'e']=t.value;if(S.x&&S.tipo&&!S.x.invade)atualiza()}};
  fo.onsubmit=e=>{e.preventDefault();roda(1)};ta.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();roda(1)}};
  re.addEventListener('change',e=>{const t=e.target,k=/^b-a-(\w+)$/.exec(t.name||'')?.[1];if(k){S.aj[k]=+t.value;atualiza(1)}else if(t.name==='b-plano'){S.pl=t.value;atualiza(1)}else if(t.id==='b-tp'&&t.value){S.tipo=t.value;S.aj={};mostra();foco()}});
  pn.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
    if(D.ex!=null){S.txt=ta.value=EXM[+D.ex][1];S.ed={};meu=false;S.de=1;roda(1)}
    else if(D.limpa!=null){Object.assign(S,novoM(),{pl:S.pl});comeca(pn,S,N,q);$('#b-t',pn).focus()}
    else if(D.tipo){S.tipo=D.tipo;S.aj={};mostra();foco();if(meu)q.dispatchEvent(new CustomEvent('pronto',{bubbles:true}))}};
  if(S.roda){S.roda=0;roda(1)}else if(S.x)mostra()}

// segundo uso: a resposta não ficou boa. O que mudar primeiro: o pedido, o material, o esforço ou o modelo?
function tentei(pn,S,N,q){const u=S.u;
  pn.innerHTML=`<form class="b-fo" novalidate><fieldset class="b-c" data-k="m"><legend>Que modelo você usou?</legend>${chips('b-um',NM.map((x,i)=>[i,x]),u.m)}<p class="b-f" role="alert"></p></fieldset><fieldset class="b-c" data-k="e"><legend>Com qual esforço?</legend>${chips('b-ue',NV.map((x,i)=>[i,x]),u.e)}<p class="b-f" role="alert"></p></fieldset><fieldset class="b-c lar" data-k="s"><legend>O que aconteceu?</legend>${chips('b-us',R.SINT.map((x,i)=>[i,x[1]]),u.s)}<p class="b-f" role="alert"></p></fieldset><div class="ops lar"><button class="pri">Ver o que mudar</button></div></form><p class="nota">Não lembra o esforço? Se você não mexeu nele, foi o nível marcado como “Padrão” no menu do modelo.</p><div class="b-re"></div>`;
  const re=$('.b-re',pn),ALV=[['pedido','O pedido'],['material','O material'],['esforço','O esforço'],['modelo','O modelo']];
  const roda=foco=>{for(const[k,a]of[['m','Escolha o modelo.'],['e','Escolha o esforço.'],['s','Escolha o que aconteceu.']])if(u[k]===undefined){if(foco){const d=$(`[data-k=${k}]`,pn);$('.b-f',d).textContent=a;$('input',d).focus()}return}
    const m=R.MOT[u.m].k,r=R.proximo(m,u.e,R.SINT[u.s][0]),i=R.MOT.findIndex(x=>x.k===r.m),mudou=r.m!==m||r.e!==u.e;
    const bl=[{t:'Faça assim',p:r.faz},{t:'Mude uma coisa só',p:'Mude só isso e rode a mesma tarefa de novo. Se mudar tudo junto, você não descobre o que resolveu.'},{t:'Escreva assim',ed:r.frase}],
      ps=[['Riscar','Diga em uma frase o que ficou ruim.'],['Separar','Veja se o material certo estava na conversa.'],['Provar','Rode a mesma tarefa com uma mudança só.'],['Medir','Compare as duas respostas lado a lado.'],['Assinar','Anote a combinação que funcionou, com a data.']];
    re.innerHTML=placa({rot:mudou?'Agora tente':'Não troque de modelo',tit:`${NM[i]}, esforço ${NV[r.e]}`,sub:r.causa},N,reguas(i,r.e)+`<p class="b-al"><b>O que mudar:</b> ${ALV.map(([k,n])=>`<span class="${k===r.alvo?'on':''}">${n}</span>`).join(' ')}</p>`)+blocos(bl,S,N+1)+passos(ps,N+1);
    ligaBlocos(re,bl,S);S.r=1;if(foco){rola(re);$('.b-tit',re).focus({preventScroll:true});q.dispatchEvent(new CustomEvent('pronto',{bubbles:true}))}};
  $('form',pn).onchange=e=>{const k={'b-um':'m','b-ue':'e','b-us':'s'}[e.target.name];u[k]=+e.target.value;$('.b-f',e.target.closest('[data-k]')).textContent='';if(S.r)roda(0)};
  $('form',pn).onsubmit=e=>{e.preventDefault();roda(1)};pn.onclick=null;if(S.r)roda(0)}

const monta=(q,F,N,pre)=>F===MOD?modelos(q,F,N):geral(q,F,N,pre);

/* ---------- tabelas da aula "Modelos e esforço": nascem das mesmas regras da ferramenta ---------- */
const GR=id=>window.FATOS.grupos.find(g=>g.id===id),p2=(t,p)=>`<h2 class="p-t" tabindex="-1">${E(t)}</h2>${p?`<p>${p}</p>`:''}`;
const nivel=e=>`<span class="p-e"><i style="--e:${e+1}" aria-hidden="true"></i>${NV[e]}</span>`;
const PECAS={
perguntas:()=>p2('Quatro perguntas que decidem','O caminho, o tamanho e a repetição escolhem o modelo. O risco do erro escolhe o esforço. A ferramenta do laboratório faz estas mesmas perguntas.')
  +X.tab(['Pergunta','Pede o mais leve','No meio','Pede mais'],R.DECIDE),
niveis:()=>{const g=GR('esforco');return p2(g.t,'O nome muda conforme o lugar: Baixo, no aplicativo, é <code>low</code> na API e no Claude Code.')
  +X.tab([...g.cab,'Exemplos'],g.lin.map((l,e)=>[...l,R.porNivel(e).map(({t,d})=>`${t.n}, no ${R.nome(d.m)}`).join('. ')+'.']))+`<p class="nota">${E(g.nota)} Conferido em ${g.visto}.</p>`},
mapa:()=>p2(`O mapa: ${NM.length} modelos, ${NV.length} níveis, ${NM.length*NV.length} combinações`,'Escolha um modelo e leia de cima para baixo. O dia a dia cabe nas casas coloridas. As outras só valem depois que você comparou o resultado.')
  +`<fieldset class="b-c p-mo"><legend class="leitor">Mostrar no mapa o modelo</legend>${chips('p-md',NM.map((x,i)=>[i,x]),0)}</fieldset><table class="p-mp" data-m="0"><thead><tr><th scope="col">Esforço</th>${NM.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${R.mapa().map(l=>`<tr><th scope="row">${l.n}<small>${l.api}</small></th>${l.c.map(c=>`<td class="${c.k}" data-r="${c.n}"><b>${R.CASA[c.k]}</b>${E(c.tx)}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
sintomas:()=>p2('Não ficou bom? Mude uma coisa só','O que deu errado já diz onde mexer: no pedido, no material, no esforço ou no modelo.')
  +X.tab(['O que aconteceu','Por quê','O que mudar','Faça assim'],R.SINT.map(x=>[x[1],x[2],'O '+x[3],x[4]]))
  +'<div class="ops p-ir"><button type="button" data-tentei>Já tentei e não ficou bom: ver a minha saída</button></div>',
anteriores:()=>{const g=GR('modelos-anteriores');return`<details class="p-an"><summary>${E(g.t)}, e o Mythos</summary>${X.tab(g.cab,g.lin)}<p class="nota">${E(g.nota)} Conferido em ${g.visto}.</p></details>`},
tarefas:()=>{const l=R.linhas(),n=k=>l.filter(x=>x.t.ar===k).length;return`<div data-p="tarefas">`+p2(`${l.length} tarefas: qual modelo e qual esforço`,'Do mais leve ao mais capaz. É o ponto de partida: rode a sua tarefa, confira e ajuste uma coisa por vez.')
  +`<fieldset class="b-c p-fi"><legend class="leitor">Mostrar as tarefas de</legend>${chips('p-ar',[['todas',`Todas (${l.length})`],...Object.entries(R.AREAS).map(([k,x])=>[k,`${x} (${n(k)})`])],'todas')}</fieldset><p class="leitor" role="status"></p>
  <div class="tb tx p-ta"><table><thead><tr><th>Tarefa</th><th>Modelo</th><th>Esforço</th><th>Por quê</th><th><span class="leitor">Usar</span></th></tr></thead><tbody>${l.map(({t,d})=>`<tr data-ar="${t.ar}"><td data-r="Tarefa">${E(t.n)}<small>${E(t.ex)}</small></td><td data-r="Modelo"><b>${R.nome(d.m)}</b></td><td data-r="Esforço">${nivel(d.e)}</td><td data-r="Por quê">${E(t.pq)}</td><td class="p-us"><button type="button" data-usa="${t.id}" aria-label="Ver o pedido pronto: ${E(t.n)}">Ver o pedido</button></td></tr>`).join('')}</tbody></table></div>
  <p class="nota">Para levar com você: <a href="#doc-modelo-esforco">a tabela de bolso</a>, na biblioteca, tem estas tarefas, o mapa e um espaço para as suas combinações.</p></div>`}};
const peca=id=>PECAS[id]();
// filtro por área, e os botões que levam da tabela para a ferramenta da mesma aula
function ligaPecas(){const T=$('[data-p=tarefas]'),fer=()=>{const t=$('#fer h2');monta($('#fer .b-q'),MOD,3);return t};
  if(T){const tr=$$('tbody tr',T),ve=v=>{let n=0;tr.forEach(l=>{l.hidden=v!=='todas'&&l.dataset.ar!==v;n+=!l.hidden});return n};
    $('.p-fi',T).onchange=e=>{$('[role=status]',T).textContent=ve(e.target.value)+' tarefas na tabela.'};
    if(matchMedia('(max-width:640px)').matches){const k=Object.keys(R.AREAS)[0];$('#p-ar-'+k,T).checked=true;ve(k)}
    $('tbody',T).onclick=e=>{const b=e.target.closest('[data-usa]');if(!b)return;MEM.modelos={...novoM(),de:1,txt:R.tipo(b.dataset.usa).ex,roda:1,pl:MEM.modelos?.pl||''};fer()}}
  // no celular, o mapa mostra um modelo de cada vez
  const mo=$('.p-mo');if(mo)mo.onchange=e=>{$('.p-mp').dataset.m=e.target.value};
  const j=$('[data-tentei]');if(j)j.onclick=()=>{MEM.modelos={...(MEM.modelos||novoM()),modo:1};const t=fer();rola($('#fer'));t.tabIndex=-1;t.focus({preventScroll:true})}}

/* ---------- na aula ---------- */
// dentro da etapa Laboratório: a ferramenta da aula, ou o caminho para a que ajuda
const bloco=a=>{const F=daAula(a),p=PERTO[a.id];return F?`<div id="fer"><h2>Na sua bancada: ${E(F.n)}</h2><p style="margin-top:8px">${E(F.f)}</p><div class="b-q"></div><p class="b-tr1"><b>Exercite.</b> ${E(F.tr)}</p></div>`:p?`<div class="b-pt"><h3>Leve para um caso seu</h3><ul class="tl">${p.map(i=>{const f=acha(i);return`<li><a href="#bancada-${i}">${ico(aula(f.aula).icone)}${E(f.n)}</a></li>`}).join('')}</ul></div>`:''};
const atalho=a=>{const F=daAula(a);return F?`<button type="button" id="irf">Usar a ferramenta desta aula</button>`:''};
function liga(a){ligaPecas();const F=daAula(a);if(!F)return;monta($('#fer .b-q'),F,3,MARCADO[a.id]);$('#irf').onclick=()=>{const t=$('#fer h2');rola($('#fer'));t.tabIndex=-1;t.focus({preventScroll:true})}}

/* ---------- na entrada do curso ---------- */
const casa=()=>`<div class="sup w"><section class="b-ca"><div><h2>O que você quer fazer hoje?</h2><p>Escreva a tarefa. Você recebe o modelo, o esforço e o pedido pronto.</p></div><form id="bca" novalidate><label class="leitor" for="bct">O que você quer fazer</label><textarea id="bct" rows="2" placeholder="Exemplo: comparar três propostas e recomendar uma"></textarea><div class="ops"><button class="pri">Indicar modelo e esforço</button><a class="bt" href="#bancada">Ver as ${FS.length} ferramentas</a></div></form></section></div>`;
function ligaCasa(){const t=$('#bct'),vai=()=>{if(!t.value.trim()){t.focus();return}MEM.modelos={...novoM(),txt:t.value,roda:1,pl:MEM.modelos?.pl||''};location.hash='#bancada-modelos'};
  $('#bca').onsubmit=e=>{e.preventDefault();vai()};t.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();vai()}}}

/* ---------- páginas da bancada ---------- */
function painel(){app.innerHTML=`<div class="painel w"><section><div class="topo"><div><h1>Bancada</h1><p>${FS.length} ferramentas para usar com o seu caso. Cada uma exercita uma aula.</p></div></div><ol class="b-gr">${FS.map(F=>`<li><a href="#bancada-${F.id}">${ico(aula(F.aula).icone)}<div><b>${E(F.n)}</b><p>${E(F.f)}</p><small>Aula: ${E(aula(F.aula).nome)}</small></div></a></li>`).join('')}</ol></section></div>
  <div class="w"><section><h2>Como tirar proveito</h2><div class="pt"><div><h3>Traga um caso seu</h3><p>O exemplo pronto mostra como funciona. O aprendizado vem com a tarefa que está na sua mesa.</p></div><div><h3>Mude uma resposta de cada vez</h3><p>Veja o que acontece com a indicação. É assim que a regra fica na cabeça.</p></div><div><h3>Confira com o teste</h3><p>A ferramenta dá o ponto de partida. Quem decide é o resultado na sua tarefa.</p></div><div><h3>Escreva sem medo</h3><p>${LOCAL} Ao fechar a página, some.</p></div></div></section></div>`}
function pagina(id){const F=acha(id);if(!F)return painel();const a=aula(F.aula),ou=(F.mais||[]).map(aula),px=FS[(FS.indexOf(F)+1)%FS.length],lk=x=>`<a href="#aula-${x.id}">${E(x.nome)}</a>`;
  app.innerHTML=`<div class="cab w"><section class="b-cb"><div style="display:block"><p style="margin:0;font-size:16px"><b><a href="#bancada">Bancada</a></b></p><h1>${E(F.n)}</h1><p>${E(F.f)}</p></div>${ico(a.icone)}</section></div>
  <div class="w"><section><div class="b-q"></div></section></div>
  <div class="sup w"><section><h2>Exercite</h2><p style="margin-top:8px">${E(F.tr)}</p><p style="margin-top:14px">A regra por trás está na aula ${lk(a)}.${ou.length?` Ela também serve para ${ou.map(lk).join(' e ')}.`:''}</p><div class="fim"><a class="bt pri" href="#aula-${a.id}">Abrir a aula</a><a class="bt" href="#bancada-${px.id}">Próxima: ${E(px.n)}</a><a class="bt" href="#bancada">Ver todas</a></div></section></div>`;
  monta($('.b-q'),F,2)}

/* ---------- versão nova do curso com a página aberta, dentro do claude.ai ---------- */
// O texto das ferramentas passa para a versão nova, na mesma tela. "Posso colar isso?" fica de fora: ali pode haver dado pessoal.
// Só vão os dados que a pessoa preencheu. A resposta é calculada de novo, com as regras da versão nova.
const FORA='seguranca-diaria';
const leva=()=>JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(MEM).filter(([k])=>k!==FORA).map(([k,S])=>[k,{...S,r:S.r?1:null,x:S.x?1:null,em:undefined}]))));
const volta=d=>{let n=0;for(const F of FS){const s=d?.[F.id];if(!s||F.id===FORA)continue;n++;
  if(F===MOD){const x=s.x&&s.txt?R.entende(s.txt):null;MEM.modelos={...novoM(),...s,roda:0,x:x&&!x.vazio?x:null,tipo:R.tipo(s.tipo)?s.tipo:x?.tipo||null}}
  else MEM[F.id]={...novo(F,s.pre),...s,v:{...inicial(F,s.pre),...s.v}}}return n};
return{FS,acha,daAula,PERTO,bloco,atalho,liga,peca,casa,ligaCasa,painel,pagina,leva,volta,_t:{zipa,crc,corrido,faltam,MEM}}};
