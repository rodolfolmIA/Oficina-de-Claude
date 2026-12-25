# IA do Zero ao Especialista: entrada por e-mail e painel do administrador

Com esta parte ligada, quem recebe o link do curso informa o e-mail. Só entra quem você cadastrou, e o progresso de cada pessoa aparece para ela e para você.

O controle fica em uma **planilha do Google na sua conta**. É gratuito e leva cerca de 10 minutos. Use um computador.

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
4. O Google mostra uma caixa para cada permissão. **Marque todas** e clique em **Continuar** ou **Permitir**. O código usa três: planilhas, envio de e-mail (para o código de entrada) e o endereço da sua conta (para saber quem é o administrador). Se uma ficar desmarcada, execute **preparar** de novo: o Google pede a que faltou.

Volte à planilha. Devem existir as abas **Acessos**, **Progresso** e **Configurações**, com o seu e-mail na primeira.

### 4. Coloque o serviço no ar

1. No Apps Script, clique em **Implantar, Nova implantação**.
2. Na engrenagem, escolha **App da Web**.
3. Em **Executar como**, deixe **Eu**.
4. Em **Quem pode acessar**, escolha **Qualquer pessoa**. Não escolha “Qualquer pessoa com Conta do Google”: a entrada deixaria de funcionar.
5. Clique em **Implantar** e copie o endereço do **App da Web**, que termina em `/exec`.

Para conferir, abra esse endereço no navegador. Deve aparecer: *IA do Zero ao Especialista: o serviço de acesso está no ar.* Se ele disser que a planilha ainda não está pronta, volte ao passo 3.

### 5. Ligue o curso ao serviço

1. Abra [config.js](../config.js) aqui no GitHub e clique no lápis.
2. Cole o endereço entre as aspas de `api:''`.
3. Clique em **Commit changes**. O site se atualiza em alguns minutos.

O endereço pode ficar público: sem um e-mail cadastrado ele não mostra nada. A lista de e-mails e o link da planilha não devem ir para o GitHub.

### 6. Entre no painel

Abra **https://rodolfolmia.github.io/IA-do-Zero-ao-Especialista/#admin**, informe o e-mail da sua conta do Google e o código que chegar.

## No dia a dia

| Para | Faça |
|---|---|
| Liberar alguém | No painel, escreva os e-mails, um por linha, e clique em **Liberar acesso**. Depois clique em **Copiar convite** e mande por WhatsApp ou e-mail. O curso não envia o convite sozinho. |
| Ver o progresso | No painel, cada pessoa tem uma barra, a última aula e o último acesso. **Ver trilha** abre aula por aula. Aula que a pessoa marcou como assistida conta como concluída, também para o certificado. O painel mostra quantas ficaram sem o quiz. |
| Pausar ou liberar de novo | Em **Ver trilha**, no fim da lista. Vale no próximo contato da pessoa com o serviço. |
| Apagar os dados de alguém | Em **Ver trilha**, **Remover e apagar progresso**. |
| Cadastrar pela planilha | Na aba **Acessos**, basta o e-mail na primeira coluna. |
| Pedir para todos entrarem de novo | Na planilha, menu **IA do Zero ao Especialista, Desconectar todo mundo**. |

A pessoa continua conectada por 90 dias no mesmo navegador. O painel pede código a cada 7 dias.

## O que esta entrada protege

- **Com código por e-mail (como vem):** a pessoa prova que o e-mail é dela com um código de 6 números. Uma conta Gmail comum envia até 100 e-mails por dia. Para uma turma maior no mesmo dia, libere aos poucos.
- **Sem código:** basta digitar um e-mail da lista. Quem souber o e-mail de um colega entra como ele e vê o progresso dele. Você liga e desliga em **Configurações**, no painel.
- **A lista responde.** Quem digita um e-mail descobre se ele está cadastrado, porque a tela avisa.
- **O conteúdo não fica secreto.** Este repositório é público, e quem souber procurar lê os arquivos das aulas sem passar pela entrada. Ela serve para organizar a turma e acompanhar o progresso. Para fechar o curso de verdade, use a [entrada protegida com o Cloudflare](CLOUDFLARE.md).

## Dados das pessoas

A planilha guarda e-mail, nome (se você escreveu), etapas feitas, aulas marcadas como assistidas ou não, notas dos quizzes, do desafio e do projeto final, perguntas para rever e datas do primeiro e do último acesso. O texto dos exercícios e do projeto não sai do navegador da pessoa. A tela de entrada e a página “Privacidade” do curso avisam isso. Compartilhe a planilha só com quem precisa e apague os dados de quem pedir.

## Se algo não funcionar

| O que aparece | O que fazer |
|---|---|
| “Não consegui falar com o servidor do curso” | Abra o endereço `/exec` em uma janela anônima. Se pedir login, a implantação não está em **Qualquer pessoa**: refaça o passo 4. Conta de empresa ou escola pode bloquear essa opção; use uma conta Gmail comum. |
| O Apps Script dá erro ao abrir ou ao pedir permissão | Veja se o navegador está com mais de uma conta do Google. Se estiver, use uma janela anônima só com a conta da planilha. |
| O curso abre sem pedir e-mail | O `config.js` está vazio ou o site ainda não se atualizou. Espere alguns minutos e recarregue. |
| O código não chega | Olhe no spam. O limite é de 5 códigos por hora para cada e-mail. |
| “O limite de e-mails de hoje acabou” | A conta do Google chegou ao limite do dia. Espere até amanhã ou desligue o código por um tempo, no painel. |
| Mudei o código e nada aconteceu | **Implantar, Gerenciar implantações**, lápis, **Versão: Nova versão**, **Implantar**. Assim o endereço continua o mesmo. |

O serviço foi testado em simulação, com o mesmo código rodando em um Google simulado. O primeiro teste em uma conta de verdade é o seu: faça os passos acima e entre com um segundo e-mail antes de mandar o convite para a turma.
