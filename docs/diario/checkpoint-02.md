# Diário agêntico · checkpoint 02

## 17/11/2026 · Registro da decisão sobre a IA

- **Pedido:** a PO informou a decisão da reunião do POD de 16/11: a IA não será a previsão de falta, e sim um assistente no WhatsApp para os profissionais consultarem agenda do dia, clientes e procedimentos.
- **O que o agente fez:** atualizou `hipotese.md` e o PRD; na especificação, incluiu HU26 (proposta), RN20, PD12–PD14, o item no escopo e a linha no histórico de reuniões.
- **Onde o agente se conteve:** identificação do profissional, dados de cliente liberados no WhatsApp e quem usa o assistente não foram decididos na reunião; ficaram como pendências em vez de regra inventada. A RN20 ("só consulta") foi derivada da palavra "consultar" do pedido: confirmar com o POD.
- **Intervenção do POD:** decisão de produto tomada pelo POD; o agente só registrou.

## 17/11/2026 · Pendências do assistente resolvidas

- **Pedido:** a PO confirmou a RN20 e resolveu PD12 (reconhecimento pelo número ou pelo nome), PD13 (nome, data, horário e procedimento) e PD14 (só o profissional; recepção e administrador pelo sistema).
- **O que o agente fez:** criou RN21 e RN22, reescreveu os critérios da HU26 e marcou PD12–PD14 como resolvidas.
- **Onde o agente interpretou:** retirou "situação da confirmação" da resposta da agenda, porque não está na lista da PD13; trocou o critério "informações do cadastro do procedimento" por "nome, data, horário e procedimento". Apontou à PO o risco de reconhecer o profissional só pelo nome.

## 18/11/2026 · Situação da confirmação no assistente

- **Intervenção do POD:** a PO pediu para incluir a situação da confirmação nas respostas; o agente atualizou RN21, HU26 e PD13.

## 18/11/2026 · Formulário de pesquisa de mercado

- **Pedido:** a PO pediu um formulário de pesquisa para validar o produto com clínicas de estética, como parte do discovery do checkpoint 02.
- **O que o agente fez:** criou `docs/produto/pesquisa-clinicas.md` com 17 perguntas (~5 min), cobrindo: perfil da clínica (1–2), agendamento e faltas (3–7), documentação e contratos (8–10), validação da proposta de valor (11–12), assistente de IA no WhatsApp (13–15) e disposição de adoção (16–17). Incluiu mapeamento de cada pergunta aos artefatos do projeto (métricas, PDs, MoSCoW, AI Canvas, Lean Canvas).
- **Iterações com a PO:** versão inicial tinha 36 perguntas (~20 min); a PO pediu redução para 5 minutos; o agente enxugou para 16 perguntas mantendo cobertura das pendências críticas. Após atualização do repositório com a decisão da IA (branch `checkpoint-02`), o agente revisou o bloco de IA: substituiu a previsão de risco de falta (descartada) pelo assistente no WhatsApp (HU26, RN20–RN22), adicionando a pergunta 13 (como o profissional consulta a agenda hoje) e a pergunta 15 (que informação mais precisa). Total final: 17 perguntas.
- **Onde o agente se conteve:** não alterou `docs/produto/` nem `docs/specs/`; apenas criou o arquivo novo de pesquisa. Não inventou perguntas sobre funcionalidades fora do escopo do MVP.
- **Pendente:** validação do questionário com o POD antes de aplicar nas clínicas.

## 02/12/2026 · AI Canvas (issue #7)

- **Pedido:** o integrante do POD entregou o AI Canvas em PDF e pediu para resolver a issue #7, que exige o arquivo `docs/produto/ai-canvas.md`.
- **O que o agente fez:** transcreveu o PDF para `docs/produto/ai-canvas.md` (proposta de valor, casos de uso, dados e contexto, capacidades, segurança e LGPD com RN20–RN22, custo do erro, evals e pendências) e incluiu o link na tabela de documentos do README. Conferiu as referências (HU01, HU02, HU03, HU06, HU12, HU23, HU25, HU26 e seus 8 critérios, RN01, RN18, RN20–RN22, PD09, PD10, PD12, PA07) contra a especificação.
- **Onde o agente se conteve:** não alterou a especificação nem `hipotese.md`; os itens sem respaldo na especificação seguem marcados como *(proposta)*. A pasta `/evals/` não foi criada.
- **Pendente com a PO:** reconhecimento obrigatório pelo número de WhatsApp (RN22), metas dos evals e métricas do assistente.

## 02/12/2026 · Priorização MoSCoW (issue #8)

- **Pedido:** criar a matriz MoSCoW das 26 HUs e bloquear no `AGENTS.md` os itens Won't Have.
- **O que o agente fez:** criou `docs/produto/moscow.md` e atualizou o `AGENTS.md` para v2 (matriz na fonte da verdade, bloqueio dos Won't Have e ordem de prioridade).
- **Intervenção do POD:** HU01 e HU02 confirmadas como Must; HU12 e HU15 passaram para Must (a issue previa Should e Could); HU23 passou para Could. As PDs ficaram sem alteração, para verificação posterior.
- **Como foi validado:** conferência de que as 26 HUs aparecem na matriz e de que PA01 a PA18 estão em Won't Have. O bloqueio é uma regra escrita no harness; não há verificação automática.
- **Pendente:** com a HU23 em Could, a resposta ao lembrete pode ficar fora do MVP, o que afeta a situação da confirmação em HU12, HU24 e HU26.

## 08/12/2026 · Resolução das pendências críticas (issue #9)

- **Pedido:** o Tech Lead pediu para trabalhar a issue #9: fechar PD04 e tratar PD05, PD06 e PD09, que bloqueiam o CP03 e a modelagem de dados.
- **O que o agente fez:** registrou na especificação a decisão do Tech Lead para a PD04 (verificação a cada 30 minutos; agendamento com menos de 24 horas recebe o lembrete na primeira verificação) em RN07, HU21 e na tabela de pendências. Redigiu propostas para PD05, PD06 e PD09 e as refletiu em HU06, HU07, HU14 e HU18, marcadas como *(proposta)*. Incluiu a linha no histórico de reuniões.
- **Onde o agente se conteve:** PD05, PD06 e PD09 ficam como "Proposta, aguarda PO", não "Resolvida", porque dependem da clínica, do Jurídico e do DPO. Não listou procedimentos invasivos nem redigiu o texto final do termo LGPD. A necessidade de login para o paciente agendar segue aberta.
- **Pendente com a PO / Jurídico / DPO:** validar as perguntas obrigatórias da anamnese, a lista de procedimentos invasivos e o bloqueio por falta de contrato, os campos obrigatórios do cadastro e o texto do termo.

## 08/12/2026 · Anamnese personalizada (issue #9, PD05)

- **Pedido:** o Tech Lead informou que a anamnese será personalizada por clínica, com CRUD feito pelo administrador, no lugar do formulário fixo.
- **O que o agente fez:** apontou que isso contraria a RN10 e o escopo (PA01 em "Não contempla"). A pedido do Tech Lead, registrou como **proposta**: HU27 (CRUD de modelos), RN23 (só o administrador; campos de texto, escolha e sim/não), RN24 (modelo versionado; anamnese preenchida não muda), e ajustou RN10, HU14, escopo, perfil do administrador, PD05 e PA01.
- **Onde o agente se conteve:** não tratou como decisão da PO; PD05 segue "Proposta, aguarda PO". Assinatura e marcações anatômicas ficam em PA01. Modelo único ou por procedimento, e modelo inicial para a clínica, ficaram em aberto. A proposta anterior de 6 campos obrigatórios fixos foi retirada.
- **Pendente com a PO:** confirmar a mudança de escopo e as duas questões em aberto.

## 08/12/2026 · Anamnese por procedimento (issue #9, PD05)

- **Pedido:** o Tech Lead esclareceu que a lista de campos da anamnese depende do procedimento (limpeza de pele e botox não têm as mesmas perguntas).
- **O que o agente fez:** criou RN25 (modelo por procedimento, reutilizável entre procedimentos) e ajustou HU02, HU14, HU27, RN10, escopo, PD05 e PA01. Acrescentou, como proposta, o aviso quando o procedimento não tem modelo, por analogia com o contrato (HU18).
- **Onde o agente se conteve:** segue "Proposta, aguarda PO". Ficaram em aberto os modelos iniciais, o atendimento com mais de um procedimento e o reaproveitamento da anamnese entre procedimentos.

## 09/12/2026 · Decisões da PO sobre as pendências (PD01–PD12), AI Canvas e fechamento do PRD v1 (issues #9 e #10)

- **Pedido:** em rodadas sucessivas no mesmo dia, a PO definiu PD05, PD06 e PD09; depois validou o reconhecimento obrigatório por número de WhatsApp (RN22/PD12), aprovou as metas dos evals do AI Canvas, moveu HU23 para Should Have, resolveu PD01 (incluindo a lista de procedimentos que cada profissional realiza), PD02 (cancelamento a qualquer momento e remarcação com mínimo de 24h antes, sem limite de vezes), PD03, PD10 e PD11 (cadastro exclusivo pelo administrador, bloqueio apenas de horários livres pelo profissional e visibilidade da grade por perfil), manteve PD07 para definição posterior e o questionário de discovery aguardando o POD, postergou os requisitos adicionais da PD08 para versão futura (PA19), definiu as metas de sucesso do PRD e aprovou o fechamento editorial do `PRD.md` para `v1`.
- **O que o agente fez:** na especificação funcional, fechou PD01, PD02, PD03, PD06, PD08, PD10, PD11 e a revisão da PD12, e marcou apenas PD05, PD07 e PD09 como resolvidas em parte; registrou os requisitos adicionais de evidência jurídica da assinatura como entrega futura (PA19, também bloqueada em Won't Have no `moscow.md`), mantendo no MVP a gravação do contrato assinado na tela com data e hora em PDF não editável (RN13, HU19); criou RN26 a RN32 e atualizou RN08, RN12, RN17, RN18, RN22, RN23–RN25, o escopo ("Contempla" e "Não contempla"), o fluxo (incluindo o diagrama Mermaid), PA01, PA10, PA19, o histórico de reuniões e as histórias HU01, HU02, HU06, HU07, HU08, HU11, HU12, HU13, HU14, HU17, HU18, HU19, HU20, HU23, HU24, HU25, HU26 e HU27 (totalizando 124 critérios, sem sufixos *(proposta)* residuais nos títulos de HU24 e HU26). Em `ai-canvas.md` e `hipotese.md`, oficializou o reconhecimento obrigatório pelo número de WhatsApp, as metas dos evals/regras de CI e as metas de taxa de faltas e confirmação pelo lembrete. Em `moscow.md` e `PRD.md`, incluiu HU27 como Must Have, promoveu HU23 para Should Have, bloqueou PA19 em Won't Have, consolidou as métricas de sucesso e fechou o `PRD.md` na versão `v1 (checkpoint 02)`, registrando na seção 7 as dependências para os próximos checkpoints.
- **Onde o agente interpretou e se conteve:** interpretou o reaproveitamento na PD05 como referente à anamnese preenchida, preservou o agendamento pela recepção sem login do paciente (HU11), levantou na análise da PD01 a necessidade de vincular procedimentos por profissional e apresentou previamente tanto os impactos da PD08 quanto as propostas de revisão de *(hipótese)*/*(proposta)* e fechamento editorial do PRD antes de aplicá-las. Não inventou metas numéricas de adoção semanal do assistente nem dos RNFs de desempenho/disponibilidade.
- **Intervenção do POD:** a PO confirmou as interpretações da PD05 e da RN29, aprovou o aviso de procedimento sem modelo (HU14), confirmou HU27 como Must Have, pediu o vínculo de procedimentos por profissional (PD01), definiu a antecedência mínima de 24h sem limite para remarcação (PD02), confirmou a visibilidade da grade entre perfis (PD11), postergou os requisitos adicionais da PD08 para versão futura (PA19), definiu as metas de sucesso do PRD, aprovou a promoção do PRD para `v1` e pediu agrupamento dos registros do dia no diário.
- **Pendente para próximos checkpoints:** validação do questionário de discovery ([pesquisa-clinicas.md](../produto/pesquisa-clinicas.md)) com o POD; metas dos RNFs (tempo de carregamento e disponibilidade, com Tech Lead / Quality & Ops) e de adoção semanal do assistente de IA; conteúdos de implantação de PD05 (campos do modelo padrão de anamnese), PD07 (textos-base dos contratos) e PD09 (texto final do termo LGPD).
- **IA e ferramenta utilizadas nas documentações:** Google Antigravity (modelos Gemini e Claude Opus).
