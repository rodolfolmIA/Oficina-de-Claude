/**
 * IA DO ZERO AO ESPECIALISTA: entrada por e-mail, convites e acompanhamento do progresso.
 *
 * Este código mora dentro de uma planilha do Google, na conta de quem administra o curso.
 * A planilha guarda quem pode entrar, os convites e o progresso de cada pessoa. O passo a passo está em acesso/LEIA.md.
 *
 * Primeira vez: cole, salve, escolha a função "preparar" e clique em Executar.
 * Já usa e quer atualizar: troque o código todo, salve e abra Implantar, Gerenciar implantações, lápis, Versão: Nova versão, Implantar.
 * Não escreva senhas aqui. As chaves são criadas sozinhas e ficam nas propriedades do script.
 */

const VERSAO = 2; // aparece quando alguém abre o endereço /exec. O painel avisa quando o código da planilha é mais antigo que a página
const SITE = 'https://rodolfolmia.github.io/IA-do-Zero-ao-Especialista/'; // para onde os convites levam. O conferidor compara com marca.js
const ABAS = {
  acessos: { nome: 'Acessos', cab: ['E-mail', 'Nome', 'Situação', 'Papel', 'Liberado em'] },
  progresso: { nome: 'Progresso', cab: ['E-mail', 'Nome', 'Curso feito', 'Aulas concluídas', 'Última aula', 'Desafio final', 'Primeiro acesso', 'Último acesso', 'Dados (não mexa)'] },
  config: { nome: 'Configurações', cab: ['Opção', 'Valor', 'O que faz'] },
  convites: { nome: 'Convites', cab: ['E-mail', 'Nome', 'Situação', 'Convidado por', 'Enviado em', 'Respondido em', 'Decidido em', 'Código (não mexa)'] }
};
const CURSO = 'IA do Zero ao Especialista';
const OP_CODIGO = 'Pedir código por e-mail', OP_CONVITES = 'Convites por mês de cada aluno';
const DIAS_ALUNO = 90, DIAS_ADM = 7;
const CONVITES_MES = 2;  // convites por mês de cada aluno, enquanto a opção não estiver em Configurações
const DIAS_CONVITE = 30; // prazo para a pessoa convidada responder
const DIAS_GUARDA = 90;  // depois disso, convite que não deu em nada some da planilha
const RESERVA = 10;      // e-mails do dia que convite de aluno não gasta: ficam para os códigos de entrada
const OPCOES = [
  [OP_CODIGO, 'sim', 'Com "sim", cada pessoa confirma um código de 6 números recebido por e-mail. Com "não", basta digitar um e-mail da lista. O painel do administrador sempre pede código.'],
  [OP_CONVITES, CONVITES_MES, 'Quantos convites cada aluno pode enviar por mês. Com 0, só quem administra convida. Todo convite aceito espera a sua aprovação.']
];

/* ================= instalação ================= */

function onOpen() {
  SpreadsheetApp.getUi().createMenu(CURSO)
    .addItem('Preparar ou conferir a planilha', 'preparar')
    .addItem('Desconectar todo mundo', 'desconectarTodos')
    .addToUi();
}

/** Cria as abas que faltam. Pode rodar de novo: não apaga nada. */
function preparar() {
  ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL); // se alguma permissão ficou desmarcada, o Google pede de novo
  const pl = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('PLANILHA', pl.getId()); // usada por planilha_()
  aberta = pl;
  Object.keys(ABAS).forEach(function (k) { criarAba_(k); });
  opcoes_();
  const dono = dono_();
  if (dono && !pessoas_().some(function (p) { return p.email === dono; })) {
    aba_('acessos').appendRow([dono, '', 'liberado', 'administrador', new Date()]);
  }
  segredo_();
  chaveConvites_(true);
  MailApp.getRemainingDailyQuota(); // faz o Google pedir agora a permissão de enviar e-mails
  pl.toast('Pronto. Falta implantar como app da Web: veja o guia.', CURSO, 10);
}

/** Cria a aba que falta, com títulos, larguras e listas de escolha. Se ela já existe, não mexe em nada. */
function criarAba_(k) {
  const pl = planilha_(), a = ABAS[k];
  let s = pl.getSheetByName(a.nome);
  if (s) return s;
  try { s = pl.insertSheet(a.nome); } catch (x) { // duas chamadas ao mesmo tempo: a outra criou primeiro
    s = pl.getSheetByName(a.nome);
    if (s) return s;
    throw x;
  }
  s.getRange(1, 1, 1, a.cab.length).setValues([a.cab]).setFontWeight('bold').setBackground('#ffc825');
  s.setFrozenRows(1);
  if (k === 'acessos') {
    s.setColumnWidth(1, 260).setColumnWidth(2, 200).setColumnWidth(4, 130);
    s.getRange('C2:C').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['liberado', 'pausado'], true).build());
    s.getRange('D2:D').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['aluno', 'administrador'], true).build());
    s.getRange('E2:E').setNumberFormat('dd/mm/yyyy');
  }
  if (k === 'progresso') {
    s.setColumnWidth(1, 260).setColumnWidth(2, 200);
    [4, 5, 7, 8].forEach(function (c) { s.setColumnWidth(c, 150); });
    s.getRange('C2:C').setNumberFormat('0%');
    s.getRange('G2:H').setNumberFormat('dd/mm/yyyy hh:mm');
    s.hideColumns(9);
  }
  if (k === 'config') {
    s.setColumnWidth(1, 220).setColumnWidth(3, 620);
    opcoes_();
    s.getRange('B2').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['sim', 'não'], true).build());
  }
  if (k === 'convites') {
    s.setColumnWidth(1, 260).setColumnWidth(2, 200).setColumnWidth(3, 130).setColumnWidth(4, 260);
    [5, 6, 7].forEach(function (c) { s.setColumnWidth(c, 150); });
    s.getRange('E2:G').setNumberFormat('dd/mm/yyyy hh:mm');
    s.getRange('C1').setNote('Aprove pelo painel do curso ou pelo e-mail de aviso. Trocar a palavra aqui não libera a entrada nem avisa a pessoa.');
    s.hideColumns(8);
    opcoes_();
  }
  return s;
}
/** Escreve em Configurações as opções que ainda não estão lá. As que existem ficam como estão. */
function opcoes_() {
  const s = aba_('config'), v = colunaA_(s);
  OPCOES.forEach(function (o) { if (v.indexOf(o[0]) < 0) s.appendRow(o); });
}

/** Troca a chave das entradas: todo mundo precisa informar o e-mail de novo. O progresso e os convites continuam. */
function desconectarTodos() {
  PropertiesService.getScriptProperties().deleteProperty('SEGREDO');
  segredo_();
  SpreadsheetApp.getActiveSpreadsheet().toast('Todos vão precisar entrar de novo.', CURSO, 8);
}

/* ================= porta de entrada ================= */

/** Quem abre o endereço no navegador vê só se está tudo pronto. Nenhum dado das pessoas aparece aqui. */
function doGet() {
  let pronta = false;
  try {
    ['acessos', 'progresso', 'config'].forEach(function (k) { aba_(k); }); // a aba Convites nasce no primeiro convite
    pronta = pessoas_().some(function (p) { return p.adm; });
  } catch (x) { console.error(x && x.stack ? x.stack : x); }
  return ContentService.createTextOutput(CURSO + (pronta ? ': o serviço de acesso está no ar. Versão ' + VERSAO + '.' :
    ': o serviço respondeu, mas a planilha ainda não está pronta. No Apps Script, execute a função preparar e marque todas as permissões.'));
}

function doPost(e) {
  let r;
  try {
    const texto = String((e && e.postData && e.postData.contents) || '');
    if (texto.length > 60000) throw erro_('grande');
    const d = JSON.parse(texto);
    const acao = d && typeof d.a === 'string' && Object.prototype.hasOwnProperty.call(ACOES, d.a) ? ACOES[d.a] : null;
    if (!acao) throw erro_('acao');
    r = acao(d);
    r.ok = true;
  } catch (x) {
    r = { ok: false, erro: (x && x.codigo) || 'interno' };
    if (!x || !x.codigo) console.error(x && x.stack ? x.stack : x);
  }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}

const ACOES = {
  // a pessoa informa o e-mail
  'entrar': function (d) {
    const email = email_(d.email);
    if (!email) throw erro_('email');
    const p = achar_(email);
    if (!p) { Utilities.sleep(700); throw erro_(porQueNaoEntra_(email)); }
    if (p.pausado) throw erro_('pausado');
    if (p.adm || pedeCodigo_()) { enviarCodigo_(p); return { codigo: true }; }
    return sessao_(p, false);
  },

  // a pessoa informa o código recebido
  'codigo': function (d) {
    const email = email_(d.email), p = email && achar_(email);
    if (!p || p.pausado) throw erro_('codigo');
    conferirCodigo_(email, String(d.codigo || ''));
    return sessao_(p, true);
  },

  // o curso abriu de novo em um navegador que já tinha entrado
  'abrir': function (d) {
    const s = quem_(d.token);
    limparAsVezes_();
    return conta_(s.p, s.adm);
  },

  'salvar': function (d) {
    const s = quem_(d.token), novo = pacote_(d.prog);
    return comTrava_(function () {
      const l = linhaDe_(s.p), j = juntar_(l.dados, novo);
      gravar_(s.p, l, j);
      return {};
    });
  },

  // área do aluno: quantos convites ainda tem no mês e como estão os que já enviou
  'convite.meus': function (d) { return meus_(quem_(d.token).p); },
  'convite.enviar': function (d) {
    const s = quem_(d.token), c = convidar_(s.p, false, d);
    return juntarObj_({ convidado: c.nome }, meus_(s.p));
  },

  // quem recebeu o convite por e-mail: não tem conta ainda, e o link assinado diz qual é o convite
  'convite.ver': function (d) { return verConvite_(doLink_('convite', d.t)); },
  'convite.responder': function (d) { return responder_(d); },

  // quem administra, pelo link do e-mail de aviso
  'pedido.ver': function (d) { return verPedido_(doLink_('pedido', d.t)); },
  'pedido.decidir': function (d) { return decidir_(doLink_('pedido', d.t).id, d.sim === true, false); },

  'adm.listar': function (d) { adm_(d.token); return painel_(); },
  'adm.convidar': function (d) {
    const s = adm_(d.token), c = convidar_(s.p, true, d);
    return juntarObj_({ convidado: c.nome, nome: s.p.nome }, painel_());
  },
  'adm.decidir': function (d) {
    adm_(d.token);
    const r = decidir_(String(d.id || ''), d.sim === true, true);
    return juntarObj_({ decisao: r }, painel_());
  },
  'adm.cancelar': function (d) {
    adm_(d.token);
    return comTrava_(function () {
      const c = convites_().filter(function (x) { return x.id === String(d.id || ''); })[0];
      if (!c) throw erro_('convite');
      if (c.sit === 'enviado' || c.sit === 'vencido') marcarConvite_(c, 'cancelado', 7);
      SpreadsheetApp.flush();
      return painel_();
    });
  },

  'adm.liberar': function (d) {
    adm_(d.token);
    if (!Array.isArray(d.lista) || d.lista.length > 200) throw erro_('grande');
    return comTrava_(function () {
      const s = aba_('acessos'), atuais = pessoas_(), ruins = [], linhas = [];
      let ja = 0, novos = 0;
      d.lista.forEach(function (x) {
        const email = email_(x && x.email), nome = nome_(x && x.nome);
        if (!email) { ruins.push(String((x && x.email) || '').slice(0, 120)); return; }
        const p = atuais.filter(function (q) { return q.email === email; });
        if (p.length) {
          if (p[0].pausado) { p.forEach(function (q) { if (q.linha) s.getRange(q.linha, 3).setValue('liberado'); }); novos++; } else ja++;
          if (nome && p[0].linha) s.getRange(p[0].linha, 2).setValue(nome);
          return;
        }
        atuais.push({ email: email, nome: nome, pausado: false });
        linhas.push([email, nome, 'liberado', 'aluno', new Date()]);
        novos++;
      });
      if (linhas.length) s.getRange(s.getLastRow() + 1, 1, linhas.length, 5).setValues(linhas);
      // liberar direto resolve o convite que estava no meio do caminho
      convites_().forEach(function (c) {
        if (['enviado', 'vencido', 'aceito'].indexOf(c.sit) >= 0 && atuais.some(function (q) { return q.email === c.email; })) marcarConvite_(c, 'aprovado', 7);
      });
      SpreadsheetApp.flush();
      return juntarObj_({ novos: novos, ja: ja, ruins: ruins }, painel_());
    });
  },

  'adm.mudar': function (d) {
    adm_(d.token);
    const email = email_(d.email);
    if (!email || email === dono_()) throw erro_('email');
    return comTrava_(function () {
      const s = aba_('acessos'), p = pessoas_().filter(function (q) { return q.email === email; });
      if (!p.length) throw erro_('email');
      p.forEach(function (q) { s.getRange(q.linha, 3).setValue(d.pausado === true ? 'pausado' : 'liberado'); });
      SpreadsheetApp.flush();
      return painel_();
    });
  },

  'adm.tirar': function (d) {
    adm_(d.token);
    const email = email_(d.email);
    if (!email || email === dono_()) throw erro_('email');
    return comTrava_(function () {
      ['acessos', 'progresso'].forEach(function (k) {
        const s = aba_(k), v = colunaA_(s);
        for (let i = v.length - 1; i >= 0; i--) if (email_(v[i]) === email) s.deleteRow(i + 2);
      });
      convites_().reverse().forEach(function (c) { // de baixo para cima, para o número das linhas não mudar no caminho
        if (c.email === email) aba_('convites').deleteRow(c.linha);
        else if (c.por === email) aba_('convites').getRange(c.linha, 4).setValue('');
      });
      SpreadsheetApp.flush();
      return painel_();
    });
  },

  'adm.config': function (d) {
    adm_(d.token);
    const n = d.convites;
    if (n !== undefined && !(typeof n === 'number' && n >= 0 && n <= 50 && Math.floor(n) === n)) throw erro_('numero');
    return comTrava_(function () {
      opcoes_();
      const s = aba_('config'), v = colunaA_(s), grava = function (op, valor) { s.getRange(v.indexOf(op) + 2, 2).setValue(valor); };
      if (d.codigo !== undefined) grava(OP_CODIGO, d.codigo === true ? 'sim' : 'não');
      if (n !== undefined) grava(OP_CONVITES, n);
      SpreadsheetApp.flush();
      return { conf: conf_() };
    });
  }
};

/* ================= pessoas ================= */

let aberta = null; // vale só durante uma chamada
/** A planilha deste código. Quando quem chama é o site, pode não haver planilha "ativa": aí vale a que preparar() anotou. */
function planilha_() {
  if (!aberta) aberta = SpreadsheetApp.getActiveSpreadsheet();
  if (!aberta) {
    const id = PropertiesService.getScriptProperties().getProperty('PLANILHA');
    if (!id) throw new Error('Execute a função preparar.');
    aberta = SpreadsheetApp.openById(id);
  }
  return aberta;
}
function aba_(k) {
  const s = planilha_().getSheetByName(ABAS[k].nome);
  if (s) return s;
  if (k === 'convites') return criarAba_(k); // chegou na versão 2: quem já tinha a planilha não precisa preparar de novo
  throw new Error('Falta a aba ' + ABAS[k].nome + '. Execute a função preparar.');
}
function linhas_(k) {
  if (k === 'convites' && !planilha_().getSheetByName(ABAS[k].nome)) return []; // ler não cria a aba
  const s = aba_(k), n = s.getLastRow() - 1;
  return n > 0 ? s.getRange(2, 1, n, ABAS[k].cab.length).getValues() : [];
}
function colunaA_(s) {
  const n = s.getLastRow() - 1;
  return n > 0 ? s.getRange(2, 1, n, 1).getValues().map(function (l) { return String(l[0]); }) : [];
}
function dono_() { return email_(Session.getEffectiveUser().getEmail()); }

/** Quem está na aba Acessos. Só o e-mail é obrigatório: sem situação vale "liberado", sem papel vale "aluno". */
function pessoas_() {
  const dono = dono_(), v = [];
  linhas_('acessos').forEach(function (l, i) {
    const email = email_(l[0]);
    if (!email) return;
    const sit = String(l[2]).trim().toLowerCase();
    v.push({
      linha: i + 2, email: email, nome: nome_(l[1]), dono: email === dono,
      pausado: email !== dono && sit !== '' && sit !== 'liberado',
      adm: email === dono || String(l[3]).trim().toLowerCase() === 'administrador'
    });
  });
  return v;
}
/** Se o mesmo e-mail aparecer em duas linhas, vale a mais restrita. */
function achar_(email, lista) {
  const v = (lista || pessoas_()).filter(function (p) { return p.email === email; });
  if (!v.length) return null;
  const p = v[0];
  p.pausado = v.some(function (q) { return q.pausado; });
  p.adm = v.every(function (q) { return q.adm; });
  return p;
}
function painel_() {
  const prog = {}, vistos = {};
  linhas_('progresso').forEach(function (l) { const m = email_(l[0]); if (m && !prog[m]) prog[m] = l; });
  const lista = [], todas = pessoas_();
  todas.forEach(function (p) {
    if (vistos[p.email]) return;
    vistos[p.email] = true;
    const q = achar_(p.email, todas), l = prog[p.email];
    lista.push({ email: q.email, nome: q.nome, pausado: q.pausado, adm: q.adm, dono: q.dono, primeiro: l ? ms_(l[6]) : null, ultimo: l ? ms_(l[7]) : null, prog: l ? ler_(l[8]) : null });
  });
  lista.sort(function (a, b) { return (b.ultimo || 0) - (a.ultimo || 0) || (a.nome || a.email).localeCompare(b.nome || b.email); });
  const temChave = !!chaveConvites_(false), convites = convites_().map(function (c) {
    return { id: c.id, email: c.email, nome: c.nome, sit: c.sit, por: c.por, em: c.em, resp: c.resp, dec: c.dec, ate: ate_(c), link: temChave && c.sit === 'enviado' ? link_('convite', c.id) : '' };
  });
  return { v: VERSAO, pessoas: lista, convites: convites, conf: conf_(), cota: MailApp.getRemainingDailyQuota(), planilha: planilha_().getUrl() };
}
function conf_() { return { codigo: pedeCodigo_(), convites: limite_() }; }
/** Só deixa de pedir código quando a opção diz "não". Linha apagada ou valor estranho vale "sim". */
function pedeCodigo_() {
  const l = linhas_('config').filter(function (x) { return String(x[0]) === OP_CODIGO; })[0];
  return !l || !/^n[ãa]o$/.test(String(l[1]).trim().toLowerCase());
}
/** Convites por mês de cada aluno. Linha apagada, vazia ou com texto vale o número de fábrica. */
function limite_() {
  const l = linhas_('config').filter(function (x) { return String(x[0]) === OP_CONVITES; })[0], n = l && String(l[1]).trim() !== '' ? Math.floor(Number(l[1])) : -1;
  return n >= 0 ? Math.min(n, 50) : CONVITES_MES;
}

/* ================= convites =================
   enviado    a pessoa recebeu o e-mail e ainda não respondeu. Passou o prazo, vale "vencido"
   aceito     a pessoa aceitou e espera a decisão de quem administra
   aprovado   entrou na aba Acessos e recebeu o endereço do curso
   recusado   a pessoa não quis: o e-mail dela é apagado, e fica só uma marca que impede outro convite
   não aprovado, cancelado   decisão de quem administra */

function convites_() {
  const agora = Date.now(), v = [];
  linhas_('convites').forEach(function (l, i) {
    const cod = String(l[7]).split(':');
    if (!/^[0-9a-f]{20}$/.test(cod[0])) return; // linha escrita à mão não vale como convite
    const em = ms_(l[4]) || 0, sit = String(l[2]).trim().toLowerCase();
    v.push({
      linha: i + 2, id: cod[0], marca: cod[1] || '', email: email_(l[0]), nome: nome_(l[1]), por: email_(l[3]), em: em, resp: ms_(l[5]), dec: ms_(l[6]),
      sit: sit === 'enviado' && agora > em + DIAS_CONVITE * 864e5 ? 'vencido' : sit
    });
  });
  return v;
}
function ate_(c) { return c.em + DIAS_CONVITE * 864e5; }
/** Os convites de um e-mail. A marca encontra também o de quem recusou, que já não tem o e-mail escrito. */
function convitesDe_(email, lista) {
  const v = lista || convites_();
  if (!v.length) return v;
  const m = chaveConvites_(false) ? marca_(email) : '?';
  return v.filter(function (c) { return c.email === email || c.marca === m; });
}
/** Escreve a situação e a data: coluna 6 para a resposta da pessoa, 7 para a decisão de quem administra. */
function marcarConvite_(c, sit, coluna) {
  const s = aba_('convites');
  s.getRange(c.linha, 3).setValue(sit);
  s.getRange(c.linha, coluna).setValue(new Date());
  c.sit = sit;
}
/** Quem ainda não está na lista pode ter um convite no meio do caminho. A tela de entrada diz o que falta. */
function porQueNaoEntra_(email) {
  const v = convitesDe_(email).map(function (c) { return c.sit; });
  return v.indexOf('aceito') >= 0 ? 'aguarda' : v.indexOf('enviado') >= 0 ? 'aceite' : 'naoLiberado';
}
function mes_(d) { return Utilities.formatDate(d, planilha_().getSpreadsheetTimeZone(), 'yyyy-MM'); }
function dia_(t) { return Utilities.formatDate(new Date(t), planilha_().getSpreadsheetTimeZone(), 'dd/MM/yyyy'); }
/** Todo convite enviado no mês conta, seja qual for a resposta. */
function usados_(email, lista) {
  const m = mes_(new Date());
  return lista.filter(function (c) { return c.por === email && c.em && mes_(new Date(c.em)) === m; }).length;
}
function meus_(p) {
  const lista = convites_(), limite = limite_();
  return {
    nome: p.nome, limite: limite, resta: Math.max(0, limite - usados_(p.email, lista)), mes: mes_(new Date()),
    lista: lista.filter(function (c) { return c.por === p.email; }).map(function (c) { return { nome: c.nome, email: c.email, sit: c.sit, em: c.em, resp: c.resp, dec: c.dec, ate: ate_(c) }; }).reverse()
  };
}

/** Registra o convite e manda o e-mail. Aluno tem limite por mês; quem administra, não. */
function convidar_(p, adm, d) {
  const email = email_(d.email), nome = nomeSeguro_(d.nome);
  if (!nome) throw erro_('nome');
  if (!email) throw erro_('email');
  const c = comTrava_(function () {
    const limite = limite_(), eu = achar_(p.email); // procura de novo: a linha pode ter mudado de lugar
    if (!eu) throw erro_('naoLiberado');
    if (!adm && !limite) throw erro_('desligado');
    chaveConvites_(true);
    limpar_();
    const lista = convites_(), dele = convitesDe_(email, lista).map(function (x) { return x.sit; }), tem = function (l) { return l.some(function (x) { return dele.indexOf(x) >= 0; }); };
    if (!adm && usados_(p.email, lista) >= limite) throw erro_('limite');
    const q = achar_(email);
    if (q) throw erro_(adm && q.pausado ? 'temPausado' : 'jaTem');
    if (tem(['enviado', 'aceito'])) throw erro_('jaConvidado');
    if (tem(['recusado'])) throw erro_(adm ? 'recusou' : 'jaConvidado');
    if (!adm && tem(['não aprovado', 'cancelado'])) throw erro_('jaConvidado');
    if (MailApp.getRemainingDailyQuota() < (adm ? 1 : RESERVA)) throw erro_('cotaConvite');
    p.nome = eu.nome;
    if (!p.nome) { // o convite diz quem convidou: se a lista ainda não tem o nome, a pessoa informa agora
      const meu = nomeSeguro_(d.meu);
      if (!meu && !adm) throw erro_('seuNome');
      if (meu) { aba_('acessos').getRange(eu.linha, 2).setValue(meu); p.nome = meu; }
    }
    const id = Utilities.getUuid().replace(/-/g, '').slice(0, 20), em = new Date();
    aba_('convites').appendRow([email, nome, 'enviado', p.email, em, '', '', id + ':' + marca_(email)]);
    SpreadsheetApp.flush();
    return { id: id, email: email, nome: nome, em: em.getTime() };
  });
  try {
    const de = p.nome, quem = adm ? (de ? de + ', que administra o curso ' + CURSO + ',' : 'Quem administra o curso ' + CURSO) : de + ' faz o curso ' + CURSO + ' e';
    carta_(email, de ? de + ' convidou você para o curso ' + CURSO : 'Convite para o curso ' + CURSO, [
      'Olá, ' + primeiro_(nome) + '!',
      quem + ' convidou você para participar' + (adm ? '.' : ' também.'),
      'São aulas curtas em português, com vídeo e prática, para usar o Claude no trabalho.',
      'Abra o convite para aceitar ou recusar. Ele vale até ' + dia_(ate_(c)) + '. Depois do seu aceite, quem administra o curso libera a entrada, e você recebe outro e-mail.'
    ], ['Ver o convite', link_('convite', c.id)], [
      'Não quer participar? Abra o convite e escolha “Não quero participar”: o seu e-mail é apagado, e o curso não convida você de novo.',
      'Não conhece quem convidou? Ignore esta mensagem. Sem o seu aceite, nada acontece.',
      'Dúvidas? Responda a este e-mail: a resposta chega a quem administra o curso.'
    ]);
  } catch (x) { // a mensagem não saiu: o convite não existe e não conta no mês
    console.error(x && x.stack ? x.stack : x);
    comTrava_(function () {
      const q = convites_().filter(function (y) { return y.id === c.id; })[0];
      if (q) aba_('convites').deleteRow(q.linha);
      SpreadsheetApp.flush();
    });
    throw erro_('envio');
  }
  return c;
}

/** O que a pessoa convidada vê. Convite encerrado mostra só a situação. */
function verConvite_(c) {
  if (['enviado', 'aceito', 'aprovado'].indexOf(c.sit) < 0) return { sit: c.sit };
  const q = achar_(c.por);
  return { sit: c.sit, nome: c.nome, email: c.email, de: q ? q.nome : '', adm: !!q && q.adm, ate: ate_(c) };
}
function responder_(d) {
  let aceitou = false;
  const c = comTrava_(function () {
    const x = doLink_('convite', d.t), s = aba_('convites');
    if (d.sim === true && x.sit === 'enviado') {
      x.nome = nomeSeguro_(d.nome) || x.nome;
      s.getRange(x.linha, 2).setValue(x.nome);
      marcarConvite_(x, 'aceito', 6);
      aceitou = true;
    }
    if (d.sim === false && ['enviado', 'vencido', 'aceito'].indexOf(x.sit) >= 0) {
      s.getRange(x.linha, 1).setValue('(apagado a pedido)');
      marcarConvite_(x, 'recusado', 6);
    }
    SpreadsheetApp.flush();
    return x;
  });
  if (aceitou) tenta_(function () { avisarAdm_(c); }); // se o aviso não sair, o pedido aparece no painel do mesmo jeito
  return verConvite_(c);
}
function avisarAdm_(c) {
  const adms = pessoas_().filter(function (p) { return p.adm && !p.pausado; }).map(function (p) { return p.email; })
    .filter(function (m, i, v) { return v.indexOf(m) === i; }).slice(0, Math.min(MailApp.getRemainingDailyQuota(), 20));
  if (!adms.length) throw new Error('Os e-mails de hoje acabaram: o aviso do aceite não saiu. O pedido está no painel.');
  carta_(adms.join(','), c.nome + ' aceitou o convite e espera a sua aprovação', [
    c.nome + ' (' + c.email + ') aceitou o convite para o curso ' + CURSO + '.',
    'Quem convidou: ' + quemConvidou_(c) + '.',
    'Abra o pedido para aprovar ou não. Se você aprovar, a pessoa recebe um e-mail com o endereço do curso.'
  ], ['Abrir o pedido', link_('pedido', c.id)], [
    'Prefere decidir no painel? Ele fica em ' + SITE + '#admin',
    'Não encaminhe esta mensagem: quem tem o botão pode aprovar este pedido.'
  ]);
}
function quemConvidou_(c) {
  const q = c.por && achar_(c.por);
  return q ? (q.nome ? q.nome + ' (' + q.email + ')' : q.email) : 'alguém que não está mais na lista';
}

/** O que quem administra vê ao abrir o link do e-mail de aviso. */
function verPedido_(c) {
  return c.sit === 'recusado' ? { sit: c.sit } : { sit: c.sit, nome: c.nome, email: c.email, de: quemConvidou_(c), resp: c.resp, dec: c.dec };
}
/** Aprovar põe a pessoa na aba Acessos e avisa por e-mail. No painel dá para aprovar quem não tinha sido aprovado. */
function decidir_(id, sim, painel) {
  let fez = false;
  const c = comTrava_(function () {
    const x = convites_().filter(function (y) { return y.id === id; })[0];
    if (!x) throw erro_('convite');
    if (sim && x.email && (x.sit === 'aceito' || painel && x.sit === 'não aprovado')) {
      const s = aba_('acessos'), p = pessoas_().filter(function (q) { return q.email === x.email; });
      if (!p.length) s.appendRow([x.email, x.nome, 'liberado', 'aluno', new Date()]);
      p.forEach(function (q) { if (q.pausado) s.getRange(q.linha, 3).setValue('liberado'); });
      marcarConvite_(x, 'aprovado', 7);
      fez = true;
    }
    if (!sim && x.sit === 'aceito') { marcarConvite_(x, 'não aprovado', 7); fez = true; }
    SpreadsheetApp.flush();
    return x;
  });
  const r = verPedido_(c);
  r.fez = fez;
  if (sim && fez) r.avisou = tenta_(function () {
    carta_(c.email, 'Sua entrada no curso ' + CURSO + ' foi liberada', [
      'Olá, ' + primeiro_(c.nome) + '!',
      'Sua entrada no curso ' + CURSO + ' foi aprovada. Boas-vindas!',
      'Abra o curso e informe este e-mail: ' + c.email + '.' + (pedeCodigo_() ? ' Um código de 6 números chega aqui para confirmar que ele é seu.' : '')
    ], ['Entrar no curso', SITE], [
      'O seu progresso fica salvo na conta, e quem administra o curso acompanha. Os detalhes estão em ' + SITE + '#privacidade'
    ]);
  });
  return r;
}

/** Convite que não deu em nada some depois de DIAS_GUARDA. De quem recusou, o nome some também e fica só a marca. */
function limpar_() {
  const corte = Date.now() - DIAS_GUARDA * 864e5;
  convites_().reverse().forEach(function (c) {
    if (Math.max(c.em, c.resp || 0, c.dec || 0) > corte) return;
    if (c.sit === 'recusado') { if (c.nome) aba_('convites').getRange(c.linha, 2).setValue(''); }
    else if (c.sit !== 'aprovado' && c.sit !== 'aceito') aba_('convites').deleteRow(c.linha);
  });
}
/** A limpeza roda na visita de qualquer pessoa, no máximo uma vez a cada 6 horas. */
function limparAsVezes_() {
  const c = CacheService.getScriptCache();
  if (c.get('limpo')) return;
  c.put('limpo', '1', 21600);
  tenta_(function () { comTrava_(limpar_); });
}

/* A chave dos convites é separada da chave das entradas: desconectar todo mundo não invalida os convites que já saíram. */
function chaveConvites_(criar) {
  const ps = PropertiesService.getScriptProperties();
  let s = ps.getProperty('SEGREDO_CONVITES');
  if (!s && criar) { s = Utilities.getUuid() + Utilities.getUuid(); ps.setProperty('SEGREDO_CONVITES', s); }
  return s;
}
function selo_(t) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(t, chaveConvites_(false), Utilities.Charset.UTF_8)).replace(/=+$/, ''); }
function marca_(email) { return selo_('email:' + email).slice(0, 22); }
function link_(tipo, id) { return SITE + '#' + tipo + '=' + id + '.' + selo_(tipo + ':' + id); }
/** Só quem recebeu a mensagem tem o link: o número do convite vai com uma assinatura. Tipo "convite" responde, tipo "pedido" aprova. */
function doLink_(tipo, t) {
  const v = String(t || '').split('.');
  if (v.length !== 2 || !chaveConvites_(false) || !igual_(v[1], selo_(tipo + ':' + v[0]))) throw erro_('convite');
  const c = convites_().filter(function (x) { return x.id === v[0]; })[0];
  if (!c) throw erro_('convite');
  return c;
}

/** Manda a mesma mensagem em texto e em HTML. p: parágrafos; botao: [texto, endereço]; fim: letras menores. */
function carta_(para, assunto, p, botao, fim) {
  const h = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  const par = function (t, estilo) { return '<p style="margin:0 0 14px;' + (estilo || '') + '">' + h(t) + '</p>'; }, menor = 'font-size:14px;color:#5d584b';
  MailApp.sendEmail({
    to: para, name: CURSO, subject: assunto,
    body: p.concat([botao[0] + ': ' + botao[1]], fim).join('\n\n'),
    htmlBody: '<div style="max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1b1a17">' +
      '<div style="background:#ffc825;padding:14px 20px;font-weight:bold">' + h(CURSO) + '</div><div style="padding:20px">' +
      p.map(function (t) { return par(t); }).join('') +
      '<p style="margin:22px 0"><a href="' + h(botao[1]) + '" style="display:inline-block;background:#b9260f;color:#ffffff;text-decoration:none;font-weight:bold;padding:13px 22px;border-radius:8px">' + h(botao[0]) + '</a></p>' +
      '<p style="margin:0 0 14px;' + menor + '">O botão não abriu? Copie este endereço e cole no navegador:<br><span style="word-break:break-all">' + h(botao[1]) + '</span></p>' +
      fim.map(function (t) { return par(t, menor); }).join('') + '</div></div>'
  });
}

/* ================= progresso ================= */

function linhaDe_(p) {
  const v = colunaA_(aba_('progresso'));
  for (let i = 0; i < v.length; i++) {
    if (email_(v[i]) === p.email) {
      const l = aba_('progresso').getRange(i + 2, 1, 1, 9).getValues()[0];
      return { linha: i + 2, primeiro: l[6] || new Date(), dados: ler_(l[8]) };
    }
  }
  return { linha: 0, primeiro: new Date(), dados: null };
}
function gravar_(p, l, j) {
  const prontas = Object.keys(j.v).filter(function (k) { return j.v[k][0] === 1; }).concat(Object.keys(j.n)).filter(function (k, i, v) { return v.indexOf(k) === i; }).length;
  const feitas = Object.keys(j.n).length + Object.keys(j.s).reduce(function (t, k) { return t + j.s[k].length; }, 0);
  const linha = [p.email, p.nome, j.tt ? Math.min(1, feitas / j.tt) : 0, prontas, j.u, j.dn ? j.d + ' de ' + j.dn : '', l.primeiro, new Date(), JSON.stringify(j)];
  const s = aba_('progresso');
  s.getRange(l.linha || s.getLastRow() + 1, 1, 1, 9).setValues([linha]);
  SpreadsheetApp.flush();
}
function marcarVisita_(p) {
  return comTrava_(function () {
    const l = linhaDe_(p), j = l.dados || pacote_({});
    gravar_(p, l, j);
    return j;
  });
}
function ler_(t) { try { return t ? pacote_(JSON.parse(String(t))) : null; } catch (x) { return null; } }

/** Aceita só o formato conhecido: nada do que vem do navegador vai para a planilha sem passar por aqui. */
function pacote_(x) {
  const id = /^[a-z0-9][a-z0-9-]{0,29}$/, r = { n: {}, s: {}, v: {}, e: [], d: null, dn: null, t: null, u: '', tt: 0 };
  const inteiro = function (v, max) { return typeof v === 'number' && v >= 0 && v <= max && Math.floor(v) === v; };
  const etapas = function (v) { return Array.isArray(v) ? v.filter(function (q, i, a) { return /^s[1-9]$/.test(q) && q !== 's4' && a.indexOf(q) === i; }) : []; };
  if (!x || typeof x !== 'object') throw erro_('dados');
  Object.keys(x.n || {}).slice(0, 80).forEach(function (k) { if (id.test(k) && inteiro(x.n[k], 50)) r.n[k] = x.n[k]; });
  Object.keys(x.s || {}).slice(0, 80).forEach(function (k) {
    const v = etapas(x.s[k]);
    if (id.test(k) && v.length) r.s[k] = v;
  });
  // marca de aula assistida: [1 sim ou 0 não, quantas vezes trocou, nota guardada, etapas guardadas]
  Object.keys(x.v || {}).slice(0, 80).forEach(function (k) {
    const m = x.v[k];
    if (id.test(k) && Array.isArray(m) && (m[0] === 0 || m[0] === 1) && inteiro(m[1], 1e6) && m[1] > 0) r.v[k] = [m[0], m[1], inteiro(m[2], 50) ? m[2] : null, etapas(m[3])];
  });
  if (Array.isArray(x.e)) r.e = x.e.filter(function (q) { return typeof q === 'string' && /^[a-z0-9-]{1,30}:\d{1,3}$/.test(q); }).slice(0, 200);
  if (inteiro(x.d, 200) && inteiro(x.dn, 200) && x.dn > 0 && x.d <= x.dn) { r.d = x.d; r.dn = x.dn; }
  if (inteiro(x.t, 50)) r.t = x.t;
  if (typeof x.u === 'string' && id.test(x.u)) r.u = x.u;
  if (inteiro(x.tt, 2000)) r.tt = x.tt;
  // projeto final: só as cinco notas, quem avaliou e o dia. O texto do projeto não sai do navegador
  const p = x.pj;
  if (p && Array.isArray(p.n) && p.n.length === 5 && p.n.every(function (v) { return inteiro(v, 3); })) {
    r.pj = { n: p.n, por: ['eu', 'claude', 'pessoa'].indexOf(p.por) < 0 ? 'eu' : p.por, em: typeof p.em === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(p.em) ? p.em : '' };
  }
  return r;
}
/** A mesma aula vinda de dois aparelhos. A última troca de marca decide; sem marca, vale a soma. Precisa dar o mesmo que juntaAula, em trilha.js. */
function juntarAula_(x, y) {
  const vez = function (z) { return z.v ? z.v[1] * 2 + z.v[0] : 0; };
  const maior = function (l) { const v = l.filter(function (q) { return q !== null; }); return v.length ? Math.max.apply(null, v) : null; };
  const une = function (l) { return [].concat.apply([], l).filter(function (q, i, v) { return v.indexOf(q) === i; }); };
  const nova = vez(y) > vez(x) ? y : x, velha = nova === x ? y : x, m = nova.v;
  if (vez(x) === vez(y)) return { n: maior([x.n, y.n]), s: une([x.s, y.s]), v: m && [m[0], m[1], maior([m[2], velha.v[2]]), une([m[3], velha.v[3]])] };
  const g = velha.v && velha.v[0] === 0 ? velha.v : [0, 0, null, []];
  if (m[0] === 1) return { n: maior([nova.n, velha.n, g[2]]), s: une([nova.s, velha.s, g[3]]), v: m };
  return { n: nova.n, s: nova.s, v: [0, m[1], maior([m[2], velha.n, g[2]]), une([m[3], velha.n === null ? [] : velha.s, g[3]])] };
}
/** Junta o que já estava salvo com o que chegou. Nada se perde: aula marcada como não assistida leva a nota e as etapas dentro da marca. */
function juntar_(a, b) {
  if (!a) return b;
  const r = { n: {}, s: {}, v: {}, e: b.e, d: b.d, dn: b.dn, t: b.t, u: b.u || a.u, tt: b.tt || a.tt }, ids = {};
  const pega = function (o, k, vazio) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : vazio; };
  const aula = function (p, k) { return { n: pega(p.n, k, null), s: pega(p.s, k, []), v: pega(p.v, k, null) }; };
  [a, b].forEach(function (p) { [p.n, p.s, p.v].forEach(function (o) { Object.keys(o).forEach(function (k) { ids[k] = 1; }); }); });
  Object.keys(ids).forEach(function (k) {
    const z = juntarAula_(aula(a, k), aula(b, k));
    if (z.n !== null) r.n[k] = z.n;
    if (z.s.length) r.s[k] = z.s;
    if (z.v) r.v[k] = z.v;
  });
  if (a.dn && (!b.dn || a.d / a.dn > b.d / b.dn)) { r.d = a.d; r.dn = a.dn; }
  const soma = function (p) { return p ? p.n.reduce(function (t, v) { return t + v; }, 0) : -1; };
  if (a.pj || b.pj) r.pj = soma(a.pj) > soma(b.pj) ? a.pj : b.pj;
  return r;
}

/* ================= entrada, código e chave ================= */

function sessao_(p, provou) {
  const adm = provou && p.adm;
  return juntarObj_({ token: assinar_({ e: p.email, m: adm ? 1 : 0, x: Date.now() + (adm ? DIAS_ADM : DIAS_ALUNO) * 864e5 }) }, conta_(p, adm));
}
/** O que a página recebe ao entrar. conv: convites por mês de cada aluno. pend: aceites que esperam a decisão de quem administra. */
function conta_(p, adm) {
  const pend = adm ? convites_().filter(function (c) { return c.sit === 'aceito'; }).length : 0;
  return { email: p.email, nome: p.nome, adm: adm, conv: limite_(), pend: pend, prog: marcarVisita_(p) };
}
function assinar_(o) {
  const corpo = Utilities.base64EncodeWebSafe(JSON.stringify(o), Utilities.Charset.UTF_8);
  return corpo + '.' + hmac_('entrada:' + corpo);
}
/** Confere a entrada a cada pedido, e a lista também: pausar alguém vale na hora. */
function quem_(token) {
  const t = String(token || '').split('.');
  if (t.length !== 2 || !igual_(t[1], hmac_('entrada:' + t[0]))) throw erro_('sessao');
  const o = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(t[0])).getDataAsString('UTF-8'));
  if (!(o.x > Date.now())) throw erro_('sessao');
  const p = achar_(o.e);
  if (!p) throw erro_('naoLiberado');
  if (p.pausado) throw erro_('pausado');
  return { p: p, adm: o.m === 1 && p.adm };
}
function adm_(token) { const s = quem_(token); if (!s.adm) throw erro_('sessao'); return s; }

function enviarCodigo_(p) {
  const codigo = comTrava_(function () {
    const c = CacheService.getScriptCache(), kq = 'env:' + hmac_(p.email), n = Number(c.get(kq) || 0);
    if (n >= 5) throw erro_('espere');
    if (MailApp.getRemainingDailyQuota() < 1) throw erro_('cota');
    c.put(kq, String(n + 1), 3600);
    const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid());
    let v = 0;
    for (let i = 0; i < 6; i++) v = v * 256 + (b[i] & 255);
    const cod = ('000000' + (v % 1000000)).slice(-6);
    c.put('cod:' + hmac_(p.email), JSON.stringify({ h: hmac_('codigo:' + p.email + ':' + cod), n: 0 }), 600);
    return cod;
  });
  MailApp.sendEmail({
    to: p.email, name: CURSO, subject: codigo + ' é o seu código do curso ' + CURSO,
    body: 'Olá' + (p.nome ? ', ' + p.nome : '') + '!\n\nSeu código para entrar no curso é ' + codigo + '.\nEle vale por 10 minutos.\n\nSe você não pediu, ignore esta mensagem e não passe o código a ninguém.'
  });
}
function conferirCodigo_(email, codigo) {
  comTrava_(function () {
    const c = CacheService.getScriptCache(), k = 'cod:' + hmac_(email), g = c.get(k), o = g ? JSON.parse(g) : null;
    if (!o || o.n >= 5) throw erro_('codigo');
    if (!/^\d{6}$/.test(codigo) || !igual_(o.h, hmac_('codigo:' + email + ':' + codigo))) {
      o.n++;
      c.put(k, JSON.stringify(o), 600);
      throw erro_('codigo');
    }
    c.remove(k);
  });
}
function segredo_() {
  const ps = PropertiesService.getScriptProperties();
  let s = ps.getProperty('SEGREDO');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); ps.setProperty('SEGREDO', s); }
  return s;
}
function hmac_(t) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(t, segredo_(), Utilities.Charset.UTF_8)); }
function igual_(a, b) {
  if (typeof a !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

/* ================= miudezas ================= */

function erro_(codigo) { const e = new Error(codigo); e.codigo = codigo; return e; }
function comTrava_(f) {
  const t = LockService.getScriptLock();
  if (!t.tryLock(20000)) throw erro_('ocupado');
  try { return f(); } finally { t.releaseLock(); }
}
function email_(x) {
  const m = String(x === null || x === undefined ? '' : x).trim().toLowerCase();
  return m.length <= 120 && /^[a-z0-9_][^\s@<>"',;()]*@[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$/.test(m) ? m : '';
}
/** Nome vira texto simples: tira o que a planilha entenderia como fórmula. */
function nome_(x) { return String(x === null || x === undefined ? '' : x).replace(/[\u0000-\u001f<>]/g, ' ').replace(/^[\s=+\-@']+/, '').trim().slice(0, 80); }
/** Nome escrito por quem convida: letras, espaço, ponto, hífen e apóstrofo. Assim ninguém manda link nem recado dentro do convite. */
const LETRAS = 'A-Za-z\\u00c0-\\u00d6\\u00d8-\\u00f6\\u00f8-\\u024f\\u0300-\\u036f\\u0370-\\u052f\\u0590-\\u06ff\\u3040-\\u30ff\\u4e00-\\u9fff\\uac00-\\ud7af';
function nomeSeguro_(x) {
  const n = String(x === null || x === undefined ? '' : x).slice(0, 200).normalize('NFC').replace(new RegExp('[^' + LETRAS + "\\s.'\\u2019-]", 'g'), ' ')
    .replace(/\.(?=\S)/g, '. ').replace(/\s+/g, ' ').replace(/^[\s.'\u2019-]+/, '').slice(0, 60).trim();
  return (n.match(new RegExp('[' + LETRAS + ']', 'g')) || []).length >= 2 ? n : '';
}
function primeiro_(nome) { return String(nome).split(' ')[0]; }
function tenta_(f) { try { f(); return true; } catch (x) { console.error(x && x.stack ? x.stack : x); return false; } }
function ms_(d) { return d && typeof d.getTime === 'function' ? d.getTime() : null; }
function juntarObj_(a, b) { Object.keys(b).forEach(function (k) { a[k] = b[k]; }); return a; }
