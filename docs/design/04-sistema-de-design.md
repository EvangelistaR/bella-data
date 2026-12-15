# Design · Sistema de design (fase 5)

**Status:** rascunho para aprovação. Não substitui o [ADR 0002](../adr/0002-design-system.md) nem o [ADR 0003](../adr/0003-design-system-web-e-navegacao.md); aplica os dois às telas de [03-especificacao-das-telas.md](03-especificacao-das-telas.md). Fonte visual: arquivo Figma "BellaData - Design System" (páginas Mobile e Web), lido em modo leitura em 15/12/2026. Nada foi criado nem alterado no Figma.

**Regra desta fase:** o Figma existente é a referência. Não se criam novas cores, fontes ou valores de espaçamento. As poucas extensões necessárias (seção 3) usam os tokens existentes e estão marcadas como **proposta**, a aprovar antes de entrar no Figma.

## 1. Tokens (já definidos no Figma e no `prototype/assets/bella.css`)

| Grupo | Token | Valor | Uso |
|--|--|--|--|
| Cor | `action/primary` | `#493788` | Ação principal, links, ícones ativos |
| Cor | `action/hover` | `#231B48` | Hover, cabeçalhos |
| Cor | `surface/accent` | `#EDE7F9` | Destaque, etiqueta padrão, item ativo |
| Cor | `surface/canvas` | `#FCFAFD` | Fundo da aplicação |
| Cor | `surface/card` | `#FFFFFF` | Cartões, campos |
| Cor | `text/primary` | `#29243B` | Texto |
| Cor | `text/secondary` | `#686276` | Texto de apoio, rótulos secundários |
| Cor | `border/default` | `#E5E0EE` | Bordas |
| Cor | `state/error` | `#B4233A` | Erro |
| Cor | `state/success` | `#286349` | Sucesso |
| Cor | `presence/online` | `#4BA17C` | Indicador de presença (só ponto, nunca texto) |
| Cor | avatar rosa, azul, âmbar | `#F4E4EB`, `#E5EEF8`, `#F7EDD8` | Fundo de avatar |
| Fonte | Inter | pilha do sistema como alternativa | Única família (Roboto e Raleway não entram) |
| Tipografia | Display, Screen, Section, Card, Body, Small, Control, Field, Caption, Eyebrow | 48/54, 36/40, 24/32, 16/24, 15/24, 13/20, 14/20, 13/18, 11/16, 12/18 | Escala completa do Figma |
| Espaçamento | escala de 4 px | 4, 8, 12, 16, 24, 32, 48, 64 | Margens e espaços |
| Raio | `radius/sm`, `md`, `lg`, `pill` | 12, 16, 28, 32 | Campos, cartões, regiões, botões |
| Sombra | elevação de ação | roxo a 23%, y 12, blur 28 | Só botão principal |
| Alvos | toque e controles | 44 px (mínimo), 54 px (campos), 46 px (avatar) | Acessibilidade |
| Grade | desktop, compacto, estreito | 12/48/24, 8/24/16, 4/16/12 | Layout web (ADR 0003) |

A paleta do briefing inicial (bege, marfim, sálvia, oliva) e as fontes Roboto e Raleway **não** foram adotadas (decisão de 15/12/2026).

## 2. Contraste conferido (cálculo WCAG)

| Par | Razão | Meta | Resultado |
|--|--|--|--|
| `text/primary` sobre canvas | 14,35 | 4,5 | atende |
| `text/secondary` sobre canvas / branco | 5,62 / 5,84 | 4,5 | atende |
| Branco sobre `action/primary` | 9,61 | 4,5 | atende |
| `action/primary` sobre lavanda | 7,96 | 4,5 | atende |
| `state/error` sobre branco | 6,48 | 4,5 | atende |
| `state/success` sobre branco | 7,07 | 4,5 | atende |
| `presence/online` sobre branco | 3,14 | 3,0 (elemento gráfico) | atende só como ponto, não como texto |

Medição por cálculo; a verificação com ferramenta (por exemplo, Lighthouse) continua prevista antes do checkpoint 05 (ADR 0002).

## 3. Componentes

### 3.1 Já existem no Figma (reuso direto)

| Componente | Mobile | Web | Variantes existentes | Telas que usam |
|--|--|--|--|--|
| Botão | sim | sim (44 px) | primário, secundário, texto × padrão, hover, pressionado, desabilitado (web inclui foco) | todas |
| Botão de ícone | sim | — | voltar, adicionar, menu | T02, T25 |
| Campo | sim | sim | padrão, foco, preenchido, erro, desabilitado | T01, T02, T12, T18, T23 a T27 |
| Senha | sim | sim | idem | T01, T02 |
| Checkbox | sim | sim | desmarcado, marcado, desabilitado | T01, T02, T18 |
| Filtro | sim | sim | ativo, inativo | T14, T25 |
| Etiqueta de perfil | sim | sim | Administrador, Profissional, Recepção | T25, cabeçalho |
| Avatar | sim | sim | 4 tons × online, offline | cabeçalho, listas |
| Cartão de usuário | sim | — | padrão, hover, convite | T25 (mobile) |
| Aviso | sim | sim | aviso de convite (base para avisos gerais) | T02, T06, T07 |
| Busca | sim | sim | padrão | T12, T20, T23, T25 |
| Estado vazio | sim | sim | padrão | T05, T11, T14, T15, T19, T20 |
| Item de navegação | — | sim | ativo, inativo | menu web |
| Cabeçalho de tabela e linha de usuário | — | sim | padrão | T25 (desktop) |
| Ícones | sim | sim | mail, lock, eye, user, phone, search, arrow, back, plus, more, check | geral |

### 3.2 Existem só no protótipo CSS (`prototype/assets/bella.css`), faltam no Figma

| Componente | Classe | Telas |
|--|--|--|
| Horário (*slot*) e grupo de horários | `.slot`, `.slots` | T06, T13 |
| Contador de reserva | `.timer` | T07, T13 |
| Bolha de mensagem | `.bubble` | T28, T30 |
| Resumo (lista de dados) | `.summary` | T07, T08, T09 |
| Seletor (*select*) | `.select` | T06, T13 |
| Chip | `.chip`, `.chips` | T06 |
| Barra superior | `.topbar` | mobile |

Ação: levá-los ao Figma como componentes com variantes, mesmos tokens. Já estão no ADR 0002 como extensões do projeto.

### 3.3 Novos, exigidos pelas telas (proposta; só entram com a HU que os exige)

| Componente | Telas | HU | Notas de design |
|--|--|--|--|
| Barra de navegação inferior (mobile) | todas as áreas logadas | HU05, ADR 0003 | Até 4 itens e "Mais"; item ativo em lavanda com texto |
| Barra lateral / superior (web) | idem | ADR 0003 | Usa Item de navegação existente, mais o cabeçalho com avatar e etiqueta de perfil |
| Etiqueta de situação do agendamento | T05, T09, T11, T14, T15 | HU12, HU24 | 4 variantes, ver abaixo |
| Indicador de falha no envio | T14 | HU21, HU24 | Ícone mais texto "Falha no envio", separado da etiqueta de situação |
| Calendário de dias | T06, T13 | HU08 | Seleção de dia; dias sem horários desabilitados com texto |
| Grade do dia (linha de atendimento) | T11, T15, T16 | HU12, HU25 | Horário, paciente, procedimento, etiqueta de situação; variante de horário livre, bloqueado (folga) |
| Colunas por profissional | T11 | HU12 | Só no desktop; no mobile vira lista por horário |
| Seletor de dia | T11, T14, T15 | HU12 | Anterior, hoje, próximo |
| Área de assinatura | T10 | HU19 | Tela cheia; botões Limpar e Confirmar; estado em branco, desenhado, confirmado |
| Envio de foto com classificação | T19 | HU16 | Escolha obrigatória "Antes" ou "Depois"; erro de arquivo |
| Galeria cronológica | T19, T20 | HU16, HU17 | Foto com data e classificação em texto |
| Campo de anamnese (por tipo) | T18 | HU14, HU27 | Texto, escolha, sim/não; marca obrigatório/opcional |
| Editor de campo do modelo | T27 | HU27 | Tipo, rótulo, obrigatório; reordenar |
| Linha do tempo do histórico | T20 | HU17 | Atendimentos, anamneses, fotos e contratos em ordem cronológica |
| Seletor de dias e horários da grade | T23 | HU01 | Dias, horários e intervalos |
| Lista de seleção múltipla | T23, T24 | HU01, HU02 | Procedimentos habilitados |
| Modal de confirmação | T04, T09, T16, T26 | HU06, HU13, HU25 | Confirmar cancelamento, exclusão de cadastro, remoção de modelo; foco preso e ESC fecha |
| Notificação (*toast*) | geral | HU10, HU25 | Sucesso e erro em texto com `aria-live`; não substitui a mensagem junto ao campo |
| Quadro de tabela (desktop) | T11, T14, T20, T23 a T27 | vários | Variante do cabeçalho e linha existentes, com colunas por tela |
| Mensagem de recusa de sessão | T01 | ADR 0003 | Usa o Aviso existente, variante erro |

**Não serão criados** (sem HU ou Won't Have): gráficos, indicadores e painéis (inteligência operacional em aberto), seletor de clínica, comparador de fotos, botão "Adicionar à agenda".

### 3.4 Etiquetas de situação do agendamento (proposta)

Sempre com texto; a cor nunca é o único sinal. Cores derivadas de tokens existentes, com fundos novos de baixa saturação que precisam de aprovação.

| Situação | Texto | Fundo | Contraste |
|--|--|--|--|
| Agendamento Confirmado | `action/primary` | `surface/accent` `#EDE7F9` | 7,96 |
| Presença confirmada | `state/success` | `#E3F1EA` (novo) | 6,07 |
| Ausente | `state/error` | `#FBE9EC` (novo) | 5,54 |
| Cancelado | `text/secondary` | `#F0EEF3` (novo) | 5,07 |

Os três fundos novos são a única adição de cor proposta. Se a decisão for não criar valores novos, as três etiquetas usam fundo branco com borda `border/default` e o mesmo texto colorido.

## 4. Estados e feedback (padrões)

| Padrão | Regra |
|--|--|
| Erro de campo | Texto junto ao campo, dizendo como resolver; borda `state/error`; ícone mais texto |
| Erro de operação | Aviso no topo da área, com "Tentar novamente"; dados mantidos |
| Sucesso | Mensagem curta em texto; `aria-live="polite"` |
| Vazio | Estado vazio com título, frase de contexto e ação, quando houver |
| Carregando | Esqueleto do conteúdo; sem *spinner* sozinho |
| Desabilitado | Estilo reduzido mais texto de motivo quando a ação é relevante (por exemplo, remarcar a menos de 24 horas) |
| Foco | Contorno de 2 px com afastamento de 2 px, em todos os controles |

## 5. Regras de uso

1. Um botão primário por tela.
2. Dados clínicos (anamnese, fotos, contratos) nunca aparecem em notificação, título de aba ou pré-visualização.
3. A etiqueta de perfil aparece só para a equipe; o paciente não tem etiqueta.
4. Ações destrutivas (cancelar, excluir cadastro, remover modelo) pedem confirmação em modal; contrato assinado nunca oferece ação de editar ou excluir.
5. Componentes novos entram no Figma só junto com a tela da HU que os exige, com os tokens da seção 1.

## 6. Pendências e decisões

| # | Item | Decisão necessária |
|--|--|--|
| 1 | Três fundos novos das etiquetas de situação | **Aprovado** pelo Tech Lead em 15/12/2026 (ADR 0003, seção 9) |
| 2 | Levar ao Figma os componentes que só existem no protótipo (3.2) | Pendente: autorização para escrever no Figma |
| 3 | Fonte Inter hospedada localmente | **Aprovado** pelo Tech Lead em 15/12/2026 (ADR 0003, seção 9) |
| 4 | A página "Design System Web" do Figma mostra textos de exemplo ("plano Team", "Esqueci minha senha") sem HU; não replicar | Informativo |
| 5 | ADR 0003 | **Aprovado** pelo Tech Lead em 15/12/2026, condicionado a seguir o design system do Figma (ADR 0003, seção 10) |

## 7. Próxima fase (6): construção no Figma

Só começa depois da aprovação deste documento e de **autorização explícita para escrever no arquivo Figma existente**. Proposta de trabalho, sem sobrescrever nada existente:

1. Inspecionar as ferramentas do MCP e confirmar o que a escrita suporta.
2. Criar as páginas novas do briefing que têm conteúdo (Arquitetura de Informação, Fluxos de Usuários, Experiência do Administrador, Experiência dos Profissionais, Gestão de Pacientes, Bella, Protótipos), sem criar a página de Inteligência Operacional. Renomeações das páginas do briefing: "Experiência da Proprietária" passa a "Experiência do Administrador".
3. Adicionar componentes das seções 3.2 e 3.3 em uma página de componentes própria, sem alterar os existentes.
4. Montar as telas por perfil, mobile primeiro e depois web, com instâncias dos componentes.
