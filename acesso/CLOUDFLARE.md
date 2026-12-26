# IA do Zero ao Especialista: entrada protegida com o Cloudflare

Hoje o curso é público: quem tem o link abre tudo. Este guia põe uma porta de verdade na frente da página, dos vídeos e dos arquivos. Quem não está na sua lista não recebe nada, nem procurando o endereço de um arquivo.

A porta funciona com um **código por e-mail**: a pessoa escreve o e-mail, recebe um código e entra. Não há senha para guardar.

> Os passos foram conferidos na documentação do Cloudflare em 24/12/2026, e não em uma conta de verdade. Os menus podem mudar. O passo 5 é o que garante: só mande o link depois dele.

## Antes de começar

- Uma conta no [Cloudflare](https://dash.cloudflare.com/). O plano gratuito serve para uma turma pequena. Veja quantas pessoas ele atende hoje na [página de planos do Zero Trust](https://www.cloudflare.com/plans/zero-trust-services/).
- A sua conta do GitHub, onde o curso está.
- A lista dos e-mails de quem vai entrar.

## 1. Publique o curso no Cloudflare Pages

1. No painel do Cloudflare, abra **Workers & Pages** e clique em **Create application**.
2. No fim da página, siga para o Cloudflare Pages (**Get started** ou **Continue to Pages**) e escolha **Import an existing Git repository**.
3. Escolha **GitHub**, autorize só o repositório do curso e clique em **Begin setup**.
4. Em **Project name**, escreva o nome que vai virar o endereço, como `ia-do-zero`. Ele não pode ser trocado depois.
5. Em **Production branch**, deixe `main`. Deixe **Framework preset**, **Build command** e **Build output directory** em branco: o curso já está pronto e não precisa ser montado.
6. Clique em **Save and Deploy** e espere o endereço, como `ia-do-zero.pages.dev`.

**Ainda está aberto.** Não mande esse link para ninguém.

## 2. Feche a porta

O botão do Cloudflare protege primeiro só os endereços de prévia. O endereço principal pede um passo a mais.

1. No projeto, abra **Settings** e clique em **Enable access policy**. Na primeira vez, o Cloudflare pede um nome para a equipe e um plano: escolha o gratuito.
2. Clique em **Manage**, ao lado da política criada.
3. Em **Access, Applications**, escolha o projeto e clique em **Configure**.
4. Em **Public hostname**, no campo **Subdomain**, apague o asterisco (`*`) e clique em **Save**. Se der erro, mude o nome em **Application name** e salve de novo.
5. Volte ao projeto, em **Settings, General**, e clique em **Enable access policy** outra vez.
6. Confira que existem duas aplicações: `ia-do-zero.pages.dev` e `*.ia-do-zero.pages.dev`.

Pulou o item 4 ou o 5? Então uma das duas portas ficou aberta.

## 3. Ligue o código por e-mail

1. Abra **Zero Trust, Integrations, Identity providers**.
2. Clique em **Add new identity provider** e escolha **One-time PIN**.

## 4. Diga quem entra

1. Abra **Zero Trust, Access controls, Policies** e clique em **Add a policy**.
2. Dê o nome **Turma**. Em **Action**, escolha **Allow**. Em **Session duration**, escolha quanto tempo a pessoa fica conectada, até um mês.
3. Na regra **Include**, escolha **Emails** e escreva os e-mails da turma, com o seu. Salve.
4. Em **Access controls, Applications**, edite a aplicação do endereço principal (sem asterisco) e ponha nela a política **Turma**.
5. Na aplicação das prévias (com asterisco), deixe só você. As prévias mostram mudanças que ainda não foram aprovadas.

O tempo padrão de conexão é de 24 horas. Para a pessoa não pedir código todo dia, aumente também em **Access controls, Access settings, Set your global session duration**.

## 5. Prove que está fechado

Abra uma **janela anônima**, sem entrar em nenhuma conta, e teste cada endereço:

| Endereço | O que deve aparecer |
|---|---|
| `https://ia-do-zero.pages.dev/` | a tela de entrada do Cloudflare |
| `https://ia-do-zero.pages.dev/curso.js` | a mesma tela, e nunca o texto das aulas |
| `https://ia-do-zero.pages.dev/v/boasvindas.mp4` | a mesma tela, e nunca o vídeo |
| um endereço de prévia, em **Deployments** | a mesma tela |

Depois teste as pessoas:

- **Um e-mail fora da lista.** A tela diz que o código foi enviado, mas ele não chega. É assim mesmo: o Cloudflare não conta quem está na lista.
- **Um e-mail da lista.** O código chega, vale 10 minutos e só funciona uma vez.

Um dos testes falhou? Volte ao passo 2.

## 6. Feche as portas antigas

A porta nova não adianta se as cópias antigas continuarem abertas.

1. **GitHub.** No repositório, abra **Settings, General**, vá até **Danger Zone** e troque a visibilidade para **Private**. No plano gratuito, isso também tira do ar o site antigo, do GitHub Pages. O Cloudflare continua funcionando, porque aceita repositório privado. Cópias públicas (forks) que outras pessoas fizeram continuam públicas.
2. **Página no Claude.** Abra o curso no Claude, clique em compartilhar e deixe só para você.
3. **Endereço.** Em `marca.js`, troque `site` pelo endereço novo. Faça o mesmo no `README.md`, no [guia da entrada por e-mail](LEIA.md) e na linha `SITE` de `acesso/Codigo.gs`, que os convites usam. Dentro de `kit/`, rode `node conferir.js` para ver se sobrou algum. Se você usa a planilha, [troque o código dela](LEIA.md#atualizar-a-planilha) também.
4. **Privacidade.** O Cloudflare registra quem entrou e quando. Conte isso à turma e acrescente na página “Privacidade”, em `paginas.js`.

O que já foi baixado ou copiado enquanto o curso estava aberto não volta.

## 7. Acompanhe a turma

O Cloudflare cuida da porta, mas não sabe quem estudou o quê. Para ver o progresso de cada pessoa, ligue também a [entrada por e-mail](LEIA.md), que grava em uma planilha sua. A pessoa informa o e-mail duas vezes no primeiro dia: uma na porta e outra no curso.

**Convites.** O convite por e-mail abre uma página do curso, e a porta do Cloudflare vem antes dela. Acrescente o e-mail da pessoa na política **Turma** antes de convidar. E desligue os convites dos alunos no painel do curso, em **Configurações**, com 0: quem eles convidassem ficaria parado na porta.

## No dia a dia

| Para | Faça |
|---|---|
| Liberar alguém | **Access controls, Policies, Turma**: acrescente o e-mail. |
| Tirar alguém | Apague o e-mail da política. Depois, em **Team & Resources, Users**, encerre a sessão da pessoa (**Revoke**). |
| Atualizar o curso | Mude no GitHub. O Cloudflare publica sozinho. |

## Limites do plano gratuito do Pages

São 20 mil arquivos por site, 25 MB por arquivo e 500 publicações por mês. O curso tem menos de 250 arquivos, e nenhum chega a 10 MB.

## Se algo não funcionar

| O que acontece | O que fazer |
|---|---|
| O site abre sem pedir e-mail | Falta o passo 2.4. O asterisco ainda está no endereço, e só as prévias estão fechadas. |
| A prévia abre sem pedir e-mail | Falta o passo 2.5. |
| O código não chega | Confira se o e-mail está na política **Turma**, letra por letra. Olhe no spam: o remetente é `noreply@notify.cloudflare.com`. |
| Aparece erro 404 | O `index.html` precisa estar na primeira pasta do repositório. |

## Fontes

- [Proteger o endereço pages.dev](https://developers.cloudflare.com/pages/platform/known-issues/#enable-access-on-your-pagesdev-domain)
- [Endereços de prévia](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
- [Código por e-mail (One-time PIN)](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/)
- [Políticas de acesso](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/policy-management/)
- [Limites do Pages](https://developers.cloudflare.com/pages/platform/limits/)
- [Trocar a visibilidade de um repositório](https://docs.github.com/pt/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)
