// TESTES DAS OUTRAS FERRAMENTAS DA BANCADA. Rode: node kit/regras-mais.teste.js
// Confere os exemplos, todas as combinações de resposta, a limpeza de dados, a conta da API e o arquivo da skill. Termina com erro se algo mudar sem querer.
const M=require('../regras-mais.js'),F=require('../fatos.js');
let ok=0;const erros=[];const conf=(c,m)=>{if(c)ok++;else erros.push(m)};
const fer=id=>M.FERRAS.find(f=>f.id===id),faz=(id,v)=>fer(id).faz(v);
const BLOCOS=['p','l','n','tab','cp','ed','ck','ti','cm','nm','lk'];
// todo o texto de uma resposta, para achar "undefined", número quebrado e ponto dobrado
const texto=r=>{const o=[];const anda=x=>{if(typeof x==='string')o.push(x);else if(Array.isArray(x))x.forEach(anda);else if(x&&typeof x==='object')Object.entries(x).forEach(([k,y])=>k!=='junta'&&k!=='zip'&&k!=='arq'&&anda(y))};anda([r.rot,r.tit,r.sub,r.bl,r.ps]);return o};
const limpo=(r,onde)=>{for(const s of texto(r)){conf(!/undefined|NaN|\[object|null|Infinity/.test(s),onde+': texto quebrado: '+s.slice(0,120));conf(!/[^.]\.\.(?!\.)|\.\s\.|,,|;;| ,|\(\)/.test(s),onde+': pontuação dobrada: '+s.slice(0,160));conf(!/—|–/.test(s),onde+': travessão: '+s.slice(0,120))}};
const forma=(r,onde)=>{conf(r&&typeof r==='object',onde+': sem resposta');if(!r)return;if(r.falta){conf(r.falta.length===2&&r.falta[1].length>8,onde+': aviso vazio');return}
  conf(r.rot&&r.tit&&r.sub,onde+': falta rótulo, título ou frase');conf(r.bl.length>0,onde+': sem blocos');conf(r.ps===null||r.ps.length===5&&r.ps.map(p=>p[0]).join()==='Riscar,Separar,Provar,Medir,Assinar',onde+': os cinco passos');
  for(const b of r.bl)conf(BLOCOS.some(k=>b[k]!==undefined&&(Array.isArray(b[k])?b[k].length||b.junta:b[k])),onde+': bloco vazio: '+(b.t||'')+' '+Object.keys(b));limpo(r,onde)};

// ---------- cadastro das ferramentas
const ids=new Set();
for(const f of M.FERRAS){conf(!ids.has(f.id),'id repetido '+f.id);ids.add(f.id);for(const k of['aula','n','f','tr','bt','cp','ex','faz'])conf(f[k],f.id+': falta '+k);conf(f.ex.length===3||f.ex.length===2||f.ex.length===1,f.id+': exemplos');
  for(const c of f.cp){conf(['texto','linha','escolha','marca','numero','lista'].includes(c.tp),f.id+': campo '+c.k);conf(c.t,f.id+': campo sem título '+c.k)}
  for(const[n,v]of f.ex){for(const k in v)conf(f.cp.some(c=>c.k===k),`${f.id}/${n}: o exemplo usa o campo ${k}, que não existe`);const r=f.faz(v);forma(r,f.id+' / '+n);conf(!r.falta,f.id+' / '+n+': o exemplo não chega ao fim')}
  forma(f.faz({}),f.id+' vazio')}
conf(M.FERRAS.length===11,'são 11 ferramentas, além da de modelos');

// ---------- todas as combinações de escolhas, com e sem texto
const combina=(f,textos)=>{const ch=f.cp.filter(c=>c.tp==='escolha'),l=[{}];for(const c of ch){const n=[];for(const b of l)for(let i=-1;i<c.op.length;i++)n.push(i<0?b:{...b,[c.k]:i});l.length=0;l.push(...n)}const s=[];for(const b of l)for(const t of textos)s.push({...b,...t});return s};
let nc=0;
for(const[id,textos]of[['lugares',[{},{o:'Resolver isto.'}]],['projetos',[{},{i:'O jeito de escrever e-mail'}]],['duet-seguranca',[{},{o:'Boleto da luz'}]],['por-partes',[{p:'Um site para a loja'},{p:'Um site para a loja',l:[{n:'Tela'},{n:'Regras',d:1,g:1}]}]],
  ['boas-praticas',[{t:['txt']},{t:['num','lei','prom']},{t:['num','data','nome','cit','lei','cod','prom','txt']}]],['apps',[{},{o:'Pedido de compra',x:['ent','apr']},{x:['loj','log','mui']},{x:['off','cam','cel']},{x:['max','pai']},{x:['ent','apr','cel','pai','log','mui']}]]]){const f=fer(id);for(const v of combina(f,textos)){nc++;forma(f.faz(v),id+' '+JSON.stringify(v))}}

// ---------- onde eu faço isso: o texto já responde
const le=(id,x)=>fer(id).le(x);
for(const[x,m]of[['Achar o erro da planilha aberta no Excel',3],['Resumir os e-mails do Gmail',4],['Organizar a pasta Downloads',2],['Corrigir um bug no programa',7],['Preencher o cadastro no portal da prefeitura',5],['Ver o que decidimos no canal da equipe',6],['Resumir este PDF',1]])conf(le('lugares',x).m===m,`lugares: "${x}" devia dar ${m}, deu ${le('lugares',x).m}`);
for(const[v,t]of[[{m:2,v:0,s:0},'Uma tarefa inteira'],[{m:3,v:0,s:0},'O Claude dentro do programa'],[{m:4,v:2,s:0},'O Claude Duet'],[{m:4,v:0,s:0},'Uma conversa com o conector ligado'],[{m:5,v:0,s:3},'O Claude in Chrome'],[{m:5,v:0,s:0},'A busca na web ou a Pesquisa'],[{m:6,v:0,s:0},'O Claude Tag, no Slack'],[{m:7,v:0,s:0},'O Claude Code'],[{m:0,v:0,s:2},'Um artifact'],[{m:0,v:0,s:0},'Uma conversa']])conf(faz('lugares',v).tit===t,`lugares ${JSON.stringify(v)}: ${faz('lugares',v).tit}`);

// ---------- revisor de pedidos
const R=x=>M.revisa(x);
conf(R('Faz um relatório completo sobre as vendas, bem profissional.').n<=1,'pedido vago devia ter até 1 ponto');
conf(R('Faz um relatório completo sobre as vendas, bem profissional.').vagas.length>=2,'pedido vago: palavras vagas');
conf(R(fer('conversar').ex[2][1].p).n===7,'pedido forte devia ter 7 pontos, deu '+R(fer('conversar').ex[2][1].p).n);
for(const q of['Qual a capital da Austrália?','quanto é 15% de 80','O que é um CNPJ?'])conf(R(q).rapida,'pergunta rápida: '+q);
for(const q of['Escreva um e-mail para o cliente?','Compare estes dois contratos'])conf(!R(q).rapida,'não é pergunta rápida: '+q);
{const r=faz('conversar',{p:'Compare as três propostas'}),b=r.bl.find(x=>x.junta),t=b.junta({leitor:'A diretora financeira.',motivo:'Ela decide hoje',formato:'Uma tabela',regras:'Não invente dados',exemplo:''});conf(/Quem vai ler ou usar: a diretora financeira\./.test(t)&&/Por que eu preciso: ela decide hoje\./.test(t)||/Por que eu preciso: Ela decide hoje\./.test(t),'junta: '+t);conf(/me pergunte o que faltar\.$/.test(t),'junta termina com a pergunta')}

// ---------- partes: começa pela que tem regra ou dúvida
{const r=faz('por-partes',{p:'Manual',i:0,l:[{n:'Abertura'},{n:'Trocas',d:1},{n:'Caixa',g:1}]});conf(r.tit==='Trocas','começa pela dúvida');conf(r.bl.some(b=>/Divida/.test(b.t||'')),'avisa a parte grande');conf(r.bl[0].tab[1].length===3,'três linhas na ordem')}
conf(faz('por-partes',{p:'Manual',l:[{n:'Uma'}]}).falta,'uma parte só não se divide');conf(faz('por-partes',{p:'200 fichas',i:1}).tit==='Faça uma amostra','repetição vira amostra');
for(const x of['manual de atendimento','site da loja','curso de inglês','viagem em família','meu TCC','planilha de gastos','lançamento da campanha','coisa sem nome'])conf(M.sugerePartes(x).length>=4,'sugere partes: '+x);

// ---------- quanto conferir
conf(faz('boas-praticas',{t:['txt'],q:0,m:0,v:0}).tit==='Uma olhada basta','texto só meu');conf(faz('boas-praticas',{t:['num'],q:2,m:2,v:1}).tit==='Outra pessoa aprova antes','sem volta');conf(faz('boas-praticas',{t:['num'],q:0,m:0,v:1}).tit!=='Uma olhada basta','sem volta nunca é só uma olhada');

// ---------- onde mora
for(const[v,t]of[[{c:0,v:0},'Na memória'],[{c:0,v:1},'Nas instruções de um projeto'],[{c:1,v:1},'Nos arquivos de um projeto'],[{c:2,v:0},'Em uma skill'],[{c:3,v:0},'Só nesta conversa'],[{c:4,v:0},'Em lugar nenhum do Claude'],[{c:4,v:1,q:1},'Em lugar nenhum do Claude'],[{c:0,v:2},'Só nesta conversa']])conf(faz('projetos',v).tit===t,`projetos ${JSON.stringify(v)}: ${faz('projetos',v).tit}`);
conf(!faz('projetos',{c:4,i:'a senha do banco'}).bl.some(b=>b.cp||b.ed),'senha não ganha texto para colar');

// ---------- skill: nome, descrição e arquivo
for(const[x,n]of[['Monta a ata da reunião de segunda','monta-ata-reuniao-segunda'],['Relatório do Claude para clientes','relatorio-clientes'],['Ação É!','acao']])conf(M.apelido(x)===n,`apelido "${x}": ${M.apelido(x)}`);
for(const[a,b]of[['montar a ata','Monta a ata'],['conferir o reembolso','Confere o reembolso'],['fazer o relatório','Faz o relatório'],['Escreve cartas','Escreve cartas'],['resumir reuniões','Resume reuniões'],['traduzir e-mails','Traduz e-mails'],['revisar contratos','Revisa contratos'],['responder clientes','Responde clientes'],['corrigir textos','Corrige textos'],['organizar notas','Organiza notas'],['cobrar atrasos','Cobra atrasos']])conf(M.terceira(a)===b,`terceira pessoa "${a}": ${M.terceira(a)}`);
{const s=M.montaSkill({o:'conferir o reembolso',q:'- confere este reembolso\n“posso aprovar?”',n:'comprar passagem.',p:'1. liste as despesas\n2) compare com a política',f:'uma tabela',e:'',k:''});
  conf(/^---\nname: [a-z0-9-]+\ndescription: "[^"\n]+"\n---\n\n# /.test(s.md),'cabeçalho da skill:\n'+s.md.slice(0,200));conf(s.d.includes('Use quando a pessoa disser “confere este reembolso” ou “posso aprovar?”.'),'gatilhos: '+s.d);conf(s.md.includes('1. Liste as despesas\n2. Compare com a política'),'passos numerados uma vez só');conf(!/[<>]/.test(s.d),'sem < > na descrição');conf(s.av.every(a=>a[0]),'tudo certo na conferência: '+JSON.stringify(s.av.filter(a=>!a[0])));
  for(const[k,m]of[['Minha Skill','maiúscula'],['claude-ata','reservada'],['ação','acento'],['a'.repeat(65),'longo'],['ata--x','hífen dobrado']])conf(!M.montaSkill({o:'conferir o reembolso',k}).av[0][0],'nome devia ser recusado: '+m);
  conf(!M.montaSkill({o:'confere '+'x '.repeat(600)}).av[1][0],'descrição longa devia ser recusada')}

// ---------- Duet: o que nenhuma regra libera
for(const s of[0,1])for(const h of[0,1,2]){const D=a=>faz('duet-seguranca',{o:'isto',a,s,h});conf(D(8).tit==='Nunca'&&!D(8).bl.some(b=>b.ed),'investir e mover dinheiro: nunca');for(const a of[6,7])conf(D(a).tit==='Pergunta sempre','pagar e criar conta: pergunta sempre');conf(/aprovação/.test(D(5).tit),'apagar: aprovação');if(s)conf(/aprovação/.test(D(4).tit),'mensagem delicada: aprovação');for(const a of[0,1,2])conf(D(a).tit==='Sozinho','ler, rascunho e agenda só minha')}
for(const[x,a]of[['Pagar o boleto da luz',6],['Comprar ações quando cair',8],['Arquivar newsletters',3],['Responder a clientes',4],['Escrever um rascunho para o fornecedor',1],['Me avisar quando chegar uma fatura',0],['Apagar e-mails antigos',5],['Criar uma conta no site do fornecedor',7],['Transferir dinheiro entre contas',8]])conf(le('duet-seguranca',x).a===a,`duet: "${x}" devia dar ${a}, deu ${le('duet-seguranca',x).a}`);

// ---------- conta da API, refeita à mão
{const p=F.apiN,r=M.preco('opus',1000,500);conf(Math.abs(r-(1000*p.opus[0]+500*p.opus[1])/1e6)<1e-12,'preço do Opus');const g=p.grande.haiku;conf(Math.abs(M.preco('haiku',g[0]+1,0)-(g[0]+1)*g[1]/1e6)<1e-12,'preço do Haiku em pedido grande');conf(Math.abs(M.preco('haiku',g[0],0)-g[0]*p.haiku[0]/1e6)<1e-12,'preço do Haiku no limite');
  const c=faz('api',{n:100,d:20,e:500,s:100,p:1,l:0,r:10,m:6}),t=c.bl.find(b=>b.tab).tab[1],te=1000,ts=400,mil=k=>(te*p[k][0]+ts*p[k][1])/1000;t.forEach((l,i)=>{const k=F.motores[i].k;conf(l[1]==='US$ '+mil(k).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}),`api ${k}: ${l[1]} contra ${mil(k)}`)});conf(t.length===F.motores.length,'a tabela tem todos os modelos');conf(/200 correções/.test(JSON.stringify(c.bl))&&/20,0 horas/.test(JSON.stringify(c.bl)),'horas de correção');
  conf(faz('api',{n:0,d:20,e:500,s:100}).falta[0]==='n','pede o número de pedidos')}

// ---------- posso colar isso: nada sensível sobra na versão limpa
conf(M.cpfOk('52998224725')&&!M.cpfOk('52998224724')&&!M.cpfOk('11111111111'),'dígitos do CPF');conf(M.cnpjOk('11222333000181')&&!M.cnpjOk('11222333000182'),'dígitos do CNPJ');conf(M.cnpjOk('12ABC34501DE35'),'CNPJ com letras');conf(M.luhn('4111111111111111')&&!M.luhn('4111111111111112'),'cartão');
const some=(x,seg,cor,nomes)=>{const r=M.limpaDados(x,nomes||[]);for(const s of seg)conf(!r.limpo.includes(s),`sobrou "${s}" em: ${r.limpo}`);const c=r.achados.some(a=>a.cor==='vm')?'vm':r.achados.some(a=>a.cor==='am')?'am':'ok';conf(c===cor,`cor de "${x.slice(0,60)}": ${c}, esperado ${cor}: ${JSON.stringify(r.achados)}`);return r};
some('CPF 529.982.247-25 e também 52998224725.',['529.982.247-25','52998224725'],'vm');
some('cpf dele: 529 982 247 25? não: 529.982.247-25',['529.982.247-25'],'vm');
some('CNPJ 11.222.333/0001-81 da loja',['11.222.333'],'am');some('CNPJ novo 12.ABC.345/01DE-35',['12.ABC.345'],'am');
some('Me liga: (41) 99876-5432 ou 41 3322-1100, ou +55 11 98888-7777',['99876-5432','98888-7777'],'am');
some('Fale com marina.prado@example.com, por favor',['marina.prado@example.com'],'am');
some('Cartão 4111 1111 1111 1111, validade 10/30, CVV: 123',['4111 1111','123'],'vm');
some('a senha do wi-fi é girassol2024',['girassol2024'],'vm');some('Senha: abc',['abc'],'vm');some('token=ghp_abcdefghijklmnopqrstuvwxyz0123',['ghp_abc'],'vm');some('use a chave sk-ant-api03-AAAAbbbbCCCCdddd',['sk-ant'],'vm');
some('Moro na Rua das Acácias, 120, CEP 80000-000',['Acácias, 120','80000-000'],'am');some('Av. Brasil 1500, sala 3',['Brasil 1500'],'am');
some('Agência 1234, conta 56789-0',['1234','56789-0'],'am');some('Pix: 123e4567-e89b-12d3-a456-426614174000',['123e4567'],'am');
some('RG 12.345.678-9 da funcionária',['12.345.678-9'],'vm');some('nascida em 12/03/1980',['12/03/1980'],'am');
some('Boleto 34191.79001 01043.510047 91020.150008 5 91070026000',['x!'],'ok');some('34191.79001 01043.510047 91020.150008 5 12340000026000',['34191.79001'],'am');
for(const x of['A senha é pessoal e não deve ser dividida.','Quero vender 300 produtos por R$ 1.234,56 cada.','A reunião é dia 24/12/2026, às 14:30.','Pedido 2024-2025 da turma B.','Tenho 1500 clientes e 30 fornecedores.','A nota fiscal 000123 saiu com 12 itens.','Conta de luz: 300 reais.','Versão 5.6.0 do sistema.','O laudo técnico da obra pede 3 reparos.'])some(x,['§'],'ok');
{const r=some('A funcionária Maria Souza trouxe um atestado de depressão. A Maria pediu sigilo.',['Maria'],'vm',['Maria Souza']);conf(/Pessoa A trouxe/.test(r.limpo)&&/A Pessoa A pediu/.test(r.limpo),'nome e primeiro nome: '+r.limpo)}
{const r=M.limpaDados('Quais são os sintomas de ansiedade?',[]);conf(!r.achados.some(a=>a.cor==='vm'),'dúvida geral de saúde não é vermelho');}
conf(M.nomesProvaveis('Oi, sou a Marina Prado, da Rua Alta. Falei com João da Silva.').join()==='Marina Prado,João da Silva','nomes prováveis: '+M.nomesProvaveis('Oi, sou a Marina Prado, da Rua Alta. Falei com João da Silva.').join());
{const r=faz('seguranca-diaria',{p:'Senha: girassol2024'});conf(!JSON.stringify(r).includes('girassol2024'),'a senha não aparece nem na lista de códigos')}
for(const[n,v]of fer('seguranca-diaria').ex)conf(faz('seguranca-diaria',v).tit===({'E-mail de cliente':'Não cole assim','Mensagem com senha':'Não cole assim','Dúvida geral':'Pode ir'})[n],'exemplo de dados: '+n);
{const x='Prezado João Silva,\nseu CPF 529.982.247-25\ne o tel. (11) 98888-7777',a=M.limpaDados(x,['João Silva']).limpo;conf(M.limpaDados(a,['João Silva']).limpo===a,'limpar duas vezes não muda nada: '+a);conf(a.split('\n').length===3,'as linhas continuam no lugar')}

// ---------- primeiro projeto
{const r=faz('organizacao',{l:[{n:'Aprovar crédito',f:0,h:5,e:2,d:1},{n:'Digitar pedidos',f:0,h:2,e:0}]});conf(r.tit==='Digitar pedidos','crédito não é o primeiro');const q=faz('organizacao',{l:[{n:'Demitir pessoas',f:2,h:5,e:2},{n:'Aprovar crédito',f:1,h:2,e:2}]});conf(q.cor==='am'&&!q.bl.some(b=>b.ed),'nenhum bom: não escreve piloto')}

if(require.main===module){console.log(`${ok} verificações certas, ${erros.length} erro(s). ${M.FERRAS.length} ferramentas, ${nc} combinações de resposta.`);
for(const e of erros.slice(0,40))console.log(' - '+e);if(erros.length)process.exit(1)}
module.exports={ok:()=>ok,ruim:erros};
