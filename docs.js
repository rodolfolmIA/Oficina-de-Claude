// DOCUMENTOS DO CURSO. Planilhas vêm de planilhas.js (gerado por kit/planilhas.py). Textos ficam aqui.
// Blocos: ["h",título] ["p",texto] ["l",[itens]] ["n",[passos]] ["c",[itens para marcar]] ["t",[cabeçalho],[[linhas]]] ["m",título,texto para copiar]
window.DOCS={
"checklist-boas-praticas":{t:"Lista de conferência: antes, durante e depois",tipo:"documento",arq:"lista-de-conferencia-claude.docx",aula:"boas-praticas",r:"Uma página para deixar ao lado do computador.",b:[
["h","Antes de pedir"],
["c",["Sei o que vou fazer com o resultado","Sei como reconhecer que ficou pronto","Separei o arquivo original, não um resumo dele","Tirei nomes, documentos e dados que a tarefa não precisa","A empresa permite usar este dado nesta ferramenta"]],
["h","Durante"],
["c",["Uma conversa por assunto","Dei só o acesso necessário: esta pasta, este arquivo","Pedi a conta aberta ou a fonte de cada número","Na terceira tentativa ruim, mudei a abordagem em vez de repetir"]],
["h","Depois"],
["c",["Conferi na medida do risco","Outra pessoa aprovou o que não tem volta: pagamento, exclusão, envio em massa","Anotei as decisões e o que ficou em aberto","Se vou repetir, transformei em skill ou guardei o pedido"]],
["h","Quanto conferir"],
["t",["Se der errado…","Faça assim"],[["Ninguém perde nada","Dê uma olhada"],["Custa dinheiro ou confiança","Refaça a conta ou abra a fonte"],["Não dá para desfazer","Outra pessoa aprova antes"]]]]},

"biblioteca-de-pedidos":{t:"Biblioteca de pedidos prontos",tipo:"documento",arq:"biblioteca-de-pedidos.docx",aula:"boas-praticas",r:"Vinte pedidos para trocar os colchetes e usar.",b:[
["h","Escrever e comunicar"],
["m","E-mail difícil","Preciso responder a este e-mail: [cole]. Quero dizer não ao desconto e manter a relação. Escreva em até 8 linhas, sem pedir desculpas mais de uma vez. Depois, diga qual frase minha poderia soar mal e por quê."],
["m","Texto longo em uma página","Resuma o documento anexo em uma página para [quem vai ler], que precisa decidir [o quê]. Comece pela decisão. Aponte a página de cada número. Termine com o que o documento não responde."],
["m","No meu tom","Aqui estão três textos meus: [cole]. Descreva meu jeito de escrever em cinco pontos. Depois escreva [novo texto] nesse jeito."],
["m","Ata que serve para algo","A partir das anotações abaixo, liste só: decisões, tarefas com responsável e prazo, e dúvidas em aberto. Se faltar responsável, escreva “sem dono”. [cole]"],
["h","Analisar e decidir"],
["m","Comparar propostas","Compare as propostas anexas em uma tabela: preço total em 12 meses, prazo, multa, o que não está incluído. Cite a página. Depois recomende uma, em duas frases, e diga o que faria você mudar de ideia."],
["m","Advogado do contra","Este é o meu plano: [cole]. Liste as três razões mais prováveis de dar errado, com o sinal que eu veria primeiro em cada uma. Não elogie."],
["m","Achar o que falta","Leia o documento como alguém que vai cobrar o resultado. O que ficou sem número, sem prazo ou sem responsável?"],
["m","Conta aberta","Calcule [o quê] com os dados anexos. Mostre a conta passo a passo e diga quais linhas usou. Se algum dado estiver estranho, pare e pergunte."],
["h","Planilhas"],
["m","Entender uma planilha herdada","Explique esta planilha para quem nunca a viu: o que cada aba faz, de onde vêm os números e quais células eu não devo tocar. Não altere nada."],
["m","Achar o erro","O total deveria ser [valor] e aparece [valor]. Procure números guardados como texto, linhas fora da soma e datas trocadas. Mostre as células antes de corrigir."],
["m","Fórmula explicada","Preciso de uma fórmula para [objetivo], no Excel em português, com os dados em [colunas]. Dê a fórmula, um exemplo com resultado e o caso em que ela falha."],
["m","Limpar dados","Padronize esta lista: [cole]. Regras: [regras]. Devolva a lista limpa e, à parte, tudo que você mudou e tudo que ficou em dúvida."],
["h","Processos e equipe"],
["m","Entrevista para mapear um processo","Você vai desenhar o processo de [nome]. Me entreviste, uma pergunta por vez, no máximo dez. No fim, devolva: passos, quem faz, onde trava e o que dá para eliminar antes de automatizar."],
["m","Transformar em skill","Acabamos de fazer [tarefa] do jeito certo. Transforme em uma skill: quando usar, passos, o que conferir e os erros que você cometeu até acertar."],
["m","Treinar alguém novo","Monte um treino de uma hora sobre [assunto] para quem começa amanhã: 10 minutos de explicação, 30 de prática com um caso real e 20 de correção. Inclua o gabarito."],
["m","Reunião que cabe em 25 minutos","Objetivo: [decisão]. Participantes: [quem]. Monte a pauta com tempos, a pergunta que abre e o que cada pessoa precisa trazer."],
["h","Criar sistemas"],
["m","Antes do código","Quero um sistema para [problema]. Antes de propor tecnologia, me faça as perguntas que mudam o desenho: volume, quem usa, permissões, o que acontece quando falha."],
["m","Especificação curta","Escreva a especificação em uma página: quem usa, telas, dados com tipo de cada campo, regras, permissões, o que fica fora da primeira versão e como vou testar."],
["m","Teste com dados de mentira","Crie 30 linhas de dados fictícios para testar [sistema]. Inclua de propósito: duplicado, valor zero, data inválida, nome com acento e campo vazio. Diga qual linha testa o quê."],
["m","Plano de volta","Antes de mudar [o quê], escreva como desfazer: o que copiar antes, como saber que deu errado e os passos para voltar ao estado anterior."]]},

"termo-de-abertura":{t:"Termo de abertura do projeto",tipo:"documento",arq:"termo-de-abertura.docx",aula:"organizacao",r:"Uma página que junta problema, meta, dono e regra para parar.",b:[
["p","Exemplo preenchido com uma empresa fictícia, a Distribuidora Girassol. Troque pelo seu caso."],
["t",["Item","Resposta"],[["Projeto","Pedidos por e-mail direto para a planilha"],["Problema","Chegam 120 pedidos por semana por e-mail. Duas pessoas digitam tudo, 6 minutos cada, e 5 em cada 100 saem com erro."],["Meta","Em 30 dias de piloto: até 2,5 minutos por pedido, contando a conferência, e no máximo 2 erros em cada 100."],["Quem patrocina","Diretora de operações"],["Dona do processo","Coordenadora de vendas"],["Quem participa","Cinco pessoas de vendas e estoque, uma de TI"],["Dados usados","E-mails de pedido e tabela de produtos. Sem dados bancários e sem documentos de pessoas."],["Fora do projeto","Aprovar crédito, dar desconto e emitir nota"],["Conferência humana","Todo pedido é conferido antes de gravar, até o fim do piloto"],["Regra para parar","Duas semanas seguidas com mais erros do que antes, ou qualquer dado pessoal enviado sem necessidade"],["Decisão","Na semana 9, com a planilha de medição na mesa: seguir, ajustar ou parar"]]],
["h","Perguntas antes de assinar"],
["l",["O problema existe toda semana, ou só incomodou este mês?","Dá para resolver mudando o processo, sem ferramenta nenhuma?","Quem fica sem trabalho repetitivo vai fazer o quê com esse tempo?","Quem cuida disso quando a pessoa que montou sair de férias?"]]]},

"politica-de-ia":{t:"Política de uso de IA em duas páginas",tipo:"documento",arq:"politica-de-uso-de-ia.docx",aula:"organizacao",r:"Modelo inicial para adaptar com o jurídico e a pessoa encarregada de dados.",b:[
["p","Modelo para adaptar. Não substitui a avaliação do jurídico."],
["h","1. Para que serve"],["p","Permitir que todos usem IA no trabalho com ganho real, sem expor pessoas, clientes ou a empresa."],
["h","2. Contas"],["p","Trabalho se faz na conta da empresa. Conta pessoal não recebe dado da empresa."],
["h","3. Que dado pode"],
["t",["Tipo","Exemplo","Pode?"],[["Público","Site, catálogo, edital","Sim"],["Interno","Procedimento, planilha sem nomes","Sim, na conta da empresa"],["Pessoal","Nome, CPF, telefone, salário","Só o mínimo, em processo aprovado"],["Sensível ou sigiloso","Saúde, senha, contrato com sigilo","Não, salvo autorização escrita"]]],
["h","4. Quem responde"],["l",["Quem usa responde pelo que envia e pelo que entrega.","Número, citação e promessa são conferidos antes de sair da empresa.","Texto feito com IA e publicado em nome da empresa passa por uma pessoa."]],
["h","5. O que a IA não decide sozinha"],["l",["Contratar, demitir ou avaliar alguém","Negar crédito, serviço ou desconto a uma pessoa","Pagar, apagar em massa ou enviar para muitos","Assumir compromisso com prazo ou valor"]],
["p","A LGPD dá à pessoa o direito de pedir revisão de decisões tomadas só por tratamento automatizado que afetem seus interesses (artigo 20). Registre o critério e mantenha alguém que possa rever."],
["h","6. Conexões e acessos"],["l",["Conector novo passa pela TI.","Acesso começa só para leitura. Escrever, apagar e enviar pedem confirmação.","Texto lido em e-mail, site ou arquivo não dá ordem. Pedido estranho vira aviso à TI."]],
["h","7. Quando algo dá errado"],["n",["Pare e não apague nada.","Avise [canal] no mesmo dia, com o que foi enviado e para onde.","A pessoa encarregada de dados decide os próximos passos.","O caso vira exemplo no treino seguinte, sem nome de quem errou."]],
["h","8. Revisão"],["p","Esta política é revista a cada seis meses, ou antes, se mudar a ferramenta ou a lei. Responsável: [nome]. Versão: [data]."]]},

"especificacao-microsoft":{t:"Especificação: solicitação de compras no Microsoft 365",tipo:"documento",arq:"especificacao-microsoft-365.docx",aula:"microsoft",r:"Listas, colunas, fluxo, permissões e testes, prontos para montar.",b:[
["p","Exemplo com a Distribuidora Girassol, empresa fictícia. O objetivo: nenhuma compra acima de R$ 500 sem aprovação registrada."],
["h","1. Lista “Solicitacoes”"],
["p","Crie as colunas com nome sem acento e sem espaço. O nome interno nasce assim e facilita as fórmulas. Depois mude só o título que aparece na tela."],
["t",["Coluna","Tipo","Regra"],[["Title","Texto","O que comprar. Obrigatório"],["Valor","Moeda","Maior que zero"],["Setor","Escolha","Vendas, Estoque, Administrativo. Com índice"],["Justificativa","Várias linhas","Obrigatório acima de R$ 500"],["Situacao","Escolha","Em análise, Aprovada, Recusada, Comprada. Padrão: Em análise. Com índice"],["Aprovador","Pessoa","Preenchido pelo fluxo"],["DataResposta","Data e hora","Preenchido pelo fluxo"],["Comentario","Várias linhas","Preenchido pelo fluxo"]]],
["h","2. Lista “Aprovadores”"],
["t",["Coluna","Tipo","Exemplo"],[["Title","Texto","Estoque"],["Responsavel","Pessoa","Gerente do estoque"],["Substituto","Pessoa","Quem aprova nas férias"],["Limite","Moeda","3.000"]]],
["h","3. Fluxo no Power Automate"],
["n",["Gatilho: quando um item é criado na lista Solicitacoes.","Se Valor for até 500: mudar Situacao para Aprovada, anotar “aprovação automática até R$ 500” e terminar.","Buscar o setor na lista Aprovadores. Se não achar, avisar a TI e terminar.","Se Valor passar do Limite, a aprovação vai para a diretoria.","Iniciar e aguardar uma aprovação, com item, valor, justificativa e link.","Gravar Situacao, Aprovador, DataResposta e Comentario.","Avisar quem pediu, por e-mail ou Teams.","Em caso de falha, avisar os dois donos do fluxo."]],
["p","Uma execução dura no máximo 30 dias. Passado esse prazo, a aprovação pendente expira. Crie um lembrete no terceiro dia e uma regra para o vigésimo quinto."],
["h","4. Tela no Power Apps"],
["l",["Tela 1: minhas solicitações, a mais nova primeiro, com a situação em texto e cor.","Tela 2: nova solicitação, com quatro campos.","Filtre por Situacao e por quem criou. Contagens e somas sobre listas grandes não são confiáveis na tela: deixe os totais para o painel."]],
["h","5. Permissões"],
["t",["Grupo","Solicitacoes","Aprovadores"],[["Todos","Criar e ver as próprias","Sem acesso"],["Gestores","Ver todas","Ler"],["TI e dona do processo","Controle total","Editar"]]],
["h","6. Testes antes de liberar"],
["c",["Valor 500 e valor 500,01 seguem caminhos diferentes","Setor sem aprovador avisa a TI em vez de travar","Aprovador de férias: o substituto recebe","Recusa com comentário chega a quem pediu","Uma pessoa comum não vê a solicitação de outra","O fluxo tem dois donos"]]]},

"apps-script-estoque":{t:"Código: estoque com formulário e aviso de compra",tipo:"codigo",arq:"estoque.gs",aula:"google",r:"Google Forms registra, a planilha calcula e o e-mail avisa na hora de comprar.",cod:"// Recebe o formulário, registra o movimento e avisa quando é hora de comprar.\n// Usa a planilha “controle-de-estoque”, com as abas Itens e Movimentos.\nconst AVISAR = 'compras@sua-empresa.example'; // troque pelo e-mail de quem compra\nconst PRIMEIRA_LINHA = 4;\n\n// Rode esta função uma vez, à mão. Ela cria o gatilho do formulário.\nfunction configurar() {\n  if (AVISAR.endsWith('.example')) throw new Error('Troque o e-mail em AVISAR, no alto do código, e salve antes de configurar.');\n  ScriptApp.getProjectTriggers()\n    .filter(g => g.getHandlerFunction() === 'aoEnviar')\n    .forEach(g => ScriptApp.deleteTrigger(g));\n  ScriptApp.newTrigger('aoEnviar')\n    .forSpreadsheet(SpreadsheetApp.getActive())\n    .onFormSubmit()\n    .create();\n}\n\nfunction aoEnviar(e) {\n  const campo = nome => String((e.namedValues[nome] || [''])[0]).trim();\n  const tipo = campo('Tipo');\n  const codigo = campo('Código').toUpperCase();\n  const quantidade = Number(campo('Quantidade').replace(',', '.'));\n  const documento = campo('Documento');\n\n  // Uma pessoa por vez: evita que dois envios leiam o mesmo saldo.\n  const trava = LockService.getScriptLock();\n  trava.waitLock(30000);\n  try {\n    const planilha = SpreadsheetApp.getActive();\n    const itens = planilha.getSheetByName('Itens');\n    const total = itens.getLastRow() - PRIMEIRA_LINHA + 1;\n    const codigos = itens.getRange(PRIMEIRA_LINHA, 1, total, 1).getValues().map(l => l[0]);\n    const posicao = codigos.indexOf(codigo);\n\n    if (posicao < 0 || !(quantidade > 0) || !['Entrada', 'Saída'].includes(tipo)) {\n      avisar('Movimento recusado',\n        `Tipo: ${tipo}\\nCódigo: ${codigo}\\nQuantidade: ${campo('Quantidade')}\\nDocumento: ${documento}`);\n      return;\n    }\n\n    planilha.getSheetByName('Movimentos')\n      .appendRow([new Date(), tipo, codigo, quantidade, documento]);\n    SpreadsheetApp.flush(); // recalcula as fórmulas antes de ler o saldo\n\n    const linha = itens.getRange(PRIMEIRA_LINHA + posicao, 1, 1, 12).getValues()[0];\n    const item = linha[1], ponto = linha[7], saldo = linha[8], comprar = linha[11];\n\n    if (saldo < 0) {\n      avisar(`Saldo negativo: ${item}`, `O saldo ficou em ${saldo} depois do documento ${documento}.`);\n    } else if (tipo === 'Saída' && saldo <= ponto && primeiroAvisoDoDia(codigo)) {\n      avisar(`Hora de comprar: ${item}`,\n        `Saldo: ${saldo}\\nPonto de pedido: ${ponto}\\nSugestão de compra: ${comprar}`);\n    }\n  } finally {\n    trava.releaseLock();\n  }\n}\n\nfunction primeiroAvisoDoDia(codigo) {\n  const memoria = PropertiesService.getScriptProperties();\n  const hoje = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'yyyy-MM-dd');\n  if (memoria.getProperty('aviso_' + codigo) === hoje) return false;\n  memoria.setProperty('aviso_' + codigo, hoje);\n  return true;\n}\n\nfunction avisar(assunto, texto) {\n  MailApp.sendEmail(AVISAR, assunto, texto);\n}\n",b:[
["h","Como instalar"],
["n",["Envie a planilha controle-de-estoque ao Google Drive e salve como Planilhas Google.","Crie um formulário com quatro perguntas, exatamente com estes nomes: Tipo, Código, Quantidade, Documento. Em Tipo, use Entrada e Saída.","No formulário, em Respostas, vincule à planilha.","Na planilha, abra Extensões, Apps Script. Cole o código e troque o e-mail.","Escolha a função configurar e clique em Executar. Autorize com a conta da empresa que vai ser dona do processo.","Envie uma saída de teste e confira a aba Movimentos e o e-mail."]],
["h","O que saber antes de usar"],
["l",["Este código foi testado em simulação, fora do Google. Depois de instalar, faça uma entrada, uma saída e um código errado antes de confiar nele.","O gatilho roda na conta de quem executou configurar. Se essa pessoa sair, o aviso para.","Cada execução tem no máximo 6 minutos.","O limite é de 100 destinatários de e-mail por dia em contas gmail.com e 1.500 no Google Workspace.","Erro em gatilho não aparece na tela. Veja em Execuções, no Apps Script."]]]},

"especificacao-app":{t:"Especificação do app de contagem de estoque",tipo:"documento",arq:"especificacao-do-app.docx",aula:"apps",r:"A página que o Claude Code lê antes de escrever a primeira linha.",b:[
["p","Exemplo com a Distribuidora Girassol, empresa fictícia."],
["h","1. Problema"],["p","A contagem é feita em papel e digitada depois. Leva seis horas por mês, e um terço das diferenças é erro de digitação."],
["h","2. Quem usa"],["p","Três pessoas do depósito, com celular Android, usando luva e com sinal ruim no fundo do galpão. Uma gestora, com iPhone, só acompanha."],
["h","3. Telas da primeira versão"],
["t",["Tela","O que faz","Fica de fora"],[["Entrar","E-mail e senha da empresa","Cadastro aberto ao público"],["Contagens","Lista as contagens abertas","Relatórios"],["Contar","Lê o código de barras, pede a quantidade, mostra o próximo item","Foto do produto"],["Divergências","Mostra só o que ficou fora de 5%","Ajuste automático do saldo"],["Conta","Sair e excluir minha conta","Troca de empresa"]]],
["h","4. Dados"],
["t",["Tabela","Campos"],[["itens","codigo (texto), nome, unidade, saldo"],["contagens","id, data, responsavel, situacao"],["leituras","id, contagem, codigo, quantidade, quando, aparelho, enviado (sim ou não)"]]],
["h","5. Regras"],
["l",["Funciona sem internet. As leituras ficam no aparelho e sobem quando o sinal volta.","A mesma leitura enviada duas vezes conta uma só: cada uma tem um id criado no aparelho.","Quem conta não vê o saldo do sistema.","Diferença maior que 5% abre nova contagem do item.","Nenhuma chave de serviço fica dentro do app."]],
["h","6. Pronto quando"],
["c",["Conto 20 itens em modo avião e todos aparecem depois, sem repetição","Botões funcionam com luva: no mínimo 48 pontos de altura","Fecho o app no meio e continuo de onde parei","Excluo a conta por dentro do app","Rodei em um Android e em um iPhone de verdade"]]]},

"claude-md-app":{t:"CLAUDE.md para um projeto de aplicativo",tipo:"codigo",arq:"CLAUDE.md",aula:"apps",r:"As regras da casa, para colocar na raiz do projeto.",cod:"# App de contagem de estoque\n\nLeia primeiro: docs/especificacao.md\n\n## Comandos\n- Rodar no celular: npx expo start\n- Testes: npm test\n- Tipos: npx tsc --noEmit\n\n## Regras\n- Textos da tela em português do Brasil. Datas em dd/mm/aaaa.\n- Código do produto é texto, nunca número: há zeros à esquerda.\n- Toda leitura é gravada no aparelho antes de tentar enviar.\n- Botões com pelo menos 48 pontos de altura. O usuário trabalha de luva.\n- Nenhuma chave ou senha no código do app. Serviço externo passa pelo nosso servidor.\n\n## Antes de dizer que terminou\n1. Rode os testes e a checagem de tipos.\n2. Descreva como testar em modo avião.\n3. Liste o que ficou de fora.\n\n## Pergunte antes\n- Instalar biblioteca nova\n- Pedir permissão nova ao aparelho (câmera já está aprovada)\n- Mudar a estrutura dos dados salvos\n",b:[]},

"checklist-lojas":{t:"Lista de publicação: Google Play e App Store",tipo:"documento",arq:"lista-de-publicacao-lojas.docx",aula:"apps",r:"O que costuma travar o envio, na ordem em que aparece.",b:[
["p","Regras conferidas em 23/12/2026. As lojas mudam prazos com frequência: confirme nas páginas oficiais antes de enviar."],
["h","Antes das duas"],
["c",["Política de privacidade publicada em uma página que abre sem login","Exclusão de conta por dentro do app, se ele cria contas","Conta de teste com senha para quem vai revisar","Textos, ícone e capturas de tela sem marca de terceiros","Declaração do que é coletado, incluindo o que as bibliotecas coletam","Aviso e permissão antes de enviar dado pessoal a uma IA de terceiros"]],
["h","Google Play"],
["c",["Conta de desenvolvedor: {play-conta}, uma vez","Conta de empresa: número D-U-N-S, gratuito, que pode levar semanas","Conta pessoal criada depois de 13/11/2023: teste fechado com {play-teste}","App mirando o Android 16 (API 36), exigido desde 31/08/2026","Formulário de segurança dos dados preenchido","Endereço na web para pedir a exclusão da conta"]],
["h","App Store"],
["c",["Apple Developer Program: {apple-conta} por ano","Compilado com o SDK do iOS 26, no Xcode 26. A partir de abril de 2027, SDK do iOS 27","TestFlight: até 100 pessoas da equipe e 10.000 convidados. Cada versão vale 90 dias","Primeira versão para convidados passa por revisão","O app faz algo que um site não faria: a regra 4.2 recusa apps simples demais","Rótulos de privacidade preenchidos"]],
["h","App só para a empresa"],
["l",["Android: no Brasil, desde 30/09/2026, aparelhos certificados pedem que o app venha de um desenvolvedor verificado. Há conta gratuita para até 50 aparelhos.","iPhone: TestFlight resolve o teste. Para uso contínuo, veja apps personalizados no Apple Business Manager ou a distribuição não listada."]],
["h","Depois de publicar"],
["c",["Alguém lê as avaliações e as falhas toda semana","Calendário com a renovação da Apple e a próxima exigência de versão","Pelo menos uma atualização por semestre"]]]},

"regua-de-cobranca":{t:"Régua de cobrança com mensagens prontas",tipo:"documento",arq:"regua-de-cobranca.docx",aula:"faturamento",r:"Seis mensagens, do lembrete gentil ao acordo.",b:[
["p","Cobrar bem é cobrar cedo, com calma e com dados certos. Confira o pagamento no banco antes de cada envio."],
["t",["Quando","Canal","Quem envia"],[["3 dias antes","E-mail","Financeiro"],["1 dia depois","E-mail","Financeiro"],["7 dias","Mensagem","Financeiro"],["15 dias","Telefone","Quem vendeu, junto com o financeiro"],["30 dias","E-mail formal","Gestão"],["60 dias","Proposta de acordo","Gestão, com orientação jurídica"]]],
["m","3 dias antes","Olá, [nome]! A nota [número], de R$ [valor], vence na [dia]. O boleto segue anexo. Se algo no pedido não chegou como combinado, me avise hoje para resolvermos antes."],
["m","1 dia depois","Olá, [nome]. Não localizei o pagamento da nota [número], que venceu ontem. Pode ter sido só a compensação. Se já pagou, me envie o comprovante, por favor. Se precisar de segunda via, está anexa."],
["m","7 dias","Oi, [nome], tudo bem? A nota [número], de R$ [valor], está aberta há sete dias. Aconteceu algo com a entrega ou com a nota? Consegue me dizer a data prevista de pagamento?"],
["m","15 dias, roteiro da ligação","Objetivo: sair com uma data. Pergunte se houve problema com a entrega. Ouça. Confirme o valor. Proponha duas opções: pagar tudo até [data] ou metade agora e metade em [data]. Registre por escrito no mesmo dia."],
["m","30 dias","Prezada equipe da [empresa], a nota [número], de R$ [valor], está vencida há 30 dias. Novos pedidos a prazo ficam suspensos até a regularização. Podemos combinar um parcelamento. Aguardo seu retorno até [data]."],
["m","60 dias","Prezada equipe da [empresa], propomos encerrar a pendência da nota [número] em [n] parcelas de R$ [valor], a primeira em [data]. A proposta vale até [data]. Depois disso, o caso segue para o jurídico."],
["h","Limites"],
["l",["Fale só com quem responde pelo pagamento. Nunca comente a dívida com colegas, vizinhos ou em grupo.","Se o cliente é consumidor, o artigo 42 do Código de Defesa do Consumidor proíbe expor a pessoa ao ridículo, constranger ou ameaçar.","Cobrou errado? Corrija no mesmo dia. Cobrança indevida paga pelo consumidor pode gerar devolução em dobro.","Protesto, negativação e ação judicial têm regra própria. Decida com o jurídico."]]]},

"fluxo-de-caixa":{t:"Fluxo de caixa de oito semanas",tipo:"planilha",arq:"fluxo-de-caixa.xlsx",aula:"financeiro",r:"Avisa em que semana o saldo fica abaixo do mínimo e confere o extrato."},
"controle-de-faturamento":{t:"Controle de faturamento e recebimento",tipo:"planilha",arq:"controle-de-faturamento.xlsx",aula:"faturamento",r:"Notas, atrasos por faixa, clientes e pedidos entregues sem nota."},
"controle-de-estoque":{t:"Controle de estoque com ponto de pedido",tipo:"planilha",arq:"controle-de-estoque.xlsx",aula:"estoque",r:"Saldo, aviso de compra, curva ABC e contagem física."},
"projeto-de-ia":{t:"Projeto de IA: escolha, retorno, riscos e 90 dias",tipo:"planilha",arq:"projeto-de-ia.xlsx",aula:"organizacao",r:"Da lista de ideias à decisão com números."}
};
Object.assign(window.DOCS,window.CURSO.docsExtras);
