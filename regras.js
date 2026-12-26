// REGRAS DE MODELO E ESFORÇO: a régua da aula "Modelos e esforço", em um lugar só.
// As tabelas da aula, a tabela de bolso da biblioteca e a ferramenta da bancada leem daqui. Mudou a regra? As três mudam juntas.
// Os modelos e os níveis vêm de fatos.js. O conferir.js cobra que todo modelo e todo nível apareçam em pelo menos uma tarefa.
// Só há contas e textos neste arquivo: nada de tela. Funciona na página e no Node ("node kit/regras.teste.js" roda os testes).
(raiz=>{
const FATOS=raiz.FATOS||(typeof require==='function'?require('./fatos.js'):null);
const MOT=FATOS.motores,NIV=FATOS.niveis,nm=k=>MOT.find(m=>m.k===k),im=k=>MOT.findIndex(m=>m.k===k);

// ---------- texto da pessoa: minúsculas, sem acento e sem pontuação
const limpa=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d)[.](?=\d{3}\b)/g,'$1').replace(/[^a-z0-9$%\s]/g,' ').replace(/\s+/g,' ').trim();
// (sem olhar para trás na busca, "(?<": o Safari de iPhones antigos não entende e a página inteira para)
// "script^6|tirar .. nota*^3": * completa a palavra, .. aceita até quatro palavras no meio, ^ é o peso (sem ^, vale 2)
const FAZ=new Map(),padrao=p=>{if(!FAZ.has(p))FAZ.set(p,p.split('|').map(x=>{const[a,b]=x.split('^');
  return{r:new RegExp('(?:^|[^a-z0-9])('+a.trim().replace(/[$%]/g,'\\$&').replace(/ \.\. /g,'(?: [a-z0-9]+){0,4} ').replace(/\*/g,'[a-z0-9]*')+')(?![a-z0-9])'),p:+(b||2)}}));return FAZ.get(p)};
const acha=(t,p)=>{let n=0,q=[];for(const{r,p:v}of padrao(p)){const m=r.exec(t);if(m){n+=v;q.push(m[1])}}return{n,q}};
const tem=(t,p)=>acha(t,p).q[0]||'';

// ---------- as perguntas da régua. O valor de cada resposta é a posição na lista
const PERG={
caminho:{t:'O caminho está claro?',op:['Sim, sei explicar passo a passo','Em parte: há escolhas no meio','Não: ele precisa descobrir'],c:['claro','claro em parte','para descobrir']},
tamanho:{t:'Que tamanho tem?',op:['Uma resposta','Até uma hora de trabalho','Muitas horas ou dias'],c:['uma resposta','até uma hora','horas ou dias']},
erro:{t:'E se ele errar?',op:['Corrijo na hora','Dá retrabalho','Dá prejuízo ou afeta alguém'],c:['corrijo na hora','dá retrabalho','custa caro']},
volume:{t:'Quantas vezes a mesma coisa?',op:['Uma, ou poucas','Dezenas','Centenas ou milhares'],c:['uma vez','dezenas','centenas ou mais']},
prioridade:{t:'O que pesa mais agora?',op:['Rapidez','Equilíbrio','Capricho'],v:[-1,0,1],c:['rapidez','equilíbrio','capricho']}};
const ORD=['caminho','tamanho','erro','volume'];
const PLANOS=[['','Prefiro não dizer'],['gratuito','Gratuito'],['pro','Pro'],['max','Max ou Ultra'],['equipe','Team ou Enterprise'],['api','API']];

const AREAS={dia:'Dia a dia',textos:'Textos e mensagens',estudo:'Estudo e pesquisa',trabalho:'Documentos e números',sistemas:'Sistemas e programação',longo:'Decisões e projetos longos'};
const NAT=['mecânica: a mesma regra, item por item','bem delimitada: começo e fim claros','de trabalho: juntar informações e montar uma entrega','aberta: muitas decisões que dependem umas das outras'];

// ---------- tipos de tarefa
// b: natureza (posição em NAT). r: respostas mais comuns [caminho, tamanho, erro, volume]. ef: ajuste de esforço próprio do tipo, com o motivo
// lote: 1 quando "300 disto" quer dizer 300 vezes a mesma tarefa. pal: palavras que revelam o tipo
// ex: exemplo. pq: por que esse modelo. fo: entrega. pr: pronto quando. se: [o que vai, o que fica]. am: amostra. me: o que medir. as: quem assina
const TIPOS=[
{id:'pergunta',n:'Tirar uma dúvida rápida',ar:'dia',b:0,r:[0,0,0,0],
 pal:'o que e^3|o que sao^3|o que significa^5|significado d*^4|significa^2|qual e a^2|qual e o^2|quais sao^2|quantos^3|quantas^3|quanto e^3|quanto custa^3|que horas^4|quando foi^4|quem foi^4|quem e^3|onde fica^4|duvida rapida^7|pergunta rapida^7|tirar uma duvida^5|tirar duvida*^4|como se escreve^6|como se diz^4|sinonimo*^4|converter^2|que dia^3|em que ano^4|capital d*^3',
 ex:'Quantos gramas tem uma xícara de farinha?',pq:'Resposta curta e fácil de conferir. Aqui, velocidade vale mais.',
 fo:'uma resposta em até três frases',pr:'a resposta cabe em três frases e diz de onde veio, se for um fato',
 se:['só a pergunta, com o contexto em uma frase','nada, neste caso'],am:'Não precisa: a resposta já é pequena.',
 me:'Se for número, prazo ou lei, abra a fonte.',as:'Vai repassar a resposta? Confira antes: quem repassa responde.'},
{id:'classificar',n:'Classificar muitos itens',ar:'trabalho',b:0,r:[0,0,0,2],lote:1,
 pal:'classific*^6|categoriz*^6|categoria*^2|separar .. em^3|separar .. por^3|separar em^3|separar por^3|triagem^5|etiquet*^4|rotul*^4|positiv*^3|negativ*^3|sentimento*^4|agrupar^4|elogio*^2',
 ex:'Classificar 8 mil avaliações de clientes em positiva, neutra ou negativa',pq:'A regra é a mesma para todos os itens. Em volume, velocidade e custo mandam.',
 fo:'uma tabela com o item, a categoria e uma coluna “dúvida” para o que não couber em nenhuma',pr:'todo item tem categoria ou está marcado como dúvida, e o total bate com a lista original',
 se:['os textos e a definição de cada categoria, com um exemplo de cada','nome, telefone e e-mail de quem escreveu'],am:'Peça 20 itens, confira um por um e acerte a definição das categorias. Só então rode o resto.',
 me:'O total que entrou é igual ao que saiu? Sorteie 30 itens e classifique à mão.',as:'Se a categoria decide algo sobre uma pessoa, alguém olha antes.'},
{id:'extrair',n:'Tirar dados de documentos e fotos',ar:'trabalho',b:0,r:[0,0,1,2],lote:1,
 pal:'extra*^6|tirar^2|nota fiscal^4|notas fiscais^4|recibo*^2|cupom fiscal^4|cupons fiscais^4|boleto*^2|fatura*^2|lancar^2|digitar^4|transcrev*^4|copiar os dados^6|copiar dados^6|puxar os dados^6|passar .. para a planilha^5|passar .. para uma planilha^5|campos^2|ler .. notas^4|converter .. pdf^6|pdf em word^8|pdf para word^8|pdf em planilha^9|pdf para excel^9|texto de uma foto^9|texto da foto^9|texto de uma imagem^9|pdfs^5|quais falam de^6|procurar .. documentos^5|encontrar .. documentos^5',
 ex:'Tirar data, valor e fornecedor de 400 notas fiscais',pq:'Copiar campos é mecânico, mas valor errado dá retrabalho. Por isso, um nível acima do Baixo.',
 fo:'uma planilha com uma linha por documento, o nome do arquivo na primeira coluna e em branco o que não deu para ler',pr:'há uma linha por documento, e os ilegíveis estão em uma lista à parte',
 se:['cópias dos arquivos e a lista exata de campos','os originais e os dados de pessoas que não entram na planilha'],am:'Comece por 10 documentos, com os piores no meio: foto torta, letra fraca.',
 me:'Some os valores e compare com um total que você já conhece. Abra cinco documentos e confira linha a linha.',as:'A planilha vai para outra pessoa? Diga que foi lida com IA e qual parte você conferiu.'},
{id:'padronizar',n:'Arrumar e padronizar uma lista',ar:'trabalho',b:0,r:[0,0,0,1],lote:1,
 pal:'padroniz*^7|formatar^4|limpar .. lista^6|limpar .. planilha^6|limpar .. cadastro^6|limpeza^2|corrigir os nomes^6|no mesmo formato^6|duplicad*^5|repetidos^3|organizar a lista^5|arrumar a lista^6|arrumar .. cadastro^6|ordenar^4|ordem alfabetica^6|cadastro^2|maiuscul*^4|unificar^4',
 ex:'Padronizar os nomes de 80 produtos do cadastro',pq:'É aplicar a mesma regra, item por item.',
 fo:'uma tabela com o texto original ao lado do padronizado',pr:'nenhum item sumiu, e a coluna do original continua lá',
 se:['a lista e a regra escrita, com três exemplos de antes e depois','a planilha original: trabalhe em uma cópia'],am:'Faça 10 itens, ajuste a regra e rode o resto.',
 me:'Conte as linhas antes e depois. Procure itens diferentes que viraram iguais.',as:'Só troque o cadastro de verdade depois de olhar a lista inteira.'},
{id:'atendimento',n:'Responder a muitas perguntas parecidas',ar:'textos',b:1,r:[0,0,1,2],lote:1,
 pal:'atendimento^3|atender^3|atendente^4|chatbot^8|robo de^5|robo que^4|bot de^6|bot para^6|responder .. clientes^4|duvidas de clientes^5|duvidas dos clientes^5|perguntas de clientes^5|perguntas dos clientes^5|perguntas frequentes^6|faq^6|sac^4|suporte^2|responder automaticamente^7|resposta* automatica*^7|responder .. avaliacoes^7|avaliacoes do google^6',
 ex:'Responder a 300 dúvidas de clientes por dia sobre prazo e troca',pq:'Respostas curtas, em volume e com um texto de base. Quem espera do outro lado quer rapidez.',
 fo:'respostas de até 60 palavras, só com o que está na política da loja',pr:'toda resposta se apoia em uma regra escrita, e o que não está nela vai para uma pessoa',
 se:['a política escrita e 10 respostas boas de exemplo','dados do cliente que a resposta não usa'],am:'Rode 20 perguntas antigas, que já têm resposta, e compare.',
 me:'Quantas das 20 você mandaria sem mudar? E quantas prometeram algo que a política não diz?',as:'Avise que quem responde é uma IA e deixe um caminho até uma pessoa.'},
{id:'mensagem',n:'Escrever ou responder uma mensagem',ar:'textos',b:1,r:[0,0,0,0],lote:1,
 pal:'e mail*^4|email*^4|mensagem^4|mensagens^3|whatsapp^3|zap^3|carta^3|convite^4|responder^2|resposta para^3|bilhete^5|recado^5|aviso^3|comunicado^3|agradec*^4|cobrar^3|cobranca^2|remarc*^4|desculpa*^4|desculpar^4|parabens^4|parabeniz*^5|escrever para^2|avisar^4|feedback^4|reclamacao para^7|reclamacao contra^7|reclamar^5|texto para convite^9|convite de^6',
 ex:'Escrever um e-mail remarcando a reunião de quinta',pq:'Texto curto, com começo e fim. Você lê e corrige em um minuto.',
 fo:'um texto de até 120 palavras, pronto para colar',pr:'quem recebe sabe o que fazer e até quando',
 se:['o que aconteceu, para quem é e o tom','a conversa inteira, com dados de outras pessoas que não ajudam'],am:'Não precisa: é uma mensagem só. Na dúvida sobre o tom, peça duas versões.',
 me:'Confira nome, data e tudo que soa como promessa.',as:'Leia em voz alta. Se não parece você, mude.'},
{id:'revisar',n:'Corrigir e melhorar um texto seu',ar:'textos',b:1,r:[0,0,0,0],lote:1,
 pal:'revis*^3|corrig*^3|corrija^3|correcao^3|gramatica^5|ortografia^5|ortografic*^5|erros de portugues^6|portugues^2|melhor* .. texto^5|melhor* .. redacao^5|reescrev*^4|mais claro^4|mais formal^4|mais curto^3|virgula*^4|pontuacao^5|concordancia^5|redacao^3|meu texto^4|este texto^3|esse texto^3|do texto^2|um texto^1|adaptar^5|transformar .. texto^7|simplificar^6|em topicos^5',
 ex:'Corrigir a gramática deste texto sem mudar o meu jeito de escrever',pq:'O texto já existe. Ele só aponta e ajusta.',
 fo:'o texto corrigido e, embaixo, a lista do que mudou e por quê',pr:'cada mudança tem um motivo, e o sentido continua o mesmo',
 se:['o texto e para quem ele vai','trechos confidenciais que não precisam de correção'],am:'Texto longo? Mande uma página, veja se o tom ficou e siga.',
 me:'Compare com o original: mudou algum número, nome ou promessa?',as:'As ideias são suas. Aceite só as mudanças com que concorda.'},
{id:'traduzir',n:'Traduzir um texto',ar:'textos',b:1,r:[0,0,1,0],lote:1,
 pal:'traduz*^8|traduca*^8|traducoes^8|verter para^6|para o ingles^5|para ingles^5|em ingles^3|para o espanhol^5|para espanhol^5|em espanhol^3|do ingles^4|para o portugues^4|para portugues^4|idioma*^2',
 ex:'Traduzir a descrição de um produto para o espanhol',pq:'O Sonnet cuida do sentido e do tom, e não só das palavras.',
 fo:'a tradução ao lado do original, com uma nota onde houver mais de um sentido',pr:'números, nomes e medidas são os mesmos nos dois textos',
 se:['o texto, o país de quem lê e os termos que não mudam','trechos confidenciais'],am:'Traduza o primeiro parágrafo, acerte os termos e siga.',
 me:'Peça a tradução de volta para o português e compare os pontos delicados.',as:'Contrato, laudo e documento oficial pedem tradução feita por profissional.'},
{id:'ideias',n:'Ter ideias: nomes, temas, títulos',ar:'textos',b:1,r:[1,0,0,0],
 pal:'ideia*^5|nomes para^6|nome para^6|nome de^2|nomes de^2|sugest*^4|sugir*^3|sugere^3|brainstorm*^7|slogan^5|titulos^4|titulo para^5|temas^4|tema para^4|presente para^5|presentear^5|inspirac*^3|tempestade de ideias^8|playlist^6',
 ex:'Dez ideias de nome para uma cafeteria de bairro',pq:'Quantidade e variedade primeiro. Quem escolhe é você.',
 fo:'uma lista de 10, de estilos diferentes, cada uma com o motivo em uma linha',pr:'há pelo menos três caminhos bem diferentes entre si',
 se:['o que já foi descartado e por quê','planos que ainda são segredo'],am:'Peça 5, diga qual chegou mais perto e peça mais 10 nessa direção.',
 me:'Pesquise se o nome já existe antes de se apegar.',as:'A escolha é sua, e o registro da marca também.'},
{id:'criar',n:'Escrever post, anúncio, roteiro ou história',ar:'textos',b:1,r:[1,0,0,0],lote:1,
 pal:'post^5|posts^5|postagem^5|postagens^5|legenda*^5|anuncio*^5|instagram^4|tiktok^4|linkedin^3|facebook^4|propaganda^5|publicidade^4|roteiro^2|roteiro .. video*^7|historia^3|historinha^5|conto^4|poema^6|poesia^6|letra de musica^7|musica^2|redes sociais^5|newsletter^4|blog^4|descricao de produto*^4|descricoes de produto*^5|discurso^5|cronica^5|crie um texto^4|escrev* um texto^4|texto para^2|texto sobre^3|piada*^6|personagem*^5|conteudo para^6|conteudos para^6|canal do youtube^5|votos de^7|descrever .. produto*^11|legendar^6',
 ex:'Escrever três posts de lançamento para a loja de plantas',pq:'Criar conteúdo é terreno do Sonnet. Quem dá o tom é o seu exemplo, e não o modelo.',
 fo:'três versões com aberturas diferentes, no tamanho que eu disser',pr:'parece escrito por você e termina com uma ação clara',
 se:['dois textos seus de que você gosta e quem vai ler','números e promessas que ainda não foram aprovados'],am:'Peça um, ajuste o tom e só então peça os outros.',
 me:'Corte o que soa genérico. Confira preço, prazo e promessa.',as:'Publicou, é a sua marca falando.'},
{id:'explicar',n:'Aprender um assunto',ar:'estudo',b:1,r:[0,1,0,0],
 pal:'expli*^5|aprender^5|estudar^5|estudo^2|ensin*^5|entender^3|entenda^3|prova de^3|para a prova^5|concurso^4|enem^5|vestibular^5|exercicio*^4|simulado^5|materia de^3|conceito*^4|como funciona*^5|diferenca entre^3|flashcard*^6|licao de casa^6|dever de casa^6|dicas^5|dor de^5|sintoma*^6|remedio*^5|doenca*^5|exame de^5|interpretar^7|interpretacao de texto^9|analis* .. livro^9|analis* .. poema^9|proteger^6|golpe*^5',
 ex:'Explicar juros compostos com exemplos e me fazer perguntas no fim',pq:'Explicar e perguntar pede clareza e ritmo de conversa.',
 fo:'uma explicação por partes, com um exemplo do dia a dia e uma pergunta para mim ao fim de cada uma',pr:'você consegue explicar de volta com as suas palavras',
 se:['o que você já sabe e para que precisa','a prova que vale nota: estude com ele, não entregue por ele'],am:'Peça só a primeira parte e veja se o nível está certo.',
 me:'Fórmula, data e citação: confira no livro ou no material da aula.',as:'Quem faz a prova é você. Refaça um exercício sem ajuda.'},
{id:'aula',n:'Preparar aula, prova ou atividade',ar:'estudo',b:1,r:[1,1,1,0],
 pal:'plano de aula^12|questoes^7|multipla escolha^8|prova para^6|prova sobre^6|atividade para^7|atividades para^7|atividade sobre^6|exercicios para^7|gabarito^6|aula sobre^7|aula de^4|planejamento anual^10|sequencia didatica^10|plano de ensino^10|material didatico^9|meus alunos^8|para os alunos^5|parecer pedagogico^9|fotossintese^2',
 ex:'Preparar uma aula de 50 minutos sobre fotossíntese, com atividade e gabarito',pq:'O assunto é conhecido, e quem ensina confere depressa. O padrão resolve.',
 fo:'um roteiro com objetivo, tempo de cada parte, atividade e gabarito comentado',pr:'outra pessoa conseguiria dar esta aula só com o roteiro',
 se:['a série, o tempo, o que a turma já viu e o material que existe','nome, nota e laudo de estudantes'],am:'Peça a abertura e uma questão. Acerte o nível e peça o resto.',
 me:'Resolva as questões sem olhar o gabarito. Confira datas e conceitos no livro.',as:'Quem conhece a turma é você. Corte o que não serve para ela.'},
{id:'treinar',n:'Ensaiar uma conversa difícil',ar:'dia',b:1,r:[1,1,0,0],
 pal:'treinar^4|ensaiar^8|ensaio^3|simul* .. entrevista^8|entrevista^4|entrevistador*^6|simul* .. conversa^8|simule^3|finja^5|faca de conta^5|conversa dificil^8|conversa com^3|pedir aumento^8|aumento de salario^6|negociar^3|praticar^4|conversacao^6|dar feedback^5|perguntas da banca^9|simular perguntas^8|simular^3|negociacao^6|ensaiar .. apresentacao^14|demitir^6',
 ex:'Treinar uma entrevista de emprego, com perguntas difíceis e avaliação no fim',pq:'É vai e volta, como conversa. Resposta rápida ajuda.',
 fo:'uma pergunta por vez, esperando a minha resposta, e três observações no fim',pr:'você respondeu às cinco perguntas mais difíceis sem travar',
 se:['a situação, o que você quer conseguir e onde você trava','o nome da outra pessoa, se a conversa for delicada'],am:'Faça uma rodada de duas perguntas e ajuste a dureza.',
 me:'Ele não conhece a outra pessoa: trate as reações como treino, e não como previsão.',as:'Na conversa de verdade, as palavras são suas.'},
{id:'planejar',n:'Planejar viagem, reunião, festa ou semana',ar:'dia',b:1,r:[1,1,0,0],
 pal:'viagem^5|viajar^5|roteiro de viagem^8|roteiro .. dias^7|ferias^3|cardapio*^5|dieta^5|lista de compras^6|compras da semana^6|minha rotina^5|rotina^2|planejar .. semana^7|organizar .. semana^6|minha semana^5|festa^5|casamento^4|aniversario^3|cha de bebe^5|mudanca de casa^6|plano de estudo*^10|receita*^4|orcamento familiar^5|orcamento domestico^5|ficha de treino^6|treino de^4|itinerario^6|passeio*^5|churrasco^5|planejar^3|bolo^5|cozinhar^5|jantar^5|almoco^4|cronograma de estudo*^10|agendar^5|agendar .. reuniao^7|prepar* .. reuniao^8|pauta^7',
 ex:'Montar um roteiro de quatro dias em Salvador com duas crianças',pq:'Várias escolhas pequenas, todas fáceis de mudar.',
 fo:'uma tabela por dia, com horário, lugar, custo estimado e um plano para imprevistos',pr:'cabe no tempo e no dinheiro que você disse',
 se:['datas, orçamento, gostos e limites','documentos e número de cartão'],am:'Peça só o primeiro dia e ajuste o ritmo.',
 me:'Horário, preço e endereço mudam: confirme no site de cada lugar.',as:'Quem reserva e paga é você.'},
{id:'arquivos',n:'Organizar arquivos e pastas',ar:'dia',b:1,r:[0,1,1,1],
 pal:'organizar .. arquivos^8|organizar .. pasta*^8|pasta^4|pastas^4|downloads^6|arquivos^3|renomear .. arquivos^6|renomear .. fotos^6|prestacao de contas^7|organizar .. documentos^6|organizar .. fotos^6|separar .. arquivos^6|limpar o computador^6|caixa de entrada^4|google drive^3|meus arquivos^5|separar .. fotos^8|separar .. pastas^8|em pastas^6|backup^5|fazer backup^7|migrar .. e mails^10|transferir .. arquivos^7',
 ex:'Organizar os recibos da pasta Downloads e montar a prestação de contas',pq:'São vários passos simples, com ferramentas. O Sonnet conduz bem.',
 fo:'uma pasta nova, com cópias organizadas, e uma planilha com o que foi feito',pr:'nenhum original sumiu, e o número de arquivos bate',
 se:['uma pasta só para isso, com cópias','a pasta de documentos inteira'],am:'Aponte para 10 arquivos, veja o resultado e libere o resto.',
 me:'Conte os arquivos antes e depois. Abra três.',as:'Apagar é com você. Ele propõe, você confirma.'},
{id:'resumir',n:'Resumir reunião, texto ou vídeo',ar:'trabalho',b:1,r:[0,0,1,0],lote:1,
 pal:'resum*^7|ata^5|atas^5|reuniao^2|transcricao^4|pontos principais^6|ideias principais^6|principais pontos^6|sintetiz*^5|sintese^5|em poucas palavras^4|gravacao^3|podcast^3|fichamento^8',
 ex:'Resumir a ata de uma reunião de uma hora, com decisões e responsáveis',pq:'Curto e fácil de conferir. O padrão resolve.',
 fo:'as decisões, as tarefas com responsável e prazo, e as dúvidas em aberto',pr:'toda decisão tem o trecho de onde saiu, e nenhuma tarefa ficou sem responsável',
 se:['a transcrição ou as anotações','falas pessoais e dados que não viram decisão'],am:'Não precisa: é um resumo só. Se for toda semana, teste em uma reunião de que você lembra bem.',
 me:'Confira nomes e datas. Depois pergunte: “o que você deixou de fora?”',as:'Mande para quem estava lá confirmar antes de virar registro.'},
{id:'imagem',n:'Ler um gráfico, uma foto ou um print',ar:'trabalho',b:1,r:[0,0,1,0],lote:1,
 pal:'esta ilustracao^7|essa ilustracao^7|ilustracao mostra^7|grafico^5|graficos^4|este grafico^3|deste grafico^3|esta foto^3|esta imagem^3|foto^4|fotos^2|imagem^4|imagens^3|print^5|prints^4|captura de tela^6|screenshot^6|planta baixa^6|diagrama^4|o que mostra^4|mostra^1|o que aparece^4|letra de mao^4|manuscrit*^4|quadro branco^5|escanead*^3|interpretar .. grafico^10',
 ex:'Explicar o que este gráfico de vendas mostra',pq:'Entender imagem é um ponto forte do Sonnet. Muitas páginas densas já pedem o Opus.',
 fo:'o que dá para ver, o que é interpretação e o que não dá para saber',pr:'cada conclusão aponta para um ponto da imagem',
 se:['a imagem nítida, inteira, e o que você quer saber','rostos, placas e documentos de outras pessoas: corte antes'],am:'Não precisa: é uma imagem só.',
 me:'Escolha dois números e confira na imagem.',as:'Se virar número em um relatório, confirme com quem fez o gráfico.'},
{id:'formula',n:'Fazer uma fórmula ou uma conta',ar:'trabalho',b:1,r:[0,0,1,0],
 pal:'formula^7|formulas^7|procv^8|procx^8|somase*^8|tabela dinamica^6|excel^2|celula^4|celulas^4|regra de tres^6|calcular^4|calcule^4|calculo^4|calculos^3|porcentagem^4|percentual^3|juros^2|somar^4|some^3|media de^3|conta de^2',
 ex:'Fazer uma fórmula que some as vendas de cada loja por mês',pq:'Problema pequeno e bem definido. Dá para testar na hora.',
 fo:'a fórmula pronta, com a explicação de cada parte em uma linha',pr:'o resultado bate com uma conta feita à mão',
 se:['os nomes das colunas e três linhas de exemplo','os dados reais: linhas inventadas bastam'],am:'Teste em três linhas antes de copiar para a planilha toda.',
 me:'Refaça um caso na calculadora, de preferência o mais estranho.',as:'Deixe uma nota ao lado da célula dizendo o que ela faz.'},
{id:'analisar',n:'Analisar dados com uma pergunta definida',ar:'trabalho',b:1,r:[1,1,1,0],
 pal:'analis*^4|analis* .. planilha^6|analis* .. dados^6|tendencia*^4|indicador*^4|kpi*^5|vendas^2|faturamento^2|queda^3|cairam^4|caiu^4|cresceu^3|cresceram^3|dados^2|dados de^2|estatistic*^5|correlac*^5|previsao^4|projecao^3|pesquisa de satisfacao^9|respostas do formulario^5|mais vendid*^5|desempenho^3|numeros d*^3|balanco patrimonial^7|balanco^4|demanda^3|prever^5|perdendo dinheiro^8|criar grafico*^9|criar um grafico^9|fazer um grafico^9|gerar grafico*^9',
 ex:'Mostrar quais produtos caíram de venda neste semestre',pq:'Com a pergunta definida, o Sonnet dá conta. Se for preciso descobrir a causa, suba para o Opus.',
 fo:'a resposta em duas frases, a tabela que prova e o que os dados não permitem dizer',pr:'cada afirmação aponta para uma linha ou uma soma da planilha',
 se:['a planilha limpa e o que significa cada coluna','nome e CPF de clientes: troque por código'],am:'Peça primeiro a análise de um mês.',
 me:'Refaça duas somas. Desconfie de “porque”: duas coisas juntas não provam a causa.',as:'Leve os números e diga o que ainda é hipótese.'},
{id:'conciliar',n:'Comparar duas listas e achar diferenças',ar:'trabalho',b:1,r:[0,1,2,0],
 pal:'concili*^9|extrato*^5|bater o caixa^7|bat* com^5|comparar duas^5|comparar as duas^5|duas listas^7|duas planilhas^7|diferencas entre^4|fechar o caixa^7|fechamento^4|fechar o mes^6|contas a pagar^3|contas a receber^3|divergenc*^5|cruzar^4|cruzamento^4|inventario^4|contagem^3',
 ex:'Comparar o extrato do banco com o contas a pagar e listar as diferenças',pq:'A regra é clara, e por isso cabe no Sonnet. Mas dinheiro pede conferência: um nível a mais.',
 fo:'três listas: o que bate, o que só está de um lado e o que tem valor diferente',pr:'a soma das três listas fecha com o total de cada lado',
 se:['as duas listas, só com data, valor e descrição','número de conta, CPF e senha do banco'],am:'Comece por uma semana de um mês que você já fechou.',
 me:'Some os dois lados por conta própria. A diferença precisa estar explicada por inteiro.',as:'Quem fecha o mês assina. Guarde a lista de diferenças junto.'},
{id:'regra',n:'Fazer conta com regra de lei ou de imposto',ar:'trabalho',b:2,r:[0,1,2,0],
 pal:'imposto de renda^9|declaracao do imposto^9|declaracao anual^8|irpf^9|rescisao^9|aposentadoria^7|folha de pagamento^9|decimo terceiro^8|horas extras^7|fgts^8|inss^8|impostos^6|imposto^5|tribut*^5|simples nacional^9|mei^5|icms^8|iss^6|encargos^6|pensao^5',
 ex:'Calcular a rescisão de quem pediu demissão, com férias e décimo terceiro',pq:'A conta é curta. O que pesa é achar a regra certa, e errar custa caro.',
 fo:'a conta passo a passo, com a regra usada em cada linha e o link oficial',pr:'cada valor mostra a regra e a data dela, e o total bate com uma simulação oficial',
 se:['datas, valores e a situação, sem dizer de quem é','nome, CPF e o holerite inteiro'],am:'Comece por um caso antigo, de que você já sabe o resultado.',
 me:'Abra a regra no site oficial e refaça a conta na calculadora.',as:'Quem responde pelo cálculo é o contador ou o RH. Leve o passo a passo para essa pessoa conferir.'},
{id:'documento',n:'Escrever documento, proposta, relatório ou manual',ar:'trabalho',b:2,r:[0,1,1,0],
 pal:'documento^4|documentacao^4|relatorio*^5|proposta^5|proposta comercial^7|manual^6|manuais^6|procedimento*^5|politica interna^6|apostila^6|livro^4|e book^6|ebook^6|tcc^8|monografia^8|dissertacao^8|tese^5|artigo^4|projeto de pesquisa^6|curriculo^4|meu curriculo^6|carta de apresentacao^10|memorando^5|oficio^5|guia^4|cartilha^6|treinamento^3|descricao de vaga^6|escopo^4|briefing^5|especificacao^5|regulamento^4|parecer^5|termo de referencia^7|passo a passo^3|biografia^7|romance^7|politica de troca*^8|politica de^4|questionario^6|pesquisa de clima^10|pesquisa com clientes^9|trabalho da faculdade^8|trabalho da escola^7|trabalho escolar^7|curso online^8|criar um curso^8|recurso de multa^9|recurso administrativo^9|catalogo^4|montar um catalogo^7|fazer um catalogo^7',
 ex:'Escrever a proposta comercial para a reforma de um escritório',pq:'Juntar informações, decidir a ordem e entregar algo que outra pessoa vai usar: é onde o Opus rende.',
 fo:'um documento com título, resumo de três linhas no começo e as seções que eu listar',pr:'quem não participou entende e sabe qual é o próximo passo',
 se:['anotações, números e um documento antigo de que você gosta','margem, salário e o que a outra parte não pode ver'],am:'Peça a estrutura, aprove e só então peça a primeira seção.',
 me:'Confira todo número, nome, data e promessa. Depois procure o que faltou.',as:'É o seu nome na capa. Leia inteiro antes de mandar.'},
{id:'apresentacao',n:'Montar uma apresentação',ar:'trabalho',b:2,r:[0,1,1,0],
 pal:'apresentac*^6|slide*^8|powerpoint^7|power point^7|pitch^6|deck^6|palestra^5|google slides^8',
 ex:'Montar 8 slides para mostrar o resultado do trimestre à diretoria',pq:'O difícil é escolher o que fica de fora.',
 fo:'um slide por ideia, com a conclusão no título e notas para quem fala',pr:'dá para entender só lendo os títulos, em ordem',
 se:['os números já fechados e o que a sala precisa decidir','resultados que ainda não podem circular'],am:'Peça os títulos primeiro. Depois, dois slides prontos.',
 me:'Cada número do slide bate com a planilha de origem?',as:'Ensaie uma vez em voz alta: quem apresenta responde às perguntas.'},
{id:'planilha',n:'Montar uma planilha de controle',ar:'trabalho',b:2,r:[0,1,1,0],
 pal:'planilha*^4|excel^2|controle de^5|controle financeiro^7|controlar^5|fluxo de caixa^7|orcamento^3|google planilhas^5|google sheets^5|estoque^3|contas da casa^6|financas^5|financas pessoais^3|meus gastos^6|gastos^4|escala de^5|folha de ponto^6|precific*^5|formacao de preco*^6|abas^2|dre^5|comissao^5|comissoes^5|organizar o estoque^6',
 ex:'Criar uma planilha de fluxo de caixa com entradas, saídas e saldo por semana',pq:'Abas, fórmulas e regras precisam combinar entre si.',
 fo:'abas separadas para dados, cálculo e resumo, com fórmulas visíveis e uma aba que explica o uso',pr:'mudar um valor na aba de dados muda o resumo, e o teste feito à mão dá o mesmo número',
 se:['as categorias que você usa e um mês de exemplo','saldo e contas reais enquanto a planilha é teste'],am:'Peça para uma semana, teste e só depois estenda para o ano.',
 me:'Digite três lançamentos que você sabe de cor e veja se o saldo bate.',as:'Combine quem atualiza, quando, e quem pode mexer nas fórmulas.'},
{id:'opcoes',n:'Comparar opções e recomendar uma',ar:'trabalho',b:2,r:[0,1,1,0],
 pal:'comparar^4|compare^4|comparacao^4|comparativo^5|escolher^5|escolha^2|qual .. melhor^4|qual devo^5|devo comprar^6|vale a pena^6|propostas^5|fornecedor*^3|orcamentos^6|decidir entre^8|pros e contras^8|vantagens e desvantagens^8|qual contratar^6|qual comprar^6|recomend*^4|candidatos^4|curriculos^4|decidir^3|contratar um*^5|mudar de carreira^9|carreira^3|mudar de emprego^9|mudar de pais^9|mudanca para outro pais^10|morar fora^9|morar no exterior^9|mudar de cidade^7|carteira de investimento*^10|onde investir^9|melhor investimento^9',
 ex:'Comparar três propostas de fornecedor e recomendar uma',pq:'Ler várias fontes, pesar critérios e defender uma escolha.',
 fo:'uma tabela com os mesmos critérios para todas e a recomendação em três frases',pr:'cada célula diz a página de onde saiu, e os critérios são os seus',
 se:['as propostas inteiras e o peso de cada critério','a sua preferência: ela puxa a resposta para o seu lado'],am:'Compare duas primeiro e acerte os critérios.',
 me:'Confira preço, prazo e multa na proposta original.',as:'A escolha é sua. Guarde a tabela com o motivo.'},
{id:'plano',n:'Montar um plano de ação',ar:'trabalho',b:2,r:[1,1,1,0],
 pal:'plano de acao^8|plano de marketing^10|plano de vendas^9|estrategia de marketing^12|estrategia de conteudo^12|estrategia de vendas^12|estrategia de divulgacao^12|plano de negocio*^9|planejamento^5|plano^2|metas^4|okr*^7|calendario editorial^8|calendario de conteudo^8|aumentar as vendas^7|vender mais^7|como aumentar^4|melhorar o atendimento^5|cronograma^5|campanha^4|implantar^3|implementar^3|melhorar .. processo*^8|reduzir custos^8|reduzir .. custos^8|cortar custos^8|mapear .. processos^9|indicadores para^4|abrir uma empresa^8|abrir um negocio^8|abrir meu negocio^8|montar uma empresa^8|montar um negocio^8|abrir uma loja^8',
 ex:'Montar um plano de três meses para vender mais na loja de plantas',pq:'Há escolhas em aberto, mas com objetivo e prazo definidos.',
 fo:'as metas e as ações por semana, com responsável, custo e como medir cada uma',pr:'cada ação tem dono, data e um número que diz se funcionou',
 se:['os números de hoje, o orçamento e o que já foi tentado','margem e salário de pessoas com nome'],am:'Peça só o primeiro mês.',
 me:'A soma das ações cabe no dinheiro e nas horas da equipe?',as:'Quem vai executar precisa concordar antes de o plano valer.'},
{id:'contrato',n:'Ler contrato, edital ou norma',ar:'trabalho',b:2,r:[0,1,2,0],lote:1,
 pal:'contrato*^7|edital^7|editais^7|clausula*^7|licitac*^6|termos de uso^7|politica de privacidade^6|estatuto^6|norma*^4|lei^3|legislacao^5|juridic*^5|multa*^2|aditivo^6|apolice^7|processo trabalhista^6|processo judicial^6|peticao^6|locacao^5|aluguel^3|minuta^6|cumpre^4|lgpd^6|conformidade^5',
 ex:'Revisar um contrato de 60 páginas com anexos, sem ser da área jurídica',pq:'Um detalhe perdido custa caro, e você não consegue conferir tudo sem ajuda. Vale pagar por mais autoconferência.',
 fo:'uma tabela com prazo, valor, multa e reajuste, e o número da cláusula em cada linha',pr:'cada ponto cita a cláusula, e a lista de anexos lidos está completa',
 se:['o contrato inteiro, com anexos, e a sua maior preocupação','nomes, CPF e valores que não mudam a análise'],am:'Comece por uma pergunta só, como “qual é a multa?”, e confira na página.',
 me:'Abra as cláusulas citadas. Pergunte quais anexos ele leu.',as:'Quem assina é você. Antes, fale com um advogado.'},
{id:'pesquisar',n:'Pesquisar com fontes',ar:'estudo',b:2,r:[1,1,1,0],
 pal:'pesquis*^5|com fontes^6|fontes^3|buscar^3|busca^2|busque^3|na internet^4|na web^4|levantamento^4|levantar^2|concorrent*^4|comparar precos^6|noticias^7|artigos cientificos^6|bibliografi*^4|referencias^3|quais os melhores^4|quais as melhores^4',
 ex:'Pesquisar cinco sistemas de gestão para clínicas, com prós, contras e fontes',pq:'Ele precisa escolher fontes, cruzar o que dizem e notar contradição.',
 fo:'uma tabela comparativa, com link e data em cada afirmação, e o que não foi encontrado',pr:'toda linha tem uma fonte que abre, e as divergências aparecem',
 se:['o que você já sabe e o que vai decidir com isto','o nome da sua empresa, se a compra for sigilosa'],am:'Peça a comparação de duas opções antes das cinco.',
 me:'Abra três fontes. O link existe, é confiável e diz mesmo aquilo?',as:'Cite as fontes que você abriu, e não as que ele listou.'},
{id:'investigar',n:'Fazer uma pesquisa profunda, até o relatório',ar:'estudo',b:3,r:[1,2,1,0],
 pal:'pesquisa profunda^12|pesquisa aprofundada^12|pesquisa completa^9|aprofundad*^5|estudo de mercado^10|pesquisa de mercado^8|mapear o mercado^10|mapear^5|mapeamento^5|revisao de literatura^10|revisao bibliografica^10|estado da arte^8|panorama^7|muitas fontes^9|dezenas de fontes^9|investigar^5|estudo completo^8|analise de mercado^9',
 ex:'Mapear o mercado de energia solar residencial, com tendências e riscos, e entregar o relatório pronto',pq:'Muitas etapas seguidas, do levantamento ao texto final, sem perder o fio.',
 fo:'um relatório com resumo de uma página, seções com fontes e um anexo com o que ficou sem resposta',pr:'cada conclusão se apoia em mais de uma fonte, e os pontos fracos estão escritos',
 se:['a pergunta que decide tudo, o recorte de tempo e lugar e o que já existe','documentos internos que não precisam entrar'],am:'Peça o sumário e as primeiras cinco fontes. Se o rumo estiver certo, siga.',
 me:'Abra as fontes das três conclusões mais importantes. Procure a data de cada número.',as:'Quem apresenta o relatório precisa saber defender cada conclusão.'},
{id:'codigo',n:'Fazer um programa pequeno ou uma automação',ar:'sistemas',b:1,r:[0,1,1,0],
 pal:'script*^8|macro*^6|automac*^5|automatiz*^6|python^6|javascript^5|sql^6|consulta no banco^6|apps script^8|vba^8|funcao em^6|programa que^8|programinha^8|codigo^3|codigo que^7|regex^8|expressao regular^8|integracao^5|integrar^5|webhook^7|power automate^8|raspar^5|extensao do chrome^7|enviar automaticamente^5|testes para^6|escrever testes^8|criar uma api^9|api de^5|instalar^4|consulta lenta^8|otimizar .. consulta^10|agente que^7|agente de ia^6|criar um agente^7|montar um agente^8|relatorios automaticos^9|automaticos^3|automaticamente^2',
 ex:'Fazer um script que renomeia as fotos pela data',pq:'Código com alvo claro e tamanho pequeno.',
 fo:'o código, como rodar em uma linha e um teste com dados inventados',pr:'roda em uma cópia da pasta e faz só o combinado',
 se:['o que entra, o que sai e dois exemplos','senhas e chaves: nunca no código nem na conversa'],am:'Rode em uma pasta de teste com cinco arquivos.',
 me:'Teste os casos estranhos: arquivo sem data, nome repetido, pasta vazia.',as:'Só rode nos arquivos de verdade com cópia de segurança.'},
{id:'pagina',n:'Fazer uma página, um painel ou um design',ar:'sistemas',b:1,r:[1,1,0,0],
 pal:'pagina^3|pagina web^7|pagina para^5|landing page^9|site^3|artifact*^6|painel^5|dashboard^6|formulario^4|quiz^6|jogo^5|joguinho^7|calculadora^6|simulador^6|logo^6|logotipo^8|banner^7|cartaz^7|folder^6|flyer^8|panfleto^7|design^5|layout^5|convite digital^7|cartao de visita^8|cardapio digital^8|infografico^8|widget^6|prototipo^6|linha do tempo^5|html^6|criar um site^7|fazer um site^7|gerar imagem^8|gerar imagens^8|fazer uma imagem^9|criar uma imagem^9|criar imagens^9|uma arte para^8|arte para^6|desenhar^5|organograma^8|fluxograma^8|mapa mental^8',
 ex:'Criar uma página para a turma marcar quem leva o quê no piquenique',pq:'Uma tela só, com uma regra ou duas. Dá para testar em um minuto.',
 fo:'uma página que funciona no celular, com letras grandes e uma ação principal',pr:'outra pessoa abre, entende e usa sem explicação',
 se:['quem usa, onde abre e a regra principal','dados reais: quem abre a página pode ler tudo que está nela'],am:'Peça a versão mais simples e ajuste uma coisa por vez.',
 me:'Teste no celular, com a pressa de quem vai usar.',as:'Antes de mandar o link, abra em uma janela anônima e veja o que os outros veem.'},
{id:'consertar',n:'Consertar um erro em código que já existe',ar:'sistemas',b:1,r:[1,1,1,0],ef:[1,'conserto precisa de teste, para não quebrar o que já funciona'],
 pal:'bug*^9|erro no^4|erro na^4|nao funciona^6|nao esta funcionando^6|parou de funcionar^7|quebrou^5|quebrado^4|travando^5|trava^4|travou^5|consertar^6|conserte^6|corrig* .. codigo^8|corrig* .. erro no^6|corrig* .. sistema^8|corrig* .. site^7|corrig* .. aplicativo^8|corrig* .. script^8|debug*^8|depurar^8|mensagem de erro^7|falha ao^6|nao carrega^6|nao abre^4|da erro^7|deu erro^7|dando erro^7|carrinho^3|revis* .. codigo^8|pull request^6|intermitente*^5|lentidao^4|mostra r$ 0^4',
 ex:'Consertar o carrinho que mostra R$ 0,00 quando o cliente usa o cupom',pq:'A causa costuma estar perto. Se o erro aparece e some, o caminho deixa de ser claro, e a tarefa sobe para o Opus.',
 fo:'a causa em duas frases, a menor mudança possível e um teste que falhava e agora passa',pr:'o teste novo passa, e os antigos continuam passando',
 se:['os passos para repetir o erro e a mensagem completa','dados reais de clientes que apareçam no erro'],am:'Peça a causa antes do conserto. Se fizer sentido, ele muda o código.',
 me:'Repita, você mesmo, os passos que davam erro.',as:'Quem aprova a mudança responde por ela.'},
{id:'sistema',n:'Criar um sistema, um site completo ou um aplicativo',ar:'sistemas',b:2,r:[1,2,1,0],
 pal:'sistema^4|sistema de^6|aplicativo^7|app^6|app de^7|aplicacao^4|plataforma^5|loja virtual^9|e commerce^9|ecommerce^9|site completo^9|software^5|saas^8|criar um sistema^8|desenvolver^4|banco de dados^3|login^2|agendamento^5|android^6|ios^4|crm^6|erp^5|marketplace^7|backend^6|mvp^6|programa para^5',
 ex:'Criar um sistema de agendamento para uma clínica, com login e lembretes',pq:'Muitas partes que precisam funcionar juntas, com mais de meia hora de trabalho seguido.',
 fo:'primeiro um plano em partes; depois, uma parte funcionando por vez',pr:'cada parte passa em um teste que você mesmo faz, no celular e no computador',
 se:['quem usa, as telas e as regras','dados reais: use pessoas e números inventados até a versão final'],am:'Peça a menor versão que já ajuda: uma tela, uma regra.',
 me:'Use com a pressa de um cliente. Depois, tente quebrar.',as:'Antes de abrir para outras pessoas, alguém revisa acesso, senhas e cópia de segurança.'},
{id:'refatorar',n:'Mudar um sistema grande que já funciona',ar:'sistemas',b:2,r:[1,2,2,0],
 pal:'refator*^10|refactor*^10|atualizar .. versao^6|atualizar .. biblioteca*^9|biblioteca^3|framework^4|codigo legado^10|legado^6|reescrever .. sistema^10|reescrever .. codigo^9|modernizar^7|base de codigo^9|codebase^9|monolito^10|microsservic*^9|trocar .. banco de dados^8|repositorio inteiro^8|testes automatizados^6|typescript^4|migrar .. codigo^8|migrar .. projeto^6',
 ex:'Atualizar uma biblioteca antiga usada em 200 arquivos do projeto',pq:'Muitos arquivos, muitas etapas e um sistema que não pode parar.',
 fo:'um plano em etapas pequenas, cada uma com teste, e a lista do que ainda falta',pr:'os testes passam a cada etapa, e dá para voltar atrás',
 se:['o repositório, as regras do projeto e o que não pode mudar','chaves, senhas e o banco de dados de verdade'],am:'Faça a mudança em um arquivo, revise e use como modelo para os outros.',
 me:'Leia as diferenças, e não só o resumo. Rode os testes por conta própria.',as:'Junte à versão principal em partes, com revisão de outra pessoa.'},
{id:'seguranca',n:'Procurar falhas de segurança no seu sistema',ar:'sistemas',b:2,r:[2,1,2,0],p:1,
 pal:'falha* de seguranca^14|vulnerabilidade*^14|seguranca d* .. sistema^10|seguranca d* .. site^10|seguranca d* .. aplicativo^10|seguranca d* .. codigo^10|seguranca d* .. servidor^10|auditoria de codigo^10|pentest^12|teste de invasao^12|brecha*^8|sql injection^12|xss^12|revis* .. seguranca^12|expost*^4',
 ex:'Revisar o login e o pagamento do nosso sistema em busca de falhas de segurança',pq:'Ninguém sabe onde está o problema, e deixar passar custa muito. É quando o Máximo se paga.',
 fo:'uma lista por gravidade, com o arquivo, como a falha acontece e como corrigir',pr:'cada falha tem prova, e as partes não verificadas estão escritas',
 se:['o código do seu próprio sistema, com autorização','senhas, chaves e dados reais de clientes'],am:'Comece por uma parte: o login.',
 me:'Peça que ele tente derrubar cada achado. O que sobrar, alguém da área confirma.',as:'Corrigir e avisar quem foi afetado é decisão de gente. Sistema com dados de pessoas pede revisão profissional.'},
{id:'estrategia',n:'Decidir algo grande, com muitas incertezas',ar:'longo',b:3,r:[2,1,2,0],
 pal:'estrateg*^7|longo prazo^6|proximos .. anos^8|proximos anos^7|expans*^5|expandir^5|abrir .. filial^7|decisao^3|cenarios^5|reestrutur*^8|fusao^8|vender a empresa^9|comprar uma empresa^9|sucessao^6|posicionamento^6|viabilidade^6|modelo de negocio^7|planejamento estrategico^12|investir^4|investimento*^4|fechar a loja^8|fecho a loja^8|vender a loja^8|decidir se^5',
 ex:'Definir a estratégia de fornecedores para os próximos cinco anos',pq:'Pergunta aberta, com escolhas que dependem umas das outras.',
 fo:'uma recomendação defendida, testada em três cenários, com o que faria você mudar de ideia',pr:'você consegue explicar a decisão e o que a derrubaria',
 se:['o objetivo, os limites e o que já foi tentado','o que é segredo e não muda a análise'],am:'Peça primeiro as perguntas que ele faria a você. Só isso já mostra se ele entendeu.',
 me:'Confira os números de partida e ataque a recomendação: o que ela não viu?',as:'Ele recomenda. Quem decide é quem vai arcar com o resultado.'},
{id:'projeto',n:'Tocar um projeto longo, sem caminho claro',ar:'longo',b:3,r:[2,2,1,0],
 pal:'projeto longo^10|projeto grande^9|projeto inteiro^8|projeto completo^7|projeto de^2|migr* .. sistema^10|migracao^6|trabalho de dias^10|semanas de trabalho^9|sem caminho^8|por onde comecar^7|transformacao digital^10|muitas etapas^8|varias etapas^6|conduzir^5|tocar .. projeto^8|de ponta a ponta^7|implantacao^6',
 ex:'Planejar e conduzir a migração de um sistema antigo, trabalho de dias',pq:'Horas de trabalho, muitas etapas e decisões encadeadas. É o território do Fable.',
 fo:'um plano em partes, uma linha de atualização a cada etapa e a lista de decisões tomadas',pr:'cada parte tem prova, e o plano diz o que falta',
 se:['a intenção, o que é sucesso, os limites e o histórico','acesso a mais do que o projeto precisa'],am:'Combine uma primeira etapa que caiba em uma tarde e avalie antes de soltar o resto.',
 me:'Pare em cada ponto combinado e confira. Erro no começo se espalha.',as:'Decisão sem volta passa por você, sempre.'},
{id:'dificil',n:'Descobrir a causa de um problema difícil',ar:'longo',b:3,r:[2,1,1,0],
 pal:'ninguem .. descobr*^12|ninguem consegue^9|ninguem sabe^9|tentamos de tudo^12|tentei de tudo^10|hipotese*^7|teorema^12|problema dificil^10|problema complexo^9|otimizacao^5|otimizar^4|modelo matematico^9|algoritmo^5|experimento*^5|causa raiz^9|descobrir por que^11|descobrir porque^11|descobrir a causa^9|descobrir o motivo^8|por que .. todo^3',
 ex:'Descobrir por que a previsão de demanda erra todo dezembro, com cinco anos de dados',pq:'É preciso criar hipóteses, testar uma a uma e largar as erradas sem se perder.',
 fo:'as hipóteses testadas, a prova de cada uma, a conclusão e o que ainda não se sabe',pr:'a explicação acerta um caso que ele ainda não tinha visto',
 se:['os dados, o que já foi tentado e por que não serviu','dados de pessoas: troque por código'],am:'Peça a lista de hipóteses, da mais provável à menos, antes de testar.',
 me:'Guarde um pedaço dos dados que ele não viu e teste a conclusão ali.',as:'Conclusão nova pede que alguém da área refaça o caminho.'}
];
const tipo=id=>TIPOS.find(t=>t.id===id);
const comum=t=>({caminho:t.r[0],tamanho:t.r[1],erro:t.r[2],volume:t.r[3],prioridade:t.p||0});

// ---------- a régua: pontos escolhem o modelo, cuidado escolhe o esforço
const FAIXAS=[[0,1],[2,4],[5,7],[8,99]]; // pontos de cada modelo, na ordem de FATOS.motores
const TETO=[2,3,3,3];                    // nível mais alto que a régua indica de saída. O Máximo só entra no Opus, com capricho
const entre=(x,a,b)=>Math.min(b,Math.max(a,x));
const decide=(t,r)=>{r={...comum(t),...r};
  const pts=[['Tipo de tarefa',NAT[t.b],t.b*2],['Caminho',PERG.caminho.c[r.caminho],r.caminho],['Tamanho',PERG.tamanho.c[r.tamanho],r.tamanho]];
  if(r.volume===2)pts.push(['Volume','cada item é pequeno, e o custo se repete',-2]);
  const soma=Math.max(0,pts.reduce((s,p)=>s+p[2],0)),i=FAIXAS.findIndex(([a,b])=>soma>=a&&soma<=b),m=MOT[i],e=[];
  if(m.k==='haiku'){if(r.erro===0)e.push([-1,'item simples, e um erro se corrige na hora']);if(r.erro===2)e.push([1,'um erro aqui custa caro'])}
  else if(m.k==='sonnet'){if(!r.tamanho&&!r.erro&&!r.caminho)e.push([-1,'tarefa curta, clara e fácil de corrigir']);if(r.erro===2)e.push([1,'um erro aqui custa caro']);if(r.tamanho===2)e.push([1,'são horas de trabalho seguido'])}
  else if(m.k==='opus'){if(r.erro===2)e.push([1,'um erro aqui custa caro']);if(r.caminho===2)e.push([1,'ele precisa descobrir o caminho']);if(r.tamanho===2)e.push([2,'são horas de trabalho, com muitas etapas'])}
  if(t.ef&&m.k!=='haiku'&&m.k!=='fable')e.push(t.ef);
  if(r.prioridade)e.push(r.prioridade>0?[1,'você pediu capricho']:[-1,'você pediu rapidez']);
  const bruto=m.padrao+e.reduce((s,x)=>s+x[0],0),teto=m.k==='opus'&&r.prioridade>0?4:TETO[i],n=entre(bruto,m.k==='fable'?1:0,teto);
  return{t,r,m:m.k,i,e:n,soma,pts,ajustes:e,cortou:bruto>teto}};

// frases prontas da resposta
const POR={haiku:'A regra é a mesma do primeiro ao último item. Um modelo leve acerta, responde na hora e sai barato.',
sonnet:'A tarefa tem começo e fim claros. O Sonnet resolve com rapidez, e você confere em poucos minutos.',
opus:'É trabalho completo: juntar informações, decidir a estrutura e entregar algo que outra pessoa vai usar.',
fable:'É longa, aberta ou as duas coisas: ele precisa achar o caminho e manter o rumo por muitas etapas.'};
const lista=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1];
const porEsforco=d=>{const m=nm(d.m),p=m.padrao,sobe=d.ajustes.filter(a=>a[0]>0).map(a=>a[1]),desce=d.ajustes.filter(a=>a[0]<0).map(a=>a[1]);
  if(d.e===p&&!d.ajustes.length)return`É o ponto de partida do ${m.nome}. Mude só depois de ver o resultado.`;
  if(d.e===p)return`É o ponto de partida do ${m.nome}. Pesou para mais: ${lista(sobe)||'nada'}. Pesou para menos: ${lista(desce)||'nada'}.`;
  const x=d.e>p?`Fica acima do padrão do ${m.nome}, que é o ${NIV[p][0]}, porque ${lista(sobe)}.`:`Fica abaixo do padrão do ${m.nome}, que é o ${NIV[p][0]}, porque ${lista(desce)}.`;
  return x+(d.m==='fable'&&d.e>p?' No Fable, ir além do Alto só compensa quando você testa os dois e vê diferença.':d.cortou&&d.m==='opus'?' O Máximo fica para depois: só se este nível não bastar.':'')};

// ---------- entender o texto. Devolve o tipo, os parecidos, as respostas que o texto já deu e as palavras que levaram a isso
const NUMS={duzent:200,trezent:300,quatrocent:400,quinhent:500,seiscent:600,setecent:700,oitocent:800,novecent:900,cem:100,cinquenta:50,quarenta:40,trinta:30,vinte:20,quinze:15,doze:12,dez:10};
const ITENS='avaliac|comentari|resposta|nota|recibo|foto|imagen|arquivo|documento|contrato|e mail|email|mensage|produto|iten|item|cliente|fornecedor|pedido|boleto|fatura|curriculo|registro|contato|nome|endereco|pergunta|duvida|chamado|ticket|ficha|laudo|formulario|descric|texto|artigo|frase|legenda|post|anuncio|lancamento|cupo|pdf|processo|prova|redac|questo|linha|cadastro|cartao|cartoe|aluno|video|audio|titulo|vaga|candidato|planilha|print|relatorio|ata|carta|convite|noticia|exercicio';
const RISCO='contrato*|juridic*|processo judicial|processo trabalhista|clausula*|edital|imposto*|tribut*|auditoria*|laudo*|exame*|diagnostic*|paciente*|remedio*|medicament*|sintoma*|dor de cabeca|dor no|dor na|febre|salario*|folha de pagamento|demiss*|demitir|pagamento*|pagar|conta bancaria|extrato*|producao|vazamento*|licitac*|credito|investi*|seguranca|banco de dados|prazo legal|multa*';
const AVISOS=[
['sintoma*|dor de cabeca|dor no|dor na|febre|remedio*|dose|dosagem|diagnostic*|tratamento*|exame*|gravidez|gravida|doenca*|medicament*|depress*|ansiedade|dieta|paciente*|laudo*','Saúde','Use para entender e preparar perguntas. Diagnóstico, dose e tratamento são com profissional de saúde.'],
['contrato*|juridic*|processo judicial|processo trabalhista|advogad*|divorcio|trabalhista|clausula*|edital|peticao','Direito','Ele explica e organiza. Antes de assinar, recorrer ou entrar com uma ação, fale com um advogado.'],
['imposto*|tribut*|irpf|imposto de renda|simples nacional|icms|iss|mei','Impostos','As regras mudam. Confirme no site oficial ou com um contador.'],
['investir|investimento*|acoes da bolsa|bolsa de valores|cripto*|bitcoin|tesouro direto|previdencia|aposentadoria','Dinheiro investido','Ele explica e compara, mas não conhece a sua vida inteira. Decida com calma e, se o valor for alto, com um profissional.'],
['candidat*|curriculos|demiss*|demitir|contratar uma pessoa|contratar alguem|credito|avaliar funcionari*|avaliacao de desempenho|desempenho da equipe|desempenho de *','Decisão sobre pessoas','A IA organiza as informações. Quem decide é gente, com o mesmo critério para todo mundo.'],
['tcc|monografia|dissertacao|tese|trabalho da faculdade|trabalho da escola|trabalho escolar|licao de casa|dever de casa','Trabalho que vale nota','Veja a regra da sua escola sobre IA e conte onde usou. O texto e as ideias precisam ser seus.'],
['criar uma imagem|criar imagem|criar imagens|gerar uma imagem|gerar imagem|gerar imagens|fazer uma imagem|criar uma foto|gerar uma foto|gerar fotos|criar fotos|uma ilustracao|ilustracoes|ilustrar|logo|logotipo|logomarca','Imagem','O Claude não gera foto nem ilustração como um gerador de imagens. Ele faz diagramas, gráficos e desenhos simples em SVG. Também escreve a descrição para você usar em um gerador.'],
['audio|audios|podcast*|gravacao|gravacoes|video|videos|transcrever','Áudio e vídeo','A lista de arquivos aceitos na conversa não tem áudio nem vídeo. Leve a transcrição em texto.']];
const INVADE='hackear|hackea*|invadir .. conta|invadir .. celular|invadir .. whatsapp|invadir .. instagram|invadir|descobrir .. senha|clonar .. whatsapp|espionar|espiar|rastrear .. celular|ler .. mensagens d* meu|ler .. mensagens d* minha|quebrar .. senha';
const numero=t=>{ // maior quantidade de itens iguais citada no texto
  let q=0,o='';const re=new RegExp('(\\d+)( mil| milhao| milhoes)?(?: (?:de|d[ao]s?|mais|nov[ao]s?|pequen[ao]s?|curt[ao]s?|outr[ao]s?))? ((?:'+ITENS+')[a-z]*)','g');let m;
  while((m=re.exec(t))){const n=+m[1]*(m[2]===' mil'?1e3:m[2]?1e6:1);if(n>q){q=n;o=m[0]}}
  for(const[k,re2]of[[1000,'milhares de|milhar de'],[1000,'mil (?='+ITENS+')'],[200,'centenas de|uma centena de'],[30,'dezenas de|uma dezena de|varios (?='+ITENS+')|varias (?='+ITENS+')']]){const x=new RegExp('(^|[^a-z0-9])((?:'+re2+') ?)').exec(t);if(x&&k>q&&!(k===1000&&/^mil/.test(x[2])&&/\d $/.test(t.slice(0,x.index+x[1].length)))){q=k;o=x[2].trim()}}
  for(const k in NUMS){const x=new RegExp('(?:^|[^a-z0-9])('+k+'[a-z]{0,2} (?:'+ITENS+')[a-z]*)').exec(t);if(x&&NUMS[k]>q){q=NUMS[k];o=x[1]}}
  return{q,o}};
const entende=texto=>{const t=limpa(texto),sinais=[],aj={};
  if(!t)return{tipo:null,parecidos:[],aj,sinais,avisos:[],vazio:1};
  const invade=tem(t,INVADE)&&!tem(t,'nosso sistema|meu sistema|meu site|nosso site|minha senha|teste de invasao|proteger|evitar|me proteger');
  const nota=TIPOS.map(x=>({x,...acha(t,x.pal)})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n||b.x.b-a.x.b);
  const x=nota[0]&&nota[0].n>=3?nota[0].x:null;
  if(!x)return{tipo:null,parecidos:nota.slice(0,3).map(y=>y.x.id),aj,sinais,avisos:avisosDe(t),invade:!!invade};
  const poe=(k,v,o,maior)=>{const base=comum(x)[k];if(v===undefined||v===base&&aj[k]===undefined)return;if(maior&&v<(aj[k]??base))return;aj[k]=v;sinais.push([k,o])};
  // volume: só para tarefas que se repetem item por item
  const{q,o}=numero(t);if(x.lote){if(q>=100)poe('volume',2,o);else if(q>=10)poe('volume',1,o);else if(q>0&&comum(x).volume>0)poe('volume',0,o)}
  // tamanho: páginas, capítulos, prazo e palavras de escala
  const pg=/(\d+) (?:pagina|folha)s?/.exec(t),cap=/(\d+) (?:capitulo|modulo|aula|tela)s?/.exec(t);
  if(pg)poe('tamanho',+pg[1]>=150?2:+pg[1]>=15?1:undefined,pg[0],1);if(cap&&+cap[1]>=4)poe('tamanho',2,cap[0],1);
  const g=tem(t,'sistema inteiro|projeto inteiro|livro|romance|biografia|curso online|tcc|monografia|dissertacao|tese|trabalho de dias|semanas de trabalho|curso completo|aplicativo completo|do zero ao fim|de ponta a ponta|varios dias|varias semanas');if(g&&(x.b>1||x.id==='criar'))poe('tamanho',2,g,1);
  const pq=tem(t,'rapidinho|curto|curta|bem simples|uma frase|um paragrafo|pequeno ajuste|so uma linha');if(pq&&aj.tamanho===undefined&&x.b<2)poe('tamanho',0,pq);
  const ri=tem(t,RISCO);if(ri)poe('erro',2,ri,1);else{const rm=x.b>0&&tem(t,'cliente*|chefe|diretoria|diretor*|conselho|publicar|imprensa|banca|investidor*');if(rm)poe('erro',1,rm,1);else{const rl=tem(t,'rascunho|brincadeira|so para mim|para uso pessoal|hobby');if(rl)poe('erro',0,rl)}}
  const nc=tem(t,'nao sei|sem caminho|ninguem sabe|ninguem .. descobr*|intermitente*|as vezes|de vez em quando|descobrir por que|descobrir porque|descobrir a causa|descobrir o motivo|causa desconhecida|por que sera');if(nc)poe('caminho',2,nc,1);
  const ur=tem(t,'urgente|urgencia|pressa|rapidinho|para agora|em 5 minutos|o mais rapido possivel'),ca=tem(t,'capricho|caprichad*|impecavel|perfeito|sem nenhum erro|nao pode errar|nao pode ter erro|minucios*|o melhor possivel|muito importante');
  if(ca)poe('prioridade',1,ca);else if(ur)poe('prioridade',-1,ur);
  return{tipo:x.id,certeza:nota[0].n,parecidos:nota.slice(1,4).filter(y=>y.n>=2).map(y=>y.x.id),aj,sinais:sinais.filter(s=>s[1]),avisos:avisosDe(t).filter(a=>!(a[0]==='Áudio e vídeo'&&/^(criar|ideias|aula|pagina|codigo|sistema|planejar)$/.test(x.id)||a[0]==='Imagem'&&x.id==='imagem')),invade:!!invade}};
const avisosDe=t=>AVISOS.filter(a=>tem(t,a[0])).map(a=>[a[1],a[2]]);

// ---------- "não ficou bom": o sintoma diz se muda o pedido, o esforço ou o modelo
// [id, o que aconteceu, por quê, o que muda, o que fazer (texto da tabela da aula)]
const SINT=[
['parou','Parou no meio, pulou um anexo ou entregou raso','Faltou trabalho, e não capacidade.','esforço','Suba o esforço um nível e diga o que ficou de fora.'],
['conferiu','Errou conta, data ou nome sem conferir','Faltou revisão do próprio trabalho.','esforço','Suba o esforço um nível e peça de onde saiu cada número.'],
['entendeu','Entendeu outra coisa','O problema está no pedido. Outro modelo leria o mesmo texto.','pedido','Reescreva o pedido em uma conversa nova. Modelo e esforço ficam como estão.'],
['material','Inventou, ou não tinha a informação','Ele não sabe o que não recebeu. Nenhum modelo adivinha o seu arquivo.','material','Entregue o arquivo ou ligue a busca na web. Modelo e esforço ficam como estão.'],
['errou','Leu tudo, tentou de verdade e errou o raciocínio','Aí falta capacidade. É hora de subir de modelo.','modelo','Suba um modelo e volte o esforço ao padrão dele.'],
['demorou','Ficou bom, mas demorou ou gastou demais','Sobrou trabalho. Dá para economizar sem perder qualidade.','esforço','Desça o esforço um nível e compare em uma tarefa parecida.'],
['exagerou','Fez mais do que eu pedi','Esforço alto diz a ele que o assunto é complicado. Falta dizer onde parar.','pedido','Diga onde parar. Se o esforço está acima do padrão, desça um nível.']];
const UTIL=[2,3,4,4]; // até onde vale subir o esforço antes de trocar de modelo
const proximo=(k,e,s)=>{const i=im(k),m=MOT[i],q=SINT.find(x=>x[0]===s),R=(mk,ne,faz,frase)=>({m:mk,e:ne,causa:q[2],alvo:q[3],faz,frase});
  const sobe=frase=>e<UTIL[i]?R(k,e+1,`Fique no ${m.nome} e suba o esforço para ${NIV[e+1][0]}.`,frase):i<3?R(MOT[i+1].k,MOT[i+1].padrao,`O esforço já está alto para este modelo. Passe para o ${MOT[i+1].nome}, no ${NIV[MOT[i+1].padrao][0]}.`,frase):R(k,e,'Já é o topo, em modelo e em esforço. Divida a tarefa e peça uma parte por vez.','Divida esta tarefa em partes que eu consiga conferir. Mostre o plano e faça só a primeira.');
  if(s==='parou')return sobe('Continue de onde parou. Antes, liste o que ficou de fora, com o nome de cada arquivo ou item. Só termine quando a lista estiver vazia.');
  if(s==='conferiu')return sobe('Refaça a conferência: para cada número, nome e data, diga de onde saiu. Corrija o que não bater e mostre o que mudou.');
  if(s==='entendeu')return R(k,e,'Fique no mesmo modelo e no mesmo esforço. Reescreva o pedido em uma conversa nova.','Quero [resultado], para [quem vai usar], porque [motivo]. O formato é [formato]. Um exemplo do que espero: [exemplo]. Antes de começar, diga com as suas palavras o que entendeu.');
  if(s==='material')return R(k,e,'Fique no mesmo modelo e no mesmo esforço. Entregue o arquivo, ligue a busca na web ou o conector.','Use só o material anexo. Para cada afirmação, diga a página ou o arquivo de origem. O que não estiver nele, escreva “não encontrei”.');
  if(s==='errou'){if(i<3)return R(MOT[i+1].k,MOT[i+1].padrao,`Passe para o ${MOT[i+1].nome} e volte o esforço ao padrão dele, o ${NIV[MOT[i+1].padrao][0]}.`,'Vou contar o que já foi tentado e por que não serviu: [resumo]. Não repita esse caminho. Explique o seu raciocínio antes de concluir.');
    return e<3?R(k,3,'É o modelo mais capaz. Teste o Muito alto, em uma conversa nova.','Vou contar o que já foi tentado e por que não serviu: [resumo]. Liste três caminhos diferentes, escolha um e diga o que faria você desistir dele.')
      :e<4?R(k,4,'É o modelo mais capaz. Teste o Máximo, só nesta parte da tarefa.','Trabalhe apenas nesta parte: [parte]. Teste a sua conclusão contra dois casos que poderiam derrubá-la.')
      :R(k,4,'Já é o topo. Divida o problema ou leve a dúvida a uma pessoa da área.','Escreva um resumo para um especialista: o que tentamos, onde travou e as três perguntas que destravam.')}
  if(s==='demorou')return e>0?R(k,e-1,`Fique no ${m.nome} e desça o esforço para ${NIV[e-1][0]}. Teste em uma tarefa parecida.`,'Seja direto. Entregue só o que pedi, sem alternativas nem explicações extras.')
      :i>0?R(MOT[i-1].k,MOT[i-1].padrao,`O esforço já está no mínimo. Teste o ${MOT[i-1].nome}, no ${NIV[MOT[i-1].padrao][0]}, e compare os dois resultados.`,'Seja direto. Entregue só o que pedi, sem alternativas nem explicações extras.')
      :R(k,0,'Já é a combinação mais leve. Mande menos texto por vez ou, na API, use o envio em lote.','Responda só com o resultado, uma linha por item.');
  return R(k,e>m.padrao?e-1:e,e>m.padrao?`Diga onde parar e desça o esforço para ${NIV[e-1][0]}.`:'Fique no mesmo modelo e no mesmo esforço. Diga onde parar.','Faça só isto: [tarefa]. Não mude mais nada. Se achar algo que valha a pena, liste no fim, sem fazer.')};

// ---------- o plano da pessoa pode não ter o modelo indicado
const noPlano=(d,plano)=>{if(!plano)return null;const m=nm(d.m),a=m.acesso[plano],alto=NIV[Math.max(2,Math.min(3,d.e))][0];
  if(plano==='api')return{t:'Na API',p:`Escreva ${FATOS.fichas['id-'+d.m]} em “model” e ${NIV[d.e][1]} em “effort”. Compare o custo por tarefa pronta, e não por chamada.`};
  if(a==='sim')return{t:'No seu plano',p:`O ${m.nome} está incluído.${plano==='equipe'?' Se ele não aparecer no menu, quem administra a conta pode ter limitado os modelos.':''}`};
  if(a==='nao')return{t:'No plano gratuito',p:`O ${m.nome} não aparece. Use o Sonnet e, se o menu mostrar o esforço, marque ${alto}. Divida a tarefa em partes menores e confira cada uma.`,m:'sonnet',e:Math.max(2,Math.min(3,d.e))};
  if(a==='credito')return{t:'No Pro',p:'O Fable usa créditos à parte. Antes de gastar, tente o Opus no Muito alto. Se ele tentar de verdade e errar, aí o crédito se paga.',m:'opus',e:3};
  if(a==='metade')return{t:'No Max e no Ultra',p:'O Fable está incluído, até metade do limite semanal. Guarde para a parte difícil e faça o resto no Opus.'};
  return{t:'No Team e no Enterprise',p:'O Fable depende do assento: vem no premium, até metade do limite semanal, e usa créditos no padrão. Quem administra pode limitar os modelos.'}};

// ---------- pedido pronto, com o texto da pessoa. Os colchetes são o que só ela sabe
const minusc=s=>/^[A-ZÀ-Ý][a-zà-ÿ]/.test(s)?s[0].toLowerCase()+s.slice(1):s;
const pedido=(texto,d)=>{const{t,r}=d,x=(texto||'').trim().replace(/\s+/g,' ').replace(/[.!;,]+$/,''),L=[];
  L.push('Preciso disto: '+(x?minusc(x):'[descreva a tarefa em uma frase]')+'.');
  if(d.m==='fable'){L.push('O que eu quero alcançar: [o resultado final, e não os passos].','Deu certo se: [como você vai saber].','Limites: [dinheiro, prazo, o que não pode mudar].')}
  else if(t.id!=='pergunta')L.push('É para [quem vai usar], porque [o que essa pessoa vai decidir ou fazer].');
  if(!['pergunta','ideias','treinar','planejar','explicar'].includes(t.id))L.push('Material: [anexe os arquivos ou cole o texto]. Use só isto. O que não estiver aqui, escreva “não encontrei”.');
  L.push('Entrega: '+t.fo+'.');
  if(r.volume>0)L.push(`Faça primeiro só ${r.volume===2?'20':'5'} itens e pare. Eu confiro, corrijo a regra e você segue com o resto.`);
  if(r.tamanho===2)L.push('Não faça tudo agora. Mostre um plano em partes, com o que fica pronto em cada uma, e espere o meu “pode seguir”.');
  if(d.m==='fable')L.push('Escolha o caminho e escreva uma linha a cada etapa concluída.');
  if(t.id!=='pergunta')L.push('Está pronto quando: '+t.pr.replace(/\bvocê consegue\b/g,'eu consigo').replace(/\bvocê respondeu\b/g,'eu respondi').replace(/\bvocê mesmo faz\b/g,'eu mesmo faço').replace(/\bpor você\b/g,'por mim').replace(/\bvocê disse\b/g,'eu disse').replace(/\bsuas\b/g,'minhas').replace(/\bseus\b/g,'meus').replace(/\bvocê\b/g,'eu')+'.');
  if(t.id!=='pergunta')L.push(r.erro===2?'Antes de começar, me pergunte o que faltar. No fim, confira os números e as datas, diga o que você supôs e liste o que eu preciso conferir.':'Antes de começar, me pergunte o que faltar. No fim, diga o que você supôs e o que eu preciso conferir.');
  return L.join('\n')};

// ---------- os cinco passos da bancada, nesta tarefa
const REGUA=['Para este risco, uma boa olhada basta.','Para este risco, refaça uma conta e abra uma fonte.','Para este risco, outra pessoa também confere antes de valer.'];
const passos=d=>{const{t,r}=d;return[
  ['Riscar','Diga para que serve e quem usa. Está pronto quando '+t.pr+'.'],
  ['Separar',`Vai para o Claude: ${t.se[0]}. Fica com você: ${t.se[1]}.`],
  ['Provar',r.volume===2&&!/^(Peça|Comece|Faça|Rode)/.test(t.am)?'Faça 20 itens, confira e só então rode o resto.':r.tamanho===2&&/^Não precisa/.test(t.am)?'Peça o plano e só a primeira parte.':t.am],
  ['Medir',t.me+' '+REGUA[r.erro]],
  ['Assinar',t.as]]};

const segunda=(texto,d)=>`Vou descrever uma tarefa. Diga qual modelo do Claude (${MOT.map(m=>m.nome).join(', ').replace(/, (\S+)$/,' ou $1')}) e qual nível de esforço (${NIV.map(n=>n[0].toLowerCase()).join(', ').replace(/, (\S+)$/,' ou $1')}) você usaria para começar. Explique em até cinco linhas, pensando em quatro pontos: se o caminho está claro, o tamanho do trabalho, o estrago de um erro e quantas vezes a tarefa se repete. Diga também o que faria você subir ou descer.${d?` A minha primeira escolha foi ${nm(d.m).nome}, no esforço ${NIV[d.e][0].toLowerCase()}. Se discordar, diga por quê.`:''}\n\nTarefa: ${(texto||'').trim()||'[descreva a tarefa]'}`;

// palpite de quem estuda contra a indicação da régua
const compara=(p,d)=>{const a=im(p.m),b=d.i,de=p.e-d.e,A=nm(p.m).nome,B=nm(d.m).nome;
  if(a===b)return!de?[1,'Você acertou os dois: modelo e esforço.']:Math.abs(de)===1?[1,'Mesmo modelo, um nível de diferença. As duas escolhas servem: comece pela menor e suba se faltar cuidado.']:[0,`O modelo está certo. O esforço ficou longe: ${de>0?'trabalho demais demora, gasta e pode render mais do que você pediu.':'com pouco esforço, ele pula etapas e não confere.'}`];
  return a<b?[0,`Você foi pelo mais leve. O ${A} pode até bastar: teste com uma amostra. Se ele tentar de verdade e errar, suba para o ${B}.`]:[0,`O ${A} faz, mas gasta mais. Comece pelo ${B} e guarde o ${A} para quando ele tentar de verdade e errar.`]};

// ---------- a régua em uma tabela. [pergunta, o que pede o mais leve, o meio, o que pede mais]
const DECIDE=[
['O caminho está claro?','Sim, passo a passo: Haiku ou Sonnet','Em parte, há escolhas no meio: Sonnet ou Opus','Não, ele precisa descobrir: Opus ou Fable'],
['Que tamanho tem?','Uma resposta: Haiku ou Sonnet','Até uma hora de trabalho: Sonnet ou Opus','Horas ou dias: Opus no Muito alto, ou Fable'],
['E se ele errar?','Corrijo na hora: dá para descer um nível de esforço','Dá retrabalho: fique no esforço padrão','Dá prejuízo ou afeta alguém: suba um nível de esforço'],
['Quantas vezes a mesma coisa?','Centenas de itens simples: Haiku','Dezenas: faça cinco, confira e siga','Uma ou poucas: as outras três perguntas decidem']];

// ---------- o mapa: TODAS as combinações de modelo e esforço, uma frase para cada. Mesma ordem de FATOS.motores e FATOS.niveis
const MAPA={
haiku:['Item simples e em volume: classificar, padronizar, tirar uma dúvida rápida.','Tirar dados de documentos e responder a perguntas parecidas.','Regra com muitas exceções, que precisa ser seguida à risca.','Raro. Compare antes com o Sonnet no Médio.','Raro. Quase sempre é sinal de que a tarefa pede o Sonnet.'],
sonnet:['Mensagem curta e correção de texto. Ele confere menos: leia antes de usar.','Traduzir, resumir, criar, explicar, fazer fórmula ou página.','Dinheiro ou código que pede conferência: conciliar contas, consertar um erro.','Quando o Alto não bastou, e a tarefa continua com começo e fim claros.','Raro. Pode gastar muito mais e entregar o mesmo. Teste antes o Opus.'],
opus:['Tarefa que você já conhece, se a qualidade se mantiver.','Documento, planilha, comparação, plano e pesquisa com fontes.','Contrato, regra de lei ou de imposto: quando errar custa caro.','Horas de programação: criar ou mudar um sistema.','O mais difícil, quando acertar vale mais que o tempo: falhas de segurança.'],
fable:['Etapa simples no meio de um projeto longo.','A rotina de um projeto longo, para gastar menos.','Estratégia, pesquisa profunda, projeto de dias, problema sem causa conhecida.','O trabalho longo mais difícil, depois que você comparou e viu diferença.','Raro. Só quando tempo e gasto não importam.']};
// comece: o padrão do modelo. uso: alguma tarefa da lista pede. teste: só depois de comparar
const CASA={comece:'Comece aqui',uso:'Quando a tarefa pede',teste:'Teste antes'};
const mapa=()=>{const u=new Set(linhas().map(x=>x.d.m+x.d.e));return NIV.map(([n,api],e)=>({n,api,e,c:MOT.map(m=>({m:m.k,n:m.nome,tx:MAPA[m.k]?.[e]||'',k:e===m.padrao?'comece':u.has(m.k+e)?'uso':'teste'}))}))};
// uma tarefa de cada modelo que usa o nível, para servir de exemplo
const porNivel=e=>MOT.map(m=>linhas().find(x=>x.d.m===m.k&&x.d.e===e)).filter(Boolean);

// ---------- tabelas prontas para a aula, a tabela de bolso e o conferir.js
const linhas=()=>TIPOS.map(t=>{const d=decide(t);return{t,d}}).sort((a,b)=>a.d.i-b.d.i||a.d.e-b.d.e);
const cobre=()=>{const l=linhas(),m=new Set(l.map(x=>x.d.m)),e=new Set(l.map(x=>x.d.e));return{modelos:MOT.filter(x=>!m.has(x.k)).map(x=>x.nome),niveis:NIV.filter((x,i)=>!e.has(i)).map(x=>x[0])}};
const REGRAS={MOT,NIV,PERG,ORD,PLANOS,AREAS,NAT,TIPOS,SINT,DECIDE,MAPA,CASA,FAIXAS,POR,REGUA,mapa,porNivel,limpa,acha,tem,tipo,comum,decide,porEsforco,entende,proximo,noPlano,pedido,passos,segunda,compara,linhas,cobre,nome:k=>nm(k).nome,versao:k=>FATOS.fichas[k],lista};
raiz.REGRAS=REGRAS;if(typeof module==='object')module.exports=REGRAS;
})(typeof window==='object'?window:globalThis);
