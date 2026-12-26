// PROGRESSO: as etapas de cada aula, a barra da aula, a trilha do assunto e a tela "Meu progresso".
// P._s[idDaAula] = etapas feitas (s1 Teoria, s2 Exemplo, s3 Laboratório, s6 Documentos, s7 Exercício, s5 Praticar).
// A etapa s4 (Quiz) vale quando existe P[idDaAula].
// P._v[idDaAula] = marca feita pela pessoa: [1 assistida ou 0 não assistida, quantas vezes trocou, nota guardada, etapas guardadas].
//   Assistida: todas as etapas ficam feitas, menos o quiz, que vale nota. As etapas que já existiam vão guardadas na marca, para dar para voltar atrás.
//   Não assistida: a aula volta ao começo. Se ela tinha quiz, a nota e as etapas ficam guardadas na marca e voltam quando a pessoa marcar de novo.
// Aula concluída = quiz respondido até o fim ou marca de assistida. As duas valem igual, também para o certificado (paginas.js).
window.TRILHA=({C,P,$,$$,E,ico,salva,app})=>{
const NM={s1:'Teoria',s2:'Exemplo',s3:'Laboratório',s6:'Documentos',s7:'Exercício',s4:'Quiz',s5:'Praticar'};
const acha=id=>C.aulas.find(a=>a.id===id),AS=C.assuntos.map(x=>({...x,aulas:C.aulas.filter(a=>a.assunto===x.id)})),selo=a=>a.bonus?' <em class="bn">Bônus</em>':'';
const nomeEt=(a,k)=>k==='s6'&&(a.docs||[]).length===1?'Documento':NM[k];
const passos=a=>['s1','s2','s3',...((a.docs||[]).length?['s6']:[]),'s7','s4','s5'];
const feita=(a,k,p=P)=>k==='s4'?p[a.id]!=null:!!p._s?.[a.id]?.includes(k);
const conta=(a,p=P)=>passos(a).filter(k=>feita(a,k,p)).length;
const pronta=(a,p=P)=>p[a.id]!=null||p._v?.[a.id]?.[0]===1;
const resumo=(p=P)=>{let f=0,t=0,n=0,q=0;C.aulas.forEach(a=>{f+=conta(a,p);t+=passos(a).length;n+=pronta(a,p);q+=p[a.id]!=null});return{aulas:n,quiz:q,total:C.aulas.length,etapas:f,de:t,pct:f===t?100:f?Math.max(1,Math.min(99,Math.round(f/t*100))):0}};
// quem já tinha concluído aulas antes de a barra existir não perde nada
const antiga=()=>{if(P._s)return;P._s={};C.aulas.forEach(a=>{if(P[a.id]!=null)P._s[a.id]=passos(a).filter(k=>k!=='s4')})};
const trilhaDe=a=>AS.find(x=>x.id===a.assunto);

/* ---------- a marca de assistida ---------- */
const une=(...l)=>[...new Set(l.flat())],maior=(...l)=>{const v=l.filter(x=>x!=null);return v.length?Math.max(...v):null};
const daAula=(id,p=P)=>({n:p[id]??null,s:p._s?.[id]||[],v:p._v?.[id]||null});
const poe=(id,x)=>{const s=P._s||(P._s={}),v=P._v||(P._v={});x.n==null?delete P[id]:P[id]=x.n;x.s.length?s[id]=x.s:delete s[id];x.v?v[id]=x.v:delete v[id]};
function assiste(a,sim){if(sim===pronta(a))return;const{n,s,v}=daAula(a.id),c=(v?.[1]||0)+1;
  if(sim){poe(a.id,v?.[2]!=null?{n:v[2],s:une(s,v[3]),v:[1,c,null,s]}:{n:null,s:passos(a).filter(k=>k!=='s4'),v:[1,c,null,s]});P._u=a.id}
  else poe(a.id,{n:null,s:v?.[3]||[],v:[0,c,n,n!=null?s:[]]});
  salva();if(viva?.a===a)viva.pinta()}
// quiz respondido até o fim: fica a melhor nota, e volta o que estava guardado
function quizFeito(a,ok){const{n,s,v}=daAula(a.id),g=v?.[0]===0?v:null;poe(a.id,{n:maior(ok,n,g?.[2]),s:g?une(s,g[3]):s,v:v&&[1,v[1]+1,null,[]]});P._u=a.id;salva();if(viva?.a===a)viva.pinta()}
// a mesma aula vinda de dois aparelhos: a última troca de marca decide; sem marca, vale a soma. Precisa dar o mesmo que juntarAula_, em acesso/Codigo.gs
const juntaAula=(x,y)=>{const vez=z=>z.v?z.v[1]*2+z.v[0]:0,[a,b]=vez(y)>vez(x)?[y,x]:[x,y],v=a.v,g=b.v?.[0]===0?b.v:[0,0,null,[]];
  if(vez(x)===vez(y))return{n:maior(x.n,y.n),s:une(x.s,y.s),v:v&&[v[0],v[1],maior(v[2],b.v[2]),une(v[3],b.v[3])]};
  return v[0]?{n:maior(a.n,b.n,g[2]),s:une(a.s,b.s,g[3]),v}:{n:a.n,s:a.s,v:[0,v[1],maior(v[2],b.n,g[2]),une(v[3],b.n==null?[]:b.s,g[3])]}};
const mesmaAula=(x,y)=>{const j=z=>JSON.stringify([z.n,[...z.s].sort(),z.v&&[...z.v.slice(0,3),[...z.v[3]].sort()]]);return j(x)===j(y)};

// próxima aula: a do perfil escolhido, se esta aula faz parte dele; senão, a ordem do curso
const depois=a=>{const e=C.trilhas[P._t],i=e?e[2].indexOf(a.id):-1;if(i>=0&&e[2][i+1])return{a:acha(e[2][i+1]),como:'Próxima da sua trilha'};const n=C.aulas[C.aulas.indexOf(a)+1];return n?{a:n,como:n.assunto===a.assunto?'Próxima':'Próximo assunto, '+trilhaDe(n).nome}:null};

/* ---------- peças: a fita métrica ---------- */
const fita=(a,p=P)=>`<span class="ft" role="img" aria-label="${conta(a,p)} de ${passos(a).length} etapas feitas">${passos(a).map(k=>`<i class="${feita(a,k,p)?'ok':''}"></i>`).join('')}</span>`;
const fitaGeral=(p=P)=>{const r=resumo(p);return`<span class="ft gde" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r.pct}" aria-label="Progresso no curso">${C.aulas.map(a=>`<i style="--p:${conta(a,p)/passos(a).length}" class="${conta(a,p)?'ok':''}${a!==C.aulas[0]&&a===trilhaDe(a).aulas[0]?' g1':''}"></i>`).join('')}</span>`};
const estado=(a,p=P)=>{const n=conta(a,p),t=passos(a).length,f=passos(a).filter(k=>!feita(a,k,p)),v=p._v?.[a.id],q=a.quiz.length;if(p[a.id]!=null)return`Concluída, ${p[a.id]} de ${q} no quiz`;if(v?.[0])return'Assistida, sem o quiz';return(n?(f.length<4?'Falta: '+f.map(k=>nomeEt(a,k)).join(', '):`${n} de ${t} etapas`):`${a.min} minutos`)+(v?.[2]!=null?`. Nota guardada: ${v[2]}\u00a0de\u00a0${q}`:'')};
// uma aula por linha, na ordem; com link para quem estuda, sem link no painel do administrador, com caixa de marcar em "Meu progresso"
const mapa=(aulas,{p=P,atual,link=true,caixa}={})=>`<ol class="mp">${aulas.map((a,i)=>{const f=pronta(a,p),d=`${caixa?'':`<b class="nr">${f?'✓':i+1}</b>`}${ico(a.icone)}<span class="nm">${E(a.nome)}${selo(a)}<small>${E(estado(a,p))}</small></span>${fita(a,p)}`;return`<li class="${a===atual?'at ':''}${f?'fe ':''}${caixa?'lcx':''}">${caixa?`<label class="cxa"><input type="checkbox" value="${a.id}" aria-label="${E(a.nome)}: assistida"${f?' checked':''}></label>`:''}${link?`<a href="#aula-${a.id}"${a===atual?' aria-current="page"':''}>${d}</a>`:`<div>${d}</div>`}</li>`}).join('')}</ol>`;
const quantas=(T,p=P)=>`${T.aulas.filter(a=>pronta(a,p)).length} de ${T.aulas.length} aulas concluídas`;

/* ---------- barra fixa da aula ---------- */
let viva=null; // barra da aula aberta
const barra=a=>{const T=trilhaDe(a);return`<div class="tri w"><div><div class="tl1"><p><b class="agora"></b> <span class="cta" role="status"></span></p><button class="ab-t" aria-expanded="false" aria-controls="tpn"><span class="so">${E(T.nome)}:</span><span class="mo-t">Assunto:</span> aula ${T.aulas.indexOf(a)+1} de ${T.aulas.length}</button></div>
  <div class="est" role="group" aria-label="Etapas desta aula">${passos(a).map(k=>`<button data-s="${k}"><i></i><span></span></button>`).join('')}</div><div class="tpn" id="tpn" hidden></div></div></div>`};
// recomeca: volta o quiz da página para a primeira pergunta
function liga(a,recomeca){const T=trilhaDe(a),bs=$$('.est button'),bt=$('.ab-t'),pn=$('#tpn'),ps=passos(a);let k=-1;
  const vai=s=>$('#'+s).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  const pinta=()=>{const n=conta(a);bs.forEach((b,j)=>{const f=feita(a,ps[j]);b.classList.toggle('ok',f);$('span',b).textContent=(f?'✓ ':'')+nomeEt(a,ps[j]);b.setAttribute('aria-label',nomeEt(a,ps[j])+(f?', etapa feita':', etapa por fazer'))});
    const c=`${n} de ${ps.length} etapas feitas`;if($('.cta').textContent!==c)$('.cta').textContent=c;
    if(!pn.hidden)lista();
    $$('.et').forEach(e=>{const s=e.dataset.et,j=ps.indexOf(s),px=ps[j+1],f=feita(a,s);e.innerHTML=s==='s5'?(f?'<b class="fei">✓ Etapa concluída</b>':'<button class="pri" data-ok>Já pratiquei: concluir etapa</button>'):f?`<b class="fei">✓ Etapa concluída</b><button data-ir="${px}">Ir para ${nomeEt(a,px)}</button>`:`<button data-ok data-ir="${px}">Concluir ${nomeEt(a,s).toLowerCase()} e ir para ${nomeEt(a,px)}</button>`});
    const q=P[a.id]!=null,sim=pronta(a),g=P._v?.[a.id]?.[2],rec=sim&&!q?'O <a href="#" data-ir="s4">quiz</a> é opcional e prepara você para o desafio final.':g!=null?`A nota do quiz, ${g}\u00a0de\u00a0${a.quiz.length}, está guardada e volta se você marcar a aula como assistida.`:'';
    $$('.vst').forEach(e=>e.innerHTML=sim?`<b class="fei">✓ Aula ${q?'concluída':'assistida'}</b><button data-v="0">Marcar como não assistida</button>`:'<button data-v="1">Marcar como assistida</button>');
    const vs=$('.vsn');if(vs&&vs.innerHTML!==rec)vs.innerHTML=rec;
    const z=$('#falta');if(z){const f=ps.filter(s=>!feita(a,s));z.innerHTML=!f.length?'<b>✓ Todas as etapas desta aula estão feitas.</b>':[n&&(q||!sim)?`Nesta aula ainda ${f.length>1?'faltam':'falta'}: ${f.map(s=>`<a href="#" data-ir="${s}">${nomeEt(a,s)}</a>`).join(', ')}.`:'',rec].filter(Boolean).join(' ')}};
  const lista=()=>{const y=pn.scrollTop;pn.innerHTML=`<div class="tc"><div><h2>${E(T.nome)}</h2><p>${E(T.frase)} ${quantas(T)}.</p></div><button class="fx-t">Fechar</button></div>${mapa(T.aulas,{atual:a})}<a class="vt" href="#progresso">Ver o curso inteiro</a>`;pn.scrollTop=y;$('.fx-t',pn).onclick=()=>{abre(false);bt.focus()}};
  const abre=v=>{pn.hidden=!v;bt.setAttribute('aria-expanded',v);if(v){lista();const at=$('.at',pn);if(at)pn.scrollTop=at.offsetTop-pn.clientHeight/2}};
  bt.onclick=()=>abre(pn.hidden);
  viva={a,pinta,abre,bt,
    // etapa que está na tela
    marca(){let q=0;const lim=$('.tri').offsetHeight+70;ps.forEach((s,j)=>{if($('#'+s)?.getBoundingClientRect().top<lim)q=j});if(q===k)return;k=q;bs.forEach((b,j)=>{b.classList.toggle('on',j===k);j===k?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});$('.agora').textContent=nomeEt(a,ps[k])}};
  bs.forEach(b=>b.onclick=()=>{abre(false);vai(b.dataset.s)});
  const cli=e=>{const b=e.target.closest('[data-ir],[data-ok]');if(!b)return;e.preventDefault();const et=b.closest('.et')?.dataset.et,ir=b.dataset.ir;if('ok'in b.dataset)etapa(a,et);if(ir){vai(ir);const h=$('#'+ir+' h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}else if(et){const f=$(`[data-et="${et}"] .fei`);if(f){f.tabIndex=-1;f.focus({preventScroll:true})}}};
  [...$$('.et'),$('#falta'),$('.vsn')].forEach(e=>{if(e)e.onclick=cli});
  $$('.vst').forEach(e=>e.onclick=x=>{const b=x.target.closest('[data-v]');if(!b)return;const tinha=P[a.id]!=null;assiste(a,b.dataset.v==='1');if(tinha)recomeca?.();$('[data-v]',e).focus({preventScroll:true})});
  // laboratório: conta como feito quando o último dele termina
  const L=a.lab2||a.lab,l=$(a.lab2?'#lab2':'#lab');let toques=0;
  const FIM={classifica:()=>!!$('#pl',l)?.textContent,monta:()=>toques>1,ordena:()=>$('ol',l)?.children.length===L.passos.length,agente:()=>$('.fim button',l)?.textContent==='Rodar de novo',motor:()=>{const b=$('#px',l);return!!b&&!b.parentNode.hidden&&b.textContent==='Recomeçar'},cacaerro:()=>$('.cf',l)?.textContent==='Recomeçar',simulador:()=>toques>2,ideias:()=>P[L.banco?'_l_'+L.banco:'_l']?.length>0,...Object.fromEntries(['ramos','pagina','chaves','diagnostico','ensaio','roteiro'].map(t=>[t,()=>!!l.dataset.fim]))}[L.tipo];
  const ve=()=>{toques++;setTimeout(()=>{if(FIM?.())etapa(a,'s3')})};l.addEventListener(L.tipo==='simulador'?'change':'click',ve);
  // a ferramenta da aula, usada com um caso da pessoa, vale como o laboratório (bancada.js)
  $('#fer')?.addEventListener('pronto',()=>etapa(a,'s3'));
  $('#docs')?.addEventListener('click',e=>{if(e.target.closest('.ab')?.getAttribute('aria-expanded')==='true')etapa(a,'s6')});
  // exercício: conta quando houve tentativa e correção
  const x=$('#exr'),vx=()=>setTimeout(()=>{const f=$$('.cpo .fb',x),certas=f.length&&f.every(q=>q.textContent&&!q.classList.contains('x')),tentou=certas||$('#rx',x).value.trim().length>=20;if(tentou&&(certas||!$('.gab',x).hidden||!$('.cor',x).hidden))etapa(a,'s7')});
  x.addEventListener('click',vx);x.addEventListener('submit',vx);
  pinta();viva.marca()}
function etapa(a,k){if(feita(a,k))return;if(k!=='s4'){const s=P._s||(P._s={});(s[a.id]||(s[a.id]=[])).push(k);P._u=a.id;salva()}if(viva?.a===a)viva.pinta()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viva&&viva.bt.getAttribute('aria-expanded')==='true'){viva.abre(false);viva.bt.focus()}});
document.addEventListener('click',e=>{if(viva&&viva.bt.isConnected&&!e.target.closest('.tri')&&e.target.isConnected)viva.abre(false)});

/* ---------- tela "Meu progresso" ---------- */
// fecho: o que falta para o certificado, vindo de paginas.js: [feito, o quê, situação, link, texto do link]
// refaz: desenha a tela de novo depois de uma caixa mudar
function progresso(conta,fecho=[],refaz){const r=resumo(),t=C.trilhas[P._t],sq=r.aulas-r.quiz;
  app.innerHTML=`<div class="cab w"><section><div style="display:block"><h1>Meu progresso</h1><p>${r.aulas} de ${r.total} aulas concluídas${sq?` (${sq} sem o quiz)`:''}, ${r.pct}% do curso.${conta?'':' O progresso existe só neste navegador.'}</p><div style="max-width:720px;margin-top:16px">${fitaGeral()}</div></div></section></div>
  ${conta?`<div class="sup w"><section>${conta}</section></div>`:''}
  <div class="w"><section><p class="vsd">Já assistiu a uma aula? Marque a caixa ao lado dela. Para voltar atrás, desmarque.</p>${t?`<h2>Sua trilha: ${E(t[0])}</h2><p style="margin-top:8px">${quantas({aulas:t[2].map(acha)})}</p>${mapa(t[2].map(acha),{caixa:true})}<div style="height:44px"></div>`:''}${AS.map((x,i)=>`<h2${i?' style="margin-top:44px"':''}>${E(x.nome)}</h2><p style="margin-top:8px">${quantas(x)}.${i?'':' Cada pedaço da fita é uma etapa da aula, da teoria à prática.'}</p>${mapa(x.aulas,{caixa:true})}`).join('')}
  <h2 style="margin-top:44px">Para fechar</h2><ul class="cer" style="margin-top:14px">${fecho.map(x=>`<li class="${x[0]?'ok':''}"><b>${x[0]?'✓':'○'}</b><div><h3>${E(x[1])}</h3><p>${E(x[2])}</p></div>${x[0]||x[3]==='#progresso'?'':`<a class="bt" href="${x[3]}">${E(x[4])}</a>`}</li>`).join('')}</ul><div class="fim"><a class="bt${fecho.every(x=>x[0])?' pri':''}" href="#certificado">Ver o certificado</a></div></section></div>`;
  // a mesma aula pode aparecer na trilha do perfil e no assunto: a tela é refeita, e o foco volta para a mesma caixa
  $$('.cxa input').forEach((c,i)=>c.onchange=()=>{const y=scrollY;assiste(acha(c.value),c.checked);refaz?.();scrollTo(0,y);$$('.cxa input')[i]?.focus({preventScroll:true})})}
return{passos,feita,conta,pronta,assiste,quizFeito,daAula,poe,juntaAula,mesmaAula,resumo,antiga,trilhaDe,fita,fitaGeral,mapa,estado,barra,liga,etapa,progresso,AS,quantas,selo,depois,nomeEt,
  marca:()=>viva?.a&&$('.tri')&&viva.marca(),pinta:()=>$('.tri')&&viva?.pinta(),solta:()=>{viva=null}}};
