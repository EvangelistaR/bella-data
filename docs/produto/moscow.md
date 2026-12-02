# Priorização MoSCoW do MVP

Classificação das 26 histórias de usuário da [especificação funcional](../specs/especificacao-funcional.md), conforme a [issue #8](https://github.com/EvangelistaR/bella-data/issues/8).

## Critérios

| Categoria | Significado |
|--|--|
| Must Have | Crítico para a hipótese de valor; sem ele o MVP não é entregue. |
| Should Have | Importante, mas operável com contorno no início. |
| Could Have | Desejável se houver folga no cronograma. |
| Won't Have | Fora do MVP; não deve ser implementado. |

## Resumo

| Categoria | Qtde. | Histórias |
|--|--|--|
| Must Have | 21 | HU01 a HU12, HU14 a HU22 |
| Should Have | 3 | HU24, HU25, HU26 |
| Could Have | 2 | HU13, HU23 |
| Won't Have | 0 | Nenhuma HU; ver itens fora do MVP abaixo |

## Must Have

| HU | História | Pendências relacionadas |
|--|--|--|
| HU01 | Configurar a agenda do profissional | PD11 |
| HU02 | Cadastrar procedimentos | PD01, PD06 |
| HU03 | Gerenciar usuários e perfis de acesso | |
| HU04 | Manter modelos de contrato | PD07 |
| HU05 | Instalar o aplicativo na tela inicial | |
| HU06 | Cadastrar-se como paciente | PD09, PA10 |
| HU07 | Cadastrar paciente pela recepção | PD09 |
| HU08 | Consultar horários disponíveis | PD01 |
| HU09 | Reservar horário temporariamente | |
| HU10 | Confirmar o agendamento | |
| HU11 | Agendar em nome do paciente | |
| HU12 | Visualizar a grade diária | PD11 |
| HU14 | Preencher a anamnese | PD05 |
| HU15 | Exportar a anamnese em PDF | |
| HU16 | Registrar fotos "Antes" e "Depois" | |
| HU17 | Consultar o histórico do paciente | PD10 |
| HU18 | Gerar contrato do procedimento invasivo | PD06, PD07, PD09 |
| HU19 | Assinar o contrato no dispositivo | PD08 |
| HU20 | Consultar contrato assinado | PD10 |
| HU21 | Receber lembrete por WhatsApp | PD04, PA07, PA10 |
| HU22 | Receber lembrete por e-mail com anexo de calendário | PD04 |

## Should Have

| HU | História | Pendências relacionadas |
|--|--|--|
| HU24 | Acompanhar as confirmações | PD03 |
| HU25 | Bloquear horários de folga | PD11 |
| HU26 | Consultar agenda, clientes e procedimentos pelo WhatsApp | |

## Could Have

| HU | História | Pendências relacionadas |
|--|--|--|
| HU13 | Cancelar ou remarcar agendamento | PD02 |
| HU23 | Confirmar presença pelo lembrete | PD03 |

## Won't Have (fora do MVP)

Nenhum destes itens deve ser implementado no MVP. O bloqueio está nas regras "Fora do escopo" e "Won't Have bloqueado" do [AGENTS.md](../../AGENTS.md).

### Entregas futuras

| Item | Referência |
|--|--|
| Construtor de anamnese, modelos reutilizáveis, marcações anatômicas e importação de documentos legados | PA01 |
| Comparador visual das fotos de evolução | PA02 |
| Notificações push nativas | PA03 |
| Botão "Adicionar à minha agenda" | PA04 |
| Anamnese prévia por link | PA08 |
| Visões semanal e mensal da grade | PA11 |
| Registro de produtos, lotes, insumos e observações por sessão | PA12 |
| Fotos vinculadas à sessão | PA13 |
| Arquivo de calendário já na confirmação do agendamento | PA14 |
| Envio do link do contrato e da anamnese após o agendamento | PA15 |
| Assinatura remota de contrato | PA16 |
| Marca d'água nas fotos exportadas | PA17 |
| Cache offline do PWA | PA18 |
| Financeiro, pagamentos, estoque e comissões | PA09, "Não contempla" |

### Pontos em aberto

Dependem de definição e não geram desenvolvimento por conta própria.

| Item | Referência |
|--|--|
| Atendimento a várias clínicas ou unidades | PA05 |
| Viabilidade da criptografia de ponta a ponta | PA06 |
| Consentimento, modelos aprovados e custo do WhatsApp | PA07 |
| Paciente sem e-mail ou sem WhatsApp | PA10 |

## Dependências de pendências

O comportamento que depende de uma pendência aberta fica bloqueado até a decisão, mesmo em histórias Must Have.

| Pendência | Situação | Histórias afetadas |
|--|--|--|
| PD01 | Resolvida em parte | HU02, HU08 |
| PD02 | Aberta | HU13 |
| PD03 | Aberta | HU23, HU24 |
| PD04 | Resolvida em parte | HU21, HU22 |
| PD05 | Aberta | HU14 |
| PD06 | Aberta | HU02, HU18 |
| PD07 | Resolvida em parte | HU04, HU18 |
| PD08 | Aberta | HU19 |
| PD09 | Aberta | HU06, HU07, HU18 |
| PD10 | Aberta | HU17, HU20 |
| PD11 | Resolvida em parte | HU01, HU12, HU25 |

## Pontos para validação

- **PD05 e PD08:** estão abertas e afetam histórias Must Have (HU14 e HU19); convém priorizar essas decisões.
