// AULA "UMA PARTE POR VEZ", os 2 documentos de dicas e a tabela de bolso de modelo e esforço (C.docsExtras). As dicas da aula "Boas práticas" ficam em bonus.js.
// Conferido em 25/12/2026 em platform.claude.com, code.claude.com, support.claude.com e claude.com/resources.
// O simulador "pedaco" fica em extras.js. Empresas, pessoas e números são inventados.
// Carregue antes de bonus.js. Mantenha o "id" da aula e a primeira opção de cada pergunta como a correta.
{const C=window.CURSO;
C.aulas.push(
{id:"por-partes",icone:"estilete",nome:"Uma parte por vez",min:16,
resumo:"Como dividir um projeto grande: a história vai inteira, e a entrega vem em partes.",
objetivos:["Escolher entre pedir inteiro, em partes ou com amostra","Contar o projeto todo e receber uma parte por vez","Continuar em outra conversa sem explicar tudo de novo"],
pontos:[
["Conte tudo, peça uma parte","Objetivo, leitor, regras e prazo vão na primeira mensagem, sobre o projeto inteiro. Aos poucos vem só a entrega: o plano, a parte 1, a parte 2."],
["Erro cedo sai barato","Um engano na parte 2 passa para a 5, a 8 e a 11. Se você confere a 2 antes de pedir a 3, corrige uma vez."],
["Plano antes de produto","“Proponha as partes, o que cada uma entrega e qual depende de qual. Não escreva nenhuma ainda.” É o “riscar” da bancada: apagar um risco custa menos que colar a madeira de volta."],
["O tamanho é o da sua conferência","Se dá para ler e decidir em uns dez minutos, o pedaço está bom. Maior que isso, a gente passa os olhos e aprova sem ler."],
["Cada parte tem um “pronto quando”","“Pronto quando couber em três páginas e cada prazo citar o item da política.” Com isso, você confere sem discutir gosto."],
["Comece pela parte que ensina","Escolha a que tem mais regra e mais dúvida. O que você corrigir nela vale para todas as outras."],
["Correção vira decisão","Depois de cada acerto, peça: “anote na lista de decisões”. Ela acompanha o projeto, e você não corrige a mesma coisa cinco vezes."],
["Nem tudo se divide","Tarefa que cabe em uma frase vai de uma vez. Texto curto para revisar vai inteiro. Perguntas sobre o mesmo material vão juntas, numeradas."],
["Se ele trabalha sozinho, divida a conferência","No Cowork e no Claude Code, o Claude quebra a tarefa em passos por conta própria. Entregue a especificação completa, diga como ele testa o trabalho e marque onde parar para você olhar."],
["Leve o projeto na mala","Vai continuar em outra conversa? Peça uma mensagem de passagem: decisões, o que está pronto, o que falta e a próxima parte. Cole junto com os arquivos."]],
quadro:{t:"Inteiro, em partes ou com amostra?",cab:["A tarefa","Como pedir","Quando conferir"],lin:[
["Cabe em uma frase: mudar o tom de um e-mail","Um pedido só, com o texto inteiro","No fim, em uma leitura"],
["Várias perguntas sobre o mesmo documento","Todas na mesma mensagem, numeradas","No fim, uma por uma"],
["A mesma operação muitas vezes: 200 fichas","Três fichas, correção e depois o resto","Na amostra, e em cinco sorteadas no fim"],
["Grande, com partes diferentes: manual, curso, evento","O projeto inteiro contado, o plano e uma parte por vez","No plano e em cada parte"],
["Trabalho longo que ele faz sozinho: Cowork, Claude Code","Especificação completa, teste e pontos de parada","No plano, nas paradas e na prova final"]],
nota:"Em dúvida entre dois tamanhos? Use o menor na primeira parte. Quando ela sair certa, aumente."},
quadro2:{t:"O mesmo manual, pedido de três jeitos",cab:["Jeito","O pedido","O que costuma acontecer"],lin:[
["Tudo de uma vez","“Faça o manual de atendimento completo, com 12 capítulos.”","Chegam 36 páginas. Um engano do começo está em cinco capítulos, e você só percebe no fim."],
["Picado demais","“Escreva o primeiro parágrafo.” “Agora o segundo.”","Ele não sabe aonde o texto vai. Os parágrafos se repetem, e são dezenas de mensagens."],
["História inteira, entrega em partes","“O manual é para isto, para estas pessoas, com estas regras. Proponha os capítulos. Depois, escreva só o de trocas.”","O engano aparece no primeiro capítulo. Você corrige uma vez, e os próximos já seguem a regra."]]},
erro:["Pedir a parte e esconder o todo","“Escreva o capítulo 3” não diz quem lê, o que o 2 já explicou nem aonde o manual quer chegar. A parte sai bonita e não encaixa. Conte o projeto inteiro, mesmo quando o pedido do dia é pequeno."],
caso:{s:"A Distribuidora Girassol precisa de um manual de atendimento com 12 capítulos, para seis pessoas que começam em fevereiro. Você tem a política de trocas, 60 e-mails de clientes e cinco dias.",p:[
["Conte o projeto e peça só o plano","Vou fazer um manual de atendimento, e você vai me ajudar até o fim. Primeiro, a história inteira.\n\nPara quê: seis pessoas começam em fevereiro e precisam atender sozinhas na segunda semana.\nMaterial em anexo: a política de trocas e 60 e-mails de clientes, sem nome nem telefone.\nRegras: linguagem simples, até 3 páginas por capítulo, nenhum prazo que não esteja na política.\n\nAntes de tudo, me pergunte o que faltar. Depois, proponha os capítulos em uma tabela: o que cada um ensina, de quais e-mails saiu e de qual capítulo depende. Não escreva nenhum capítulo ainda.","O contexto vai inteiro. A entrega é pequena: uma tabela que você lê em cinco minutos."],
["Peça a parte que mais ensina","O plano está bom. Tire o capítulo sobre a história da empresa.\n\nEscreva só o capítulo de trocas. Ele está pronto quando:\n1. couber em 3 páginas;\n2. cada prazo citar o item da política;\n3. tiver um exemplo de resposta ao cliente.\n\nNo fim, liste o que você supôs.","Trocas tem mais regra que os outros capítulos. Se houver mal-entendido, ele aparece aqui."],
["Corrija uma vez e transforme em regra","O prazo de troca está errado. São 15 dias, contados da entrega, e não 30 dias da compra.\n\nCorrija o capítulo. Depois, comece a lista de decisões do projeto, com esta regra e as outras que já combinamos, em até 10 linhas.\n\nSiga a lista e escreva o capítulo de entregas atrasadas.","A correção sai do capítulo e passa a valer para o projeto."],
["Leve o projeto para outra conversa","Vou continuar em outra conversa. Escreva a mensagem de passagem, para alguém que não leu nada daqui:\n\n- o objetivo e quem vai ler;\n- as decisões e as regras;\n- o que está pronto e em qual arquivo;\n- o que falta, na ordem;\n- a próxima parte, com o “pronto quando”.","Leia antes de fechar: o que não estiver na mensagem não chega à conversa nova."]]},
lab:{tipo:"simulador",modelo:"pedaco",titulo:"Qual é o tamanho certo do pedaço?",intro:"O projeto tem 12 partes. Escolha quantas o Claude entrega de cada vez e veja quanto tempo vai em idas e voltas e quanto vai em refazer. Depois mexa nos outros números: o tamanho certo muda."},
lab2:{tipo:"classifica",titulo:"Inteiro, em partes ou com amostra?",cats:["Um pedido só","Em partes","Amostra primeiro"],itens:[
["Corrigir a concordância de um e-mail de oito linhas",0,"Texto curto vai inteiro. Cortado, ele perde o sentido."],
["Escrever o manual de atendimento, com 12 capítulos",1,"Cada capítulo é diferente e pode ser conferido sozinho. Plano primeiro."],
["Pôr 400 nomes de clientes no mesmo padrão",2,"É a mesma operação repetida. Acerte com dez linhas e rode o resto."],
["Tirar três dúvidas sobre o mesmo contrato",0,"Vão juntas e numeradas. Ele lê o contrato com as três em mente."],
["Organizar a convenção anual, do local ao pós-evento",1,"Local, convidados, programa e custos têm ritmos diferentes. Uma parte por vez, com lista de decisões."],
["Escrever a descrição de 80 produtos do catálogo",2,"Três descrições mostram o tom. Aprovado o tom, vêm as outras 77."],
["Traduzir um aviso de uma página",0,"Você confere em uma leitura. Dividir só atrapalha."],
["Criar um sistema com cadastro, estoque e relatório",1,"Cadastro funcionando e testado. Depois o estoque. Depois o relatório."],
["Dar nome padronizado a 300 fotos de uma pasta",2,"Comece com dez cópias. Desfazer 300 nomes trocados dá trabalho."]]},
quiz:[
["Um projeto tem 12 partes. O que vai na primeira mensagem?",["O projeto inteiro, com pedido de plano","Só a primeira parte, para não confundir o Claude","O pedido das 12 partes prontas até o fim do dia"],"O Claude precisa saber aonde o projeto vai. O que vem aos poucos é a entrega."],
["Por que conferir a parte 2 antes de pedir a 3?",["Porque o engano da 2 passa para as seguintes","Porque o Claude esquece a 2 quando começa a 3","Porque duas partes não cabem em uma conversa"],"Corrigido cedo, o engano fica em uma parte. No fim, está em várias."],
["Você tem quatro perguntas curtas sobre o mesmo relatório. Como enviar?",["As quatro na mesma mensagem, numeradas","Uma por mensagem, esperando cada resposta","Cada uma em uma conversa nova"],"Dividir serve para entrega grande. Pergunta sobre o mesmo material vai junta, e isso gasta menos do seu limite."],
["Qual parte pedir primeiro?",["A que tem mais regras e mais dúvidas","A mais curta e mais fácil, para pegar ritmo","A última, para já saber como termina"],"É nela que o mal-entendido aparece. O que você corrigir vale para as outras."],
["Amanhã você continua o projeto em uma conversa nova. O que levar?",["Decisões, o que está pronto e o que falta","O último capítulo, que já mostra o estilo certo","Nada, porque a memória guarda tudo sozinha"],"A memória guarda o geral, e não cada decisão. A mensagem de passagem leva as regras e a próxima parte."]],
pratica:"Escolha um projeto que você vem adiando. Conte tudo ao Claude em uma mensagem, com objetivo, leitor, regras e prazo, e peça só o plano em partes. Corte uma linha do plano. Depois peça a parte que mais ensina.",
docs:["plano-em-partes"],
ex:{t:"Fatie este projeto",s:"Segunda-feira, 9h. Sua chefe escreve: “Preciso do site da clínica no ar na sexta. Peça para a IA fazer tudo.” É uma clínica de fisioterapia com cinco profissionais, oito serviços e um telefone que toca o dia inteiro com as mesmas perguntas.",
tarefa:["Escreva a mensagem que conta o projeto inteiro e pede só o plano.","Liste as partes na ordem em que você pediria, com o “pronto quando” da primeira.","Diga o que você pediria de uma vez só, sem dividir."],
criterios:["A mensagem diz para que serve o site e quem vai usar","O plano vem antes de qualquer página","A primeira parte é a que mais ensina ou mais resolve","O “pronto quando” dá para testar","Percebe que texto curto e perguntas do mesmo assunto não precisam ser divididos"],
gabarito:"Mensagem: “Preciso de um site para uma clínica de fisioterapia, no ar na sexta. Para quê: diminuir as ligações com perguntas repetidas. Quem usa: paciente com dor, no celular, com pressa. Temos cinco profissionais e oito serviços. Regras: nenhuma promessa de cura, nenhum dado de paciente e botão de ligar sempre à vista. Pergunte o que faltar e proponha o site em partes, com o que cada uma entrega. Não crie nada ainda.”\nOrdem: 1. perguntas frequentes; 2. serviços; 3. equipe; 4. endereço e telefone; 5. revisão do conjunto no celular.\nParte 1 pronta quando: as dez perguntas que mais chegam por telefone tiverem resposta de até três linhas, aprovada pela recepção, e a página abrir bem no celular.\nDe uma vez só: a revisão de português de cada texto, que vai inteiro, e as minhas dúvidas sobre o endereço do site, que vão juntas em uma mensagem."},
fonte:[["Guia de pedidos, parte sobre trabalho longo","https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"],["Claude Code: dividir tarefa grande em etapas","https://code.claude.com/docs/en/quickstart"],["Claude Code: entrevista, especificação e conferência","https://code.claude.com/docs/en/best-practices"],["Juntar perguntas e poupar o limite","https://support.claude.com/en/articles/9797557-usage-limit-best-practices"],["Projeto grande de código: teste pequeno, depois o lote","https://claude.com/resources/articles/ai-code-migration"]]}
);

// ---------- documentos
C.docsExtras=Object.assign(C.docsExtras||{},{
"plano-em-partes":{t:"Plano em partes e mensagem de passagem",tipo:"documento",arq:"plano-em-partes.docx",aula:"por-partes",r:"A história do projeto, as partes, as decisões e o recado para a conversa nova.",b:[
["p","Exemplo preenchido com uma empresa fictícia, a Distribuidora Girassol. Troque pelo seu projeto."],
["h","1. A história inteira"],
["t",["Item","Resposta"],[["Para que serve","Seis pessoas começam em fevereiro e precisam atender sozinhas na segunda semana"],["Quem vai usar","A equipe de atendimento, no computador, com o cliente na linha"],["Material","Política de trocas e 60 e-mails de clientes, sem nome nem telefone"],["Regras","Linguagem simples, até 3 páginas por capítulo, nenhum prazo fora da política"],["Fica de fora","História da empresa e tabela de preços"],["Data","Pronto em 29 de janeiro"]]],
["h","2. As partes"],
["t",["Parte","O que entrega","Pronto quando","Depende de"],[["1. Trocas","Quando pode, prazo e resposta ao cliente","3 páginas, e cada prazo cita o item da política","Nada"],["2. Entrega atrasada","O que verificar e o que prometer","Cinco respostas prontas, nenhuma com data inventada","1"],["3. Reclamação","Como ouvir, registrar e encaminhar","Roteiro de seis passos, testado em voz alta","1 e 2"],["4. Pedido novo","Da dúvida ao pedido registrado","Alguém de fora segue sem perguntar nada","Nada"],["5 a 11. Um assunto por parte","Um capítulo de cada vez","O mesmo critério da parte 1","1"],["12. Revisão do conjunto","Contradições entre os capítulos","Lista de conflitos resolvida","Todas"]]],
["h","3. Decisões do projeto"],
["t",["Decisão","Onde vale"],[["Troca em até 15 dias, contados da entrega","Todos os capítulos"],["O cliente é tratado por você","Todos os capítulos"],["Nenhum desconto sem aprovação da gerência","Trocas, atrasos e reclamações"],["Exemplo sempre com cliente inventado","Todos os capítulos"]]],
["h","4. Antes de pedir a próxima parte"],
["c",["Li esta parte inteira, sem pular","O “pronto quando” foi cumprido","A correção entrou na lista de decisões","Salvei a parte fora da conversa","Sei qual é a próxima e do que ela depende"]],
["h","5. Pedidos para cada momento"],
["m","Contar tudo e receber só o plano","Vou fazer [projeto], e você vai me ajudar até o fim.\nPara quê: [objetivo].\nQuem vai usar: [pessoas].\nMaterial: [anexos].\nRegras: [regras].\nFica de fora: [o que não entra].\n\nAntes de tudo, me pergunte o que faltar. Depois, proponha as partes em uma tabela: o que cada uma entrega, como sei que está pronta e de qual depende. Não produza nenhuma parte ainda."],
["m","Pedir uma parte","Faça só a parte [número]. Ela está pronta quando [critério que dá para conferir]. Siga a lista de decisões. No fim, diga o que você supôs e o que ficou em dúvida."],
["m","Transformar correção em regra","Corrija [trecho]: o certo é [certo]. Acrescente isso à lista de decisões e veja se as partes já prontas têm o mesmo problema."],
["m","Amostra antes do lote","São [quantidade] itens iguais a estes. Faça só os três primeiros e me diga qual regra você seguiu. O resto vem depois do meu ok."],
["m","Conferir o conjunto","Leia as partes anexas como se fosse a primeira vez. Procure contradição entre elas, repetição e assunto sem resposta. Liste com a parte e o trecho. Não reescreva nada."],
["h","6. Mensagem de passagem"],
["p","Peça no fim do dia, leia e cole na conversa nova, junto com os arquivos."],
["m","O pedido","Vou continuar em outra conversa. Escreva a mensagem de passagem, em até 20 linhas, para alguém que não leu nada daqui: objetivo e leitor; decisões e regras; o que está pronto e em qual arquivo; o que falta, na ordem; e a próxima parte, com o “pronto quando”."],
["m","A mensagem pronta","Projeto: manual de atendimento da Girassol, para seis pessoas que começam em fevereiro.\nDecisões: troca em até 15 dias, contados da entrega; tratar por você; nenhum desconto sem a gerência; exemplos inventados.\nPronto: trocas (trocas.docx) e entrega atrasada (atrasos.docx).\nFalta, nesta ordem: reclamação, pedido novo, mais sete capítulos e a revisão do conjunto.\nPróxima parte: reclamação. Pronta quando tiver um roteiro de seis passos, em até 3 páginas.\nEm dúvida: quem atende no sábado. Perguntar à gerência."]]},

"cartao-de-frases":{t:"Cartão de frases: 24 pedidos curtos",tipo:"documento",arq:"cartao-de-frases.docx",aula:"boas-praticas",r:"Frases para colar no fim do pedido, na ordem em que você usa.",b:[
["p","Copie a frase, troque o que está entre colchetes e cole no fim do seu pedido. Uma ou duas já mudam a resposta. As 24 juntas atrapalham."],
["h","Antes de ele começar"],
["t",["Para quê","Frase"],[["Descobrir o que falta","Antes de começar, me pergunte o que você precisa saber."],["Ver o caminho","Mostre o plano em até cinco linhas e espere o meu ok."],["Receber só uma parte","Faça só a primeira parte. As outras vêm depois que eu aprovar."],["Testar antes do lote","Faça os três primeiros e pare. Vou conferir antes do resto."]]],
["h","Para sair no formato certo"],
["t",["Para quê","Frase"],[["Definir o leitor","Quem vai ler é [pessoa], no celular, em dois minutos."],["Dar a medida","Até [número] linhas, começando pela conclusão."],["Dizer o que fazer","Escreva em parágrafos curtos, como quem explica para um vizinho."],["Ensinar pelo exemplo","Siga o jeito destes três exemplos: [cole]."],["Contar o motivo","Sem reticências, porque um programa de voz vai ler o texto."]]],
["h","Para texto longo"],
["t",["Para quê","Frase"],[["Apoiar a resposta","Copie primeiro os trechos que tratam de [assunto]. Depois responda."],["Saber de onde veio","Ao lado de cada número, ponha a página."],["Ver os limites","Termine com o que o documento não responde."],["Juntar as perguntas","Responda às quatro perguntas abaixo, na ordem, com o número de cada uma."]]],
["h","Para confiar na resposta"],
["t",["Para quê","Frase"],[["Separar fato de palpite","Marque o que está no material e o que é suposição sua."],["Permitir o “não sei”","Se não houver base para responder, diga que não sabe."],["Refazer a conta","Mostre a conta passo a passo, com as linhas que você usou."],["Ouvir o contrário","Diga as três razões mais fortes para eu não fazer isso."],["Pedir prova","Mostre o teste que você fez e o resultado, além de dizer que está pronto."]]],
["h","Para corrigir"],
["t",["Para quê","Frase"],[["Proteger o que está bom","Mantenha a abertura e os números. Mude só o terceiro parágrafo."],["Mostrar o alvo","Ficou [problema]. Eu esperava algo como: [exemplo]."],["Virar regra","Anote essa correção na lista de decisões e siga daqui em diante."]]],
["h","Para fechar"],
["t",["Para quê","Frase"],[["Registrar","Liste o que decidimos, o que você supôs e o que ficou aberto."],["Mudar de conversa","Escreva uma mensagem de passagem para eu continuar em outra conversa."],["Repetir na semana que vem","Transforme este pedido em um modelo, com colchetes no que muda."]]],
["h","O que nenhuma frase resolve"],
["l",["Dado que não pode sair: não envie.","Ação que não pode acontecer: tire a permissão. Um pedido pode falhar.","Decisão sem volta: outra pessoa aprova antes.","Erro: as frases diminuem, e não acabam com ele. Confira o que importa."]]]}
});

// ---------- tabela de bolso da aula "Modelos e esforço": sai inteira de regras.js e fatos.js, e muda junto com a ferramenta
const R=window.REGRAS,NM=R.MOT.map(m=>m.nome),NV=R.NIV.map(n=>n[0]),L=R.linhas(),AR=Object.entries(R.AREAS),h=(i,t)=>['h',`${i}. ${t}`];
C.docsExtras['modelo-esforco']={t:"Tabela de bolso: modelo e esforço",tipo:"documento",arq:"modelo-e-esforco.docx",aula:"modelos",r:`${L.length} tarefas com a combinação indicada, o mapa dos ${NM.length} modelos com os ${NV.length} níveis e um espaço para as suas.`,b:[
["p","Use como ponto de partida. Rode a tarefa, confira o resultado e ajuste uma coisa por vez. A indicação resume as orientações oficiais. Quem decide é o teste com o seu trabalho."],
h(1,"Quatro perguntas que decidem"),
["t",["Pergunta","Pede o mais leve","No meio","Pede mais"],R.DECIDE],
h(2,"O mapa"),
["p","“Comece aqui” é o ponto de partida de cada modelo. “Teste antes” só vale depois que você comparou o resultado."],
["t",["Esforço",...NM],R.mapa().map(l=>[`${l.n} (${l.api})`,...l.c.map(c=>`${R.CASA[c.k]}. ${c.tx}`)])],
...AR.flatMap(([k,n],i)=>[h(i+3,n),["t",["Tarefa","Modelo","Esforço","Exemplo"],L.filter(x=>x.t.ar===k).map(({t,d})=>[t.n,R.nome(d.m),NV[d.e],t.ex])]]),
h(AR.length+3,"Não ficou bom? Mude uma coisa só"),
["t",["O que aconteceu","O que mudar","Faça assim"],R.SINT.map(x=>[x[1],'O '+x[3],x[4]])],
h(AR.length+4,"Onde trocar"),
["t",["Onde","Como"],[["No site e no aplicativo","Toque no nome do modelo, ao lado do botão de enviar. Em “Esforço”, escolha o nível"],["No Claude Code",`/model e o nome do modelo. /effort e o nível: ${R.lista(R.NIV.map(n=>n[1])).replace(/ e (?=\w+$)/,' ou ')}`],["Na API","O nome do modelo em “model”. O nível em “effort”, dentro de “output_config”"]]],
h(AR.length+5,"As minhas combinações"),
["p","Anote só o que você testou. Em um mês, esta parte vale mais que o resto da tabela. As duas primeiras linhas são exemplos inventados."],
["t",["Tarefa","Modelo","Esforço","Testei em","Correções que precisei fazer"],[["Ata da reunião de segunda","Sonnet","Médio","5 de janeiro","Uma: faltou um responsável"],["Conferência do extrato","Sonnet","Alto","7 de janeiro","Nenhuma"],["","","","",""],["","","","",""],["","","","",""]]],
["m","Pedido para comparar duas respostas","Vou colar duas respostas para o mesmo pedido, A e B, e não sei dizer qual é a melhor.\nO pedido foi: [cole].\nPara mim, importa: [o que a resposta precisa ter].\nMostre em uma tabela onde cada uma acertou e onde errou, com o trecho. No fim, diga qual eu deveria usar e o que faltou nas duas.\n\nA: [cole]\n\nB: [cole]"]]};
}
