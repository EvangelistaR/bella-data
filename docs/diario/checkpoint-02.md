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
