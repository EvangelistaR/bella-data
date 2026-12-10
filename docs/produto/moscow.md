# Priorização MoSCoW do MVP

Classificação das 27 histórias de usuário da [especificação funcional](../specs/especificacao-funcional.md), conforme a [issue #8](https://github.com/EvangelistaR/bella-data/issues/8). A HU27 entrou depois da issue #9 (PD05).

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
| Must Have | 22 | HU01 a HU12, HU14 a HU22, HU27 |
| Should Have | 4 | HU23, HU24, HU25, HU26 |
| Could Have | 1 | HU13 |
| Won't Have | 0 | Nenhuma HU; ver itens fora do MVP abaixo |

## Must Have

| HU | História | Pendências relacionadas |
|--|--|--|
| HU01 | Configurar a agenda do profissional | |
| HU02 | Cadastrar procedimentos | |
| HU03 | Gerenciar usuários e perfis de acesso | |
| HU04 | Manter modelos de contrato | PD07 (texto-base) |
| HU05 | Instalar o aplicativo na tela inicial | |
| HU06 | Cadastrar-se como paciente | PD09 (termo LGPD) |
| HU07 | Cadastrar paciente pela recepção | PD09 (termo LGPD) |
| HU08 | Consultar horários disponíveis | |
| HU09 | Reservar horário temporariamente | |
| HU10 | Confirmar o agendamento | |
| HU11 | Agendar em nome do paciente | |
| HU12 | Visualizar a grade diária | |
| HU14 | Preencher a anamnese | |
| HU15 | Exportar a anamnese em PDF | |
| HU16 | Registrar fotos "Antes" e "Depois" | |
| HU17 | Consultar o histórico do paciente | |
| HU18 | Gerar contrato do procedimento invasivo | PD07 (texto-base) |
| HU19 | Assinar o contrato no dispositivo | |
| HU20 | Consultar contrato assinado | |
| HU21 | Receber lembrete por WhatsApp | PA07 |
| HU22 | Receber lembrete por e-mail com anexo de calendário | |
| HU27 | Manter modelos de anamnese | PD05 (modelo padrão) |

## Should Have

| HU | História | Pendências relacionadas |
|--|--|--|
| HU23 | Confirmar presença pelo lembrete | |
| HU24 | Acompanhar as confirmações | |
| HU25 | Bloquear horários de folga | |
| HU26 | Consultar agenda, clientes e procedimentos pelo WhatsApp | |

## Could Have

| HU | História | Pendências relacionadas |
|--|--|--|
| HU13 | Cancelar ou remarcar agendamento | |

## Won't Have (fora do MVP)

Nenhum destes itens deve ser implementado no MVP. O bloqueio está nas regras "Fora do escopo" e "Won't Have bloqueado" do [AGENTS.md](../../AGENTS.md).

### Entregas futuras

| Item | Referência |
|--|--|
| Campos de assinatura e marcações anatômicas nos modelos de anamnese e importação de documentos legados (o construtor básico de modelos está no MVP, HU27) | PA01 |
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
| Evidências adicionais de assinatura (OTP, manifesto com IP/dispositivo/hash SHA-256 e envio automático de cópia do PDF ao paciente) | PA19 |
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

O PA10 (paciente sem e-mail ou sem WhatsApp) foi decidido pela PO em 09/12/2026: os dois são obrigatórios no cadastro (RN28).

## Dependências de pendências

O comportamento que depende de uma pendência aberta fica bloqueado até a decisão, mesmo em histórias Must Have.

| Pendência | Situação | Histórias afetadas |
|--|--|--|
| PD01 | Resolvida | HU01, HU02, HU08, HU11 |
| PD02 | Resolvida | HU13 |
| PD03 | Resolvida | HU23, HU24 |
| PD04 | Resolvida | HU21, HU22 |
| PD05 | Resolvida em parte (falta o conteúdo do modelo padrão) | HU27 |
| PD06 | Resolvida | HU02, HU18 |
| PD07 | Resolvida em parte (textos-base posteriores) | HU04, HU18 |
| PD08 | Resolvida (requisitos adicionais em PA19, fora do MVP) | HU19 |
| PD09 | Resolvida em parte (falta o texto do termo LGPD) | HU06, HU07 |
| PD10 | Resolvida | HU06, HU17, HU20 |
| PD11 | Resolvida | HU01, HU12, HU25 |

## Pontos para validação

- **Pendências parciais em histórias Must Have:** conteúdo do modelo padrão de anamnese (`PD05` → `HU27`), textos-base dos contratos (`PD07` → `HU04`, `HU18`) e texto final do termo LGPD (`PD09` → `HU06`, `HU07`).
