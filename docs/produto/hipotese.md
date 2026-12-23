# Hipótese de valor

> **Acreditamos que** uma agenda online que garante o horário a quem escolhe primeiro, com lembretes automáticos por WhatsApp e e-mail 24 horas antes e confirmação "Sim/Não",
> **para** clínicas de estética com mais de um profissional e seus pacientes,
> **vai gerar** menos faltas e nenhuma marcação duplicada.
> **Saberemos que é verdade quando** a taxa de faltas das clínicas cair e as marcações duplicadas chegarem a zero.

## Como medir

| Métrica | Como se calcula | Linha de base | Meta |
|--|--|--|--|
| Taxa de faltas (métrica principal) | Atendimentos sem comparecimento ÷ atendimentos agendados, por mês | *levantar no discovery* | ≤ 8% (ou queda relativa de 35% a 40% sobre a linha de base da clínica) |
| Marcações duplicadas | Horários do mesmo profissional com mais de um agendamento confirmado | *levantar no discovery* | 0 |
| Confirmação pelo lembrete | Lembretes respondidos com "Sim" ÷ lembretes enviados | — | ≥ 60% a 65% |

## Como testar

- **Discovery (checkpoint 02):** entrevistar clínicas para levantar a taxa de faltas atual e como a agenda é feita hoje.
- **Protótipo (checkpoint 03):** pacientes e recepcionistas navegam no fluxo de agendamento e de confirmação pelo lembrete.

## IA no produto

A regra 01 do bootcamp exige **IA como parte da proposta de valor**.

**Decisão do POD (16/11/2026, nome definido em 15/12/2026 e formalizado em 23/12/2026):** a IA do produto é a **Bella, assistente no WhatsApp para os profissionais da clínica**, que responde a perguntas sobre a agenda do dia, os clientes e os procedimentos. A previsão do risco de falta, proposta no checkpoint 01, foi **descartada** (eventual inteligência operacional, `PA20`, deverá ser decidida em conjunto pelo time se entra e quando).

> Acreditamos que **a Bella, assistente de IA no WhatsApp que responde aos profissionais sobre a agenda do dia, os clientes e os procedimentos**, para profissionais de clínicas de estética, vai gerar menos tempo gasto procurando informação entre um atendimento e outro. Saberemos que é verdade quando *(metas técnicas dos evals aprovadas em [ai-canvas.md](ai-canvas.md); metas numéricas de produto ainda a definir)*.

Definido pela PO em 17/11/2026 e atualizado em 09/12/2026 e 23/12/2026: só o profissional usa a Bella, reconhecido obrigatoriamente pelo número de WhatsApp vinculado ao seu cadastro, e as respostas trazem apenas nome do cliente, data, horário, procedimento e situação do agendamento (RN20 a RN22 da [especificação funcional](../specs/especificacao-funcional.md)).
