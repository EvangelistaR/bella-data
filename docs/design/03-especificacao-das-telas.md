# Design · Especificação funcional das telas (fase 3)

**Status:** rascunho para aprovação. Base: [01-analise-e-inventario.md](01-analise-e-inventario.md), [02-arquitetura-de-informacao.md](02-arquitetura-de-informacao.md), [ADR 0002](../adr/0002-design-system.md) e [ADR 0003](../adr/0003-design-system-web-e-navegacao.md). Nenhuma tela foi criada no Figma.
**"Ficha" aqui** significa a especificação de uma tela, não a anamnese.

Dados nas telas: sempre fictícios. Fora do escopo (não aparece em nenhuma tela): inteligência operacional (em aberto), seletor de clínica (PA05), financeiro (PA09), visões semanal e mensal (PA11), comparador de fotos (PA02), "Adicionar à agenda" (PA04, PA14), push (PA03), offline (PA18), assinatura remota e evidências extras (PA16, PA19), anamnese prévia por link (PA08).

## Convenções comuns a todas as telas

| Item | Padrão |
|--|--|
| Carregando | Esqueleto do conteúdo; botões de envio ficam desabilitados e indicam progresso em texto |
| Erro de rede | Aviso em texto com "Tentar novamente"; dados já digitados são mantidos |
| Sem permissão | A ação ou o item de menu não é exibido; acesso direto mostra "Você não tem acesso a esta área" |
| Sessão | Sessão única por usuário: novo login é recusado enquanto houver sessão ativa; sessão expira por inatividade (ADR 0003, seção 7) |
| Situações do agendamento | Agendamento Confirmado, Presença confirmada, Ausente, Cancelado (etiqueta com texto, nunca só cor) |
| Mobile (< 768 px) | Coluna única, alvo de toque de 44 px, campos de 54 px, listas em cartões |
| Compacto (768 a 1199 px) | Navegação no topo, 8 colunas, filtros com quebra |
| Desktop (≥ 1200 px) | Navegação lateral, 12 colunas, listas em tabela com ações à direita |
| Acessibilidade | Rótulo em todo campo, erro em texto junto ao campo, foco visível, mensagens dinâmicas com `aria-live` (ADR 0002) |

Em cada ficha, "Responsivo" traz só o que difere do padrão acima. ✔ indica tela já presente em `prototype/`.

---

## Acesso e transversais

### T01 · Entrar ✔
- **Módulo / perfil:** Acesso · todos os perfis.
- **Objetivo:** identificar o usuário e abrir a tela inicial do perfil. Resolve o login obrigatório do paciente para agendar e receber lembretes (RN29).
- **Informações:** e-mail, senha, link "Criar conta" (paciente). O uso do e-mail como identificador é premissa a confirmar.
- **Ações:** entrar; mostrar ou ocultar senha; ir para criar conta.
- **Regras:** HU03 (usuário desativado), HU06, RN29, ADR 0003 (sessão única).
- **Permissões:** pública.
- **Estados:** erro de credenciais; "usuário desativado: acesso negado"; "já existe uma sessão ativa" (novo acesso recusado); aviso "sessão encerrada por inatividade"; paciente vindo de Agendar vê "Entre ou cadastre-se para agendar" (HU06).
- **Responsivo:** web em duas áreas (marca e formulário), conforme o Figma Web.
- **Não incluído:** "Esqueci minha senha": consta no Figma, mas nenhuma HU o descreve.

### T02 · Criar conta do paciente ✔
- **Módulo / perfil:** Acesso · Paciente.
- **Objetivo:** cadastrar o paciente com consentimento LGPD para poder agendar.
- **Informações:** nome completo, data de nascimento, telefone/WhatsApp, e-mail, aceite do termo de consentimento. A senha é necessária para o login e não está em RN28: premissa a confirmar. CPF não é pedido (RN28).
- **Ações:** concluir cadastro; ler o termo; voltar ao login.
- **Regras:** HU06, RN28, RN14, PD09.
- **Estados:** campo obrigatório vazio (campo indicado); termo não aceito (motivo informado); contato já cadastrado ("acesse o cadastro existente"); sucesso: conta criada e redirecionamento para Agendar.
- **Conteúdo provisório:** texto do termo (PD09, DPO).

### T03 · Instalar na tela inicial
- **Módulo / perfil:** Acesso · Paciente.
- **Objetivo:** convidar à instalação do PWA (HU05).
- **Informações:** convite curto com benefício e passo a passo do navegador.
- **Ações:** instalar; dispensar.
- **Estados:** sucesso: atalho criado e app abre sem barra do navegador; navegador sem suporte: o convite não aparece e todas as funções seguem pelo navegador.

### T04 · Privacidade e exclusão de dados
- **Módulo / perfil:** Acesso · Paciente (item "Meus dados").
- **Objetivo:** mostrar o que a clínica guarda e permitir solicitar a exclusão do cadastro (HU06, RN31).
- **Informações:** dados cadastrais, resumo do termo aceito, aviso sobre a guarda mínima de 20 anos de registros clínicos.
- **Ações:** solicitar exclusão (com confirmação do ato).
- **Estados:** sem atendimento registrado: exclusão do cadastro concluída, com confirmação; com atendimento, anamnese, foto ou contrato: recusa explicando a guarda de 20 anos e que os registros são mantidos (HU17).

---

## Paciente

### T05 · Meus agendamentos
- **Objetivo:** mostrar os agendamentos do paciente e abrir cancelar ou remarcar (HU13). Tela inicial do paciente.
- **Informações:** por agendamento: data, hora, profissional, procedimento, situação. Só os próprios (HU24, critério 3).
- **Ações:** abrir detalhe; "Agendar".
- **Estados:** vazio: "Você ainda não tem agendamentos" com botão Agendar; sucesso: lista atualizada após cancelar ou remarcar.
- **Dependência:** HU13 é Could Have; sem ela, a tela inicial é T06.

### T06 · Escolher procedimento, profissional e horário ✔
- **Objetivo:** consultar horários livres e selecionar um (HU08, HU09). Resolve a escolha obrigatória de procedimento e profissional (RN17).
- **Informações:** lista de procedimentos (só os vinculados a pelo menos um profissional, RN32); profissionais habilitados no procedimento; calendário e horários livres com a duração do procedimento (RN16).
- **Ações:** escolher procedimento; escolher profissional; escolher dia e horário; trocar filtro.
- **Regras:** RN01, RN02, RN06, RN16, RN17, RN18, RN32, HU08.
- **Estados:** sem profissional e procedimento escolhidos, nenhum horário é exibido; trocar o filtro atualiza os horários; horário reservado por outro, confirmado por outro ou bloqueado como folga aparece indisponível ou não é oferecido, e atualiza sem recarregar; sem horários livres: "Sem horários nesta data" com sugestão de outra data; horário tomado no clique: aviso e convite a escolher outro (HU09); paciente sem login: segue para T01.
- **Responsivo:** mobile em passos em tela cheia; compacto e desktop com resumo ao lado.

### T07 · Confirmar o agendamento ✔
- **Objetivo:** concluir a marcação dentro da reserva de 5 minutos (HU09, HU10).
- **Informações:** resumo (procedimento, profissional, data, hora, duração) e **contador regressivo** da reserva.
- **Ações:** confirmar; escolher outro horário.
- **Regras:** RN02 a RN05, HU10.
- **Estados:** reserva expirada: confirmação recusada e aviso para escolher de novo; falha na gravação: nada é gravado e o paciente é avisado para tentar novamente; sucesso: segue para T08.

### T08 · Agendamento confirmado ✔
- **Objetivo:** dar a confirmação na tela (HU10).
- **Informações:** resumo do agendamento com a situação "Agendamento Confirmado" e aviso de que o lembrete chega 24 horas antes (RN07).
- **Ações:** ver meus agendamentos; agendar outro.
- **Não incluído:** botão "Adicionar à minha agenda" (PA04, PA14).

### T09 · Detalhe do agendamento, cancelar e remarcar
- **Objetivo:** liberar ou mudar o horário (HU13, RN30).
- **Informações:** dados e situação do agendamento.
- **Ações:** cancelar (com confirmação do ato; a qualquer momento antes do atendimento); remarcar (escolher novo horário em T06 com a mesma reserva de 5 minutos).
- **Estados:** menos de 24h do atendimento: remarcar recusado, com orientação a falar com a clínica ou cancelar; atendimento realizado: nenhuma ação; sucesso do cancelamento: situação "Cancelado" e horário volta a ficar livre; remarcação confirmada: o horário anterior volta a ficar livre.
- **Lacuna:** o que acontece com o horário antigo se a nova reserva expirar não está definido (I11).

### T10 · Assinar contrato
- **Objetivo:** o paciente assina na tela do dispositivo de atendimento (HU19, RN13).
- **Informações:** texto do contrato com as variáveis preenchidas; área de assinatura.
- **Ações:** assinar com o dedo; limpar; confirmar.
- **Regras:** RN12, RN13. O dispositivo está sempre na sessão do profissional autenticado; o paciente não faz login (ADR 0003, seção 7).
- **Estados:** assinatura em branco: confirmação bloqueada; assinatura borrada: limpar e refazer; sucesso: "Contrato assinado em [data e hora]", gravado em PDF não editável no perfil do paciente.
- **Responsivo:** tela cheia, sem menu, em todas as larguras (proposta de design a validar com a PO).

---

## Recepção

### T11 · Agenda de todos os profissionais
- **Perfis:** Recepção e Administrador. Tela inicial dos dois.
- **Objetivo:** ver a grade do dia de todos os profissionais (HU12, critério 4).
- **Informações:** dia selecionado; por profissional, atendimentos em ordem com horário, paciente, procedimento e situação.
- **Ações:** navegar entre dias (premissa dentro da visão diária); abrir detalhe do agendamento.
- **Regras:** RN01, RN18; só visão diária (PA11).
- **Estados:** vazio: "Sem atendimentos neste dia"; atualização sem recarregar quando um agendamento muda.
- **Permissões:** a Recepção não vê anamnese, fotos nem contratos no detalhe.
- **Pendência:** marcar "Presença confirmada" ou "Ausente" não tem HU; sem ação até existir.
- **Responsivo:** colunas por profissional no desktop; lista por horário no mobile.

### T12 · Cadastrar paciente
- **Perfil:** Recepção.
- **Objetivo:** cadastrar quem procurou a clínica por telefone ou presencialmente (HU07).
- **Informações:** nome completo, data de nascimento, telefone/WhatsApp, e-mail, aceite do termo; a busca por paciente existente fica na mesma tela (premissa a confirmar).
- **Ações:** salvar; abrir cadastro existente.
- **Regras:** RN28, RN14.
- **Estados:** campo obrigatório vazio: indicado; contato já cadastrado: aviso e exibição do cadastro existente; sucesso: paciente disponível para agendar. O CPF não é pedido (RN28).
- **Permissões:** o Profissional não vê a inclusão.

### T13 · Agendar em nome do paciente ✔
- **Perfil:** Recepção.
- **Objetivo:** reservar e confirmar em nome de um paciente cadastrado (HU11).
- **Informações:** paciente, procedimento, profissional habilitado (RN32), horários livres, reserva de 5 minutos.
- **Ações:** escolher paciente; escolher procedimento, profissional e horário; confirmar.
- **Regras:** RN02 a RN05, RN17, RN29 (o paciente não precisa de login).
- **Estados:** profissional que não faz o procedimento não é oferecido; horário que o paciente reservou antes: seleção recusada com aviso; reserva expirada ou falha: igual a T07; sucesso: confirmação com resumo.

### T14 · Confirmações do dia seguinte ✔
- **Perfil:** Recepção.
- **Objetivo:** acompanhar quem confirmou, para contatar quem não respondeu e reaproveitar horários (HU24).
- **Informações:** agendamentos do dia seguinte com paciente, horário, profissional, situação (Agendamento Confirmado, Presença confirmada, Cancelado) e indicador de falha no envio do lembrete (HU21).
- **Ações:** abrir detalhe; filtrar por situação.
- **Regras:** RN08, HU21, HU23, HU24.
- **Estados:** vazio: "Sem atendimentos amanhã"; atualização sem recarregar quando o paciente responde; falha de envio visível na linha.

---

## Profissional

### T15 · Minha grade do dia
- **Objetivo:** organizar os atendimentos do dia (HU12). Tela inicial do Profissional.
- **Informações:** atendimentos em ordem, com paciente, procedimento e situação. Só a própria grade (RN15, RN18).
- **Ações:** navegar entre dias; abrir o histórico do paciente; ir para Bloqueios.
- **Estados:** vazio: "Sem atendimentos hoje"; novo agendamento aparece sem recarregar.
- **Pendência:** marcar "Presença confirmada" ou "Ausente" aguarda HU.

### T16 · Bloquear folga
- **Objetivo:** tirar horários livres da oferta (HU25).
- **Informações:** a própria grade com horários livres, ocupados e bloqueados.
- **Ações:** bloquear horário livre; retirar bloqueio.
- **Estados:** sucesso: o horário deixa de ser oferecido imediatamente; horário com agendamento: bloqueio recusado com aviso do agendamento existente; grade de outro profissional: ação não permitida.
- **Permissões:** só o Profissional, só na própria grade (RN18). A grade base é do Administrador.

### T18 · Anamnese
- **Objetivo:** registrar as informações de saúde no modelo do procedimento (HU14) e exportar em PDF (HU15).
- **Informações:** modelo do procedimento na versão vigente (campos de texto, escolha ou sim/não, obrigatórios ou opcionais); data e profissional responsável.
- **Ações:** preencher; salvar; reaproveitar a anamnese existente; exportar em PDF.
- **Regras:** RN10, RN14, RN24, RN25, RN27.
- **Estados:** anamnese já preenchida para o mesmo procedimento: apresentada para reaproveitamento; só para outro procedimento: modelo do procedimento atual para nova anamnese (uma por procedimento no mesmo atendimento); procedimento sem modelo: aviso de que falta o modelo; obrigatório vazio: gravação bloqueada e campo indicado; exportar só é oferecido após salvar.
- **Permissões:** Profissional (preenche e exporta) e Administrador (consulta). A Recepção não vê o conteúdo.
- **Conteúdo provisório:** campos do modelo padrão (PD05).

### T19 · Fotos Antes e Depois
- **Objetivo:** registrar a evolução do tratamento (HU16, RN11).
- **Informações:** fotos em ordem cronológica, com data e classificação.
- **Ações:** enviar foto; escolher "Antes" ou "Depois".
- **Estados:** sem classificação: gravação bloqueada até escolher; arquivo que não é imagem: envio recusado com aviso; vazio: "Nenhuma foto registrada"; sucesso: foto no histórico.
- **Permissões:** perfis com acesso clínico; as fotos não aparecem para Recepção. Nunca em log (RN14).
- **Dependência:** armazenamento e criptografia sem ADR (AGENTS.md).

### T20 · Histórico do paciente
- **Objetivo:** reunir atendimentos, anamneses, fotos e contratos em um só lugar (HU17).
- **Informações:** registros em ordem cronológica, com acesso a T18, T19 e T22; a geração de contrato (T21) parte daqui.
- **Estados:** vazio: "Não há registros para este paciente"; acesso de quem não tem perfil clínico: negado.
- **Permissões:** Profissional vê pacientes de qualquer profissional da clínica; Administrador consulta; Recepção não acessa.
- **Regra de guarda:** nenhuma ação de excluir registros (RN31, HU17).

### T21 · Gerar contrato
- **Objetivo:** formalizar procedimento invasivo a partir do modelo (HU18).
- **Informações:** texto do modelo com nome do paciente, CPF, procedimento, valor, data e riscos preenchidos (RN19); situação do contrato.
- **Ações:** gerar; levar para assinatura (T10); registrar procedimento como realizado.
- **Estados:** paciente sem CPF: aviso de que o CPF precisa ser informado; procedimento invasivo sem modelo: aviso de que falta o modelo; sem contrato assinado: registro como realizado bloqueado; com contrato assinado: registro permitido (RN12).
- **Lacunas:** a origem do "valor" (RN19) não existe no cadastro de procedimentos da HU02; não há HU sobre como o CPF é informado depois do cadastro.
- **Conteúdo provisório:** texto-base dos contratos (PD07).

### T22 · Contrato assinado
- **Objetivo:** comprovar o consentimento (HU20).
- **Informações:** texto e assinatura exatamente como no momento da assinatura; data e hora; PDF.
- **Ações:** abrir e baixar o PDF. Nenhuma ação de editar ou excluir, para nenhum perfil, inclusive Administrador (RN13).
- **Permissões:** Profissional e Administrador (consulta); outros: acesso negado.

---

## Administrador

### T23 · Profissionais
- **Objetivo:** cadastrar profissionais com grade e procedimentos habilitados (HU01).
- **Informações:** lista com busca; cadastro com dados, grade base (dias, horários e intervalos), procedimentos habilitados (RN32) e número de WhatsApp vinculado (RN22; I7).
- **Ações:** criar, editar.
- **Estados:** vazio: "Nenhum profissional cadastrado"; sucesso: profissional disponível para os procedimentos da lista; profissionais com grades diferentes não se afetam.
- **Permissões:** só o Administrador; o Profissional não altera a própria grade base (RN18).

### T24 · Procedimentos
- **Objetivo:** cadastrar procedimentos oferecidos (HU02).
- **Informações:** nome, duração (obrigatória), marca de invasivo, modelo de anamnese associado.
- **Ações:** criar, editar.
- **Estados:** duração vazia: gravação bloqueada e campo indicado; procedimento invasivo: aviso de que exige contrato; procedimento sem profissional vinculado não aparece ao paciente.
- **Lacuna:** a HU02 não prevê o campo "valor" usado no contrato (RN19).

### T25 · Usuários e perfis
- **Objetivo:** cadastrar a equipe e atribuir perfis (HU03).
- **Informações:** lista com busca e filtro por perfil; nome, e-mail, etiqueta de perfil (Administrador, Profissional, Recepção) e situação ativo ou desativado.
- **Ações:** cadastrar usuário; atribuir perfil; desativar. A forma de convite ou ativação do acesso não está na especificação.
- **Estados:** vazio: "Nenhum usuário"; sem resultados da busca; usuário desativado: acesso negado no login (T01).
- **Fora de escopo:** limites de plano (o texto "acessos no plano Team" do Figma não vem da especificação).

### T26 · Modelos de contrato
- **Objetivo:** manter modelos com campos variáveis (HU04).
- **Informações:** lista de modelos e editor com texto, variáveis (nome do paciente, CPF, procedimento, valor, data, riscos) e o texto de riscos.
- **Ações:** criar, editar.
- **Estados:** modelo sem texto de riscos: gravação bloqueada; modelo alterado: contratos já assinados permanecem como foram assinados.
- **Conteúdo provisório:** texto-base (PD07).

### T27 · Modelos de anamnese
- **Objetivo:** montar o formulário de saúde de cada procedimento (HU27).
- **Informações:** lista de modelos (o padrão básico do sistema e os da clínica) e editor de campos (texto, escolha, sim/não; obrigatório ou opcional); procedimentos associados; versão.
- **Ações:** criar; copiar o modelo padrão; editar (gera nova versão); associar a procedimentos; remover.
- **Regras:** RN23 a RN26.
- **Estados:** modelo sem campos: gravação bloqueada; modelo removido que já foi usado: deixa de ser oferecido e as anamneses existentes ficam; anamneses já preenchidas mantêm a versão em que foram preenchidas.
- **Conteúdo provisório:** campos do modelo padrão (PD05).
- **Fora de escopo:** campos de assinatura e marcações anatômicas (PA01).

---

## Canais externos

### T28 · Lembrete no WhatsApp ✔
- **Objetivo:** lembrar e pedir confirmação 24h antes (HU21, HU23).
- **Conteúdo:** data, hora, profissional, procedimento; botões "Sim" e "Não".
- **Resultado:** "Sim": Presença confirmada; "Não": Cancelado e o horário volta a ficar livre; sem resposta: o agendamento é mantido (RN08).
- **Estados:** paciente sem WhatsApp: só o e-mail é enviado; falha de envio fica registrada e visível na recepção; agendamento cancelado antes do envio: nenhuma mensagem.
- **Dependência:** modelos de mensagem aprovados e consentimento (PA07).

### T29 · E-mail de lembrete
- **Objetivo:** levar o compromisso à agenda do paciente (HU22, RN09).
- **Conteúdo:** resumo do atendimento, endereço da clínica e anexo de calendário.
- **Estados:** agendamento cancelado antes do envio: nenhum e-mail.

### T30 · Conversas da Bella
- **Objetivo:** o Profissional consulta pelo WhatsApp a própria agenda, clientes e procedimentos (HU26). A interface são mensagens, não telas do app.
- **Cenários desenhados:**
  1. Agenda do dia: atendimentos em ordem, com cliente, data, horário, procedimento e situação.
  2. Consulta de cliente ou procedimento: só os cinco campos de RN21.
  3. Pedido de telefone, anamnese, fotos ou contrato: recusa, indicando o sistema.
  4. Número não vinculado, recepção ou administrador: nenhuma informação da clínica; recepção e administrador são orientados a usar o sistema.
  5. Pedido de marcar, alterar ou cancelar: "só faço consultas" (RN20).
  6. Pergunta sem resposta nos dados: "não encontrei" (sem inventar).
- **Regras:** RN20, RN21, RN22. A Bella responde só sobre a agenda e os clientes do próprio profissional, mesmo que no sistema ele veja mais pacientes.

---

## Resumo de lacunas para a PO

| # | Lacuna | Telas |
|--|--|--|
| 1 | Marcar "Presença confirmada" e "Ausente" pela recepção ou profissional: sem HU | T11, T15 |
| 2 | Origem do "valor" do contrato: a HU02 não tem o campo | T21, T24 |
| 3 | Como o CPF é informado depois do cadastro: sem HU | T21 |
| 4 | Forma de criar e ativar o acesso de usuário da equipe: sem HU | T25 |
| 5 | Lista e busca de pacientes: sem HU própria | T12, T20 |
| 6 | Senha no cadastro, identificador de login e recuperação de senha: não definidos | T01, T02 |
| 7 | Remarcação cuja nova reserva expira: efeito sobre o horário antigo | T09 |
| 8 | Registro como "realizado" para procedimentos não invasivos: sem HU | T15, T21 |
| 9 | Tempo de inatividade da sessão e ADR para o Devise | T01 |
| 10 | Administrador: só consulta anamnese e fotos? | T18, T19 |
| 11 | Tela de assinatura em tela cheia, sem menu | T10 |
| 12 | Conteúdos pendentes: modelo padrão de anamnese (PD05), texto dos contratos (PD07), termo LGPD (PD09), mensagens do WhatsApp (PA07) | T02, T18, T21, T26, T27, T28 |
