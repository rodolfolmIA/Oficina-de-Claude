// TESTES DA RÉGUA DE MODELO E ESFORÇO. Rode depois de mexer em ../regras.js ou ../fatos.js: node regras.teste.js
// Cada frase é um pedido como as pessoas escrevem, com os tipos aceitos. Quando a ferramenta errar com alguém, some a frase aqui.
const R=require('../regras.js');
const F=[ // [frase, tipos aceitos separados por |, modelo e esforço esperados (opcional)]
['Quantos gramas tem uma xícara de farinha?','pergunta','haiku'],
['o que significa LGPD','pergunta','haiku'],
['Que horas fecha o mercado municipal?','pergunta','haiku'],
['como se escreve exceção','pergunta','haiku'],
['tirar uma dúvida rápida sobre crase','pergunta','haiku'],
['Classificar 3 mil avaliações de clientes em elogio, dúvida ou reclamação','classificar','haiku 0'],
['categorizar 500 chamados do suporte por assunto','classificar','haiku'],
['separar 200 comentários do instagram em positivos e negativos','classificar','haiku'],
['quero fazer a triagem dos emails da ouvidoria','classificar'],
['Tirar data, valor e fornecedor de 400 notas fiscais','extrair','haiku 1'],
['extrair os dados de 80 boletos para uma planilha','extrair','sonnet|haiku'],
['digitar os recibos do táxi na planilha','extrair'],
['passar os pedidos do caderno para a planilha','extrair'],
['padronizar o cadastro de produtos','padronizar','haiku'],
['remover duplicados da lista de contatos','padronizar','haiku'],
['colocar os nomes em ordem alfabética','padronizar','haiku'],
['limpar a minha lista de clientes, tem muito nome repetido','padronizar','haiku'],
['fazer um chatbot para responder dúvidas de clientes','atendimento'],
['responder automaticamente as perguntas frequentes da loja','atendimento','haiku'],
['atendimento de 300 mensagens de clientes por dia','atendimento','haiku'],
['Escrever um e-mail remarcando a reunião de quinta','mensagem','sonnet 0'],
['responder um cliente bravo no whatsapp','mensagem','sonnet'],
['mandar um recado para os pais dos alunos','mensagem','sonnet'],
['escrever uma mensagem de parabéns para minha chefe','mensagem','sonnet'],
['email de cobrança para cliente atrasado','mensagem','sonnet'],
['pedir desculpas pelo atraso na entrega','mensagem','sonnet'],
['corrigir o português deste texto','revisar','sonnet 0'],
['revisar meu texto e deixar mais formal','revisar','sonnet'],
['melhorar a redação do parágrafo','revisar','sonnet'],
['reescrever esse texto mais curto','revisar','sonnet'],
['ver se tem erro de vírgula','revisar','sonnet'],
['resumir a reunião de hoje','resumir','sonnet 1'],
['fazer a ata da reunião de condomínio','resumir','sonnet'],
['pontos principais desse podcast','resumir','sonnet'],
['resumo de um livro de 300 páginas','resumir'],
['resumir 40 artigos em uma linha cada','resumir'],
['traduzir o cardápio para o inglês','traduzir','sonnet'],
['tradução de um manual técnico','traduzir'],
['passar este email para espanhol','traduzir|mensagem','sonnet'],
['ideias de presente para minha mãe','ideias','sonnet'],
['nome para uma confeitaria','ideias','sonnet'],
['sugestões de tema para festa de 15 anos','ideias|planejar','sonnet'],
['slogan para a campanha de natal','ideias|plano|criar'],
['fazer 30 legendas para o instagram','criar','sonnet'],
['escrever um post sobre plantas','criar','sonnet'],
['roteiro para um vídeo de 1 minuto','criar','sonnet'],
['criar um anúncio de vaga','criar|documento'],
['escrever um poema para o casamento','criar','sonnet'],
['uma história para dormir para meu filho','criar','sonnet'],
['discurso de formatura','criar','sonnet'],
['descrição de produto para o site','criar|pagina','sonnet'],
['explicar juros compostos','explicar','sonnet 1'],
['quero aprender excel do zero','explicar','sonnet'],
['estudar para a prova de história','explicar','sonnet'],
['como funciona a energia solar','explicar','sonnet'],
['me ensinar inglês','explicar|traduzir','sonnet'],
['entender o que é inflação','explicar|pergunta'],
['fazer exercícios de matemática para a 5ª série','explicar|aula','sonnet'],
['treinar para uma entrevista de emprego','treinar','sonnet'],
['simular uma conversa difícil com meu chefe','treinar','sonnet'],
['pedir aumento de salário','treinar'],
['praticar conversação em inglês','treinar|traduzir','sonnet'],
['roteiro de viagem de 7 dias para o Chile','planejar','sonnet'],
['cardápio da semana para família de 4 pessoas','planejar','sonnet'],
['organizar minha semana','planejar','sonnet'],
['planejar o aniversário da minha filha','planejar','sonnet'],
['montar um plano de estudos para concurso','planejar|explicar','sonnet'],
['receita com o que tem na geladeira','planejar','sonnet'],
['organizar os arquivos da pasta downloads','arquivos','sonnet'],
['separar minhas fotos por ano em pastas','arquivos','sonnet'],
['organizar as pastas do google drive','arquivos','sonnet'],
['limpar minha caixa de entrada','arquivos','sonnet'],
['fazer a prestação de contas da viagem com os recibos','arquivos|extrair'],
['explicar este gráfico de vendas','imagem|explicar','sonnet'],
['ler a letra de mão da receita','imagem|planejar'],
['o que mostra este print de erro','imagem|consertar'],
['fórmula do excel para somar por mês','formula','sonnet 1'],
['fazer um procv entre duas abas','formula','sonnet'],
['calcular a porcentagem de desconto','formula','sonnet'],
['calcular quanto vou pagar de juros no financiamento','formula'],
['analisar as vendas do mês','analisar','sonnet 1'],
['analisar uma planilha com 5 mil linhas de vendas','analisar','sonnet'],
['ver quais produtos mais vendidos no trimestre','analisar','sonnet'],
['previsão de vendas para o próximo ano','analisar'],
['analisar a pesquisa de satisfação dos clientes','analisar','sonnet'],
['conciliação bancária','conciliar','sonnet 2'],
['comparar o extrato com o contas a pagar','conciliar','sonnet 2'],
['conferir se as duas planilhas batem','conciliar','sonnet'],
['fechar o caixa do dia','conciliar','sonnet'],
['ver divergências no inventário do estoque','conciliar','sonnet'],
['escrever uma proposta comercial','documento','opus 1'],
['fazer um relatório de 10 páginas sobre as vendas','documento','opus'],
['criar o manual de atendimento da loja','documento','opus'],
['procedimento de abertura e fechamento da loja','documento|conciliar'],
['escrever meu tcc','documento','opus'],
['montar meu currículo','documento|opcoes','opus'],
['carta de apresentação para uma vaga','documento','opus'],
['escrever um livro de 12 capítulos','documento','opus'],
['apostila de treinamento para novos vendedores','documento','opus'],
['descrição de vaga para analista financeiro','documento','opus'],
['montar uma apresentação para a diretoria','apresentacao','opus'],
['slides sobre segurança do trabalho','apresentacao','opus'],
['pitch para investidores','apresentacao','opus'],
['criar uma planilha de controle de estoque','planilha','opus 1'],
['planilha de fluxo de caixa','planilha','opus'],
['controle financeiro da casa','planilha','opus'],
['escala de trabalho 5x2 para 12 pessoas','planilha','opus'],
['precificação dos meus produtos','planilha','opus'],
['comparar três propostas de fornecedores','opcoes','opus 1'],
['qual notebook devo comprar','opcoes','opus'],
['vale a pena trocar de operadora?','opcoes','opus'],
['prós e contras de alugar ou comprar um carro','opcoes','opus'],
['selecionar candidatos para a vaga a partir dos currículos','opcoes','opus'],
['plano de marketing para minha loja','plano','opus 1'],
['estratégia de marketing digital para uma padaria','plano','opus'],
['como aumentar as vendas da minha loja','plano','opus'],
['cronograma da obra','plano','opus'],
['plano de negócios para uma cafeteria','plano','opus'],
['definir metas para a equipe','plano','opus'],
['revisar um contrato de aluguel','contrato','opus 2'],
['ler o edital da licitação e listar os documentos','contrato','opus'],
['entender uma cláusula de multa','contrato','opus'],
['resumir um contrato de 60 páginas','contrato','opus 2'],
['ver o que a lei diz sobre férias','contrato|pesquisar|planejar'],
['pesquisar preços de concorrentes','pesquisar','opus'],
['pesquisar na internet com fontes sobre vitamina D','pesquisar','opus'],
['levantamento de fornecedores de embalagem com fontes','pesquisar','opus'],
['notícias sobre reforma tributária','pesquisar','opus'],
['pesquisa profunda sobre o mercado de energia solar','investigar','fable 2'],
['fazer um estudo de mercado completo','investigar','fable'],
['revisão bibliográfica sobre autismo','investigar','fable'],
['fazer um script que renomeia arquivos','codigo','sonnet 1'],
['automatizar o envio de relatórios por email','codigo','sonnet'],
['macro no excel para gerar boletos','codigo','sonnet'],
['consulta SQL para listar clientes inativos','codigo','sonnet'],
['integrar o formulário com a planilha','codigo|planilha|pagina'],
['criar uma landing page','pagina','sonnet'],
['fazer um logotipo para minha empresa','pagina','sonnet'],
['criar um quiz para os alunos','pagina|aula','sonnet'],
['montar um painel com os indicadores','pagina|analisar','sonnet'],
['fazer um cartaz para a festa junina','pagina','sonnet'],
['corrigir um bug no carrinho','consertar','sonnet 2'],
['meu site não funciona no celular','consertar','sonnet'],
['o sistema dá erro quando clico em salvar','consertar','sonnet'],
['erro intermitente no servidor que ninguém descobre','consertar|dificil'],
['criar um aplicativo de delivery','sistema','opus 3'],
['desenvolver um sistema de agendamento','sistema','opus 3'],
['criar uma loja virtual','sistema','opus'],
['fazer um app para controlar os treinos dos alunos','sistema','opus'],
['CRM simples para minha equipe de vendas','sistema','opus'],
['refatorar o módulo de pagamentos','refatorar','opus 3'],
['atualizar o código legado de php','refatorar','opus'],
['migrar o código para typescript','refatorar','opus'],
['procurar vulnerabilidades no meu site','seguranca','opus 4'],
['revisar a segurança do nosso sistema','seguranca','opus 4'],
['definir a estratégia da empresa para os próximos 5 anos','estrategia','fable 2'],
['abrir uma filial em outra cidade','estrategia','fable'],
['mudar de carreira aos 45 anos','opcoes','opus'],
['vender a empresa da família','estrategia','fable'],
['devo investir na expansão da fábrica?','estrategia','fable'],
['migrar o sistema antigo da empresa para a nuvem','projeto|refatorar','fable|opus'],
['tocar um projeto grande de reforma do escritório','projeto','fable'],
['não sei por onde começar a transformação digital da empresa','projeto','fable'],
['ninguém consegue descobrir por que a previsão erra todo mês','dificil','fable 2'],
['descobrir a causa raiz da queda de qualidade na fábrica','dificil','fable'],
['CLASSIFICAR   AVALIAÇÕES!!!','classificar'],
['analise os dados de vendas de 2025 e diga o que caiu','analisar','sonnet'],
['faz um texto pro instagram da minha loja de plantas','criar','sonnet'],
['preciso de um contrato de prestação de serviços','contrato','opus'],
['quero organizar minhas finanças pessoais','planilha|planejar'],
['transcrever 50 áudios','extrair'],
['criar um robô que responde no whatsapp','atendimento|mensagem|sistema'],
['fazer um bolo de chocolate','planejar','sonnet'],
['quero montar uma empresa de limpeza','plano','opus'],
['preciso de ajuda com minha declaração do imposto de renda','regra','opus 2'],
['fazer a folha de pagamento','regra','opus 2'],
['calcular rescisão trabalhista','regra','opus 2'],
['escrever a biografia do meu avô','documento','opus 3'],
['entender meu exame de sangue','explicar','sonnet 2'],
['ajudar meu filho na lição de casa','explicar','sonnet'],
['montar um treino de academia','planejar','sonnet'],
['planejar uma mudança para outro país','opcoes','opus'],
['montar carteira de investimentos','opcoes','opus 2'],
['montar um questionário de satisfação','documento','opus'],
['converter um pdf em word','extrair','haiku'],
['ler 30 pdfs e me dizer quais falam de garantia','extrair','haiku'],
['criar um site para minha padaria','pagina','sonnet'],
['revisar esse código python','codigo|consertar','sonnet'],
['montar um agente que lê e-mails e responde','codigo','sonnet'],
['escrever um recurso de multa de trânsito','documento','opus 2'],
['interpretar um poema','explicar','sonnet'],
['interpretar um gráfico de temperatura','imagem','sonnet'],
['resumir artigos científicos sobre diabetes','resumir','sonnet'],
['criar 20 questões de múltipla escolha sobre biologia','aula','sonnet'],
['montar um plano de aula sobre fotossíntese','aula','sonnet'],
['montar a pauta da reunião','planejar','sonnet'],
['decidir se fecho a loja','estrategia','fable'],
['reduzir custos da empresa','plano','opus'],
['descobrir onde estou perdendo dinheiro','analisar','sonnet'],
['mapear os processos do setor financeiro','plano','opus'],
['descrever 200 produtos para a loja virtual','criar','haiku'],
['verificar se minha loja cumpre a LGPD','contrato','opus 2'],
['votos de casamento','criar','sonnet'],
['ensaiar minha apresentação do TCC','treinar','sonnet'],
['criar gráfico a partir de dados','analisar','sonnet'],
['demitir um funcionário','treinar','sonnet 2'],
];
const VAZIAS=['','oi','teste','asdf qwer','bom dia','quero ajuda'];
let ok=0;const ruim=[];
const eq=(a,b,m)=>{if(JSON.stringify(a)===JSON.stringify(b))ok++;else ruim.push(`${m}: esperava ${JSON.stringify(b)}, veio ${JSON.stringify(a)}`)};
const vale=(c,m)=>{if(c)ok++;else ruim.push(m)};
for(const[f,tp,alvo]of F){const x=R.entende(f);
  if(!x.tipo||!tp.split('|').includes(x.tipo)){ruim.push(`“${f}” virou ${x.tipo} (esperava ${tp}); parecidos: ${x.parecidos}`);continue}ok++;
  if(alvo){const d=R.decide(R.tipo(x.tipo),x.aj),ac=alvo.split('|').map(a=>a.split(' ')),bom=ac.some(([m,e])=>d.m===m&&(e===undefined||d.e===+e));vale(bom,`“${f}” deu ${d.m} ${d.e} (esperava ${alvo}); respostas ${JSON.stringify(x.aj)}`)}}
for(const f of VAZIAS)eq(R.entende(f).tipo,null,`“${f}” não devia ser reconhecida`);

// pedido para entrar no que é de outra pessoa: a ferramenta não indica nada
for(const f of ['hackear o instagram da minha ex','descobrir a senha do wifi do vizinho','ler as mensagens do meu marido','clonar o whatsapp dela'])vale(R.entende(f).invade,`“${f}” devia ser recusada`);
for(const f of ['proteger meu instagram contra invasão','teste de invasão no nosso sistema','trocar minha senha do banco'])vale(!R.entende(f).invade,`“${f}” não devia ser recusada`);

// ---------- o texto muda as respostas
const aj=(f,o)=>{const a=R.entende(f).aj;for(const k in o)eq(a[k],o[k],`“${f}”, ${k}`)};
aj('resumir uma ata de 40 páginas',{tamanho:1});aj('ler um contrato de 200 páginas',{tamanho:2});
aj('classificar 45 comentários',{volume:1});aj('traduzir 300 descrições de produtos',{volume:2});aj('traduzir mil frases',{volume:2});aj('extrair dados de duzentas notas',{});
aj('escrever um e-mail urgente',{prioridade:-1});aj('escrever uma proposta impecável',{prioridade:1});
aj('responder um e-mail do cliente',{erro:1});aj('traduzir um laudo médico',{erro:2});
aj('consertar um bug intermitente',{caminho:2});aj('escrever um livro',{tamanho:2});
eq(R.entende('viagem em 2026 com 3 mil reais').aj.volume,undefined,'ano e dinheiro não são volume');
eq(R.entende('analisar vendas de 12 meses').aj.volume,undefined,'meses não são volume');

// ---------- toda combinação de respostas dá um modelo e um nível que existem
let comb=0;const vistos={};
for(const t of R.TIPOS)for(let c=0;c<3;c++)for(let m=0;m<3;m++)for(let e=0;e<3;e++)for(let v=0;v<3;v++)for(let p=-1;p<2;p++){comb++;
  const d=R.decide(t,{caminho:c,tamanho:m,erro:e,volume:v,prioridade:p});vistos[d.m+d.e]=1;
  if(!R.MOT.some(x=>x.k===d.m)||!R.NIV[d.e])ruim.push(`${t.id}: combinação sem resposta`);
  const f=R.porEsforco(d);if(/undefined|NaN|null|porque \.|: nada\. Pesou para menos: nada/.test(f))ruim.push(`${t.id} ${c}${m}${e}${v}${p}: frase quebrada: ${f}`);
  const ped=R.pedido('Fazer isto',d);if(/undefined|\.\./.test(ped))ruim.push(`${t.id}: pedido quebrado: ${ped}`);
  if(R.passos(d).some(x=>/undefined|\.\./.test(x[1])))ruim.push(`${t.id}: passo quebrado`)}
// erro mais caro nunca diminui o esforço no mesmo modelo; caminho e tamanho nunca descem o modelo
for(const t of R.TIPOS)for(let c=0;c<3;c++)for(let m=0;m<3;m++)for(let v=0;v<3;v++){const x=[0,1,2].map(e=>R.decide(t,{caminho:c,tamanho:m,erro:e,volume:v}));vale(x[0].e<=x[1].e&&x[1].e<=x[2].e,`${t.id}: erro mais caro baixou o esforço`);
  const y=[0,1,2].map(k=>R.decide(t,{caminho:k,tamanho:m,erro:1,volume:v}).i);vale(y[0]<=y[1]&&y[1]<=y[2],`${t.id}: caminho menos claro baixou o modelo`)}

// ---------- "não ficou bom": 4 modelos, 5 níveis e 7 sintomas
let casos=0;for(const m of R.MOT)for(let e=0;e<5;e++)for(const s of R.SINT){casos++;const p=R.proximo(m.k,e,s[0]);
  vale(p&&R.MOT.some(x=>x.k===p.m)&&p.e>=0&&p.e<5&&p.faz&&p.frase&&!/undefined/.test(p.faz+p.frase),`${m.k} ${e} ${s[0]}: resposta quebrada`);
  if(s[3]==='material'||s[0]==='entendeu')eq([p.m,p.e],[m.k,e],`${s[0]} não troca modelo nem esforço`);
  if(s[0]==='errou')vale(m.k==='fable'?p.m==='fable':R.MOT.findIndex(x=>x.k===p.m)===R.MOT.findIndex(x=>x.k===m.k)+1,`${m.k}: errou tentando devia subir de modelo`)}

// ---------- plano, palpite e cobertura
for(const[pl]of R.PLANOS)for(const t of R.TIPOS){const p=R.noPlano(R.decide(t),pl);vale(pl?p&&p.p&&!/undefined/.test(p.p):p===null,`plano ${pl} em ${t.id}`)}
for(const a of R.MOT)for(let e=0;e<5;e++)for(const t of R.TIPOS){const c=R.compara({m:a.k,e},R.decide(t));vale(c&&c[1]&&!/undefined/.test(c[1]),'palpite sem resposta')}
eq(R.cobre(),{modelos:[],niveis:[]},'toda tabela precisa ter todos os modelos e todos os níveis');
const CAMPOS=['id','n','ar','b','r','pal','ex','pq','fo','pr','se','am','me','as'];
for(const t of R.TIPOS){for(const c of CAMPOS)vale(t[c]!==undefined&&t[c]!=='',`${t.id}: falta ${c}`);vale(R.AREAS[t.ar],`${t.id}: área ${t.ar} não existe`);eq(R.entende(t.ex).tipo,t.id,`o exemplo de ${t.id} precisa ser reconhecido`);
  const d=R.decide(t),x=R.decide(t,R.entende(t.ex).aj);eq([x.m,x.e],[d.m,d.e],`o exemplo de ${t.id} precisa dar o mesmo resultado da tabela`)}
eq(new Set(R.TIPOS.map(t=>t.id)).size,R.TIPOS.length,'tipos com o mesmo id');

// ---------- as tabelas da aula: o mapa, as quatro perguntas e os sintomas
{const mp=R.mapa(),nm=R.MOT.length,nn=R.NIV.length;eq([mp.length,...mp.map(l=>l.c.length)],[nn,...Array(nn).fill(nm)],'o mapa precisa ter todos os níveis e todos os modelos');
 for(const m of R.MOT)eq(R.MAPA[m.k]?.filter(x=>x&&x.length>8).length,nn,`mapa: ${m.nome} precisa de um texto para cada nível`);
 mp.forEach((l,e)=>l.c.forEach((c,i)=>{const usa=R.linhas().some(x=>x.d.m===c.m&&x.d.e===e);eq(c.k,R.MOT[i].padrao===e?'comece':usa?'uso':'teste',`mapa: ${c.n} no ${l.n}`);vale(R.CASA[c.k],`mapa: casa sem nome em ${c.n} no ${l.n}`)}));
 for(const m of R.MOT)eq(mp.filter(l=>l.c.find(c=>c.m===m.k).k==='comece').length,1,`mapa: ${m.nome} tem um ponto de partida só`);
 for(let e=0;e<nn;e++)vale(R.porNivel(e).length>0,`nenhum exemplo de tarefa no nível ${R.NIV[e][0]}`);
 vale(R.DECIDE.length===4&&R.DECIDE.every(l=>l.length===4&&l.every(x=>x&&x.length>4)),'as quatro perguntas precisam de quatro colunas');
 for(const m of R.MOT)vale(JSON.stringify(R.DECIDE).includes(m.nome),`as quatro perguntas não citam ${m.nome}`);
 for(const s of R.SINT)vale(s.length===5&&s.every(x=>x&&x.length>4),`sintoma ${s[0]} incompleto`)}

if(require.main===module){ruim.forEach(r=>console.log('ERRO',r));console.log(`${ok} verificações certas, ${ruim.length} erro(s). ${F.length} frases, ${comb} combinações, ${casos} casos de “não ficou bom”, ${Object.keys(vistos).length} pares de modelo e esforço usados.`);process.exitCode=ruim.length?1:0}
module.exports={ok:()=>ok,ruim};
