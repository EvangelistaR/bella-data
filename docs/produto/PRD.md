# PRD · Gestão de Clínicas de Estética

**Versão:** v1.1 (atualizada no checkpoint 03, issue #24) · **Detalhe:** histórias, regras e critérios completos na [especificação funcional](../specs/especificacao-funcional.md), priorização em [moscow.md](moscow.md) e estratégia de IA em [ai-canvas.md](ai-canvas.md). Este PRD resume; a especificação vence em caso de divergência.

## 1. Visão e objetivo

Ser a agenda e o prontuário da clínica de estética, instalados na tela inicial do celular, sem loja de aplicativos.

O MVP resolve o fluxo central da operação diária: o paciente marca sem risco de horário duplicado, recebe lembrete 24 horas antes e confirma presença; o profissional registra anamnese e fotos e colhe a assinatura do contrato nos procedimentos invasivos.

**Problema:** marcações duplicadas, faltas, documentação clínica dispersa e insegurança jurídica em procedimentos invasivos.

## 2. Público-alvo

| Persona | Dores | Necessidade |
|--|--|--|
| Gestor(a) da clínica | Horários vazios por falta; risco jurídico em procedimento invasivo | Agenda confiável e contratos guardados com integridade |
| Profissional / esteticista | Histórico do paciente espalhado; grade bagunçada | Ver a grade do dia e o histórico com fotos em um lugar |
| Recepção | Confirmar presença um a um por telefone ou WhatsApp | Agendar pelo paciente e ver quem confirmou |
| Paciente | Esquece o horário; precisa ligar para marcar | Marcar pelo celular e receber lembrete com o compromisso na agenda |

Primeiros clientes (segmento-alvo do MVP): clínicas de estética pequenas e médias, com mais de um profissional, que realizam procedimentos invasivos (calibração de linha de base via [pesquisa-clinicas.md](pesquisa-clinicas.md)).

## 3. Requisitos funcionais (MVP)

| Módulo | O produto faz | Histórias |
|--|--|--|
| Administração | Cadastra profissionais com grades, WhatsApp vinculado e lista de procedimentos que realizam (exclusivo do administrador), procedimentos com duração, valor padrão e indicação de invasivo, usuários com convite por e-mail e perfis, modelos de contrato e modelos de anamnese por procedimento (a partir do modelo padrão básico do sistema); consulta grades e dados clínicos em modo somente leitura | HU01–HU04, HU27 |
| Acesso do paciente | Instala na tela inicial, auto-cadastro com e-mail, senha e consentimento LGPD (nome, nascimento, telefone/WhatsApp e e-mail obrigatórios; CPF opcional no cadastro e exigido só no contrato), login e recuperação/definição de senha por e-mail, busca e cadastro pela recepção | HU05–HU07 |
| Agenda | Escolha obrigatória de procedimento e profissional, reserva por 5 minutos, confirmação, agendamento pela recepção, grade diária (própria para o profissional; todas para recepção e administrador) com situações unificadas ("Agendamento Confirmado", "Presença confirmada", "Ausente", "Cancelado") e marcação manual de presença/ausência, bloqueio de folga pelo profissional, cancelamento a qualquer momento antes do atendimento e remarcação até 24h antes (mantendo o horário antigo se a nova reserva expirar) | HU08–HU13, HU25 |
| Prontuário | Busca de qualquer paciente da clínica (profissional consulta e registra; administrador só consulta); anamnese no modelo do procedimento, reaproveitada no mesmo procedimento, com exportação em PDF e registro de procedimento não invasivo como realizado; fotos Antes/Depois; histórico do paciente | HU14–HU17 |
| Contratos | Gera contrato com variáveis (valor padrão vindo do procedimento e ajustável na geração; CPF informável no ato se ausente), assinatura presencial por *touchscreen* em tela cheia e sem menu na sessão do profissional, consulta do contrato assinado; procedimento invasivo só é registrado como realizado com contrato assinado | HU18–HU20 |
| Bella (IA no WhatsApp) | Profissional reconhecido pelo número de WhatsApp vinculado pergunta à Bella pelo WhatsApp e ela responde sobre a agenda do dia, clientes e procedimentos | HU26 |
| Comunicação | Lembrete 24h por WhatsApp com "Sim/Não" ("Sim" → "Presença confirmada"; "Não" → "Cancelado" e libera o horário; sem resposta mantém "Agendamento Confirmado") e e-mail com anexo de calendário; acompanhamento pela recepção com indicador separado de falha no envio | HU21–HU24 |

**Priorização MoSCoW ([moscow.md](moscow.md)):** 22 histórias *Must Have* (`HU01–HU12`, `HU14–HU22`, `HU27`), 4 *Should Have* (`HU23–HU26`) e 1 *Could Have* (`HU13`); entregas futuras (`PA01–PA19`) bloqueadas em *Won't Have* e inteligência operacional (`PA20`) em aberto para decisão conjunta do time.

**Resumo executivo da IA ([ai-canvas.md](ai-canvas.md)):** Bella, assistente somente leitura no WhatsApp para os profissionais da clínica (`HU26`, `RN20–RN22`), com reconhecimento estrito pelo número de WhatsApp vinculado, minimização de contexto no banco (sem envio de dados clínicos/sensíveis) e *evals* contínuos no CI (`≥ 95%` de acerto em consultas e `100%` em segurança/LGPD).

**Fora do MVP:** campos de assinatura e marcações anatômicas na anamnese, assinatura remota, evidências avançadas de assinatura (OTP, hash SHA-256 e envio automático de cópia), comparador de fotos, marca d'água, *push*, cache *offline*, visões semanal e mensal, insumos por sessão (ver "Não contempla" na especificação).

## 4. Requisitos não funcionais

| Tipo | Requisito |
|--|--|
| Plataforma | PWA instalável na tela inicial, *mobile first*, carregamento rápido *(meta de tempo a definir)* |
| Concorrência | Reserva temporária de 5 minutos; em cliques simultâneos só o primeiro vence; confirmação gravada por inteiro ou não gravada |
| Disponibilidade | Alta disponibilidade para acessos simultâneos à agenda *(meta a definir)* |
| Segurança | Controle de acesso por perfil (administrador com leitura clínica; recepção sem acesso clínico); sessão única com expiração após 30 minutos de inatividade; criptografia de fotos e dados sensíveis; contrato assinado em PDF não editável |
| Privacidade | Conformidade com a LGPD e normas de dados de saúde; consentimento no cadastro; guarda mínima de 20 anos para fotos, anamneses e contratos (exclusão apenas de cadastro sem atendimento) |
| Pontualidade | Verificação dos lembretes a cada 30 minutos, sem envio duplicado |

## 5. Critérios de aceite

141 critérios no formato Dado/Quando/Então estão na especificação funcional. Os que definem o fluxo principal:

1. **Dado** duas pessoas selecionando o mesmo horário ao mesmo tempo, **quando** as seleções chegarem, **então** só a primeira obtém a reserva e a segunda é avisada (HU09).
1. **Dado** uma reserva não confirmada, **quando** se passarem 5 minutos, **então** o horário volta a aparecer livre para todos (HU09).
1. **Dado** uma reserva expirada, **quando** o paciente tentar confirmar, **então** a confirmação é recusada (HU10).
1. **Dado** um agendamento confirmado, **quando** a verificação encontrar o atendimento a 24 horas ou menos, **então** o paciente recebe o WhatsApp com "Sim/Não" e o e-mail com anexo de calendário, uma única vez (HU21, HU22).
1. **Dado** um lembrete recebido, **quando** o paciente responder "Sim", **então** o agendamento passa a "Presença confirmada" (HU23).
1. **Dado** um contrato assinado, **quando** qualquer usuário tentar alterá-lo ou excluí-lo, **então** a ação não é permitida (HU20).

## 6. Métricas de sucesso

| Métrica | Tipo | Meta |
|--|--|--|
| Taxa de faltas | Principal (instrumentar no MVP) | ≤ 8% (ou queda relativa de 35% a 40% sobre a linha de base da clínica) |
| Marcações duplicadas | Guarda | 0 |
| Lembretes respondidos com "Sim" | Engajamento | ≥ 60% a 65% |
| Agendamentos feitos pelo próprio paciente | Adoção | 1º mês: ≥ 15% a 20% · 3º mês: ≥ 30% a 35% · 6º mês em diante: ≥ 45% a 50% |
| Procedimentos invasivos com contrato assinado | Conformidade | 100% (garantido pelo bloqueio da RN12) |
| Bella — Assistente de IA no WhatsApp (HU26) | Qualidade / Adoção | Acerto nos evals ≥ 95% e segurança/LGPD 100% (ver [ai-canvas.md](ai-canvas.md)); meta de adoção semanal *a definir* |

## 7. Dependências para os próximos checkpoints

- **Discovery:** validação pelo POD e aplicação de [pesquisa-clinicas.md](pesquisa-clinicas.md) para levantar a linha de base das clínicas.
- **Metas técnicas e de adoção da IA:** definição das metas de tempo de carregamento e disponibilidade (Seção 4, com Tech Lead e Quality & Ops nas ADRs de arquitetura/infraestrutura) e da meta de adoção semanal da Bella (Seção 6).
- **Inteligência operacional e preditiva (`PA20`):** decidir em conjunto com o time (POD) se entra no produto e quando.
- **Revisão jurídica e operacional para produção:** os conteúdos padrão do MVP (`PD05`, `PD07`, `PD09` e `PA07`) já estão definidos na especificação funcional; antes de operação comercial, contratos (`PD07`, Jurídico), termo LGPD (`PD09`, DPO) e templates no provedor oficial do WhatsApp (`PA07`) passam por homologação formal.
