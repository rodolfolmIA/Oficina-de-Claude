// ACESSO: entrada por e-mail cadastrado, progresso salvo na conta e painel do administrador.
// Só funciona com o endereço do serviço preenchido em config.js. Sem ele, o curso abre direto e o progresso fica neste navegador.
// O serviço está em acesso/Codigo.gs, no repositório do GitHub.
window.ACESSO=({C,$,$$,E,app,copia})=>{
const api=/^(https:\/\/|http:\/\/127\.0\.0\.1)/.test((window.OFICINA?.api||'').trim())?window.OFICINA.api.trim():'',M=window.MARCA,GUIA=M.repositorio+'/blob/main/acesso/LEIA.md';
const le=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}},gr=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}};
let S=api?le('oficina-sessao'):null;if(S&&(S.api!==api||!S.token||!S.email))S=null;
const P={},chave=()=>S?'oficina-claude:'+S.email:'oficina-claude';
let T,rota,tm=0,voando=false,ult='',situ='',hora=null,aviso='';
const tem=id=>C.aulas.some(a=>a.id===id);
const carrega=()=>{for(const k in P)delete P[k];Object.assign(P,le(chave())||{});ult='';T.antiga()};

/* ---------- conversa com o serviço ---------- */
const MSG={email:'Confira o e-mail: parece faltar alguma parte.',naoLiberado:'Este e-mail não está na lista. Confira se digitou igual ao do convite ou fale com quem enviou o link.',pausado:'Seu acesso está pausado. Fale com quem enviou o link.',codigo:'Código errado ou vencido. Confira ou peça outro.',espere:'Já foram enviados vários códigos para este e-mail. Espere uma hora e tente de novo.',cota:'O limite de e-mails de hoje acabou, e o código não saiu. Tente amanhã ou fale com quem enviou o link.',sessao:'Sua entrada venceu. Informe o e-mail de novo.',rede:'Não consegui falar com o servidor do curso. Confira a internet e tente de novo.'};
const msg=e=>MSG[e]||MSG.rede;
async function rede(a,d={},ms=40000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms),b=JSON.stringify({a,...d});
  try{const r=await fetch(api,{method:'POST',body:b,credentials:'omit',referrerPolicy:'no-referrer',signal:c.signal,keepalive:a==='salvar'&&b.length<6e4}),j=await r.json();return j&&typeof j==='object'?j:{ok:false,erro:'rede'}}catch{return{ok:false,erro:'rede'}}finally{clearTimeout(t)}}
// o que vai para a conta: notas, etapas, marcas de aula assistida, perguntas a rever e as cinco notas do projeto final. Os textos não saem do navegador.
const pacote=()=>{const n={},s={},v={};C.aulas.forEach(({id})=>{const x=T.daAula(id);if(x.n!=null)n[id]=x.n;if(x.s.length)s[id]=x.s;if(x.v)v[id]=x.v});return{n,s,v,e:P._e||[],d:P._d??null,dn:P._dn??null,t:P._t??null,u:P._u||'',tt:T.resumo().de,...(P._pj?.n?.filter(x=>x>=0).length===5?{pj:{n:P._pj.n,por:P._pj.por,em:P._pj.em||''}}:{})}};
// uma aula como veio da conta, só com o que tem o formato certo
const daConta=(r,id)=>{const v=r?.v?.[id],l=x=>Array.isArray(x)?x.filter(y=>typeof y==='string'):[],q=x=>Number.isFinite(x)?x:null;return{n:q(r?.n?.[id]),s:l(r?.s?.[id]),v:Array.isArray(v)&&(v[0]===0||v[0]===1)&&v[1]>0?[v[0],v[1],q(v[2]),l(v[3])]:null}};
function junta(r){if(!r||typeof r!=='object')return;const meu=!!P._w;C.aulas.forEach(({id})=>T.poe(id,T.juntaAula(T.daAula(id),daConta(r,id))));
  if(Number.isFinite(r.d)&&r.dn>0&&(P._d==null||r.d/r.dn>P._d/(P._dn||14))){P._d=r.d;P._dn=r.dn}
  const pj=r.pj,sm=p=>p.n.reduce((a,x)=>a+x,0);if(Array.isArray(pj?.n)&&pj.n.length===5&&pj.n.every(x=>x>=0&&x<=3)&&(!P._pj||P._pj.n.length<5||!meu&&sm(pj)>=sm(P._pj)))P._pj={n:pj.n,por:pj.por,em:pj.em};
  if(!meu){if(Array.isArray(r.e))P._e=r.e.map(String);if(C.trilhas[r.t])P._t=r.t;else delete P._t;if(tem(r.u))P._u=r.u}}
// há algo aqui que a conta ainda não tem? (perguntar depois de juntar)
const adiante=r=>C.aulas.some(({id})=>!T.mesmaAula(T.daAula(id),daConta(r,id)));
const guarda=()=>gr(chave(),P);
function salva(){if(S&&JSON.stringify(pacote())!==ult){P._w=1;clearTimeout(tm);tm=setTimeout(manda,4000);diz('Salvando…')}guarda()}
const diz=t=>{situ=t;$$('.situ').forEach(x=>x.textContent=t)};
async function manda(){clearTimeout(tm);if(!S||!P._w)return true;if(voando){tm=setTimeout(manda,1500);return false}
  voando=true;const eu=S,p=pacote(),j=JSON.stringify(p),r=await rede('salvar',{token:eu.token,prog:p});voando=false;if(S!==eu)return false;
  if(r.ok){ult=j;if(JSON.stringify(pacote())===j)delete P._w;else tm=setTimeout(manda,1500);guarda();hora=new Date();diz('Salvo na sua conta às '+hora.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})+'.');return true}
  if(['sessao','naoLiberado','pausado'].includes(r.erro)){fora(msg(r.erro));return false}
  diz('Sem conexão com o servidor. O progresso está neste navegador e será enviado depois.');tm=setTimeout(manda,60000);return false}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')manda()});
addEventListener('online',()=>manda());

/* ---------- entrar e sair ---------- */
function dentro(r,email){const antes=S?null:le('oficina-claude');S={api,token:r.token,email:r.email||email,nome:r.nome||'',adm:!!r.adm};gr('oficina-sessao',S);
  // progresso feito aqui antes de existir a entrada passa para a primeira conta que entrar
  if(antes&&!le(chave())){gr(chave(),{...antes,_w:1});gr('oficina-claude',null)}
  carrega();junta(r.prog);if(adiante(r.prog))P._w=1;const p=JSON.stringify(pacote());ult=P._w?'':p;guarda();if(P._w)manda();else diz('Progresso em dia com a sua conta.');topo();rota()}
function fora(m){S=null;gr('oficina-sessao',null);clearTimeout(tm);aviso=m||'';carrega();topo();rota()}
async function sair(b){b.disabled=true;b.textContent='Saindo…';await Promise.race([manda(),new Promise(r=>setTimeout(r,8000))]);fora('')}
async function abre(){if(!S)return;const eu=S,r=await rede('abrir',{token:eu.token});if(S!==eu)return;
  if(r.ok){S.nome=r.nome||'';S.adm=!!r.adm;gr('oficina-sessao',S);junta(r.prog);if(adiante(r.prog))P._w=1;if(P._w)manda();else{ult=JSON.stringify(pacote());diz('Progresso em dia com a sua conta.')}guarda();topo();const h=location.hash.slice(1);if(!h||h==='inicio'||h==='progresso')rota(true);else T.pinta()}
  else if(['sessao','naoLiberado','pausado'].includes(r.erro))fora(msg(r.erro));else diz('Sem conexão com o servidor. O progresso está neste navegador e será enviado depois.')}
const topo=()=>{document.body.classList.toggle('fora',!!api&&!S);const n=$('.itm');$('.n-adm',n)?.remove();if(S?.adm)n.insertAdjacentHTML('afterbegin','<a class="n-adm" href="#admin">Painel</a>')};
const espera=(b,v,t)=>{if(v){b.dataset.t=b.textContent;b.textContent=t||'Conferindo…'}else b.textContent=b.dataset.t;b.disabled=v};
function porta(ico){const adm=location.hash==='#admin';
  app.innerHTML=`<div class="painel w"><section class="ent"><div class="topo"><div><h1>${adm?'Painel do administrador':E(M.curso)}</h1><p>${adm?'Entre com o e-mail da conta que administra o curso. Um código chega na sua caixa de entrada.':`${E(M.subtitulo)} Entre com o e-mail do seu convite.`}</p></div><ul class="fer dez" aria-hidden="true">${['chave',...C.aulas.map(a=>a.icone)].filter((x,i,v)=>v.indexOf(x)===i).slice(0,8).map(x=>`<li>${ico(x)}</li>`).join('')}</ul></div>
  <div class="cx pta"></div></section></div>`;pede()}
function pede(){const h=$('.pta');h.innerHTML=`<form novalidate><label for="em">Seu e-mail</label><input id="em" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="120"><p class="av" role="alert"></p><button class="pri">Entrar</button></form><p class="nota">Ao entrar, ficam guardados o seu e-mail, as etapas que você fez, as aulas que marcou como assistidas e as notas dos quizzes. Quem administra o curso acompanha esses dados, e você os vê em “Meu progresso”. O texto dos seus exercícios não sai deste navegador. Para apagar tudo, peça a quem enviou o convite. Os detalhes estão na <a href="#privacidade">página de privacidade</a>.</p><p class="nota" style="margin-top:0;border:0;padding-top:8px">${E(M.aviso)}</p>`;
  const f=$('form',h),i=$('#em'),av=$('.av',h),b=$('button',f);av.textContent=aviso;aviso='';
  f.onsubmit=async e=>{e.preventDefault();const m=i.value.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)){av.textContent=MSG.email;i.focus();return}
    av.textContent='';espera(b,true);const r=await rede('entrar',{email:m});if(!f.isConnected)return;espera(b,false);if(!r.ok){av.textContent=msg(r.erro);i.focus();return}r.codigo?codigo(m):dentro(r,m)}}
function codigo(m){const h=$('.pta');h.innerHTML=`<form novalidate><label for="cd">Código de 6 números</label><p style="margin-top:6px">Enviamos para <b>${E(m)}</b>. Vale por 10 minutos. Se não chegou, olhe no spam.</p><input id="cd" inputmode="numeric" autocomplete="one-time-code" maxlength="7"><p class="av" role="alert"></p><div class="ops"><button class="pri">Confirmar</button><button type="button" class="nv">Enviar outro código</button><button type="button" class="ot">Usar outro e-mail</button></div></form>`;
  const f=$('form',h),i=$('#cd'),av=$('.av',h),b=$('.pri',f),nv=$('.nv',f);i.focus();$('.ot',h).onclick=()=>{pede();$('#em').focus()};
  nv.onclick=async()=>{av.textContent='';espera(nv,true,'Enviando…');const r=await rede('entrar',{email:m});if(!f.isConnected)return;espera(nv,false);av.textContent=r.ok?'Enviamos outro código. O anterior não vale mais.':msg(r.erro)};
  f.onsubmit=async e=>{e.preventDefault();const c=i.value.replace(/\D/g,'');if(c.length!==6){av.textContent='O código tem 6 números.';i.focus();return}
    av.textContent='';espera(b,true);const r=await rede('codigo',{email:m,codigo:c});if(!f.isConnected)return;espera(b,false);if(!r.ok){av.textContent=msg(r.erro);i.select();return}dentro(r,m)}}
const conta=()=>S?`<div class="dt"><div><h3>${E(S.nome||S.email)}</h3><p>${S.nome?E(S.email)+'. ':''}<span class="situ" role="status">${E(situ)}</span></p></div><button class="ab" id="sair">Sair</button></div>`:'';

/* ---------- painel do administrador ---------- */
const deP=g=>({...(g?.n||{}),_s:g?.s||{},_v:g?.v||{},_e:g?.e||[],_d:g?.d,_dn:g?.dn,_pj:g?.pj});
const quando=t=>{if(!t)return'Ainda não entrou';const d=new Date(t),h=new Date(),dias=Math.round((new Date(h.getFullYear(),h.getMonth(),h.getDate())-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5),hr=d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});return dias<=0?'Hoje, '+hr:dias===1?'Ontem, '+hr:dias<30?`Há ${dias} dias`:d.toLocaleDateString('pt-BR')};
const convite=m=>`Olá! Liberei o seu acesso ao curso ${M.curso}: aulas curtas em português, com vídeo e prática, para usar o Claude no trabalho.\n\nEntre em ${location.origin+location.pathname}\ne informe ${m?'este e-mail: '+m:'o e-mail que você me passou'}\n\nO seu progresso fica salvo na sua conta.`;
async function admin(){
  if(!api){app.innerHTML=`<div class="cab w"><section><div style="display:block"><h1>Painel do administrador</h1><p>A entrada por e-mail ainda não foi ligada nesta cópia do curso.</p></div></section></div><div class="w"><section><p>Para cadastrar e-mails e acompanhar o progresso de cada pessoa, crie a planilha de controle na sua conta do Google e ligue o curso a ela. O guia mostra cada passo.</p><div class="fim"><a class="bt pri" href="${GUIA}">Abrir o guia</a></div></section></div>`;return}
  if(!S.adm){app.innerHTML=`<div class="cab w"><section><div style="display:block"><h1>Painel do administrador</h1><p>${E(S.email)} não administra este curso. Para entrar com outro e-mail, saia primeiro.</p></div></section></div><div class="w"><section><div class="fim" style="margin:0"><button id="sair">Sair</button><a class="bt" href="#inicio">Voltar ao curso</a></div></section></div>`;$('#sair').onclick=e=>sair(e.target);return}
  app.innerHTML=`<div class="cab w"><section><div style="display:block"><h1>Painel do administrador</h1><p class="rs" role="status">Buscando a lista…</p></div></section></div><div class="cor-adm"></div>`;
  const r=await rede('adm.listar',{token:S.token});if(!$('.cor-adm'))return;if(!r.ok){if(['sessao','naoLiberado','pausado'].includes(r.erro))return fora(msg(r.erro));$('.rs').textContent=msg(r.erro);$('.cor-adm').innerHTML='<div class="w"><section><button class="dn">Tentar de novo</button></section></div>';$('.dn').onclick=admin;return}
  let L=r.pessoas,q='';const aberto=new Set();
  $('.cor-adm').innerHTML=`<div class="w"><section><h2>Liberar acesso</h2><form class="lib"><label for="nv" class="lb" style="margin-top:12px">E-mails, um por linha</label><p class="nota" style="margin:4px 0 0">Se quiser, escreva o nome depois de uma vírgula.</p><textarea id="nv" rows="4" autocapitalize="none" spellcheck="false" placeholder="ana@example.com, Ana Souza"></textarea><div class="ops"><button class="pri">Liberar acesso</button><button type="button" class="cv">Copiar convite com o link</button></div><p class="av" role="status"></p></form></section></div>
  <div class="sup w"><section><h2>Pessoas</h2><div class="bus" hidden><label for="bp" class="lb" style="margin-top:12px">Procurar</label><input id="bp" type="search" style="margin-top:6px"></div><div class="pes"></div></section></div>
  <div class="w"><section><h2>Configurações</h2><label class="chk cfg"><input type="checkbox" id="cfc" ${r.conf?.codigo?'checked':''}><span><b>Pedir um código por e-mail na entrada</b><br>Desligado, basta digitar um e-mail da lista. Ligado, a pessoa recebe um código de 6 números e prova que o e-mail é dela. O painel sempre pede código.</span></label><p class="av ac" role="status"></p><p class="nota">Hoje ainda dá para enviar ${+r.cota||0} códigos.</p><div class="fim">${/^https:\/\/docs\.google\.com\//.test(r.planilha||'')?`<a class="bt" href="${E(r.planilha)}" target="_blank" rel="noopener">Abrir a planilha</a>`:''}<button class="at2">Atualizar a lista</button><button id="sair">Sair</button></div></section></div>`;
  const pes=$('.pes');
  const cab=()=>{const n=L.filter(x=>!x.pausado).length,j=L.filter(x=>x.ultimo).length,f=L.filter(x=>T.resumo(deP(x.prog)).aulas===C.aulas.length).length;$('.rs').textContent=`${n} ${n===1?'pessoa liberada':'pessoas liberadas'}, ${j} já ${j===1?'entrou':'entraram'}, ${f} ${f===1?'concluiu':'concluíram'} as ${C.aulas.length} aulas.`;$('.bus').hidden=L.length<8};
  const linha=x=>{const p=deP(x.prog),s=T.resumo(p),u=C.aulas.find(a=>a.id===x.prog?.u),ab=aberto.has(x.email);return`<div class="ps" data-e="${E(x.email)}"><div class="p1"><div><h3>${E(x.nome||x.email)}</h3><p>${x.nome?E(x.email):''}${x.adm?`${x.nome?', ':''}administrador`:''}${x.pausado?' <b class="pz">Acesso pausado</b>':''}</p></div><div>${T.fitaGeral(p)}<p><b>${s.pct}%</b> do curso, ${s.aulas} de ${s.total} aulas${s.aulas>s.quiz?`, ${s.aulas-s.quiz} sem o quiz`:''}</p></div><div><p><b>${quando(x.ultimo)}</b></p><p>${u?'Última aula: '+E(u.nome):''}</p></div><button class="vd1" aria-expanded="${ab}">${ab?'Fechar':'Ver trilha'}</button></div><div class="p2" ${ab?'':'hidden'}>${ab?detalhe(x,p):''}</div></div>`};
  const detalhe=(x,p)=>`${x.ultimo?`${T.AS.map(x=>`<h4>${E(x.nome)}</h4>${T.mapa(x.aulas,{p,link:false})}`).join('')}<p style="margin-top:14px">Desafio final: ${p._d!=null?`${p._d} de ${p._dn}`:'ainda não fez'}. Projeto final: ${p._pj?.n?`${p._pj.n.reduce((a,x)=>a+x,0)} de 15`:'ainda sem notas'}. Perguntas para rever: ${p._e.length}. Primeiro acesso: ${new Date(x.primeiro).toLocaleDateString('pt-BR')}.</p>`:'<p>O progresso aparece aqui depois do primeiro acesso.</p>'}<div class="ops" style="margin-top:16px"><button data-c="convite">Copiar convite</button>${x.dono?'':`<button data-c="pausa">${x.pausado?'Liberar de novo':'Pausar acesso'}</button><button data-c="tira">Remover e apagar progresso</button>`}</div><p class="av" role="status"></p>`;
  const lista=()=>{const v=L.filter(x=>(x.nome+' '+x.email).toLowerCase().includes(q));pes.innerHTML=v.map(linha).join('')||`<p style="margin-top:14px">${L.length?'Ninguém com esse nome ou e-mail.':'Ninguém na lista ainda.'}</p>`;cab()};
  const acao=async(a,d,b,av)=>{espera(b,true,'Salvando…');const z=await rede(a,{token:S.token,...d});if(!pes.isConnected)return null;espera(b,false);if(z.ok){L=z.pessoas||L;return z}if(z.erro==='sessao'){fora(msg('sessao'));return null}av.textContent=msg(z.erro);return null};
  pes.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const c=b.closest('.ps'),m=c.dataset.e,x=L.find(y=>y.email===m),av=$('.av',c),foco=s=>{const n=$$('.ps').find(y=>y.dataset.e===m);n&&$(s,n)?.focus()};
    if(b.classList.contains('vd1')){aberto.has(m)?aberto.delete(m):aberto.add(m);lista();return foco('.vd1')}
    if(b.dataset.c==='convite')return copia(b,convite(m));
    if(b.dataset.c==='pausa'){if(await acao('adm.mudar',{email:m,pausado:!x.pausado},b,av)){lista();foco('[data-c=pausa]')}return}
    if(b.dataset.c==='tira'){if(!b.dataset.s){b.dataset.s=1;b.textContent='Confirmar: apagar tudo de '+(x.nome||m);b.classList.add('pri');av.textContent='Isso tira a pessoa da lista e apaga o progresso dela. Não dá para desfazer.';setTimeout(()=>{if(b.isConnected&&!b.disabled){delete b.dataset.s;b.textContent='Remover e apagar progresso';b.classList.remove('pri');av.textContent=''}},8000);return}
      if(await acao('adm.tirar',{email:m},b,av)){aberto.delete(m);lista();$('.rs').scrollIntoView({block:'center'})}}};
  $('#bp').oninput=e=>{q=e.target.value.trim().toLowerCase();lista()};
  $('.lib').onsubmit=async e=>{e.preventDefault();const av=$('.lib .av'),t=$('#nv'),l=t.value.split(/\n|;/).map(s=>s.trim()).filter(Boolean).map(s=>{const m=s.match(/[^\s,<>"']+@[^\s,<>"']+/);return{email:(m?m[0]:s).toLowerCase(),nome:m?s.replace(m[0],'').replace(/[<>",]/g,' ').replace(/\s+/g,' ').trim():''}});
    if(!l.length){av.textContent='Escreva pelo menos um e-mail.';t.focus();return}if(l.length>200){av.textContent='Envie até 200 e-mails por vez.';return}
    av.textContent='';const z=await acao('adm.liberar',{lista:l},$('.lib .pri'),av);if(!z)return;
    const f=[];if(z.novos)f.push(`${z.novos} ${z.novos>1?'acessos liberados':'acesso liberado'}`);if(z.ja)f.push(`${z.ja} já ${z.ja>1?'estavam':'estava'} na lista`);if(z.ruins?.length)f.push(`não reconheci: ${z.ruins.join(', ')}`);av.textContent=f.join('; ')+'.'+(z.novos?' Agora mande o convite: o curso não envia sozinho.':'');t.value=(z.ruins||[]).join('\n');lista()};
  $('.cv').onclick=e=>copia(e.target,convite());
  $('#cfc').onchange=async e=>{const c=e.target,av=$('.ac');c.disabled=true;av.textContent='Salvando…';const z=await rede('adm.config',{token:S.token,codigo:c.checked});if(!c.isConnected)return;c.disabled=false;if(!z.ok){c.checked=!c.checked;av.textContent=msg(z.erro);if(z.erro==='sessao')fora(msg('sessao'))}else av.textContent=z.conf.codigo?'Ligado. Vale para as próximas entradas; quem já entrou continua.':'Desligado.'};
  $('.at2').onclick=admin;$('#sair').onclick=e=>sair(e.target);lista()}

// apaga o que está neste navegador (página de privacidade). A conta, se houver, só quem administra apaga
const apaga=()=>{clearTimeout(tm);for(const k in P)delete P[k];gr(chave(),null);T.antiga();if(S){const m=S.email;gr('oficina-sessao',null);gr('oficina-claude:'+m,null);S=null;topo()}};
return{P,salva,apaga,ligado:!!api,trancado:()=>!!api&&!S,porta,admin,conta,manda,
  inicia(t,r){T=t;rota=r;carrega();topo()},abre,sair,situ:()=>situ}};
