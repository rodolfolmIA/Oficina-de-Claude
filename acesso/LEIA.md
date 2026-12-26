# IA do Zero ao Especialista: entrada por e-mail, convites e painel do administrador

Com esta parte ligada, quem abre o curso informa o e-mail. Só entra quem você aprovou, e o progresso de cada pessoa aparece para ela e para você. Você convida por nome e e-mail, e cada aluno pode convidar também: a entrada sempre espera a sua aprovação.

O controle fica em uma **planilha do Google na sua conta**. É gratuito e leva cerca de 10 minutos. Use um computador.

**Já tem a planilha funcionando?** Vá direto para [Atualizar a planilha](#atualizar-a-planilha).

## Ligar pela primeira vez

### 1. Crie a planilha

Se o seu navegador tem mais de uma conta do Google aberta, faça tudo em uma **janela anônima**, só com a conta que vai administrar o curso. O Google [não dá suporte a várias contas abertas ao mesmo tempo](https://developers.google.com/apps-script/guides/projects) no Apps Script.

Abra [sheets.new](https://sheets.new) nessa conta. Dê um nome, por exemplo **IA do Zero ao Especialista: acessos**.

### 2. Cole o código

1. Na planilha, abra **Extensões, Apps Script**.
2. Apague o que estiver no arquivo `Código.gs`.
3. Copie tudo de [Codigo.gs](Codigo.gs) (botão **Copy raw file**, no alto do arquivo) e cole.
4. Clique no disquete, **Salvar projeto**.

### 3. Prepare a planilha

1. Na barra de cima do Apps Script, escolha a função **preparar** e clique em **Executar**.
2. O Google pede permissão. Clique em **Revisar permissões** e escolha a sua conta.
3. Aparece o aviso “O Google não verificou este app”. É o esperado: o app é o código que você acabou de colar, e ele não passou por revisão. Clique em **Avançado** e depois em **Acessar (nome do projeto)**.
4. O Google mostra uma caixa para cada permissão. **Marque todas** e clique em **Continuar** ou **Permitir**. O código usa três: planilhas, envio de e-mail (para os convites e o código de entrada) e o endereço da sua conta (para saber quem é o administrador). Se uma ficar desmarcada, execute **preparar** de novo: o Google pede a que faltou.

Volte à planilha. Devem existir as abas **Acessos**, **Progresso**, **Configurações** e **Convites**, com o seu e-mail na primeira.

### 4. Coloque o serviço no ar

1. No Apps Script, clique em **Implantar, Nova implantação**.
2. Na engrenagem, escolha **App da Web**.
3. Em **Executar como**, deixe **Eu**.
4. Em **Quem pode acessar**, escolha **Qualquer pessoa**. Não escolha “Qualquer pessoa com Conta do Google”: a entrada deixaria de funcionar.
5. Clique em **Implantar** e copie o endereço do **App da Web**, que termina em `/exec`.

Para conferir, abra esse endereço no navegador. Deve aparecer: *IA do Zero ao Especialista: o serviço de acesso está no ar. Versão 2.* Se ele disser que a planilha ainda não está pronta, volte ao passo 3.

### 5. Ligue o curso ao serviço

1. Abra [config.js](../config.js) aqui no GitHub e clique no lápis.
2. Cole o endereço entre as aspas de `api:''`.
3. Clique em **Commit changes**. O site se atualiza em alguns minutos.

O endereço pode ficar público: sem um e-mail cadastrado ele não mostra nada. A lista de e-mails e o link da planilha não devem ir para o GitHub.

### 6. Entre no painel

Abra **https://rodolfolmia.github.io/IA-do-Zero-ao-Especialista/#admin**, informe o e-mail da sua conta do Google e o código que chegar.

## Atualizar a planilha

Faça isto quando o painel disser que falta trocar o código, ou quando este guia falar de uma versão mais nova que a sua. Nada se perde: a lista, o progresso e as configurações continuam, e ninguém precisa entrar de novo.

1. Abra a planilha e vá em **Extensões, Apps Script**.
2. Clique dentro do código, selecione tudo (Ctrl+A) e apague.
3. Copie tudo de [Codigo.gs](Codigo.gs) (botão **Copy raw file**, no alto do arquivo) e cole no lugar.
4. Clique no disquete, **Salvar projeto**.
5. Clique em **Implantar, Gerenciar implantações** e depois no lápis.
6. Em **Versão**, escolha **Nova versão** e clique em **Implantar**.

Não use “Nova implantação”: ela cria outro endereço, e o curso continuaria falando com o antigo.

Para conferir, abra o endereço que termina em `/exec`. Deve aparecer *no ar. Versão 2.* A aba **Convites** aparece sozinha, no primeiro convite. As permissões são as mesmas de antes. Se o Google pedir de novo, aceite.

## Convites

1. **Alguém convida.** Você, no painel, em **Convidar uma pessoa**, com nome e e-mail. Um aluno, em **Meu progresso, Convidar uma pessoa**.
2. **A pessoa responde.** Ela recebe um e-mail com um botão, vê quem convidou e aceita ou recusa. O convite vale 30 dias.
3. **Você aprova.** Chega um e-mail para você com o botão **Abrir o pedido**. O mesmo pedido fica no alto do painel, em **Esperando a sua aprovação**.
4. **A pessoa entra.** Com a aprovação, ela vai para a aba **Acessos** e recebe o endereço do curso por e-mail.

Cada aluno pode enviar **2 convites por mês**. O mês é o do calendário, e todo convite enviado conta, mesmo sem resposta. Para mudar o número, ou desligar com 0, use **Configurações**, no painel. Você não tem limite por mês.

| Situação | O que quer dizer |
|---|---|
| enviado | O e-mail saiu, e a pessoa ainda não respondeu. Depois de 30 dias, o painel mostra que venceu. |
| aceito | A pessoa aceitou e espera a sua decisão. Ela ainda não entra. |
| aprovado | Está na aba **Acessos**. |
| não aprovado | Você não aprovou, e a pessoa não recebe e-mail. Dá para mudar de ideia em **Convites encerrados**. |
| recusado | A pessoa não quis. O e-mail dela é apagado, e o curso não a convida de novo. |
| cancelado | Você cancelou antes da resposta. O link do e-mail deixa de funcionar. |

Decida pelo painel ou pelo e-mail. Trocar a palavra na aba **Convites** não libera a entrada nem avisa a pessoa.

**De onde os e-mails saem.** Convites, avisos e códigos saem do seu endereço do Google, com o nome do curso. Quem recebe vê esse endereço, e as respostas chegam na sua caixa de entrada. Cada pessoa convidada usa quatro e-mails: o convite, o aviso para você, a aprovação e o código de entrada. Uma conta Gmail comum [envia até 100 por dia](https://developers.google.com/apps-script/guides/services/quotas), e os 10 últimos ficam guardados para os códigos: convite de aluno não gasta esses.

**Convide só quem espera o convite.** O Gmail [proíbe mensagem comercial que a pessoa não pediu](https://support.google.com/mail/answer/16734397?hl=en) e pode desativar a conta de quem descumpre a regra.

## No dia a dia

| Para | Faça |
|---|---|
| Convidar alguém | No painel, em **Convidar uma pessoa**, escreva o nome e o e-mail. O curso envia o convite. |
| Aprovar uma entrada | No e-mail de aviso, clique em **Abrir o pedido**. Ou, no painel, em **Esperando a sua aprovação**. O menu mostra quantos pedidos esperam: **Painel (2)**. |
| Mandar o convite por WhatsApp | No painel, em **Convites sem resposta**, clique em **Copiar convite**. O link vale só para aquela pessoa. |
| Liberar uma turma de uma vez | No painel, abra **Liberar direto, sem convite**, escreva os e-mails, um por linha, e clique em **Liberar acesso**. Aqui não há aceite nem aprovação, e o curso não envia e-mail: clique em **Copiar aviso com o link** e mande você. |
| Mudar os convites dos alunos | No painel, em **Configurações**, escolha quantos cada aluno pode enviar por mês. |
| Ver o progresso | No painel, cada pessoa tem uma barra, a última aula e o último acesso. **Ver trilha** abre aula por aula. Aula que a pessoa marcou como assistida conta como concluída, também para o certificado. O painel mostra quantas ficaram sem o quiz. |
| Pausar ou liberar de novo | Em **Ver trilha**, no fim da lista. Vale no próximo contato da pessoa com o serviço. |
| Apagar os dados de alguém | Em **Ver trilha**, **Remover e apagar progresso**. O convite da pessoa também é apagado. |
| Cadastrar pela planilha | Na aba **Acessos**, basta o e-mail na primeira coluna. |
| Pedir para todos entrarem de novo | Na planilha, menu **IA do Zero ao Especialista, Desconectar todo mundo**. |

A pessoa continua conectada por 90 dias no mesmo navegador. O painel pede código a cada 7 dias.

## O que esta entrada protege

- **Com código por e-mail (como vem):** a pessoa prova que o e-mail é dela com um código de 6 números. Uma conta Gmail comum envia até 100 e-mails por dia. Para uma turma maior no mesmo dia, libere aos poucos.
- **Sem código:** basta digitar um e-mail da lista. Quem souber o e-mail de um colega entra como ele e vê o progresso dele. Você liga e desliga em **Configurações**, no painel.
- **Convite não é entrada.** O link do convite só serve para aceitar ou recusar. Quem recebe um link encaminhado não entra no lugar da pessoa: o código vai para o e-mail convidado.
- **O e-mail de aviso aprova.** Quem abre o botão **Abrir o pedido** pode aprovar aquele pedido, sem entrar no painel. Não encaminhe esse e-mail.
- **A lista responde.** Quem digita um e-mail descobre se ele está cadastrado ou tem um convite aberto, porque a tela avisa.
- **O conteúdo não fica secreto.** Este repositório é público, e quem souber procurar lê os arquivos das aulas sem passar pela entrada. Ela serve para organizar a turma e acompanhar o progresso. Para fechar o curso de verdade, use a [entrada protegida com o Cloudflare](CLOUDFLARE.md).

## Dados das pessoas

A planilha guarda e-mail, nome (se você escreveu), etapas feitas, aulas marcadas como assistidas ou não, notas dos quizzes, do desafio e do projeto final, perguntas para rever e datas do primeiro e do último acesso. Dos convites, ela guarda nome, e-mail, quem convidou, a situação e as datas. O texto dos exercícios e do projeto não sai do navegador da pessoa. A tela de entrada e a página “Privacidade” do curso avisam isso. Compartilhe a planilha só com quem precisa e apague os dados de quem pedir.

Convite sem resposta, cancelado ou não aprovado some da planilha depois de 90 dias. Quando alguém recusa, o e-mail é apagado na hora, e o nome, depois de 90 dias. Fica só um código que não mostra o e-mail, para o curso não convidar a pessoa de novo.

## Se algo não funcionar

| O que aparece | O que fazer |
|---|---|
| “Não consegui falar com o servidor do curso” | Abra o endereço `/exec` em uma janela anônima. Se pedir login, a implantação não está em **Qualquer pessoa**: refaça o passo 4. Conta de empresa ou escola pode bloquear essa opção; use uma conta Gmail comum. |
| O Apps Script dá erro ao abrir ou ao pedir permissão | Veja se o navegador está com mais de uma conta do Google. Se estiver, use uma janela anônima só com a conta da planilha. |
| O painel diz que falta trocar o código da planilha | Siga [Atualizar a planilha](#atualizar-a-planilha). Até lá, a entrada, o progresso e a liberação direta continuam funcionando. |
| O convite não chegou | Peça para a pessoa olhar no spam. Se não estiver lá, clique em **Copiar convite**, no painel, e mande por WhatsApp. |
| “Existe um convite para este e-mail, mas falta aceitar” | A pessoa tentou entrar antes de aceitar. Ela precisa abrir o e-mail do convite. Se ela não achar, use **Copiar convite**. |
| A pessoa recusou e mudou de ideia | Use **Liberar direto, sem convite**. |
| O curso abre sem pedir e-mail | O `config.js` está vazio ou o site ainda não se atualizou. Espere alguns minutos e recarregue. |
| O código não chega | Olhe no spam. O limite é de 5 códigos por hora para cada e-mail. |
| “O limite de e-mails de hoje acabou” | A conta do Google chegou ao limite do dia. Espere até amanhã ou desligue o código por um tempo, no painel. |
| Mudei o código e nada aconteceu | Faltou publicar: **Implantar, Gerenciar implantações**, lápis, **Versão: Nova versão**, **Implantar**. Assim o endereço continua o mesmo. |

A entrada por e-mail já roda no site do curso. Os convites foram testados em simulação, com o mesmo código rodando em um Google simulado. Antes de convidar a turma, mande um convite para um segundo e-mail seu, aceite e aprove.
