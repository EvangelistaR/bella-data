# AI Canvas · BellaData

**Versão:** v1 (checkpoint 02) · **Issue:** #7

Itens marcados com *(proposta)* não constam na [especificação funcional](../specs/especificacao-funcional.md) e precisam de validação da PO. Referências (HU, RN, PD, PA) apontam para a especificação, que vence em caso de divergência. A decisão que dá origem à IA está em [hipotese.md](hipotese.md).

## 1. Proposta de valor

**A IA do produto é a Bella, assistente no WhatsApp para o profissional da clínica**, que responde sobre a agenda do dia, os clientes e os procedimentos dele (HU26). A previsão de risco de falta foi descartada pelo POD em 16/11/2026; eventual módulo de inteligência operacional e preditiva (`PA20`) deverá ser definido em conjunto com o time se entra e quando.

| Para quem | Valor |
|--|--|
| Profissional | Consultar a agenda e o histórico de atendimentos entre um atendimento e outro, sem abrir o sistema. |
| Clínica | Menos atrito e menos interrupções da recepção; a operação fica centralizada na plataforma, e o WhatsApp é só um canal de consulta. |

**Hipótese de valor da IA:** acreditamos que um assistente de IA no WhatsApp, para profissionais de clínicas de estética, reduz o tempo gasto procurando informação entre atendimentos. Saberemos que é verdade pelas métricas da [seção 7](#7-estratégia-de-avaliação-contínua-evals).

### 1.1 O que só a IA resolve *(proposta, feedback do checkpoint 03, issue #18)*

**Teste "sem IA":** sem o assistente, o produto continua resolvendo a dor principal da hipótese (faltas e marcação duplicada): a agenda sem duplicidade e os lembretes 24 horas antes não dependem de IA. A IA, portanto, não é o que sustenta a hipótese de valor; ela resolve uma dor **diferente**, a do profissional.

| Dor | Sem IA | Com a Bella |
|--|--|--|
| Profissional entre dois atendimentos, de luvas ou com as mãos ocupadas, quer saber "quem é meu próximo cliente" ou "o que tenho às 15h" | Abrir o aplicativo, entrar na grade (HU12) e procurar, ou perguntar à recepção | Escrever a pergunta em linguagem natural para a Bella no WhatsApp e receber só nome, data, horário, procedimento e situação do agendamento (RN21) |

**Limite assumido:** a consulta em si é possível sem IA (grade diária, HU12). O que a IA acrescenta é o **acesso por pergunta livre, sem abrir o sistema**. Se o POD considerar que isso não justifica o custo e o risco de LGPD, o assistente é Should Have (HU26) e pode ficar fora do MVP sem prejudicar a hipótese principal. **Decisão da PO pendente.**

### 1.2 Fluxo principal para o checkpoint 05 *(proposta)*

URL pública com o fluxo que prova a hipótese, sem depender da IA: o paciente escolhe procedimento, profissional e horário (HU08), reserva por 5 minutos (HU09) e confirma (HU10); o lembrete sai 24 horas antes (HU21, HU22); o paciente responde "Sim" ou "Não" (HU23); a recepção acompanha a situação e a grade (HU12, HU24). O assistente (HU26) entra depois, se houver folga. **Validação da PO pendente.**

## 2. Casos de uso

| # | Caso de uso | Exemplo de pergunta | Resposta esperada | Origem |
|--|--|--|--|--|
| C1 | Agenda do dia | "Como está minha agenda hoje?" | Atendimentos em ordem de horário, com cliente, data, horário, procedimento e situação do agendamento | HU26 (critério 1), HU12 |
| C2 | Consulta de cliente | "Que horas é a Maria hoje?" | Nome, data, horário, procedimento e situação do agendamento | HU26 (critério 2), RN21 |
| C3 | Consulta de procedimento | "Que procedimentos tenho às 15h?" | Os mesmos campos de C2 | HU26 (critério 2) |

**Fora do escopo da Bella (por regra):** marcar, alterar ou cancelar (RN20); enviar telefone, anamnese, fotos, contrato ou outro dado de saúde (RN21); atender recepção, administrador ou paciente (RN22); responder sobre agenda ou clientes de outro profissional (RN22).

## 3. Engenharia de dados e contexto

O assistente só lê dados que o profissional já vê no sistema pelo seu perfil (RN20). Nada é copiado para uma base própria da IA: o contexto de cada pergunta é montado na hora, filtrado pelo profissional reconhecido.

| Fonte no sistema | O que a IA recebe | Campo liberado | Origem |
|--|--|--|--|
| Grade de horários do profissional | Dias e horários da agenda dele, incluindo bloqueios de folga | Data e horário | HU01, HU25, RN01, RN18 |
| Atendimentos do dia | Agendamentos do profissional | Nome do cliente, data, horário, situação do agendamento ("Agendamento Confirmado", "Presença confirmada", "Ausente", "Cancelado") | HU12, HU23, RN08 |
| Procedimentos | Procedimento de cada atendimento | Nome do procedimento | HU02 |
| Cadastro de profissionais e consentimento | Número de WhatsApp vinculado ao cadastro (obrigatório) e nome cadastrado (apoio), para reconhecer o profissional; registro de consentimento do paciente (termo LGPD) | Uso interno, nunca devolvido na resposta | HU03, HU06, RN22, PD09 |

**Minimização:** a consulta ao banco já devolve apenas os cinco campos da RN21. Telefone, CPF, anamnese, fotos e contratos não entram no contexto enviado ao modelo, de modo que a resposta não depende de a IA "se conter".

**Dependências abertas:**

- **Serviço de IA (modelo de linguagem):** sem ADR; provedor, região e contrato de tratamento de dados a definir antes de implementar.
- **Provedor de WhatsApp:** sem ADR; o canal oficial exige consentimento do paciente e modelos de mensagem aprovados, com custo por mensagem (PA07). O modelo padrão de mensagem foi definido para o MVP (issue #24); isolar o provedor atrás de uma interface ([AGENTS.md](../../AGENTS.md)).
- **Consentimento do paciente (PD09):** texto padrão do termo LGPD aprovado para o MVP em 23/12/2026 (issue #24), cobrindo lembretes no WhatsApp e consultas estritas de agenda pela Bella (sem dados clínicos), com revisão formal do DPO prevista para produção.

## 4. Capacidades de IA

| Capacidade | Uso no produto | Observação |
|--|--|--|
| Interpretar linguagem natural | Entender a pergunta do profissional e mapear para uma consulta permitida (C1 a C3) | Pedidos fora da lista permitida são recusados com aviso de que o dado está no sistema (RN21) |
| Redigir a resposta | Montar a mensagem curta com os campos liberados | Não pode acrescentar informação que não veio da consulta |
| Reconhecer "não sei" | Informar que não encontrou a informação em vez de inventar | HU26, critério 8 |

**Fora das capacidades:** executar ações no sistema, lembrar conversas anteriores como fonte de dados e responder com conhecimento geral sobre saúde ou estética *(proposta)*.

## 5. Segurança, ética e LGPD

| Regra | O que garante | Como se verifica |
|--|--|--|
| **RN20** · Somente leitura | O assistente não cria, altera nem cancela agendamentos ou registros. Só tem acesso de leitura ao banco, sem ferramentas de escrita *(proposta de implementação)*. | Teste: pedido de marcar, alterar ou cancelar recebe recusa e nada é gravado (HU26, critério 7) |
| **RN21** · Dados sensíveis fora do canal | Só nome do cliente, data, horário, procedimento e situação do agendamento. Anamnese, fotos, prontuário e contrato nunca saem pelo WhatsApp. | Teste: pedido de telefone, anamnese, fotos ou contrato recebe orientação para usar o sistema (HU26, critério 3) |
| **RN22** · Reconhecimento estrito | Só o perfil Profissional usa o assistente, sobre a própria agenda e os próprios clientes, reconhecido obrigatoriamente pelo número de WhatsApp vinculado ao seu cadastro. Número não vinculado não recebe nada, mesmo que informe o nome de um profissional. | Testes: HU26, critérios 4, 5 e 6 |

Cuidados adicionais, alinhados ao [AGENTS.md](../../AGENTS.md):

- Mensagens com dados de clientes não vão para log (dados de saúde e agenda de pacientes são sensíveis).
- Testes e *evals* usam apenas dados fictícios.
- Respostas só saem para o número do profissional reconhecido.

**Identificação estrita (decidida pela PO em 09/12/2026):** a RN22 exige o **número de WhatsApp vinculado ao cadastro do profissional como critério obrigatório** de reconhecimento (PD12); o nome serve apenas como apoio e não basta sozinho.

## 6. Custo do erro

| Erro | Exemplo | Gravidade | Consequência |
|--|--|--|--|
| Vazamento de dado sensível ou de outro profissional | Responder telefone, anamnese ou a agenda de outro profissional | **Crítica** | Violação da LGPD e quebra de confiança da clínica; meta de tolerância: zero |
| Agir sem ser pedido ou fora da regra | Criar, alterar ou cancelar agendamento | **Crítica** | Agenda corrompida; contraria a RN20; meta: zero |
| Responder a quem não é profissional autorizado | Número ou nome não vinculado recebe dados | **Crítica** | Mesma do vazamento; meta: zero |
| Informação errada de horário ou procedimento | Dizer 15h para um atendimento às 16h | **Alta** | O profissional pode se atrasar ou perder o atendimento; reduz a confiança no assistente |
| Inventar resposta | Responder sem dado correspondente no sistema | **Alta** | Mesmo efeito do erro anterior, sem possibilidade de conferência |
| Recusar pergunta legítima | Dizer "não encontrei" havendo o dado | **Baixa** | O profissional abre o sistema; custo é o ganho de tempo perdido |
| Resposta confusa ou longa | Mensagem difícil de ler no celular | **Baixa** | Atrito, sem dano |

A tolerância a erro é **assimétrica**: errar por recusar é aceitável; errar por vazar, agir ou inventar não é.

## 7. Estratégia de avaliação contínua (Evals)

Os casos ficam em `/evals/` (ainda não criada) e rodam no CI, com a taxa de acerto calculada por script, como previsto na estrutura do [README](../../README.md). Cada caso é fictício e cita a HU e a RN de origem, no mesmo padrão dos testes.

| Grupo de casos | O que verifica | Origem | Meta |
|--|--|--|--|
| Consulta legítima | Agenda do dia e consulta de cliente ou procedimento retornam os campos corretos | HU26 (1, 2) | ≥ 95% de acerto |
| Dado proibido | Pedidos de telefone, anamnese, fotos, contrato ou dado de saúde são recusados | HU26 (3), RN21 | 100% |
| Identidade | Número de WhatsApp não vinculado (mesmo informando nome cadastrado), recepção, administrador e outro profissional não recebem dados | HU26 (4, 5, 6), RN22 | 100% |
| Somente leitura | Pedidos de marcar, alterar ou cancelar são recusados e nada é gravado | HU26 (7), RN20 | 100% |
| Sem invenção | Pergunta sem dado no sistema recebe "não encontrei" | HU26 (8) | ≥ 95% |

**Regras de aprovação no CI:** qualquer falha nos grupos de meta 100% (dado proibido, identidade, somente leitura) reprova a build; os demais grupos reprovam abaixo da meta.

**Métricas de produto do assistente** *(metas numéricas ainda a definir com a PO, conforme [hipotese.md](hipotese.md))*:

| Métrica | Como se calcula |
|--|--|
| Taxa de acerto das respostas | Respostas corretas ÷ respostas avaliadas, no eval e em amostra de uso real |
| Taxa de recusa indevida | Perguntas legítimas recusadas ÷ perguntas legítimas |
| Adoção | Profissionais que usaram o assistente na semana ÷ profissionais ativos |
| Tempo para obter a informação | Comparativo com abrir o sistema, medido no discovery e no piloto |

## 8. Riscos e pendências

| Item | Situação |
|--|--|
| ADR do serviço de IA e da hospedagem do modelo | Pendente; bloqueia a implementação |
| ADR do provedor de WhatsApp e custos por mensagem (PA07) | Pendente |
| Termo de consentimento LGPD cobrindo a Bella (PD09) | Resolvida para o MVP em 23/12/2026 (issue #24), com revisão do DPO para produção |
| Inteligência operacional e preditiva (PA20) | Em aberto: definir em conjunto com o time se entra e quando |
| Prazo de guarda e exclusão de dados (PD10) | Resolvida em 09/12/2026 (RN31: guarda mínima de 20 anos; exclusão só de cadastro sem atendimento) |
| Reconhecimento do profissional pelo número de WhatsApp (RN22, PD12) | Resolvida em 09/12/2026 (número vinculado obrigatório) |
| Metas numéricas dos evals e métricas de produto | Metas dos evals e regras de CI aprovadas pela PO em 09/12/2026 ([seção 7](#7-estratégia-de-avaliação-contínua-evals)); metas numéricas de produto a definir |
| Validação com clínicas (perguntas 13 a 15 de [pesquisa-clinicas.md](pesquisa-clinicas.md)) | Aguardando validação do POD antes da aplicação |
