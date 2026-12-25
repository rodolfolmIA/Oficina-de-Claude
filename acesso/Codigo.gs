/**
 * IA DO ZERO AO ESPECIALISTA: entrada por e-mail e acompanhamento do progresso.
 *
 * Este código mora dentro de uma planilha do Google, na conta de quem administra o curso.
 * A planilha guarda quem pode entrar e o progresso de cada pessoa. O passo a passo está em acesso/LEIA.md.
 *
 * Depois de colar: salve, escolha a função "preparar" e clique em Executar.
 * Não escreva senhas aqui. A chave que assina as entradas é criada sozinha e fica nas propriedades do script.
 */

const ABAS = {
  acessos: { nome: 'Acessos', cab: ['E-mail', 'Nome', 'Situação', 'Papel', 'Liberado em'] },
  progresso: { nome: 'Progresso', cab: ['E-mail', 'Nome', 'Curso feito', 'Aulas concluídas', 'Última aula', 'Desafio final', 'Primeiro acesso', 'Último acesso', 'Dados (não mexa)'] },
  config: { nome: 'Configurações', cab: ['Opção', 'Valor', 'O que faz'] }
};
const CURSO = 'IA do Zero ao Especialista';
const OP_CODIGO = 'Pedir código por e-mail';
const DIAS_ALUNO = 90, DIAS_ADM = 7;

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
  Object.keys(ABAS).forEach(function (k) {
    const a = ABAS[k];
    if (pl.getSheetByName(a.nome)) return;
    const s = pl.insertSheet(a.nome);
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
      s.getRange(2, 1, 1, 3).setValues([[OP_CODIGO, 'sim', 'Com "sim", cada pessoa confirma um código de 6 números recebido por e-mail. Com "não", basta digitar um e-mail da lista. O painel do administrador sempre pede código.']]);
      s.getRange('B2').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['sim', 'não'], true).build());
    }
  });
  const dono = dono_();
  if (dono && !pessoas_().some(function (p) { return p.email === dono; })) {
    aba_('acessos').appendRow([dono, '', 'liberado', 'administrador', new Date()]);
  }
  segredo_();
  MailApp.getRemainingDailyQuota(); // faz o Google pedir agora a permissão de enviar o código
  pl.toast('Pronto. Falta implantar como app da Web: veja o guia.', CURSO, 10);
}

/** Troca a chave das entradas: todo mundo precisa informar o e-mail de novo. O progresso continua. */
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
    Object.keys(ABAS).forEach(aba_);
    pronta = pessoas_().some(function (p) { return p.adm; });
  } catch (x) { console.error(x && x.stack ? x.stack : x); }
  return ContentService.createTextOutput(CURSO + (pronta ? ': o serviço de acesso está no ar.' :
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
    if (!p) { Utilities.sleep(700); throw erro_('naoLiberado'); }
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
    return { email: s.p.email, nome: s.p.nome, adm: s.adm, prog: marcarVisita_(s.p) };
  },

  'salvar': function (d) {
    const s = quem_(d.token), novo = pacote_(d.prog);
    return comTrava_(function () {
      const l = linhaDe_(s.p), j = juntar_(l.dados, novo);
      gravar_(s.p, l, j);
      return {};
    });
  },

  'adm.listar': function (d) { adm_(d.token); return painel_(); },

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
      SpreadsheetApp.flush();
      return painel_();
    });
  },

  'adm.config': function (d) {
    adm_(d.token);
    return comTrava_(function () {
      const s = aba_('config'), v = colunaA_(s), i = v.indexOf(OP_CODIGO), valor = d.codigo === true ? 'sim' : 'não';
      if (i < 0) s.appendRow([OP_CODIGO, valor, '']); else s.getRange(i + 2, 2).setValue(valor);
      SpreadsheetApp.flush();
      return { conf: { codigo: pedeCodigo_() } };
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
  if (!s) throw new Error('Falta a aba ' + ABAS[k].nome + '. Execute a função preparar.');
  return s;
}
function linhas_(k) {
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
function achar_(email) {
  const v = pessoas_().filter(function (p) { return p.email === email; });
  if (!v.length) return null;
  const p = v[0];
  p.pausado = v.some(function (q) { return q.pausado; });
  p.adm = v.every(function (q) { return q.adm; });
  return p;
}
function painel_() {
  const prog = {}, vistos = {};
  linhas_('progresso').forEach(function (l) { const m = email_(l[0]); if (m && !prog[m]) prog[m] = l; });
  const lista = [];
  pessoas_().forEach(function (p) {
    if (vistos[p.email]) return;
    vistos[p.email] = true;
    const q = achar_(p.email), l = prog[p.email];
    lista.push({ email: q.email, nome: q.nome, pausado: q.pausado, adm: q.adm, dono: q.dono, primeiro: l ? ms_(l[6]) : null, ultimo: l ? ms_(l[7]) : null, prog: l ? ler_(l[8]) : null });
  });
  lista.sort(function (a, b) { return (b.ultimo || 0) - (a.ultimo || 0) || (a.nome || a.email).localeCompare(b.nome || b.email); });
  return { pessoas: lista, conf: { codigo: pedeCodigo_() }, cota: MailApp.getRemainingDailyQuota(), planilha: planilha_().getUrl() };
}
/** Só deixa de pedir código quando a opção diz "não". Linha apagada ou valor estranho vale "sim". */
function pedeCodigo_() {
  const l = linhas_('config').filter(function (x) { return String(x[0]) === OP_CODIGO; })[0];
  return !l || !/^n[ãa]o$/.test(String(l[1]).trim().toLowerCase());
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
  return { token: assinar_({ e: p.email, m: adm ? 1 : 0, x: Date.now() + (adm ? DIAS_ADM : DIAS_ALUNO) * 864e5 }), email: p.email, nome: p.nome, adm: adm, prog: marcarVisita_(p) };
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
function ms_(d) { return d instanceof Date ? d.getTime() : null; }
function juntarObj_(a, b) { Object.keys(b).forEach(function (k) { a[k] = b[k]; }); return a; }
