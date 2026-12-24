# Oficina de Claude

Curso interativo, em português do Brasil, para aprender a usar as ferramentas do Claude e levar isso ao trabalho.

![Capa do curso](v/boasvindas.jpg)

## O que tem aqui

- **34 aulas em 6 assuntos** (as 8 extras levam o selo Bônus):
  - **Primeiros passos:** Conheça o Claude; Opus, Fable e esforço; Claude onde você está
  - **Pedir e conferir:** Pedir bem; Usar com juízo; Boas práticas
  - **Ferramentas do dia a dia:** Projetos e memória; Criar com artifacts; Conectores e pesquisa; Skills; Delegar tarefas inteiras
  - **Claude Duet:** Conheça o Claude Duet; Um dia com o Duet; O que pedir ao Duet (casos reais e 48 pedidos prontos); Duet com segurança
  - **Sistemas e programação:** Claude Code (duas aulas); GitHub do zero; Todos os recursos do GitHub; Claude dentro do GitHub; O que fazer com GitHub e Claude (casos reais e 36 pedidos prontos); API, agentes e MCP; Microsoft 365; Google Workspace; Apps para Android e iPhone
  - **Claude na empresa:** Projetos de IA na empresa; Claude no Excel; Claude no Word e no PowerPoint; Outlook e os quatro juntos (30 pedidos prontos); Rotinas administrativas (48 pedidos prontos); Claude Duet no Office e no administrativo; Financeiro; Faturamento; Estoque
- **70 vídeos curtos**, com legenda, transcrição e perguntas no meio
- **Exercícios com gabarito**, quizzes, um desafio final, simuladores e um laboratório de branches
- **Barra de progresso** em cada aula, com todas as aulas do assunto, e a tela “Meu progresso”
- **Entrada por e-mail cadastrado** e painel do administrador, opcionais ([como ligar](acesso/LEIA.md))
- **28 arquivos para adaptar:** planilhas de Excel com fórmulas, documentos de Word e códigos

## Como abrir

**No navegador:** https://rodolfolmia.github.io/Oficina-de-Claude/

**No computador:** baixe o repositório em **Code, Download ZIP**, descompacte e abra o `index.html`. Não precisa instalar nada. A internet é usada só para as fontes e para gerar os arquivos de Excel e Word.

**Progresso:** sem a entrada por e-mail, ele fica só no navegador de cada pessoa. Com ela ligada, as etapas feitas e as notas vão para a planilha de quem administra o curso; o texto dos exercícios continua só no navegador.

## Como está organizado

| Arquivo | Conteúdo |
|---|---|
| `index.html` | a página |
| `curso.js` | as 13 aulas principais, o guia e o desafio |
| `duet.js` | as 4 aulas do Claude Duet, os 48 pedidos e os 3 documentos delas |
| `github.js` | as 4 aulas de GitHub, os 36 pedidos e os 4 documentos delas |
| `escritorio.js` | as 5 aulas de Office, administrativo e Duet no escritório, os 78 pedidos e os 5 documentos delas |
| `bonus.js` | as 8 aulas bônus, os 6 assuntos, os exercícios, o glossário e as trilhas por perfil |
| `docs.js`, `planilhas.js` | os documentos, os códigos e as planilhas da biblioteca |
| `extras.js` | leitor de documentos, exercícios e simuladores |
| `trilha.js` | barra de progresso, trilhas e “Meu progresso” |
| `acesso.js`, `config.js`, `acesso/` | entrada por e-mail, painel do administrador e o código da planilha |
| `videos.js`, `v/` | falas, tempos, capas e vídeos |
| `kit/` | roteiros e programas para refazer os vídeos e as planilhas ([instruções](kit/LEIA.txt)) |

## Avisos

- Curso independente, sem vínculo com a Anthropic. Os textos são originais, e cada aula aponta para as fontes oficiais.
- As pessoas, as conversas e a Distribuidora Girassol são fictícias. A narração usa voz sintética.
- Preços, planos e regras mudam. O conteúdo foi conferido em dezembro de 2026.
- O curso não substitui orientação contábil, fiscal ou jurídica.
- O código do Google, o da aula e o da entrada por e-mail, foi testado só em simulação, e a fórmula do Power Apps não foi executada. A receita do GitHub Actions teve só a sintaxe conferida. Teste com dados fictícios antes de usar.

## Créditos

Narração: [Kokoro](https://github.com/thewh1teagle/kokoro-onnx). Arquivos gerados com [ExcelJS](https://github.com/exceljs/exceljs) e [docx](https://github.com/dolanmiu/docx). Fontes: Familjen Grotesk e Figtree.
