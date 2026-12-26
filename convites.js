// CONVITES: convidar por nome e e-mail, aceitar, aprovar e acompanhar.
// Quem administra convida pelo painel. Cada aluno convida em #convidar, com limite por mês. Todo aceite espera a aprovação de quem administra.
// A entrada por e-mail (acesso.js) empresta a sessão e a conversa com o serviço. As regras que valem, como o limite, estão em acesso/Codigo.gs.
window.CONVITES=({C,M,$,$$,E,app,copia,rede,msg,espera,eu,cai,sai,nomeou,decidiu,entraCom,textoLiberado})=>{
// as datas seguem o fuso da planilha: assim a página e o e-mail do convite mostram o mesmo dia em qualquer lugar
const FUSO={timeZone:'America/Sao_Paulo'},ano=d=>d.toLocaleDateString('pt-BR',{year:'numeric',...FUSO});
const dia=t=>{const d=new Date(t);return d.toLocaleDateString('pt-BR',{day:'numeric',month:'long',...FUSO,...(ano(d)===ano(new Date())?{}:{year:'numeric'})})};
const mes=(m,mais=0)=>{const[a,b]=m.split('-');return new Date(+a,b-1+mais,1).toLocaleDateString('pt-BR',{month:'long'})};
const cont=(n,a,b)=>`${n} ${n===1?a:b}`,semSessao=e=>['sessao','naoLiberado','pausado'].includes(e),bom=m=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m),letras=s=>(s.match(/\p{L}/gu)||[]).length>1;
// botão que pede um segundo toque antes de fazer
const confirma=(b,t,av,aviso)=>{const volta=()=>{b.textContent=b.dataset.o;b.classList.remove('pri');delete b.dataset.s;if(av.textContent===aviso)av.textContent=''};
  if(b.dataset.s){volta();return true}b.dataset.s=1;b.dataset.o=b.textContent;b.textContent=t;b.classList.add('pri');av.textContent=aviso;setTimeout(()=>{if(b.isConnected&&b.dataset.s&&!b.disabled)volta()},8000);return false};

/* ---------- páginas abertas pelo e-mail: não pedem entrada, porque o link assinado diz qual é o convite ---------- */
function folha(ico){app.innerHTML=`<div class="painel w"><section class="ent"><div class="topo"><div><h1 tabindex="-1"></h1><p class="ent-p"></p></div><ul class="fer dez" aria-hidden="true">${['chave',...C.aulas.map(a=>a.icone)].filter((x,i,v)=>v.indexOf(x)===i).slice(0,8).map(x=>`<li>${ico(x)}</li>`).join('')}</ul></div><div class="cx pta"></div></section></div>`;return $('.pta')}
const tela=(h1,p,h,foco)=>{$('.ent h1').textContent=h1;$('.ent-p').innerHTML=p;const c=$('.pta');c.innerHTML=h;if(foco){$('.ent h1').focus({preventScroll:true});scrollTo(0,0)}return c};
const linhas=l=>`<dl class="b-dl">${l.map(x=>`<div><dt>${E(x[0])}</dt><dd>${E(x[1])}</dd></div>`).join('')}</dl>`;
function carta(tipo,t,ico){const c=folha(ico),ver=tipo==='pedido'?mostraPedido:mostraConvite,abre=async()=>{tela(tipo==='pedido'?'Pedido de entrada':'Convite para o curso',E(M.subtitulo),'<p role="status">Abrindo…</p>');const r=await rede(tipo+'.ver',{t});if(!c.isConnected)return;
    if(r.ok)return ver(r,t);
    if(r.erro==='convite')return tela('Convite não encontrado',tipo==='pedido'?'Este pedido não existe mais, ou o link veio incompleto. Abra de novo pelo botão do e-mail ou procure a pessoa no painel.':'O link pode ter vindo incompleto, ou o convite já saiu do ar. Abra de novo pelo botão do e-mail. Se continuar assim, peça outro a quem convidou você.',`<div class="ops" style="margin:0">${tipo==='pedido'?'<a class="bt pri" href="#admin">Abrir o painel</a>':'<a class="bt" href="#inicio">Ir para a entrada do curso</a>'}</div>`);
    tela('Não deu para abrir',E(msg(r.erro)),'<button class="pri dn">Tentar de novo</button>');$('.dn').onclick=abre};abre()}

/* quem recebeu o convite */
function mostraConvite(r,t,foco){const S=eu(),mail=`<b>${E(r.email||'')}</b>`,priv='<a href="#privacidade" target="_blank" rel="noopener">página de privacidade</a>';
  if(r.sit==='enviado'){
    tela('Você recebeu um convite',`${r.de?`<b>${E(r.de)}</b>${r.adm?', que administra o curso,':''} convidou você para o curso`:'Ele é para o curso'} <b>${E(M.curso)}</b>. ${E(M.subtitulo)} São ${C.aulas.length} aulas curtas, com vídeo, exemplo e prática.`,
     `<form novalidate><label for="cnm">Seu nome</label><input id="cnm" maxlength="60" autocomplete="name"><p class="cvt">Seu e-mail no curso será ${mail}.</p><p class="av" role="alert"></p><button class="pri">Aceitar convite</button><div class="ops"><button type="button" class="nao">Não quero participar</button></div></form><p class="nota">Ao aceitar, seu nome e seu e-mail ficam com quem administra o curso, que aprova a entrada. Depois chega um e-mail com o endereço para entrar. Se não quiser participar, seu e-mail é apagado. O convite vale até ${dia(r.ate)}. Os detalhes estão na ${priv}.</p>`,foco);
    const f=$('.pta form'),i=$('#cnm'),av=$('.av',f),b=$('.pri',f);i.value=r.nome||'';
    f.onsubmit=async e=>{e.preventDefault();if(!letras(i.value)){av.textContent='Escreva o seu nome.';i.focus();return}responde(true,b,av,t,{nome:i.value.trim()})};
    $('.nao',f).onclick=()=>{r.nome=i.value.trim();recusa(r,t)};return}
  if(r.sit==='aceito'){
    const c=tela('Convite aceito','Falta só a aprovação de quem administra o curso.',`<h2>O que acontece agora</h2><ol class="tar"><li>Quem administra o curso recebe o seu aceite.</li><li>Quando a entrada for aprovada, chega um e-mail em ${mail}. Olhe também no spam.</li><li>Você abre o curso e entra com esse e-mail.</li></ol><div class="ops"><button class="nao">Mudei de ideia, não quero participar</button></div>`,foco);
    $('.nao',c).onclick=()=>recusa(r,t);return}
  if(r.sit==='aprovado'){const outra=S&&S.email!==r.email;
    const c=tela('Sua entrada foi liberada',`O curso <b>${E(M.curso)}</b> está pronto para você.`,`<p>${outra?`Neste navegador, a conta aberta é a de <b>${E(S.email)}</b>. Saia dela e entre com ${mail}.`:`Entre com o e-mail ${mail}.`}</p><div class="ops">${outra?`<button class="pri so1">Sair e entrar com o meu e-mail</button>`:'<a class="bt pri" href="#inicio">Entrar no curso</a>'}</div>`,foco);
    entraCom(r.email);if(outra)$('.so1',c).onclick=async e=>{await sai(e.currentTarget);location.hash='inicio'};return}
  const T={recusado:['Tudo certo','Você escolheu não participar. Seu e-mail foi apagado, e o curso não convida você de novo.','Se mudar de ideia, responda ao e-mail do convite: a resposta chega a quem administra o curso.'],vencido:['Este convite venceu','O prazo para responder terminou.','Se ainda quiser participar, peça outro a quem convidou você.'],cancelado:['Este convite foi cancelado','Quem administra o curso cancelou o convite.','Se achar que foi engano, responda ao e-mail do convite: a resposta chega a quem administra o curso.'],'não aprovado':['Entrada não aprovada','Quem administra o curso não aprovou esta entrada.','Para saber o motivo, responda ao e-mail do convite: a resposta chega a quem administra o curso.']}[r.sit]||['Convite encerrado','Este convite não está mais valendo.','Para saber mais, responda ao e-mail do convite: a resposta chega a quem administra o curso.'];
  const c=tela(T[0],T[1],`<p>${T[2]}</p>${r.sit==='vencido'?'<div class="ops"><button class="nao">Não quero receber outro</button></div>':''}`,foco);
  if(r.sit==='vencido')$('.nao',c).onclick=()=>recusa(r,t)}
// recusar não tem volta para quem recusa: pede confirmação em uma tela própria
function recusa(r,t){const c=tela('Recusar o convite?','Seu e-mail será apagado, e o curso não convida você de novo.','<p>Se mudar de ideia depois, responda ao e-mail do convite: a resposta chega a quem administra o curso.</p><p class="av" role="alert"></p><div class="ops"><button class="pri">Não quero participar</button><button class="nao">Voltar</button></div>',true);
  $('.nao',c).onclick=()=>mostraConvite(r,t,true);$('.pri',c).onclick=e=>responde(false,e.currentTarget,$('.av',c),t)}
async function responde(sim,b,av,t,d={}){av.textContent='';espera(b,true,'Enviando…');const r=await rede('convite.responder',{t,sim,...d});if(!b.isConnected)return;espera(b,false);if(r.ok)mostraConvite(r,t,true);else av.textContent=msg(r.erro)}

/* quem administra, pelo botão do e-mail de aviso */
function mostraPedido(r,t,foco){const nm=E(r.nome||''),painel='<a class="bt" href="#admin">Abrir o painel</a>';
  if(r.sit==='aceito'){
    const c=tela('Pedido de entrada',`<b>${nm}</b> aceitou o convite e espera a sua resposta.`,`${linhas([['Nome',r.nome],['E-mail',r.email],['Quem convidou',r.de],['Aceitou em',dia(r.resp)]])}<p class="av" role="alert"></p><div class="ops"><button class="pri">Aprovar entrada</button><button class="nao">Não aprovar</button></div><p class="nota">Ao aprovar, a pessoa entra na lista do curso e recebe um e-mail com o endereço. Se você não aprovar, nenhum e-mail sai, e dá para mudar de ideia no painel.</p>`,foco);
    const vai=(b,sim)=>async()=>{const av=$('.av',c);av.textContent='';$$('button',c).forEach(x=>x.disabled=true);espera(b,true,'Salvando…');const z=await rede('pedido.decidir',{t,sim});if(!b.isConnected)return;espera(b,false);$$('button',c).forEach(x=>x.disabled=false);if(z.ok){if(z.fez)decidiu();mostraPedido(z,t,true)}else av.textContent=msg(z.erro)};
    $('.pri',c).onclick=vai($('.pri',c),true);$('.nao',c).onclick=vai($('.nao',c),false);return}
  if(r.sit==='aprovado'){const falhou=r.fez&&r.avisou===false;
    const c=tela('Entrada aprovada',`<b>${nm}</b> já pode entrar no curso com ${E(r.email)}.`,`<p>${falhou?'O e-mail de aviso não saiu: o limite de hoje pode ter acabado. Copie o texto e mande você.':r.fez?'O aviso com o endereço do curso foi enviado por e-mail.':`Aprovação feita em ${dia(r.dec)}.`}</p><div class="ops">${falhou?'<button class="pri cp">Copiar o aviso</button>':''}${painel}</div>`,foco);
    if(falhou)$('.cp',c).onclick=e=>copia(e.currentTarget,textoLiberado(r.email));return}
  const T={'não aprovado':['Entrada não aprovada',`<b>${nm}</b> continua fora da lista, e nenhum e-mail saiu.`,'Mudou de ideia? No painel, abra “Convites encerrados” e escolha “Aprovar agora”.'],recusado:['A pessoa desistiu','Ela escolheu não participar depois de aceitar o convite.','Não há nada para aprovar.']}[r.sit]||['Nada para aprovar','Este convite não espera a sua resposta.','A situação de cada convite está no painel.'];
  tela(T[0],T[1],`<p>${T[2]}</p><div class="ops">${painel}</div>`,foco)}

/* ---------- formulário de convite, o mesmo para o aluno e para o painel ---------- */
const campos=(meu)=>`<div class="cvg"><div><label for="cvn">Nome da pessoa</label><input id="cvn" maxlength="60" autocomplete="off"></div><div><label for="cve">E-mail da pessoa</label><input id="cve" type="email" inputmode="email" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="120"></div>${meu?`<div class="cvm"><label for="cvq">Seu nome</label><input id="cvq" maxlength="60" autocomplete="name"><small>Aparece no convite, para a pessoa saber de quem ele veio.</small></div>`:''}</div>`;
// lê e confere os campos; devolve null e mostra o que falta
function leCampos(f,av){const n=$('#cvn',f),e=$('#cve',f),q=$('#cvq',f),m=e.value.trim().toLowerCase(),falta=(i,t)=>{av.textContent=t;i.focus();return null};
  if(!letras(n.value))return falta(n,'Escreva o nome da pessoa.');if(!bom(m))return falta(e,msg('email'));if(q&&!letras(q.value))return falta(q,msg('seuNome'));return{nome:n.value.trim(),email:m,...(q?{meu:q.value.trim()}:{})}}

/* ---------- área do aluno ---------- */
const SIT={enviado:c=>`Enviado em ${dia(c.em)}, ainda sem resposta. Vale até ${dia(c.ate)}.`,aceito:c=>`Aceitou em ${dia(c.resp)}. Falta a aprovação de quem administra o curso.`,aprovado:c=>`Entrada aprovada em ${dia(c.dec)}.`,recusado:()=>'Não quis participar. O e-mail foi apagado.',vencido:c=>`Venceu em ${dia(c.ate)}, sem resposta.`,'não aprovado':()=>'Quem administra o curso não aprovou a entrada.',cancelado:()=>'Cancelado por quem administra o curso.'};
async function aluno(){
  app.innerHTML=`<div class="cab w"><section><div style="display:block"><h1>Convidar para o curso</h1><p class="rs" role="status">Buscando os seus convites…</p></div></section></div><div class="cor-cv"></div>`;
  const r=await rede('convite.meus',{token:eu().token}),h=$('.cor-cv');if(!h)return;const volta='<a class="bt" href="#progresso">Voltar ao meu progresso</a>';
  if(!r.ok){if(semSessao(r.erro))return cai(msg(r.erro));const nao=r.erro==='acao';$('.rs').textContent=msg(nao?'desligado':r.erro);h.innerHTML=`<div class="w"><section><div class="fim" style="margin:0">${nao?'':'<button class="dn">Tentar de novo</button>'}${volta}</div></section></div>`;if(!nao)$('.dn').onclick=aluno;return}
  let Z=r;const meu=!r.nome;
  h.innerHTML=`<div class="w"><section><form class="cvf" novalidate><h2>Enviar um convite</h2><p style="margin-top:8px">Combine antes com a pessoa: convide só quem quer receber.</p>${campos(meu)}<button class="pri">Enviar convite</button></form><p class="av" role="status"></p></section></div><div class="sup w cvs" hidden><section><h2>Seus convites</h2><div class="cvl"></div></section></div><div class="w cvk"><section><h2>Como funciona</h2><ol class="tar"><li>A pessoa recebe um e-mail do curso com o seu nome e um botão para aceitar ou recusar.</li><li>Depois do aceite, quem administra o curso aprova a entrada.</li><li>A pessoa recebe outro e-mail, com o endereço para entrar.</li></ol><p class="nota">Cada convite enviado conta no mês, mesmo sem resposta. Quem recebe vê o seu nome. Quem administra o curso vê quem você convidou.</p><div class="fim">${volta}</div></section></div>`;
  const f=$('.cvf',h),av=$('.av',h),pinta=()=>{const L=Z.limite,n=Z.resta,m=mes(Z.mes);$('.rs').textContent=!L?msg('desligado'):n?`Você ${n<L?'ainda pode':'pode'} enviar ${cont(n,'convite','convites')} em ${m}.`:`Você já usou ${L===1?'o convite':`os ${L} convites`} de ${m}. Em ${mes(Z.mes,1)}, ${L===1?'você ganha outro':`você tem mais ${L}`}.`;f.hidden=!n;
    $('.cvs').hidden=!Z.lista.length;$('.cvk').classList.toggle('sup',!Z.lista.length);$('.cvl').innerHTML=Z.lista.map(c=>`<div class="ps"><div class="p1 p3 p4"><div><h3>${E(c.nome||'Convite recusado')}</h3>${c.email?`<p>${E(c.email)}</p>`:''}</div><p>${(SIT[c.sit]||(()=>'Convite encerrado.'))(c)}</p></div></div>`).join('')};
  f.onsubmit=async e=>{e.preventDefault();const d=leCampos(f,av);if(!d)return;av.textContent='';const b=$('.pri',f);espera(b,true,'Enviando…');const z=await rede('convite.enviar',{token:eu().token,...d});if(!f.isConnected)return;espera(b,false);
    if(!z.ok){if(semSessao(z.erro))return cai(msg(z.erro));av.textContent=msg(z.erro);if(['jaConvidado','limite','desligado'].includes(z.erro)){const y=await rede('convite.meus',{token:eu().token});if(y.ok&&f.isConnected){Z=y;pinta()}}return}
    Z=z;if(z.nome)nomeou(z.nome);$('.cvm',f)?.remove();$('#cvn').value=$('#cve').value='';pinta();av.textContent=`Convite enviado para ${z.convidado}. A resposta aparece em “Seus convites”.`;if(!f.hidden)$('#cvn').focus()};
  pinta()}

/* ---------- dentro do painel do administrador ---------- */
const pedaco={
  espera:'<div class="sup w cvp" hidden><section><h2>Esperando a sua aprovação</h2><p style="margin-top:8px">Estas pessoas aceitaram o convite. A entrada só é liberada depois que você aprovar.</p><div class="cv-e"></div><p class="av" role="status" tabindex="-1"></p></section></div>',
  convida:semNome=>`<h2>Convidar uma pessoa</h2><p style="margin-top:8px">O curso envia o convite por e-mail. Quando a pessoa aceitar, você recebe um aviso e aprova a entrada.</p><form class="cvf" novalidate>${campos(semNome)}<button class="pri">Enviar convite</button><p class="av" role="status"></p></form><div class="cv-a"></div>`,
  falta:guia=>`<h2>Convidar por e-mail</h2><p style="margin-top:8px">Falta um passo seu: trocar o código da planilha pelo novo. Depois disso, aparecem aqui o convite por nome e e-mail, a sua aprovação depois do aceite e os convites dos alunos. A lista e o progresso das pessoas continuam como estão.</p><div class="fim" style="margin-top:14px"><a class="bt pri" href="${E(guia)}" target="_blank" rel="noopener">Ver o passo a passo</a></div>`};
// est.L: pessoas; est.K: convites. acao fala com o serviço, guarda a resposta em est e devolve null se deu errado
function painel({est,acao,tudo}){const E1=$('.cvp'),A1=$('.cv-a'),f=$('.cvf'),avE=$('.av',E1),avF=$('.av',f);
  const de=c=>{const q=c.por&&est.L.find(x=>x.email===c.por);return q&&q.email!==eu().email?` Convite de ${E(q.nome||q.email)}.`:''};
  const texto=c=>{const q=est.L.find(x=>x.email===c.por),nm=q&&q.email!==eu().email&&(q.nome||'');return`Olá, ${c.nome.split(' ')[0]}! ${nm?nm+' convidou você':'Convidei você'} para o curso ${M.curso}: aulas curtas em português, com vídeo e prática, para usar o Claude no trabalho.\n\nAbra o convite para aceitar ou recusar:\n${c.link}\n\nEle vale até ${new Date(c.ate).toLocaleDateString('pt-BR',FUSO)}. Depois do seu aceite, a entrada é aprovada e chega um e-mail com o endereço do curso.`};
  const bt=(a,t,p)=>`<button data-c="${a}"${p?' class="pri"':''}>${t}</button>`,linha=(c,s,b)=>`<div class="ps" data-i="${E(c.id)}"><div class="p1 p3"><div><h3>${E(c.nome||'Convite recusado')}</h3>${c.email?`<p>${E(c.email)}</p>`:''}</div><p>${s}</p>${b?`<div class="ops">${b}</div>`:''}</div><p class="av" role="status"></p></div>`;
  const pinta=()=>{const{L,K}=est,ja=new Set(L.map(x=>x.email)),esp=K.filter(c=>c.sit==='aceito'),ab=K.filter(c=>c.sit==='enviado').reverse(),vistos=new Set([...esp,...ab].map(c=>c.email));
    // dos encerrados, só o mais novo de cada pessoa, e só de quem não está na lista nem em outro convite
    const fe=K.filter(c=>!['aceito','enviado','aprovado'].includes(c.sit)).reverse().filter(c=>{if(!c.email)return true;if(ja.has(c.email)||vistos.has(c.email))return false;vistos.add(c.email);return true}),era=$('.cv-f')?.open;
    if(esp.length||!avE.textContent)E1.hidden=!esp.length;$('h2',E1).textContent=esp.length?`Esperando a sua aprovação (${esp.length})`:'Pedidos de entrada';$('h2+p',E1).hidden=!esp.length;
    $('.cv-e',E1).innerHTML=esp.map(c=>linha(c,`Aceitou em ${dia(c.resp)}.${de(c)}`,bt('sim','Aprovar',1)+bt('nao','Não aprovar'))).join('');
    A1.innerHTML=(ab.length?`<h3 class="cvc">Convites sem resposta (${ab.length})</h3>${ab.map(c=>linha(c,`Enviado em ${dia(c.em)}. Vale até ${dia(c.ate)}.${de(c)}`,bt('copia','Copiar convite')+bt('cancela','Cancelar convite'))).join('')}`:'')+(fe.length?`<details class="cv-f"${era?' open':''}><summary>Convites encerrados (${fe.length})</summary>${fe.map(c=>linha(c,{recusado:'Não quis participar. O e-mail foi apagado, e o curso não convida essa pessoa de novo.',vencido:`Venceu em ${dia(c.ate)}, sem resposta.`,cancelado:`Cancelado em ${dia(c.dec)}.`,'não aprovado':`Aceitou, e a entrada não foi aprovada em ${dia(c.dec)}.`}[c.sit]+(c.sit==='recusado'?'':de(c)),{vencido:bt('denovo','Convidar de novo'),cancelado:bt('denovo','Convidar de novo'),'não aprovado':bt('sim','Aprovar agora')}[c.sit])).join('')}</details>`:'')};
  const clica=async e=>{const b=e.target.closest('button[data-c]');if(!b)return;const p=b.closest('.ps'),c=est.K.find(x=>x.id===p.dataset.i),av=$('.av',p),a=b.dataset.c;if(!c)return;
    if(a==='copia')return copia(b,texto(c));
    if(a==='cancela'){if(!confirma(b,'Confirmar: cancelar',av,'O botão do e-mail que já foi deixa de funcionar.'))return;if(await acao('adm.cancelar',{id:c.id},b,av)){tudo();avF.textContent=`Convite de ${c.nome} cancelado.`}return}
    if(a==='denovo'){if(await acao('adm.convidar',{nome:c.nome,email:c.email},b,av,'Enviando…')){tudo();avF.textContent=`Convite enviado de novo para ${c.nome}.`}return}
    const z=await acao('adm.decidir',{id:c.id,sim:a==='sim'},b,av);if(!z)return;const d=z.decisao||{};E1.hidden=false;avE.innerHTML='';
    if(d.sit==='aprovado'&&d.fez&&d.avisou===false){avE.innerHTML=`${E(c.nome)} já pode entrar, mas o e-mail de aviso não saiu. Copie o texto e mande você. <button class="cp">Copiar o aviso</button>`;$('.cp',avE).onclick=x=>copia(x.currentTarget,textoLiberado(c.email))}
    else avE.textContent=d.sit==='aprovado'?`${c.nome} já pode entrar${d.fez?' e recebeu um e-mail com o endereço do curso':''}.`:d.sit==='recusado'?`${c.nome} desistiu do convite.`:`A entrada de ${c.nome} não foi aprovada. Para mudar, abra “Convites encerrados”.`;
    tudo();avE.focus({preventScroll:true});E1.scrollIntoView({block:'nearest'})};
  E1.onclick=clica;A1.onclick=clica;
  const q=$('#cvq',f);if(q&&est.L.some(x=>x.dono&&x.email===eu().email))q.value=M.autor;
  f.onsubmit=async e=>{e.preventDefault();const d=leCampos(f,avF);if(!d)return;avF.textContent='';const z=await acao('adm.convidar',d,$('.pri',f),avF,'Enviando…');if(!z)return;if(z.nome){nomeou(z.nome);$('.cvm',f)?.remove()}$('#cvn').value=$('#cve').value='';tudo();avF.textContent=`Convite enviado para ${z.convidado}. Quando a pessoa aceitar, você recebe um e-mail para aprovar.`;$('#cvn').focus()};
  return{pinta,esperam:()=>est.K.filter(c=>c.sit==='aceito').length,origem:m=>{const c=est.K.filter(x=>x.sit==='aprovado'&&x.email===m).pop(),q=c&&est.L.find(x=>x.email===c.por);return q&&q.email!==eu().email?`Entrou por convite de ${q.nome||q.email}. `:''}}}
return{carta,aluno,painel,pedaco}};
