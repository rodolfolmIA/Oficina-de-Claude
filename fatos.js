// FATOS QUE MUDAM: modelos, preços, planos, limites e prazos. Este é o único lugar do curso com preço de ferramenta.
// Os vídeos não falam preço nem limite de plano: apontam para a página "Preços e limites" (#fatos), que lê este arquivo.
// Cada grupo tem data de conferência (visto) e fonte oficial. Passou de 31 dias, a página avisa e o conferir.js cobra.
// fichas: valores curtos usados nos textos, como {opus}, {api-opus} ou {apple-conta}. Mude aqui e o curso inteiro acompanha.
// motores e niveis: TODOS os modelos e TODOS os níveis de esforço. A aula "Modelos e esforço", a tabela de bolso e a ferramenta da bancada
// (regras.js) leem daqui, e o conferir.js cobra que nenhum fique de fora. Saiu ou entrou um modelo? Mude aqui primeiro.
// usa: aulas que dependem do grupo. procura: expressões que o "node kit/conferir.js --fato <id>" usa para achar os textos a revisar.
(raiz=>{
// preço da API por milhão de tokens: [entrada, saída]
const api={haiku:['US$ 0,10','US$ 0,50'],sonnet:['US$ 2','US$ 10'],opus:['US$ 4','US$ 20'],fable:['US$ 8','US$ 40']};
// a mesma tabela em número, para a ferramenta que calcula o gasto do mês
const nu=s=>+s.replace(/[^\d,]/g,'').replace(',','.');
const FATOS={
validade:31,
// do mais leve ao mais capaz. nome: família. padrao: nível em que ele começa (posição em niveis). ant: versões anteriores que ainda funcionam
// acesso: como cada plano usa o modelo. sim, nao, credito (créditos à parte), metade (até metade do limite semanal) ou assento (depende do assento)
motores:[
  {k:'haiku',nome:'Haiku',padrao:1,ant:['4.5'],acesso:{gratuito:'sim',pro:'sim',max:'sim',equipe:'sim',api:'sim'}},
  {k:'sonnet',nome:'Sonnet',padrao:1,ant:['5.5','5','4.6'],acesso:{gratuito:'sim',pro:'sim',max:'sim',equipe:'sim',api:'sim'}},
  {k:'opus',nome:'Opus',padrao:1,ant:['5.5','5','4.8','4.7','4.6','4.5'],acesso:{gratuito:'nao',pro:'sim',max:'sim',equipe:'sim',api:'sim'}},
  {k:'fable',nome:'Fable',padrao:2,ant:['5.1','5'],acesso:{gratuito:'nao',pro:'credito',max:'metade',equipe:'assento',api:'sim'}}],
// [nome no aplicativo em português, nome na API e no Claude Code]
niveis:[['Baixo','low'],['Médio','medium'],['Alto','high'],['Muito alto','xhigh'],['Máximo','max']],
// preço da API em número, por milhão de tokens. grande: preço do Haiku quando o pedido passa de 100 mil tokens. lote: desconto do envio em lote
apiN:{...Object.fromEntries(Object.entries(api).map(([m,[e,s]])=>[m,[nu(e),nu(s)]])),grande:{haiku:[100000,.5,2.5]},lote:.5},
fichas:{
  opus:'Opus 5.6',fable:'Fable 5.2',sonnet:'Sonnet 5.6',haiku:'Haiku 5.5',mythos:'Mythos 5.2',
  'id-opus':'claude-opus-5-6','id-fable':'claude-fable-5-2','id-sonnet':'claude-sonnet-5-6','id-haiku':'claude-haiku-5-5',
  ...Object.fromEntries(Object.entries(api).map(([m,[e,s]])=>['api-'+m,`${e} de entrada e ${s} de saída`])),
  'acesso-haiku':'Todos os planos, inclusive o gratuito','acesso-sonnet':'Todos os planos, inclusive o gratuito','acesso-opus':'Planos pagos. Em empresas, quem administra define os modelos liberados','acesso-fable':'Max, Ultra e assentos premium: até metade do limite semanal. Pro e assentos padrão: créditos à parte',
  'play-conta':'US$ 25','apple-conta':'US$ 99','play-teste':'12 pessoas por 14 dias seguidos','gh-actions':'US$ 12','duet-paises':'153','anpd-prazo':'3 dias úteis'},
grupos:[
{id:'planos-pessoa',t:'Planos para uma pessoa',visto:'24/12/2026',usa:['conheca','modelos','lugares'],procura:['plano gratuito','planos? pagos?','Pro, Max','no Pro\\b'],
  cab:['Plano','Preço por mês','O que acrescenta'],
  lin:[
    ['Free','Grátis','Conversa, busca na web, arquivos, memória, skills, conectores e artifacts. Haiku e Sonnet. Até cinco projetos'],
    ['Pro','US$ 20, ou US$ 17 no plano anual','Mais uso, Opus, projetos sem limite de cinco, Pesquisa, tarefas agendadas, Claude Code, Duet, Chrome, Office e Google Workspace. Fable com créditos à parte'],
    ['Max','US$ 100','Cinco vezes o uso do Pro. Fable incluído, até metade do limite semanal. Crédito de US$ 100 por mês para usar na API'],
    ['Ultra','US$ 200','Dez vezes o uso semanal do Pro e, com a conta verificada, sem o limite de cinco horas. Fable incluído, até metade do limite semanal. Crédito de US$ 200 por mês para usar na API']],
  nota:'Preços em dólar, sem impostos. O valor em reais aparece na hora de assinar.',
  fonte:[['Planos e preços do Claude','https://claude.com/pricing']]},
{id:'planos-empresa',t:'Planos para equipes e empresas',visto:'24/12/2026',usa:['organizacao','lugares','seguranca-empresa'],procura:['Team','Enterprise'],
  cab:['Plano','Preço por pessoa, por mês','O que acrescenta'],
  lin:[
    ['Team, assento padrão','US$ 25, ou US$ 20 no plano anual','De 2 a 150 pessoas. Tudo do Claude, com mais uso que o Pro, cobrança central, login único (SSO), projetos compartilhados e Claude Tag no Slack'],
    ['Team, assento premium','US$ 125, ou US$ 100 no plano anual','Cinco vezes o uso do assento padrão. Fable incluído, até metade do limite semanal'],
    ['Enterprise','US$ 20, mais o uso cobrado como na API','Contrato anual, a partir de 20 assentos. Papéis e permissões finas, registro de auditoria, entrada e saída automática de pessoas (SCIM) e prazo próprio de guarda dos dados']],
  nota:'Preços em dólar, sem impostos. No Team e no Enterprise, o padrão é não treinar modelos com as suas conversas. No Team, cada assento soma crédito mensal para a API: US$ 20 no padrão e US$ 100 no premium, até US$ 500 por mês.',
  fonte:[['Planos e preços do Claude','https://claude.com/pricing'],['Papéis no Team e no Enterprise','https://support.claude.com/en/articles/9267276-roles-and-permissions']]},
{id:'recursos',t:'O que cada plano inclui',visto:'24/12/2026',usa:['conheca','lugares','projetos','artifacts','code','office-excel','office-outlook','github-claude'],procura:['todos os planos','qualquer plano','plano pago','planos pagos'],
  cab:['Recurso','Onde existe'],
  lin:[
    ['Memória, skills, conectores, voz e artifacts','Todos os planos, inclusive o gratuito'],
    ['Modo incógnito','Todos os planos'],
    ['Projetos','Gratuito: até cinco. Pagos: sem esse limite'],
    ['Pesquisa, tarefas agendadas e Claude Code','Planos pagos'],
    ['Claude in Chrome','Planos pagos, no Google Chrome de computador'],
    ['Claude no Excel, Word, PowerPoint e Outlook','Planos pagos. Funciona no navegador, no Windows e no Mac, com Microsoft 365. Não funciona no Office 2016 e 2019 nem no celular'],
    ['Claude no Google Workspace','Planos pagos, em teste (beta)'],
    ['Conector do Microsoft 365 e do GitHub','Todos os planos. Na empresa, a TI pode precisar liberar'],
    ['Claude Tag, no Slack','Team e Enterprise'],
    ['Login único (SSO)','Team e Enterprise'],
    ['Registro de auditoria, papéis finos, SCIM e prazo próprio de guarda','Enterprise']],
  fonte:[['Comparação de recursos por plano','https://claude.com/pricing'],['Claude no Microsoft 365','https://claude.com/docs/office-agents/overview'],['Claude no Google Workspace','https://support.claude.com/en/articles/16951679-use-claude-in-google-docs-sheets-and-slides']]},
{id:'modelos',t:'Modelos e preços da API',visto:'24/12/2026',usa:['modelos','api'],procura:['Opus \\d','Fable \\d','Sonnet \\d','Haiku \\d','milhão de tokens','crédito por mês'],
  cab:['Modelo','Perfil','Entrada, por milhão de tokens','Saída, por milhão de tokens'],
  lin:[
    ['{haiku}','O mais rápido, para volume',...api.haiku],
    ['{sonnet}','Rápido e equilibrado',...api.sonnet],
    ['{opus}','Ponto de partida para trabalho',...api.opus],
    ['{fable}','O mais capaz',...api.fable]],
  nota:'No {haiku}, pedidos com mais de 100 mil tokens custam US$ 0,50 de entrada e US$ 2,50 de saída. Em lote (batch), a API cobra metade. A API é uma conta à parte do aplicativo. Max, Ultra e Team ganham um crédito por mês para ela, que precisa ser ativado nas configurações de cobrança.',
  fonte:[['Preços da API','https://claude.com/pricing#api'],['Visão geral dos modelos','https://platform.claude.com/docs/en/models/overview'],['Fable no seu plano','https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan'],['Crédito mensal para a API','https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans']]},
{id:'esforco',t:'Os cinco níveis de esforço',visto:'25/12/2026',usa:['modelos','code','api'],procura:['esforço (?:baixo|médio|alto|muito alto|máximo)','cinco níveis','/effort'],
  cab:['No aplicativo','Na API e no Claude Code','O que muda','Quando usar'],
  lin:[
    ['Baixo','low','O mais rápido e econômico. Pensa pouco e confere pouco','Pergunta curta, ajuste de texto, item simples em grande volume'],
    ['Médio','medium','Equilíbrio entre qualidade e gasto','O trabalho do dia a dia. É o ponto de partida do Haiku, do Sonnet e do Opus'],
    ['Alto','high','Usa quanto a tarefa precisar: pensa mais, abre mais arquivos, confere','Raciocínio difícil, código difícil, erro que custa caro. É o ponto de partida do Fable'],
    ['Muito alto','xhigh','Feito para trabalho longo, de muitas etapas','Programação e tarefas de agente com mais de 30 minutos'],
    ['Máximo','max','A maior capacidade do modelo, com mais espera e mais gasto','O mais difícil, quando acertar vale mais que o tempo']],
  nota:'No menu do aplicativo, o nível recomendado para cada modelo aparece marcado como “Padrão”. No Claude Code, todos os modelos atuais começam no Médio, inclusive o Fable. Nos quatro modelos atuais, o pensamento fica sempre ligado no aplicativo: quem regula é o esforço. O mesmo nome não quer dizer a mesma quantidade de trabalho em modelos diferentes. Em empresas, quem administra pode desligar modelos e níveis.',
  fonte:[['Qual modelo usar, na central de ajuda, em português','https://support.claude.com/pt/articles/8664678-which-claude-model-should-i-use'],['Esforço, na documentação da API','https://platform.claude.com/docs/en/build-with-claude/effort'],['Modelo e esforço no Claude Code','https://code.claude.com/docs/en/model-config']]},
{id:'modelos-anteriores',t:'Modelos anteriores que ainda funcionam',visto:'25/12/2026',usa:['modelos','api'],procura:['modelos? anterior(?:es)?'],
  cab:['Família','Versões anteriores','Esforço que aceitam'],
  lin:[
    ['Haiku','4.5','Não tem ajuste de esforço. Lê até 200 mil tokens, contra 1 milhão dos atuais'],
    ['Sonnet','5.5, 5 e 4.6','Os cinco níveis. O 4.6 não tem o Muito alto'],
    ['Opus','5.5, 5, 4.8, 4.7, 4.6 e 4.5','Os cinco níveis. O 4.6 não tem o Muito alto, e o 4.5 vai só até o Alto'],
    ['Fable','5.1 e 5','Os cinco níveis'],
    ['Mythos','5.2, 5.1 e 5','Só para organizações verificadas pela Anthropic. O 5.2 tem as mesmas capacidades do {fable}']],
  nota:'No aplicativo, parte deles fica em “Mais modelos”. Vale usar um anterior quando um trabalho já foi testado nele e a troca ainda não foi medida. Para tarefa nova, comece pelos atuais.',
  fonte:[['Visão geral dos modelos','https://platform.claude.com/docs/en/models/overview'],['Qual modelo usar, na central de ajuda, em português','https://support.claude.com/pt/articles/8664678-which-claude-model-should-i-use'],['Esforço, na documentação da API','https://platform.claude.com/docs/en/build-with-claude/effort']]},
{id:'memoria',t:'Memória e instruções: onde cada coisa fica',visto:'25/12/2026',usa:['projetos'],procura:['Seu Claude','memória da conta','memória geral'],
  cab:['O quê','Onde fica','Onde vale'],
  lin:[
    ['Instruções suas','Configurações, Seu Claude, campo “Instruções”. No menu antigo: Conta, “Instruções para Claude”','Em todas as conversas'],
    ['Memória da conta','Peça na conversa: “lembre disto”. Para ler, corrigir ou apagar: Configurações, Seu Claude, “Memória do Claude”, Abrir','Nas suas conversas e também dentro dos projetos'],
    ['Memória do projeto','É salva no projeto enquanto você trabalha nele. Para separar: na página do projeto, em Memória, desligue “Usar memória da conta”','No projeto. Com a memória ligada, ele também pode citar fora dali. Um projeto não usa a memória de outro'],
    ['Instruções do projeto','Na página do projeto, botão “Definir instruções do projeto”','Só nas conversas daquele projeto'],
    ['Conversa sem memória','Botão +, desligue a memória antes da primeira mensagem. Ou abra no modo incógnito','Só naquela conversa']],
  nota:'No Team e no Enterprise, quem administra decide se a memória fica disponível.',
  fonte:[['Memória e busca nas conversas, na central de ajuda, em português','https://support.claude.com/pt/articles/11817273'],['Personalização: instruções, projetos e habilidades','https://support.claude.com/pt/articles/10185728'],['Criar e gerenciar projetos','https://support.claude.com/pt/articles/9519177']]},
{id:'skills',t:'Skills: o que o arquivo precisa ter e onde enviar',visto:'25/12/2026',usa:['skills'],procura:['SKILL\\.md','upload de uma habilidade','64 letras'],
  cab:['Assunto','Como está hoje'],
  lin:[
    ['Nome no menu','Em português, o aplicativo chama skill de “habilidade”'],
    ['Planos','Todos, inclusive o gratuito'],
    ['Antes de tudo','Em Configurações, Recursos, ligue “Execução de código e criação de arquivos”. No menu novo, o nome é “Criar e editar arquivos”'],
    ['Nome da skill','Até 64 letras: minúsculas sem acento, números e hífens. Não pode ter “claude” nem “anthropic”'],
    ['Descrição','Até 1.024 letras, em terceira pessoa. Diz o que a skill faz e quando usar'],
    ['Arquivo para enviar','Um .zip com uma pasta dentro. A pasta tem o mesmo nome da skill e guarda o SKILL.md'],
    ['Onde enviar','Na barra lateral, abra Plugins, Adicionar e “Fazer upload do plugin”. No menu antigo: Personalizar, Habilidades, botão + e “Fazer upload de uma habilidade”'],
    ['Na equipe','No Team e no Enterprise dá para compartilhar, depois que quem administra liberar. Quem recebe só lê']],
  fonte:[['Usar skills, na central de ajuda, em português','https://support.claude.com/pt/articles/12512180-use-skills-in-claude'],['Criar uma skill','https://support.claude.com/pt/articles/12512198-creating-custom-skills'],['Regras do arquivo, na documentação','https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices']]},
{id:'duet',t:'Claude Duet',visto:'24/12/2026',usa:['duet','duet-dia','duet-seguranca'],procura:['153 países','150 países','claude\\.ai/duet','limite semanal'],
  cab:['Assunto','Como está hoje'],
  lin:[
    ['Planos','Pro, Max, Ultra e Team, sem custo à parte. No Enterprise, a empresa pede acesso. O gratuito não tem'],
    ['Países','{duet-paises}, contando o Brasil. Vale o país de cobrança do plano. Portugal e o resto da Europa ainda esperam'],
    ['Aparelhos','iPhone, Android e Mac com chip da Apple. No Windows, pelo navegador, em claude.ai/duet'],
    ['Limite de uso','O mesmo do plano. Resumo da manhã e verificações contam no limite semanal, e não no de cinco horas'],
    ['Compras','Com a carteira Link, nos planos Pro, Max e Ultra. O Brasil está na lista']],
  fonte:[['Guia oficial do Claude Duet','https://support.claude.com/en/articles/17631495-get-started-with-claude-duet'],['Claude Duet para Mac','https://support.claude.com/en/articles/18942477-install-and-use-claude-duet-for-mac']]},
{id:'dados',t:'Quanto tempo os seus dados ficam guardados',visto:'24/12/2026',usa:['fluencia','boas-praticas','seguranca-diaria','seguranca-empresa'],procura:['30 dias','5 anos','cinco anos','28 dias','180 dias'],
  cab:['O quê','Prazo'],
  lin:[
    ['Conversa que você apaga','Some do histórico na hora e dos sistemas em até 30 dias'],
    ['Conversas usadas para treinar modelos, se você permitir (planos pessoais)','Até 5 anos'],
    ['Conversa no modo incógnito','30 dias. Não vai para o histórico, para a memória nem para o treinamento'],
    ['Sessão aberta em um aparelho','28 dias desde o último uso'],
    ['Registro de auditoria (Enterprise)','Até 180 dias. Mostra quem fez o quê, sem o texto das conversas']],
  nota:'A escolha sobre treinamento fica em Configurações, Privacidade. No Team, no Enterprise e na API, o padrão é não treinar.',
  fonte:[['Política de privacidade','https://www.anthropic.com/legal/privacy'],['Treinamento e prazo de guarda','https://www.anthropic.com/news/updates-to-our-consumer-terms'],['Chats incógnito','https://support.claude.com/en/articles/12260368-use-incognito-chats'],['Quanto dura uma sessão','https://support.claude.com/en/articles/10310342-how-do-i-log-out-of-all-active-sessions'],['Registro de auditoria','https://support.claude.com/en/articles/9970975-access-audit-logs']]},
{id:'github',t:'GitHub, no plano gratuito',visto:'24/12/2026',usa:['github','github-recursos','github-claude','publicar-seguro'],procura:['plano Free','US\\$ 12','500 MB','60 horas'],
  cab:['Recurso','Repositório público','Repositório privado'],
  lin:[
    ['Actions, o robô','Grátis','{gh-actions} de uso por mês'],
    ['Pages, o site','Sim, até 1 GB','Só nos planos pagos'],
    ['Regras de proteção e CODEOWNERS','Sim','Só nos planos pagos'],
    ['Issues e Projects','Sim','Sim'],
    ['Codespaces','60 horas por mês na máquina de 2 núcleos','A mesma cota'],
    ['Packages','Grátis, em pacote público','500 MB guardados e 1 GB baixado por mês']],
  nota:'O Pages não pode hospedar loja nem serviço pago, e não serve para senha ou dado de cartão. O site publicado é público mesmo quando o repositório é privado, a não ser em alguns planos de empresa.',
  fonte:[['Planos do GitHub','https://docs.github.com/get-started/learning-about-github/githubs-plans'],['Uso incluído em cada plano','https://docs.github.com/billing/reference/product-usage-included'],['Limites do Pages','https://docs.github.com/pages/getting-started-with-github-pages/github-pages-limits']]},
{id:'cloudflare',t:'Cloudflare: site com entrada de verdade',visto:'24/12/2026',usa:['publicar-seguro'],procura:['Cloudflare'],
  cab:['Assunto','Limite'],
  lin:[
    ['Pages, plano gratuito','20 mil arquivos por site, 25 MB por arquivo e 500 publicações por mês. Aceita repositório privado'],
    ['Access, código por e-mail','O código vale 10 minutos e só serve uma vez. Quem não está na lista não recebe nada']],
  nota:'O número de pessoas que o Access atende de graça aparece na página de planos da Cloudflare. Confira antes de convidar uma turma grande.',
  fonte:[['Limites do Cloudflare Pages','https://developers.cloudflare.com/pages/platform/limits/'],['Código por e-mail (one-time PIN)','https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/'],['Planos do Zero Trust','https://www.cloudflare.com/plans/zero-trust-services/']]},
{id:'lojas',t:'Lojas de aplicativos',visto:'24/12/2026',usa:['apps'],procura:['12 pessoas','doze pessoas','14 dias','catorze dias','Google Play'],
  cab:['Exigência','Google Play','App Store'],
  lin:[
    ['Conta de quem publica','{play-conta}, uma vez','{apple-conta} por ano'],
    ['Teste antes de publicar','Conta pessoal nova: {play-teste}','TestFlight, opcional'],
    ['Excluir a conta do usuário','No aplicativo e na web','Dentro do aplicativo']],
  fonte:[['Começar no Play Console','https://support.google.com/googleplay/android-developer/answer/6112435'],['Teste fechado no Google Play','https://support.google.com/googleplay/android-developer/answer/14151465'],['Programa de desenvolvedores da Apple','https://developer.apple.com/programs/']]},
{id:'google',t:'Google Apps Script',visto:'24/12/2026',usa:['google'],procura:['6 minutos','seis minutos','1\\.500','100 por dia','Apps Script'],
  cab:['Limite','Conta gratuita','Google Workspace'],
  lin:[
    ['Tempo de cada execução','6 minutos','6 minutos'],
    ['Destinatários de e-mail por dia','100','1.500']],
  fonte:[['Cotas do Apps Script','https://developers.google.com/apps-script/guides/services/quotas']]},
{id:'anpd',t:'Vazamento de dados pessoais: prazos no Brasil',visto:'24/12/2026',usa:['seguranca-empresa'],procura:['três dias úteis','3 dias úteis','ANPD'],
  cab:['O que fazer','Prazo'],
  lin:[
    ['Comunicar a ANPD e as pessoas afetadas, quando houver risco ou dano relevante','{anpd-prazo} desde que a empresa soube que o incidente atingiu dados pessoais'],
    ['Completar as informações enviadas à ANPD','20 dias úteis'],
    ['Guardar o registro do incidente, mesmo sem comunicação','No mínimo 5 anos']],
  nota:'Empresas de pequeno porte podem ter prazo em dobro. Confirme com o encarregado de dados ou com um advogado: esta tabela não é orientação jurídica.',
  fonte:[['Resolução CD/ANPD nº 15, de 2024','https://www.legisweb.com.br/legislacao/?id=458235'],['LGPD, Lei 13.709 de 2018','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm']]}
]};
// {padrao-haiku}, {padrao-opus}...: o nível de esforço em que cada modelo começa
FATOS.motores.forEach(m=>FATOS.fichas['padrao-'+m.k]=FATOS.niveis[m.padrao][0]);
// data mais antiga entre os grupos: é ela que aparece no rodapé
const dia=s=>{const[d,m,a]=s.split('/').map(Number);return Date.UTC(a,m-1,d)};
FATOS.dia=dia;FATOS.visto=FATOS.grupos.map(g=>g.visto).sort((a,b)=>dia(a)-dia(b))[0];
FATOS.idade=(s,hoje=Date.now())=>Math.floor((hoje-dia(s))/864e5);
raiz.FATOS=FATOS;if(typeof module==='object')module.exports=FATOS;
})(typeof window==='object'?window:globalThis);
