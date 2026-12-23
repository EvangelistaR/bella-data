# Matriz de rastreabilidade das interfaces

Liga cada tela do Figma à história (HU), às regras (RN), à jornada, aos componentes e à interação do protótipo. Fonte das HUs e RNs: [03-especificacao-das-telas.md](03-especificacao-das-telas.md) e a especificação funcional. Onde esta matriz diverge da especificação, a especificação vence.

Arquivo Figma: "BellaData - Design System" (`3SgsXalmAm5fJxMxfeAz4A`). Atualizado em 15/12/2026.

## 1. Telas × HU, RN, jornada e Figma

Jornadas (página "Fluxos de Usuários"): **J1** paciente agenda; **J2** recepção agenda para o paciente; **J3** confirmação 24h; **J4** profissional atende e registra; **J5** profissional consulta a Bella; **J6** administrador configura a clínica. "Acesso" e "Privacidade" não têm jornada própria.

Colunas de Figma: página e nó. M = mobile (390 px), W = web (1440 px).

| Tela | HU | RN | Jornada | Página do Figma | Nós | Interação no protótipo |
|--|--|--|--|--|--|--|
| T01 Entrar | HU03, HU06 | RN29, RN33 | J1 | Experiência do Paciente | M `54:376`; sessão ativa recusada `54:413` | Entrar → T05 |
| T02 Criar conta | HU06 | RN14, RN28, RN33 | J1 | Experiência do Paciente | M `54:459` | não conectada |
| T03 Instalar na tela inicial | HU05 | — | Acesso | Experiência do Paciente | M `69:406` | Instalar → T05; Agora não → T01 |
| T04 Privacidade e exclusão | HU06, HU17 | RN31 | Privacidade | Experiência do Paciente | M `69:429`; recusada `69:455`; concluída `69:484`; confirmar `70:536` | Solicitar → confirmar → concluída; Voltar |
| T05 Meus agendamentos | HU13, HU24 | — | J1 | Experiência do Paciente | M `51:246` | Agendar → T06; linha → T09; Meus dados → T04 |
| T06 Escolher horário | HU08, HU09 | RN01, RN02, RN06, RN16, RN17, RN18, RN32 | J1 | Experiência do Paciente | M `51:307` | Reservar horário → T07 |
| T07 Confirmar agendamento | HU09, HU10 | RN02 a RN05 | J1 | Experiência do Paciente | M `54:289` | Confirmar → T08; Escolher outro → T06 |
| T08 Agendamento confirmado | HU10 | RN07 | J1, J2 | Experiência do Paciente | M `54:331` | Ver meus → T05; Agendar outro → T06 |
| T09 Detalhe, cancelar, remarcar | HU13 | RN30 | J1 | Experiência do Paciente | M detalhe `70:440`; remarcar recusado `70:463`; confirmar `70:488`; cancelado `70:511` | Remarcar → T06; Cancelar → confirmar → cancelado |
| T10 Assinar contrato | HU19 | RN12, RN13, RN33 | J4 | Gestão de Pacientes | M `55:1051` | Confirmar assinatura → T22 |
| T11 Agenda do dia | HU12, HU24 | RN01, RN08, RN18 | J2, J3 | Experiência da Recepção | M `55:222`; W `64:403` | M: Confirmações → T14; Pacientes → T12 |
| T12 Cadastrar paciente | HU07 | RN14, RN15, RN28, RN33 | J2 | Experiência da Recepção | M `55:304` | Salvar → T13; voltar → T11 |
| T13 Agendar em nome do paciente | HU11 | RN02 a RN05, RN08, RN17, RN29 | J2 | Experiência da Recepção | M `55:381` | Confirmar → T11; voltar → T12 |
| T14 Confirmações do dia seguinte | HU24, HU21, HU23 | RN08 | J3 | Experiência da Recepção | M `55:454` | Agenda → T11; Pacientes → T12 |
| T15 Minha grade | HU12 | RN08, RN15, RN18 | J4 | Experiência dos Profissionais | M `55:611`; W `64:605` | Bloqueios → T16; Pacientes ou linha → T20 |
| T16 Bloqueios | HU25 | RN18 | J4 | Experiência dos Profissionais | M `55:686` | Menu → T15, T20 |
| T18 Anamnese | HU14, HU15 | RN10, RN12, RN14, RN24, RN25, RN27 | J4 | Gestão de Pacientes | M `55:849` | Voltar → T20 |
| T19 Fotos Antes e Depois | HU16 | RN11, RN14, RN15 | J4 | Gestão de Pacientes | M `55:910` | Voltar → T20 |
| T20 Histórico do paciente | HU17 | RN14, RN15, RN31 | J4 | Gestão de Pacientes | M `55:759`; W `72:375` | M: Gerar contrato → T21; registros → T18, T19, T22. W: Minha grade → T15 |
| T21 Gerar contrato | HU18 | RN12, RN19, RN28 | J4 | Gestão de Pacientes | M `55:952` | Levar para assinatura → T10 |
| T22 Contrato assinado | HU20 | RN13, RN14 | J4 | Gestão de Pacientes | M `55:1000` | Voltar → T20 |
| T23 Profissionais | HU01 | RN18, RN22, RN32 | J6 | Experiência do Administrador | W lista `62:408`; cadastro `63:714` | Adicionar → cadastro; salvar e cancelar → lista; menu |
| T24 Procedimentos | HU02 | RN12, RN16, RN19, RN25 | J6 | Experiência do Administrador | W `62:531` | Menu lateral |
| T25 Usuários e perfis | HU03 | RN14, RN15, RN33 | J6 | Experiência do Administrador | W `62:222` | Menu lateral |
| T26 Modelos de contrato | HU04 | — | J6 | Experiência do Administrador | W `62:661` | Menu lateral |
| T27 Modelos de anamnese | HU27 | RN23 a RN26 | J6 | Experiência do Administrador | W lista `62:767`; editor `63:904` | Novo modelo → editor; salvar e cancelar → lista; menu |
| T28 Lembrete no WhatsApp | HU21, HU23 | RN08 | J3 | Bella | M `56:299` | não conectada |
| T29 E-mail de lembrete | HU22 | RN09 | J3 | Bella | `56:332` | não conectada |
| T30 Conversas da Bella | HU26 | RN20, RN21, RN22 | J5 | Bella | M agenda `56:222`; recusas `56:247`; número não reconhecido `56:280` | não conectada |

T17 foi removida do inventário: não tinha HU.

## 2. RN × telas

Só as regras que aparecem em tela. As demais (por exemplo, a unicidade de agenda no banco) não têm representação de interface.

| RN | Onde aparece |
|--|--|
| RN01, RN18 | T06, T11, T15, T16, T23 |
| RN02 a RN05 | T06, T07, T13 (reserva de 5 minutos e contador) |
| RN07 | T08 |
| RN08 | T11, T14, T15, T28 |
| RN09 | T29 |
| RN10, RN24, RN25, RN27 | T18, T27 |
| RN11 | T19 |
| RN12 | T10, T18, T21 (não invasivo direto; invasivo bloqueado sem contrato assinado) |
| RN13 | T10, T22 (contrato imutável: sem ação de editar ou excluir) |
| RN14 | T02, T12, T18, T19, T20, T22 (dados sensíveis restritos por perfil, nunca em log) |
| RN19 | T21, T24 |
| RN20, RN21, RN22 | T23, T30 |
| RN23, RN26 | T27 |
| RN28 | T02, T04, T12, T21 |
| RN29 | T01, T13 |
| RN30 | T09 |
| RN31 | T04, T20 |
| RN32 | T06, T13, T23 |
| RN33 | T01, T02, T10, T25 |

## 3. Componentes × telas

Componentes novos criados na página "Componentes do Produto" (`49:760`):

| Componente | Nó | Telas que usam |
|--|--|--|
| Etiqueta de situação | `50:231` | T05, T08, T09, T11, T14, T15 |
| Horário | `50:241` | T06, T13 |
| Contador de reserva | `50:242` | T07, T13 |
| Bolha de mensagem | `50:253` | T28, T30 |
| Item de navegação inferior | `50:267` | T05, T11, T14, T15, T16 |
| Linha de atendimento | `50:269` | T05, T11, T14, T15 |
| Linha de grade sem atendimento | `50:283` | T11, T15, T16 |
| Indicador de falha no envio | `54:516` | T14 |
| Registro do histórico | `55:579` | T20 |
| Área de assinatura | `55:596` | T10, T22 |
| Foto classificada | `55:610` | T19 |
| Cabeçalho de colunas (web) | `60:234` | T23, T24, T26, T27 |
| Linha de registro (web) | `60:239` | T23, T24, T26, T27 |

Os componentes e tokens do sistema de design anterior (Botão, Campo, Filtro, Avatar, Aviso, Busca, Checkbox, itens de navegação web e outros) foram reaproveitados sem alteração. Tokens novos: coleção "BellaData · Situações" (`49:770`), aprovada na seção 9 do ADR 0003.

## 4. Telas da especificação sem representação no Figma

| Tela ou estado | Situação |
|--|--|
| Estados vazios e de erro de T05, T11, T12, T14 a T16, T18 a T22 | só alguns estados foram desenhados (ver relatório de validação) |
| Editores de T24 e T26 | só a lista foi desenhada |
| T02 a T08, T10, T12 a T16, T18 a T22 em janela compacta (1024 px) | não desenhadas |
| T23 a T27 em mobile | não desenhadas; a administração foi desenhada só em web |
| T11 a T16 do administrador (Agenda e Pacientes) | reaproveitam as telas da recepção e do profissional; não há tela própria |
