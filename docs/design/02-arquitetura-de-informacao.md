# Design · Arquitetura de informação (fase 4)

**Status:** rascunho para aprovação. Depende de [01-analise-e-inventario.md](01-analise-e-inventario.md) e do [ADR 0003](../adr/0003-design-system-web-e-navegacao.md). Nenhuma tela foi criada no Figma.
**Princípios:** a especificação vence; só entra o que tem HU; mobile first, depois web; ao abrir o sistema, cada perfil cai na tela que responde "o que acontece hoje?" sem navegar.

## 1. Tela inicial por perfil

Não existe painel de indicadores (inteligência operacional está em aberto). A tela inicial é a mais operacional de cada perfil.

| Perfil | Tela inicial | O que mostra de imediato | HU |
|--|--|--|--|
| Paciente | Meus agendamentos, com o próximo agendamento no topo e o botão "Agendar" | Próximo atendimento, situação, ação de cancelar ou remarcar | HU13, HU08 |
| Recepção | Agenda do dia (todos os profissionais) | Atendimentos por profissional, com a situação de cada um | HU12 |
| Profissional | Minha grade do dia | Atendimentos em ordem, paciente, procedimento, situação | HU12 |
| Administrador | Agenda do dia (todos os profissionais) | Igual à recepção | HU12 |

Observação: Meus agendamentos como inicial do paciente depende da HU13 (Could Have). Se a HU13 não for entregue, a inicial do paciente é a escolha de procedimento (Agendar).

## 2. Menu principal por perfil

Base do ADR 0003, seção 3. Itens ocultos (não apenas desabilitados) quando o perfil não tem acesso (HU01, HU02, HU03, HU04, HU27: "a ação não é exibida").

| Perfil | Menu | Itens secundários (dentro da tela) |
|--|--|--|
| Paciente | Agendar · Meus agendamentos · Meus dados | Meus dados: privacidade e exclusão de cadastro (HU06) |
| Recepção | Agenda · Confirmações do dia seguinte · Pacientes | Pacientes: buscar, cadastrar (HU07), agendar em nome (HU11) |
| Profissional | Minha grade · Pacientes · Bloqueios | Pacientes: histórico, anamnese, fotos, contratos |
| Administrador | Agenda · Pacientes · **Gestão:** Profissionais · Procedimentos · Usuários · Modelos de contrato · Modelos de anamnese | Gestão agrupa a configuração |

Itens comuns: avatar do usuário com nome e etiqueta de perfil (Administrador, Profissional, Recepção) e "Sair". Sem seletor de clínica (PA05). Sem item de inteligência operacional (em aberto).

## 3. Hierarquia das páginas

```
Paciente
  Meus agendamentos
    Detalhe do agendamento → Cancelar · Remarcar
  Agendar
    1 Procedimento → 2 Profissional → 3 Horário → 4 Confirmar (reserva 5 min) → Agendamento confirmado
  Meus dados → Privacidade e exclusão de cadastro

Recepção
  Agenda (dia, todos os profissionais)
  Confirmações do dia seguinte
  Pacientes
    Buscar paciente → Cadastrar paciente
    Paciente → Agendar em nome (mesmo fluxo de 4 passos)

Profissional
  Minha grade (dia)
    Atendimento → Paciente (histórico) → Anamnese · Fotos · Contrato
  Pacientes (todos da clínica) → Histórico
  Bloqueios (folgas)

Administrador
  Agenda (dia, todos)
  Pacientes → Histórico (somente consulta; contrato assinado sem edição)
  Gestão
    Profissionais → Cadastro (grade, procedimentos, WhatsApp)
    Procedimentos
    Usuários
    Modelos de contrato
    Modelos de anamnese → Editor
```

Profundidade máxima: 3 níveis a partir do menu. A anamnese, as fotos e o contrato ficam dentro do histórico do paciente (HU17), sem tela de atendimento intermediária (decisão de 15/12/2026).

## 4. Acesso contextual

| De onde | Para onde | Condição |
|--|--|--|
| Linha da grade (profissional) | Histórico do paciente, anamnese, fotos | Perfil Profissional |
| Linha da grade (recepção, administrador) | Detalhe do agendamento (situação, paciente, procedimento) | Recepção não vê dados clínicos |
| Detalhe do agendamento | Marcar "Presença confirmada" ou "Ausente" | Recepção ou profissional responsável (HU12, HU24, RN08) |
| Histórico do paciente | Gerar contrato | Procedimento invasivo (HU18) |
| Contrato gerado | Assinatura, em tela cheia | HU19 |
| Procedimento (administrador) | Modelo de anamnese associado | HU02 |
| Profissional (administrador) | Procedimentos habilitados e número de WhatsApp | HU01, RN32, RN22 |
| Confirmações do dia seguinte | Detalhe do agendamento | HU24 |

## 5. Matriz de acesso por área

✔ vê e usa · 👁 só consulta · — não vê (item oculto).

| Área | Paciente | Recepção | Profissional | Administrador |
|--|--|--|--|--|
| Agendar (fluxo de 4 passos) | ✔ próprio | ✔ em nome do paciente | — | — |
| Meus agendamentos, cancelar, remarcar | ✔ próprios | — | — | — |
| Agenda de todos os profissionais | — | ✔ | — | ✔ |
| Minha grade | — | — | ✔ própria | — |
| Bloqueios de folga | — | — | ✔ própria grade | — |
| Confirmações do dia seguinte | — | ✔ | — | — |
| Cadastro de paciente | ✔ próprio | ✔ | — | — |
| Histórico, anamnese, fotos | — | — | ✔ todos os pacientes | 👁 todos |
| Contrato: gerar e assinar | assina | — | ✔ gera | — |
| Contrato assinado | — | — | 👁 | 👁 |
| Gestão (profissionais, procedimentos, usuários, modelos) | — | — | — | ✔ |
| Bella (WhatsApp) | — | — | ✔ própria agenda | — |

Pontos de atenção: a especificação não diz se o administrador **cria** anamnese e fotos (decisão de 15/12/2026 só lhe dá acesso de visualização; mantido como consulta); o administrador não cadastra paciente (HU07 é da recepção).

## 6. Comportamento por dispositivo

| Elemento | Mobile (< 768 px) | Janela compacta (768 a 1199 px) | Desktop (≥ 1200 px) |
|--|--|--|--|
| Menu principal | Barra inferior com até 4 itens; excedente em "Mais" (Administrador: Agenda, Pacientes, Mais com a Gestão) | Barra superior | Barra lateral |
| Listas | Cartões | Tabela compacta | Tabela completa, ações à direita |
| Fluxo de agendamento | Passo a passo em tela cheia, sem barra inferior; contador da reserva fixo no topo | Duas colunas (escolhas e resumo) | Igual, com resumo lateral |
| Grade do dia | Lista vertical por horário | Lista com colunas por profissional (recepção, administrador) | Colunas por profissional |
| Assinatura | Tela cheia, sem menu | Tela cheia, sem menu | Tela cheia, sem menu |
| Gestão | Funciona, mas pensada para desktop; acesso por "Mais" | Barra superior | Barra lateral com grupo Gestão |
| Instalação (HU05) | Convite discreto na primeira visita em navegador compatível | — | — |

Tela de assinatura sem menu: **aprovada pela PO em 23/12/2026 (issue #24, RN33, HU19)**, para o paciente não navegar pela sessão do profissional (que mostra dados clínicos) enquanto assina.

## 7. Decisões da PO sobre a arquitetura (23/12/2026 · issue #24)

1. **Marcação manual de "Presença confirmada" e "Ausente"**: incorporada em `HU12` e `HU24` (`RN08`); a ação na grade/detalhe (T11, T14, T15) passa a ter respaldo na especificação.
2. **Meus agendamentos** segue vinculada à `HU13` (Could Have); sem ela, a inicial do paciente é `T06`.
3. **Lista e busca de pacientes** confirmadas como parte de `HU07`/`HU11` (recepção, só dados cadastrais) e `HU17` (profissional e administrador, qualquer paciente da clínica).
4. **Administrador e dados clínicos (anamnese, fotos, histórico e contratos)**: confirmado acesso **somente consulta** (leitura e exportação de PDF, sem preencher, enviar ou gerar registros clínicos; `RN14`, `HU03`).
5. **Tempo de inatividade da sessão**: definido pela PO em **30 minutos** (`RN33`); resta o ADR do Devise com o Tech Lead.
6. **Inteligência operacional (`PA20`)**: deverá ser definido em conjunto com o time se entra e quando; permanece fora desta arquitetura até decisão conjunta.

## 8. Perguntas

- Aprova esta arquitetura (menus, tela inicial, matriz de acesso, tela de assinatura sem menu)?
- Os itens 3 e 4 da seção 7 podem seguir como descritos?
