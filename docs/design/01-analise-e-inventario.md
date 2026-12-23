# Design · Análise do repositório e inventário preliminar de telas

**Status:** rascunho para aprovação (fases 1 a 3). Nenhuma tela foi criada no Figma.
**Fonte:** especificação funcional (vence em divergência), PRD v1, MoSCoW, AI Canvas, ADR 0001 e 0002, protótipo HTML. Não existe código de aplicação (`app/`, `src/`); só o protótipo em `prototype/`.

## 1. O que o repositório diz que o produto é

BellaData é um PWA *mobile first* para clínicas de estética de pequeno e médio porte, com mais de um profissional. O MVP cobre o fluxo do paciente: agenda por profissional sem marcação duplicada, lembrete 24h por WhatsApp e e-mail com confirmação "Sim/Não", prontuário (anamnese por procedimento, fotos Antes/Depois, histórico) e contrato com assinatura na tela para procedimento invasivo. A única IA é um assistente no WhatsApp, só leitura, só para o perfil Profissional.

Hipótese de valor: menos faltas e zero marcação duplicada. Não há, em nenhum documento, painel de indicadores, previsão, recomendação ou análise de ocupação (ver seção 7).

## 2. Módulos

| Módulo | Histórias | Prioridade |
|--|--|--|
| Administração | HU01 a HU04, HU27 | Must |
| Acesso do paciente | HU05 a HU07 | Must |
| Agenda | HU08 a HU12, HU25 | Must (HU25 Should) |
| Cancelar/remarcar | HU13 | Could |
| Prontuário | HU14 a HU17 | Must |
| Contratos | HU18 a HU20 | Must |
| Comunicação | HU21, HU22 Must; HU23, HU24 Should | |
| Assistente de IA no WhatsApp | HU26 | Should |

## 3. Perfis e permissões (conforme RN15, RN18, RN22, HU03)

| Perfil | Pode | Não pode |
|--|--|--|
| Paciente | Cadastrar-se, ver horários, reservar e confirmar, cancelar e remarcar (≥ 24h), assinar contrato, receber lembretes | Agendar para outro; ver agendamentos alheios |
| Recepção | Cadastrar paciente, agendar em nome, ver grades de todos, acompanhar confirmações | Ver anamnese, fotos ou configurações; usar o assistente |
| Profissional | Ver só a própria grade, bloquear folga, anamnese, fotos, histórico, contratos, usar o assistente | Alterar grade base; ver grade de outro; cadastrar paciente |
| Administrador | Profissionais, grades, procedimentos, usuários, modelos de contrato e de anamnese; ver todas as grades | Alterar ou excluir contrato assinado (HU20) |

## 4. Regras de negócio que mais afetam a interface

- RN02 a RN06: reserva de 5 minutos com contador, prioridade do primeiro clique, expiração e atualização em tempo real da disponibilidade.
- RN17, RN32: procedimento e profissional obrigatórios; sem "qualquer profissional"; só profissionais habilitados aparecem.
- RN12, RN13: procedimento invasivo só vira "realizado" com contrato assinado; contrato assinado é imutável.
- RN30: cancelar a qualquer momento; remarcar só com 24h ou mais.
- RN08: "Não" no WhatsApp cancela e libera o horário; sem resposta mantém.
- RN21, RN22: o assistente mostra só nome, data, horário, procedimento e situação; reconhece o profissional só pelo número vinculado.
- RN23 a RN27: modelos de anamnese versionados, por procedimento, reaproveitados no mesmo procedimento.
- RN28, RN29: campos obrigatórios do cadastro; login obrigatório para o paciente agendar; CPF só no contrato.
- RN31: guarda mínima de 20 anos; só cadastro sem atendimento pode ser excluído.

## 5. Estados identificados (a especificação não traz máquina de estados formal)

| Entidade | Estados citados | Transições |
|--|--|--|
| Horário | livre, reservado (5 min), ocupado, bloqueado (folga) | reservado expira em 5 min ou vira ocupado ao confirmar; folga só em horário livre |
| Agendamento | confirmado, presença confirmada, cancelado, realizado | "Sim" leva a presença confirmada; "Não" ou cancelamento libera o horário; realizado exige contrato se invasivo |
| Acompanhamento (HU24) | aguardando, confirmado, desistiu, falha no envio | atualiza sem recarregar |
| Contrato | gerado, assinado | assinado é imutável |
| Modelo de anamnese | versão vigente, versão anterior, removido | editar cria versão; remover só impede uso novo |

## 6. Jornadas

1. **Paciente agenda:** login ou cadastro, procedimento, profissional, horário, reserva com contador, confirma, recebe confirmação. Alternativas: horário tomado, reserva expirada, falha na gravação.
2. **Recepção agenda:** busca ou cadastra paciente, procedimento, profissional, horário, confirma em até 5 min.
3. **Confirmação:** lembrete 24h por WhatsApp e e-mail; paciente responde; recepção acompanha o dia seguinte.
4. **Atendimento:** profissional abre a grade, anamnese, fotos Antes, contrato e assinatura (se invasivo), registra realizado, fotos Depois, histórico.
5. **Configuração:** administrador cadastra procedimentos, modelos, profissionais com grade e lista de procedimentos, usuários.
6. **Folga:** profissional bloqueia horário livre.
7. **Assistente:** profissional pergunta pelo WhatsApp e recebe a agenda do dia.
8. **Cancelar ou remarcar:** paciente em Meus agendamentos.

A persona prioritária do PRD é o(a) gestor(a); no produto, esse papel corresponde ao Administrador, cuja jornada é só de configuração (jornada 5). Ver dúvida D1.

## 7. Conflitos entre o briefing de design e o repositório

| # | Briefing | Repositório | Efeito |
|--|--|--|--|
| C1 | Posicionamento "Inteligência Operacional e Preditiva", com ocupação, ociosidade, padrões de cancelamento, risco de falta, perda de receita, previsões e recomendações | Não há HU. A previsão de risco de falta foi descartada em 16/11/2026. Financeiro é "Não contempla" (PA09). Os termos "ocupação", "dashboard" e "preditiva" não aparecem em nenhum documento | A fase 7 e a página "Inteligência Operacional" não têm base. Criar seria funcionalidade inventada, bloqueada pelo AGENTS.md (Won't Have) |
| C2 | Bella AI conversa e executa "consultas e operações autorizadas" | Só consulta; criar, alterar ou cancelar é proibido (RN20). Nome "Bella AI" não existe nos documentos (é "assistente de IA no WhatsApp") | Interface do assistente só mostra conversas de leitura e recusas |
| C3 | Fontes Roboto e Raleway; paleta com bege, marfim, sálvia e oliva | ADR 0002 (aprovado em 15/12/2026): Inter, sem fonte externa; roxo `#493788`, `#231B48`, `#EDE7F9`, `#FCFAFD`, sem bege ou sálvia | Precisa de decisão; o ADR vigente prevalece até lá |
| C4 | Página "Experiência da Proprietária" | Não existe perfil Proprietária; existe Administrador | Renomear ou redefinir |
| C5 | Estrutura de 10 páginas no Figma | Já existe um arquivo "BellaData - Design System" referenciado no ADR 0002 | Definir se usa o arquivo existente |
| C6 | Analisar models, policies, jobs, testes | Não há código, só o protótipo | Análise baseada apenas em documentação e protótipo |

## 8. Inconsistências internas e lacunas na documentação

| # | Item |
|--|--|
| I1 | HU23 (confirmar presença "Sim/Não") é Should Have e HU13 é Could Have, mas a hipótese de valor e o PRD tratam a confirmação como o núcleo do ganho. O diário registra HU23 como Could em uma passagem e a matriz atual a lista como Should |
| I2 | A matriz MoSCoW tem HU13 (cancelar e remarcar) como Could, mas RN30, a RN08 e o fluxo principal dependem de cancelamento; sem HU13 o paciente não tem tela de "meus agendamentos" |
| I3 | Nomes de situação divergem: RN08 diz "Presença confirmada"; HU24 diz "confirmado" e "desistiu" |
| I4 | HU03 cita "histórico clínico dos seus pacientes" sem definir se o profissional vê pacientes de outros profissionais |
| I5 | Quais perfis têm "acesso a dados clínicos" (HU16, HU17, HU20) não está enumerado; o Administrador não está citado |
| I6 | Não há HU para a tela de atendimento (onde o profissional registra "realizado", fotos Depois e acessa anamnese e contrato); o fluxo a pressupõe |
| I7 | O vínculo do número de WhatsApp ao profissional (RN22) não aparece nos critérios de HU01 ou HU03 |
| I8 | Textos bloqueados: modelo padrão de anamnese (PD05), texto-base do contrato (PD07), termo LGPD (PD09); telas existem, conteúdo é provisório |
| I9 | PA05 (várias clínicas ou unidades) em aberto; decidido em 15/12/2026 não desenhar seletor |
| I10 | PA07 (consentimento e modelos de mensagem aprovados no WhatsApp) afeta o texto do lembrete |
| I11 | A HU13 diz que remarcação aplica as regras da HU09; não define o que aparece se a nova reserva expira (o horário antigo permanece?) |
| I12 | Contagem das HUs: o diário cita 26 HUs; a matriz e o PRD citam 27 (HU27 entrou depois) |

## 9. Inventário preliminar de telas

Estados comuns a toda tela (não repetidos abaixo): carregando (esqueleto), erro de rede com "tentar novamente", sem permissão (ação oculta, rota recusada), sessão expirada. Layout *mobile first* de coluna única (430 px); no desktop, telas de recepção, administração e grade usam a largura ampla. Colunas "vazio" e "particularidades" trazem só o que muda por tela.

Legenda: ✔ já existe em `prototype/`.

### Acesso e transversais

| ID | Tela | Perfil | HU / RN | Particularidades |
|--|--|--|--|--|
| T01 | Entrar ✔ | Todos | HU06, RN29 | Usuário desativado: acesso negado (HU03) |
| T02 | Criar conta do paciente ✔ | Paciente | HU06, RN28 | Obrigatórios com erro por campo; aceite do termo; contato já cadastrado orienta a entrar. Texto do termo pendente (PD09) |
| T03 | Instalar na tela inicial | Paciente | HU05 | Navegador sem suporte: uso normal pelo navegador |
| T04 | Privacidade e exclusão de dados | Paciente | HU06, RN31 | Exclusão só sem atendimento; com atendimento, recusa explicando a guarda de 20 anos |

### Paciente

| ID | Tela | HU / RN | Particularidades |
|--|--|--|--|
| T05 | Meus agendamentos | HU13, RN30 | Vazio: sem agendamentos. Ações condicionadas à antecedência |
| T06 | Escolher procedimento, profissional e horário ✔ | HU08, RN16, RN17, RN32 | Sem profissional escolhido, não mostra horários; horários atualizam sem recarregar |
| T07 | Confirmar com contador de reserva ✔ | HU09, HU10, RN02 a RN05 | Erros: horário tomado, reserva expirada, falha na gravação |
| T08 | Agendamento confirmado ✔ | HU10 | Sem "Adicionar à agenda" (PA04, PA14, bloqueado) |
| T09 | Detalhe, cancelar e remarcar | HU13, RN30 | Menos de 24h: remarcação recusada com orientação; realizado: sem ação |
| T10 | Assinar contrato | HU19, RN13 | Assinatura em branco bloqueia; limpar e refazer; exibida no dispositivo do atendimento (D6) |

### Recepção

| ID | Tela | HU / RN | Particularidades |
|--|--|--|--|
| T11 | Agenda de todos os profissionais | HU12, RN18 | Só visão diária (PA11 bloqueado) |
| T12 | Cadastrar paciente | HU07, RN28 | Duplicidade mostra o cadastro existente |
| T13 | Agendar em nome do paciente ✔ | HU11, RN32 | Profissional não habilitado não aparece; recusa se o paciente reservou antes |
| T14 | Acompanhar confirmações do dia seguinte ✔ | HU24, HU21 | Situações do ADR 0003 (Agendamento Confirmado, Presença confirmada, Ausente, Cancelado) mais indicador de falha no envio; atualização ao vivo |

### Profissional

| ID | Tela | HU / RN | Particularidades |
|--|--|--|--|
| T15 | Minha grade do dia | HU12, RN15 | Novo agendamento aparece sem recarregar; vazio: sem atendimentos hoje |
| T16 | Bloquear folga | HU25 | Horário com agendamento recusa o bloqueio; retirar bloqueio |
| ~~T17~~ | ~~Atendimento (hub)~~ | — | Removida em 15/12/2026: nenhuma HU a descreve (ver seção 12) |
| T18 | Anamnese | HU14, HU15, RN24, RN27 | Modelo ausente: aviso; existente: reaproveitar; obrigatório em branco: bloqueia; exportar PDF só após salvar |
| T19 | Fotos Antes e Depois | HU16, RN14 | Sem classificação ou arquivo que não é imagem: recusa |
| T20 | Histórico do paciente | HU17, RN31 | Vazio: sem registros; exclusão recusada |
| T21 | Gerar contrato | HU18, RN19 | Sem CPF ou sem modelo: aviso |
| T22 | Contrato assinado | HU20, RN13 | Somente leitura; nenhuma ação de editar ou excluir, para qualquer perfil |

### Administrador

| ID | Tela | HU / RN | Particularidades |
|--|--|--|--|
| T23 | Profissionais (lista e cadastro) | HU01, RN18, RN32 | Grade, procedimentos habilitados, número de WhatsApp vinculado (I7) |
| T24 | Procedimentos | HU02, RN12, RN16, RN25 | Duração obrigatória; marcar invasivo; escolher modelo de anamnese |
| T25 | Usuários e perfis | HU03, RN15 | Desativar usuário |
| T26 | Modelos de contrato | HU04, RN19 | Riscos obrigatórios; alterar não afeta assinados |
| T27 | Modelos de anamnese (lista e editor) | HU27, RN23 a RN26 | Copiar o padrão; modelo sem campos bloqueia; remover preserva anamneses |

### Canais externos (conteúdo, não telas do app)

| ID | Peça | HU / RN | Particularidades |
|--|--|--|--|
| T28 | Mensagem de lembrete no WhatsApp ✔ | HU21, HU23, RN08 | Botões Sim e Não; sem número: só e-mail |
| T29 | E-mail de lembrete | HU22, RN09 | Resumo, endereço, anexo de calendário |
| T30 | Conversas do assistente | HU26, RN20 a RN22 | Cenários: agenda do dia, consulta de cliente, dado sensível recusado, número não vinculado, pedido de escrita recusado, "não encontrei" |

### Fora do inventário (bloqueado ou sem base)

Painel de ocupação, horários ociosos, padrões de cancelamento, risco de ausência, perda de receita, previsões e recomendações (C1); financeiro (PA09); visões semanal e mensal (PA11); comparador de fotos (PA02); assinatura remota e evidências extras (PA16, PA19); anamnese prévia por link (PA08); notificações push (PA03); modo offline (PA18).

## 10. Dúvidas para decisão

| # | Pergunta | Quem decide |
|--|--|--|
| D1 | O briefing de Inteligência Operacional e Preditiva reflete uma nova decisão de produto? Se sim, a PO precisa atualizar especificação e MoSCoW antes de qualquer tela. Se não, a página 8 do Figma fica de fora ou vira apenas a agenda e as confirmações | PO |
| D2 | Tipografia e paleta: seguem o ADR 0002 (Inter, sem bege e sálvia) ou o briefing (Roboto, Raleway, bege, sálvia)? Se o briefing vencer, o ADR 0002 precisa ser revisto | Tech Lead |
| D3 | "Proprietária" é o Administrador? Ele vê dados clínicos (I5)? | PO |
| D4 | Usar o arquivo Figma "BellaData - Design System" existente ou criar um novo? Posso inspecioná-lo (somente leitura) na próxima etapa | Você |
| D5 | Aceita a tela de atendimento (T17) como premissa, já que nenhuma HU a descreve (I6)? | PO |
| D6 | A assinatura (T10) roda no dispositivo do profissional, com a sessão dele, em tela cheia? | PO |
| D7 | O profissional vê histórico de pacientes de outros profissionais (I4)? | PO |
| D8 | Mostrar seletor de unidade na navegação (PA05)? Premissa proposta: não | PO |
| D9 | Unificar nomes de situação do agendamento (I3) | PO |

## 11. Premissas registradas

- A especificação vence sobre o briefing de design quando divergem.
- Itens com PD ou PA abertos aparecem com conteúdo provisório e marcados como tal.
- Nada em `docs/produto/` ou `docs/specs/` foi alterado.
- Dados nas telas serão fictícios.

## 12. Decisões e itens em aberto (atualização de 15/12/2026)

### Decisões informadas

| # | Decisão | Substitui | Formalização pendente |
|--|--|--|--|
| 1 | Paleta e fontes são as do Figma existente: Inter e a paleta do ADR 0002. O Figma foi lido (somente leitura) e confirmou isso | C3 (Roboto, Raleway, bege, sálvia descartados) | Nenhuma |
| 2 | "Proprietário" é o Administrador, que vê todos os dados clínicos (somente consulta) | C4, D3, I5 | Formalizado em 23/12/2026 (issue #24: RN14, HU03, HU14 a HU20) |
| 3 | O profissional vê pacientes de outros profissionais, mas só a própria grade | D7, I4 | Formalizado em 23/12/2026 (issue #24: RN14, HU03, HU17) |
| 4 | **Sem** seletor de clínica: PA05 é Won't Have | D8 | Nenhuma (mantém o bloqueio) |
| 5 | O assistente se chama Bella (ou Bella IA) | C2 (nome) | Formalizado em 23/12/2026 (issue #24: HU26, RN20 a RN22, PRD e AI Canvas) |
| 6 | Usar só o arquivo Figma existente como referência do design system, mobile first e depois web | D4, C5 | Nenhuma |
| 7 | ADR 0003 complementa o 0002 | | Aprovado pelo Tech Lead em 15/12/2026 |
| 8 | Sem HU, não entra como premissa: a tela de atendimento (T17) está **removida** do inventário | D5, I6 | Registro de não invasivo incorporado em HU14 (23/12/2026) |
| 9 | Situações do agendamento: Agendamento Confirmado, Presença confirmada, Ausente, Cancelado. "Ausente" e "Presença confirmada" também são marcadas pela recepção ou pelo profissional que fez o atendimento | D9, I3 | Formalizado em 23/12/2026 (issue #24: RN08, HU10 a HU13, HU23, HU24) |
| 10 | O dispositivo de atendimento fica sempre na sessão de quem fez o login; um usuário não pode ter mais de uma sessão autenticada (expiração em 30 min de inatividade) | D6 | Formalizado em 23/12/2026 (issue #24: RN33, HU03, HU19) |

### Item em aberto: inteligência operacional (PA20)

**Em aberto, registrado como PA20 em 23/12/2026 (issue #24): deverá ser definido em conjunto pelo time (POD) se entra no produto e quando.** Fica fora do inventário e do Figma até essa decisão conjunta: página 8 ("Inteligência Operacional") e fase 7 do briefing suspensas. O que precisa ser discutido pelo time, no mínimo:

- se o produto passa a ter análise de ocupação, ociosidade, padrões de cancelamento, risco de ausência e recomendações (hoje a previsão de falta está descartada desde 16/11/2026, e financeiro é "Não contempla", PA09);
- quais HUs, regras e metas viram a especificação e o MoSCoW;
- como se concilia com o posicionamento do PRD, que não menciona inteligência preditiva.

Até a decisão: nenhuma tela, componente, dado ou texto de interface sobre o tema.

### Ajustes ao inventário

- Sem seletor de clínica em nenhuma tela.
- T17 (hub de atendimento) removida. Anamnese (T18), fotos (T19), contrato (T21) e histórico (T20) são alcançados a partir da grade (T15) e do histórico do paciente, sem tela nova; o registro como "realizado" só existe na HU18 (invasivos) e fica como ação desse fluxo.
- T20 (Histórico do paciente): visível ao Profissional para qualquer paciente da clínica e ao Administrador; não à Recepção.
- T30: renomeada "Conversas da Bella"; mantém RN20 a RN22 (a Bella continua restrita à agenda e aos clientes do próprio profissional).
- Segundo login: o sistema recusa o novo acesso (decidido em 15/12/2026). A tela de login (T01) ganha o estado de erro "já existe uma sessão ativa". A sessão também expira por inatividade de **30 minutos** (definido pela PO em 23/12/2026, RN33), o que resolve o bloqueio de quem perdeu o dispositivo; T01 ganha o aviso "sessão encerrada por inatividade". Pendente: um ADR para o Devise pelo Tech Lead (AGENTS.md).

### Lacunas resolvidas pela PO (23/12/2026 · issue #24)

- **Marcação manual de "Presença confirmada" e "Ausente"** pela recepção (qualquer grade) ou pelo profissional responsável (própria grade): incorporada em `HU12` e `HU24` (`RN08`), sem criar nova HU; permite correção antes do registro como realizado.
- **"Cancelado"** substitui "desistiu": cobre o cancelamento pelo paciente (`HU13`) e a resposta "Não" (`RN08`).
- **Registro como "realizado"** para procedimentos não invasivos: incorporado em `HU14` (`RN12`), mantendo em `HU18` o bloqueio sem contrato assinado para procedimentos invasivos.
- **Falha no envio** (`HU21`, `HU24`) formalizada como indicador separado de entrega do lembrete.
- **Demais definições da issue #24:** valor padrão no procedimento (`HU02`) editável no contrato (`HU18`, `RN19`); CPF pós-cadastro informável na geração do contrato (`HU18`) e nos dados cadastrais (`HU06`, `HU07`, `RN28`); busca de pacientes em `HU07`/`HU11` e `HU17`; login por e-mail/senha, convite de equipe e recuperação de senha por e-mail, inatividade de 30 min e assinatura em tela cheia sem menu (`RN33`); administrador somente consulta em dados clínicos (`RN14`); remarcação com reserva expirada mantém o horário antigo (`HU13`); conteúdos padrão do MVP aprovados (`PD05`, `PD07`, `PD09`, `PA07`).
