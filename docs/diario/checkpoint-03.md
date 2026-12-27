# Diário agêntico · checkpoint 03

## Ferramenta de IA utilizada

- **Claude Code** (CLI, modelo Claude Sonnet 5.5): protótipo HTML, ADR 0002, tags e documentação inicial (09/12/2026), e criação das interfaces e documentação de design com o servidor MCP do Figma e ADR 0003 (15/12/2026).
- **Google Antigravity** (modelo Gemini Carbon): formalização das validações e decisões da Product Owner sobre as interfaces e conteúdos padrão do MVP (23/12/2026, issue #24). No checkpoint 02 também foi utilizado Google Antigravity (modelos Gemini e Claude Opus), conforme o [diário do checkpoint 02](checkpoint-02.md).

O `AGENTS.md` cita Claude Code, Copilot, Cursor e Kiro como ferramentas possíveis; apenas Claude Code e Google Antigravity foram usadas de fato, segundo os registros.

## 09/12/2026 · Leitura do feedback da issue #18

- **Pedido:** o Tech Lead pediu para verificar o repositório contra a [issue #18](https://github.com/EvangelistaR/bella-data/issues/18) (feedback do professor).
- **O que o agente fez:** comparou cada ponto da issue com o repositório e listou o que faltava: tags, `prototype/`, ADR do design system, diário do checkpoint 03, evidências de discovery, teste com usuários, proteção da `main`.
- **Onde errou:** o primeiro comando para ler a issue voltou vazio e foi preciso repetir com outro formato. Ao listar as pendências, a numeração da tabela mostrada ao Tech Lead diferiu da do plano interno, o que gerou uma pergunta de esclarecimento.
- **Intervenção do POD:** o Tech Lead pediu foco nas tags e depois em criar tudo o que estava pendente, deixando o teste com usuários em aberto.

## 09/12/2026 · Tags de checkpoint

- **Pedido:** criar as tags associando-as aos labels dos PRs.
- **O que o agente fez:** criou e publicou `checkpoint-01` em `013624b` (último PR com o label, #3, que já contém o #4) e `checkpoint-02` em `8e7297c` (merge do PR #20, depois que o Tech Lead o mesclou). A `checkpoint-03` fica para o commit final do checkpoint.
- **Onde o agente se conteve:** o `AGENTS.md` proíbe o agente de criar tags de checkpoint. O agente só criou depois do pedido explícito do Tech Lead, perguntou em qual commit ficaria a `checkpoint-02` e só publicou após autorização. Não fez merge do PR #20.

## 09/12/2026 · Protótipo, ADR 0002 e documentação do checkpoint

- **O que o agente fez:** criou `prototype/` (6 telas HTML com CSS próprio, dados fictícios, cada tela citando a HU de origem), o [ADR 0002](../adr/0002-design-system.md) (design system em CSS puro com *design tokens*), a regra de interface no `AGENTS.md` (v3) e este diário. Preencheu a seção 1.1 e 1.2 do [AI Canvas](../produto/ai-canvas.md) (o que só a IA resolve e o fluxo principal para o checkpoint 05) como **proposta**. Criou modelos vazios para o [teste com usuários](../produto/teste-usuarios-cp03.md) e as [evidências de discovery](../produto/evidencias-discovery.md).
- **Onde o agente interpretou:** escolheu CSS próprio em vez de Tailwind ou Bootstrap por não exigir dependência nova (o `AGENTS.md` exige ADR para isso); o ADR está como **Proposta**, aguardando o Tech Lead. Escolheu as HUs do fluxo da hipótese (HU08 a HU12 e HU21 a HU24) para o protótipo, incluindo Should Have (HU23, HU24) porque fazem parte da hipótese de confirmação pelo lembrete.
- **Onde o agente se conteve:** não inventou usuários, respostas de discovery ou resultados de teste. A conformidade de acessibilidade do protótipo foi apenas calculada (contraste mínimo de 4,66:1 nos pares de cor), não medida com ferramenta. A resposta sobre o que só a IA resolve é proposta e pode concluir que o assistente não é essencial.
- **Intervenção do POD:** o Tech Lead escolheu deixar o teste com usuários em aberto e pediu só modelos vazios.

## 15/12/2026 · Interfaces no Figma a partir das regras de negócio

- **Pedido:** o Tech Lead pediu o briefing "Criação de Interfaces no Figma a partir das Regras de Negócio": analisar o repositório, propor arquitetura de informação e sistema de design, construir as telas no arquivo Figma existente e entregar a documentação em `docs/design/`. Rodou em etapas, com aprovação a cada uma (análise, fichas das telas, ADR 0003, escrita no Figma).
- **O que o agente fez:** produziu `docs/design/01` a `06` (análise e inventário, arquitetura de informação, fichas das 29 telas, sistema de design, matriz de rastreabilidade e relatório de validação) e o [ADR 0003](../adr/0003-design-system-web-e-navegacao.md), que complementa o ADR 0002. No Figma, só acrescentou: dez páginas novas, 13 componentes, 6 ícones, a coleção de variáveis "BellaData · Situações", 29 telas (mobile e web), as páginas de arquitetura e de fluxos e o protótipo clicável. Nada do que já existia foi alterado.
- **Onde o agente se conteve:** não desenhou inteligência operacional (item em discussão), seletor de clínicas (PA05, Won't Have) nem tela sem HU (T17 foi removida). Marcou como suposição o que a especificação não cobre: marcação de presença e ausência, origem do valor do contrato, CPF depois do cadastro, convite de usuários, lista de pacientes, remarcação com reserva expirada, leitura do administrador sobre dados clínicos. Retirou da T04 uma mensagem de e-mail de confirmação que não está na especificação.
- **Erros do agente:** textos cortados e sobreposição em várias telas, ícones repetidos em campos e itens de menu, e uma cor de fundo de etiqueta proposta fora do sistema (aprovada depois pelo Tech Lead). Corrigidos após conferência por captura de tela. Uma chamada de pontos de partida do protótipo falhou e deixou fluxos com nome padrão; foram renomeados.
- **Intervenção do POD / Tech Lead:** definiu que "Proprietário" é o Administrador e que ele vê todos os dados clínicos; recusou o seletor de clínicas e a premissa sem HU; fixou os nomes das situações (Agendamento Confirmado, Presença confirmada, Ausente, Cancelado); definiu a sessão única, a recusa do segundo acesso e o uso do Devise; aprovou o ADR 0003 condicionado ao design system do Figma, as cores novas das etiquetas e a Inter hospedada localmente; autorizou a escrita no arquivo Figma.
- **Pendente (em 15/12):** validação e aprovação do Product Owner das lacunas listadas em `docs/design/06-relatorio-de-validacao.md` *(resolvidas em 23/12/2026, issue #24)*; ADR do Devise pelo Tech Lead (o ADR 0002 e o ADR 0003 foram aprovados em 15/12/2026); janela compacta e administração em mobile; interações da recepção em web, T02 e canais externos no protótipo; discussão da inteligência operacional (`PA20`).
- **IA e ferramenta utilizadas:** Claude Code (Claude Sonnet 5.5) com o servidor MCP do Figma.

## 23/12/2026 · Validações e decisões da Product Owner sobre as interfaces (issue #24)

- **Pedido:** a Product Owner pediu para resolver a [issue #24](https://github.com/EvangelistaR/bella-data/issues/24), que reunia as 15 validações, lacunas e formalizações deixadas pelo trabalho de interfaces do checkpoint 03.
- **O que o agente fez:** leu a issue #24, os documentos de design (`docs/design/01` a `06`), o [ADR 0003](../adr/0003-design-system-web-e-navegacao.md), a especificação funcional e os documentos de `docs/produto/`; conferiu na especificação a `RN30/PD02` e a `RN24` citada no rodapé da T27; conduziu duas rodadas de perguntas objetivas com a PO para colher todas as decisões de negócio sem inventar regras; e atualizou `docs/specs/especificacao-funcional.md`, `docs/produto/` (`PRD.md`, `moscow.md`, `ai-canvas.md`, `hipotese.md`), `docs/design/` (`01`, `02`, `03`, `05`, `06`), o ADR 0003 e este diário.
- **Onde o agente se conteve e onde ajustou execução:** não presumiu nenhuma regra de negócio nem criou novas histórias sem autorização; também não tomou decisão unilateral sobre inteligência operacional. No ambiente de execução, o primeiro `gh issue view` voltou sem saída em texto padrão (resolvido com `--json`) e os comandos `gh` e `git checkout -b` falharam dentro do sandbox por restrição de escrita em `.git` e leitura da configuração do GitHub CLI, sendo reexecutados pontualmente fora do sandbox.
- **Intervenção do POD / Product Owner:** decidiu incorporar as lacunas nas histórias existentes (sem criar nova HU): presença/ausência manual pela recepção e pelo profissional responsável em `HU12` e `HU24` (`RN08`); registro de procedimento não invasivo como realizado em `HU14` (`RN12`); busca de pacientes por nome, telefone ou e-mail em `HU07`/`HU11` e `HU17`; valor padrão no procedimento (`HU02`) preenchido e editável no contrato (`HU18`, `RN19`); CPF informável e salvo no cadastro durante a geração do contrato (`HU18`) e nos dados cadastrais (`HU06`, `HU07`, `RN28`); login por e-mail e senha, convite de equipe e recuperação/definição de senha por link de e-mail, sessão única com inatividade de 30 minutos e assinatura presencial em tela cheia sem menu na sessão do profissional (`RN33`, `HU03`, `HU06`, `HU19`); acesso do administrador aos dados clínicos restrito a consulta e exportação de PDF (`RN14`); manutenção do agendamento antigo quando a reserva de 5 minutos da remarcação expira (`HU13`); confirmação da `RN30` e da `RN24`; aprovação dos conteúdos padrão do MVP para `PD05`, `PD07`, `PD09` e `PA07` (com ressalva de revisão jurídica/DPO e homologação na Meta para produção); formalização do nome **Bella** e das quatro situações do agendamento; e definição de que inteligência operacional (`PA20`) será decidida em conjunto com o time se entra e quando.
- **IA e ferramenta utilizadas:** Google Antigravity (modelo Gemini Carbon).

## Aprovações do POD

Conforme histórico de commits e merges dos PRs no repositório:

- **AI Canvas (issue #7, PR #13):** elaborado por **Bruno Salomão** (Quality & Ops) e revisado/aprovado por **Jéssica Arruda** (Product Owner).
- **Priorização MoSCoW (issue #8, PR #14):** elaborada por **Bruno Salomão** (Quality & Ops), com ajustes de prioridade definidos por **Jéssica Arruda** (Product Owner) e revisão/merge por **Rafael Silva** (Tech Lead).
- **Validação e fechamento das PDs (`PD01` a `PD14`, issues #9, #10 e #24; PRs #16 e #20):** propostas técnicas e revisão por **Rafael Silva** (Tech Lead) e decisões de negócio e aprovação final para o MVP por **Jéssica Arruda** (Product Owner).
- **ADR 0002, ADR 0003, protótipo HTML e interfaces no Figma (PR #21):** aprovados tecnicamente por **Rafael Silva** (Tech Lead) em 15/12/2026 e revisados/mesclados na `main` por **Jéssica Arruda** (Product Owner).

## Pendente

- Teste do protótipo com 2 ou mais usuários reais (modelo em [teste-usuarios-cp03.md](../produto/teste-usuarios-cp03.md)).
- Aplicação da pesquisa e registro das evidências reais do discovery (issue #6, [evidencias-discovery.md](../produto/evidencias-discovery.md)).
- Atualização das seções 1.1, 1.2 e 4 do [AI Canvas](../produto/ai-canvas.md) e da prioridade da `HU26` (Bella obrigatória no MVP), conforme decisão da Product Owner.
- Decisão conjunta do POD sobre inteligência operacional (`PA20`), ajustes visuais remanescentes no Figma ([06-relatorio-de-validacao.md](../design/06-relatorio-de-validacao.md)) e ADR do Devise pelo Tech Lead antes da implementação.
- Confirmar a proteção da `main`, atualizar a tag `checkpoint-03` no commit final do checkpoint e alinhar o remote para `bella-data`.
