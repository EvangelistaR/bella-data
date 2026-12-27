# ADR 0003 · Design system: layout web, navegação por perfil e nomenclatura

- **Status:** Aprovada pelo Tech Lead em 2026-12-15 (aprovação informada pelo usuário), com a condição de seguir o design system do Figma (ver "Condição de aprovação"). O ADR 0002 foi aprovado na mesma data.
- **Data:** 2026-12-15
- **Checkpoint:** 03
- **Relação com outros ADRs:** complementa o [ADR 0002](0002-design-system.md); não o substitui. Tudo o que o ADR 0002 define (CSS puro com *design tokens*, Inter, paleta, escala de 4 px, raios, acessibilidade, interação com Hotwire) continua valendo e não é repetido aqui.

## Contexto

O ADR 0002 cobre a base visual e o layout *mobile first* de coluna única (430 px). O arquivo Figma do design system ([BellaData - Design System](https://www.figma.com/design/3SgsXalmAm5fJxMxfeAz4A)) tem duas páginas: "Design System" (mobile) e "Design System Web", esta com grade responsiva, navegação lateral, tabela e botões compactos. O ADR 0002 não registra essa parte web. Além disso, o desenho das telas do produto (documento [docs/design/01-analise-e-inventario.md](../design/01-analise-e-inventario.md)) exige decisões sobre navegação por perfil, acesso a dados clínicos, situações do agendamento e o nome do assistente de IA.

Conferido no Figma em 15/12/2026: a fonte é Inter e a paleta é a do ADR 0002 (`#493788`, `#231B48`, `#EDE7F9`, `#FCFAFD`, `#29243B`, `#686276`, `#E5E0EE`, `#FFFFFF`, avatares `#F4E4EB`, `#E5EEF8`, `#F7EDD8`, online `#4BA17C`, erro `#B4233A`, sucesso `#286349`). Roboto, Raleway, bege e sálvia do briefing inicial **não** entram.

## Decisão

### 1. Estratégia de layout: PWA *mobile first*, depois web

O desenho parte do celular e se expande para o navegador. Layout web conforme a página "Design System Web":

| Largura | Colunas | Margens | Espaços | Navegação |
|--|--|--|--|--|
| < 768 px | 4 | 16 px | 12 px | Barra inferior ou menu (mobile); formulários em uma coluna, listas em cartões |
| 768 a 1199 px | 8 | 24 px | 16 px | No topo; filtros com quebra de linha |
| ≥ 1200 px | 12 | 48 px | 24 px | Lateral; filtros em linha; listas em tabela |

Regras: o conteúdo é o mesmo nas três larguras; só muda a composição. Sem rolagem horizontal nas ações e filtros. Em tabelas no desktop, perfis visíveis e ações alinhadas à direita.

### 2. Componentes web (extensões do ADR 0002, com os mesmos *tokens*)

- Botão compacto de 44 px (primário, secundário, texto) com estados padrão, hover, foco, pressionado e desabilitado.
- Item de navegação (ativo e inativo), busca de 44 px, cabeçalho de tabela e linha de tabela.
- Foco visível: contorno de 2 px com afastamento de 2 px; ordem de tabulação igual à ordem de leitura; erro de formulário em texto junto ao campo.
- Campos de 54 px nos fluxos de acesso e formulários longos.

Componentes do produto ainda inexistentes no Figma (grade diária, calendário de horários, contador de reserva, assinatura, editor de modelo, conversa do WhatsApp) serão criados só com a HU que os exige, com os mesmos *tokens*.

### 3. Navegação por perfil

O menu mostra só o que o perfil acessa (RN15). Etiquetas de perfil do Figma: Administrador, Profissional, Recepção; o Paciente usa o mesmo componente, sem etiqueta.

| Perfil | Itens de navegação |
|--|--|
| Paciente | Agendar, Meus agendamentos, Meus dados |
| Recepção | Agenda, Confirmações do dia seguinte, Pacientes |
| Profissional | Minha grade, Pacientes (histórico clínico), Bloqueios |
| Administrador | Agenda, Pacientes (histórico clínico), Profissionais, Procedimentos, Usuários, Modelos de contrato, Modelos de anamnese |

O termo "Proprietário" da clínica é o perfil **Administrador**; não existe perfil novo.

### 4. Uma clínica por usuário

Não há seletor de clínica na navegação. Atendimento a várias clínicas ou unidades é o ponto em aberto PA05 ("Won't Have") e não entra no MVP nem no desenho.

### 5. Acesso a dados clínicos nas telas

- O **Administrador** vê todos os dados clínicos (anamnese, fotos, histórico, contratos), sem poder alterar ou excluir contrato assinado (RN13, HU20).
- O **Profissional** vê o histórico dos pacientes de outros profissionais, mas continua vendo apenas a própria grade (RN18).
- A **Recepção** não vê anamnese, fotos nem configurações (HU03).
- O **Paciente** vê só os próprios agendamentos.

### 6. Situações do agendamento

Nome unificado, usado em todas as telas, listas, filtros e etiquetas:

| Situação | Quem a define |
|--|--|
| Agendamento Confirmado | O sistema, ao gravar o horário (HU10) |
| Presença confirmada | O paciente, ao responder "Sim" ao lembrete (RN08, HU23); a recepção ou o profissional que fez o atendimento |
| Ausente | A recepção ou o profissional que fez o atendimento, da mesma forma que "Presença confirmada" |
| Cancelado | O paciente, pelo aplicativo (HU13) ou ao responder "Não" ao lembrete (RN08); o horário volta a ficar livre |

O estado de entrega do lembrete (falha no envio, HU21 e HU24) é um indicador separado, não uma situação do agendamento. O estado "realizado" (HU18) segue na especificação como registro do procedimento. As marcações manuais de "Presença confirmada" e "Ausente" ficam disponíveis só para Recepção e Profissional; o desenho exibe quem marcou e quando.

### 7. Sessão única e dispositivo de atendimento

- O dispositivo de atendimento está sempre na sessão de quem fez o login. Na assinatura de contrato (HU19), a tela é exibida em tela cheia e sem menu de navegação na sessão do profissional autenticado, e o paciente assina nela sem login próprio (RN33).
- Um usuário não pode estar autenticado em mais de uma sessão ao mesmo tempo. Quando já existe uma sessão ativa, o sistema **recusa o novo acesso** e mantém a sessão anterior. A tela de login exibe a mensagem de recusa, em texto, explicando que há outra sessão ativa. A sessão também é encerrada após **30 minutos de inatividade** (definido pela PO em 23/12/2026, issue #24, RN33); a tela de login mostra então o aviso "sessão encerrada por inatividade". Tecnicamente o controle será feito com o Devise, que não consta no [ADR 0001](0001-stack-tecnologica.md): pelo AGENTS.md, precisa de ADR próprio aprovado pelo Tech Lead antes de ser adicionado.

### 8. Nome do assistente: Bella

O assistente de IA no WhatsApp passa a se chamar **Bella** (ou Bella IA). Os textos de interface, o material de design e a documentação de design usam esse nome. As regras RN20 a RN22 não mudam: Bella só consulta, só atende o Profissional reconhecido pelo número vinculado e responde apenas nome, data, horário, procedimento e situação. A interface da Bella são conversas no WhatsApp, não telas do aplicativo.

### 9. Etiquetas de situação e fonte local

- **Etiquetas de situação:** aprovada a proposta do documento [04-sistema-de-design.md](../design/04-sistema-de-design.md), seção 3.4. Texto sempre presente; texto em `action/primary`, `state/success`, `state/error` e `text/secondary`; fundos `#EDE7F9` (existente), `#E3F1EA`, `#FBE9EC` e `#F0EEF3` (novos, derivados do mesmo sistema, com contraste calculado de 5,07 a 7,96).
- **Fonte Inter:** será hospedada localmente (sem serviço externo de fontes). Isso resolve a pendência deixada no ADR 0002 ("hospedar a Inter localmente fica para quando houver ADR de assets"); a forma de servir o arquivo é decisão de implementação, sem dependência nova.

### 10. Condição de aprovação

Esta decisão vale desde que o desenho siga o design system do arquivo Figma "BellaData - Design System". Qualquer cor, fonte, medida ou componente que não exista nele, além dos listados acima (etiquetas de situação) e dos componentes novos do documento 04 (seção 3.3, criados com os mesmos tokens), exige nova aprovação.

### 11. Fora desta decisão

Inteligência operacional (ocupação, ociosidade, padrões de cancelamento, risco de ausência, previsões e recomendações) está registrada como ponto em aberto **PA20** (23/12/2026, issue #24: definir em conjunto com o time se entra e quando) e não é desenhada. Nenhuma tela, componente ou token é criado para ela até haver decisão conjunta do time e atualização da especificação.

## Alternativas consideradas

- **Reescrever o ADR 0002:** rejeitado; o ADR 0002 permanece válido e este complementa.
- **Adotar Roboto e Raleway do briefing:** rejeitado; o Figma e o ADR 0002 usam Inter, e a fonte do arquivo vence.
- **Seletor de clínica:** rejeitado; depende do PA05, que é Won't Have.
- **Criar o perfil "Proprietário":** rejeitado; é o Administrador.
- **Painel de inteligência operacional já no desenho:** adiado; sem decisão do time.

## Consequências

- Formalizados pela PO em `docs/specs/` e `docs/produto/` em **23/12/2026 (issue #24)**: administrador com acesso somente consulta a todos os dados clínicos (`RN14`, `HU03`, `HU14` a `HU20`); profissional vendo pacientes de outros profissionais (`HU03`, `HU17`); nomes unificados das situações do agendamento (`Agendamento Confirmado`, `Presença confirmada`, `Ausente`, `Cancelado`) e marcação manual de `Presença confirmada` e `Ausente` por recepção e profissional responsável (`RN08`, `HU12`, `HU23`, `HU24`); sessão única com expiração em 30 minutos de inatividade e assinatura em tela cheia sem menu na sessão do profissional (`RN33`, `HU03`, `HU19`); nome **Bella** nas `HU26`, `RN20` a `RN22`, `PRD`, `MoSCoW`, `Hipótese` e `AI Canvas`.
- RN22 permanece: o assistente atende o profissional apenas sobre a própria agenda e clientes, mesmo que no sistema ele veja mais pacientes. A diferença deve ser explícita no desenho.
- O design depende do Figma existente; mudanças no Figma devem ser refletidas aqui e no ADR 0002.
- Contraste e acessibilidade seguem como meta, a ser conferida com ferramenta antes do checkpoint 05 (ADR 0002).
