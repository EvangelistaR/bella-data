
# Descrição do projeto
---

## Objetivo
Entregar uma plataforma web instalável (*PWA*) para clínicas de estética que centraliza o fluxo do paciente, da marcação ao pós-procedimento: agenda por profissional sem marcações duplicadas, documentação clínica essencial (anamnese, fotos "Antes" e "Depois", histórico), contratos com assinatura digital para procedimentos invasivos e lembretes automáticos para reduzir faltas.

## Contexto e dores
- Agendamentos duplicados quando dois pacientes ou atendentes escolhem o mesmo horário ao mesmo tempo.
- Absenteísmo: pacientes esquecem o horário ou não confirmam presença.
- Documentação clínica (anamnese, fotos de evolução) dispersa, sem histórico único por paciente.
- Insegurança jurídica em procedimentos invasivos sem contrato assinado e guardado de forma íntegra.
- Dados de saúde e imagens de pacientes exigem tratamento conforme a LGPD.

## Benefícios
- Eliminação de marcações duplicadas: quem escolhe o horário primeiro tem a prioridade.
- Redução de faltas com lembrete por WhatsApp e e-mail 24 horas antes e inclusão do compromisso na agenda do paciente.
- Histórico clínico único por paciente, com fotos de evolução.
- Contratos assinados guardados sem possibilidade de alteração, fortalecendo a segurança jurídica.
- Acesso pelo navegador ou pela tela inicial do celular, sem download em loja de aplicativos.

## Escopo
**Contempla (MVP)**
- Agenda independente por profissional, com reserva temporária de 5 minutos do horário selecionado até a confirmação.
- Agendamento pelo próprio paciente e pela recepção.
- Painel do profissional com a grade diária.
- Modelos de anamnese personalizados pela clínica, com campos por procedimento, mantidos pelo administrador a partir de um modelo padrão básico, com exportação em PDF.
- Histórico individual do paciente com envio simples de fotos "Antes" e "Depois".
- Gerador de contratos parametrizável para procedimentos invasivos, com assinatura por *touchscreen* no dispositivo do atendimento.
- Lembrete automático por WhatsApp (com pedido de confirmação) e por e-mail com anexo de calendário, 24 horas antes do atendimento.
- Controle de acesso por perfil e proteção de dados sensíveis conforme a LGPD.
- Bella, assistente de IA no WhatsApp para o profissional consultar a agenda do dia, clientes e procedimentos.

**Não contempla (entregas futuras, previstas na proposta)**
- Visões semanal e mensal da grade do profissional (PA11).
- Campos de assinatura e marcações anatômicas nos modelos de anamnese e importação de documentos legados (PA01).
- Anamnese prévia e contrato enviados por link ao paciente após o agendamento (PA08, PA15).
- Assinatura remota de contrato por link no e-mail ou no WhatsApp (PA16) e evidências adicionais de assinatura com OTP, trilha de IP/dispositivo/hash SHA-256 e envio automático de cópia do PDF ao paciente (PA19).
- Registro de produtos, marcas, lotes e insumos aplicados e observações do profissional por sessão (PA12).
- Fotos vinculadas à sessão de atendimento (PA13).
- Comparador visual lado a lado ou com controle deslizante das fotos de evolução (PA02).
- Marca d'água automática da clínica nas fotos exportadas para marketing, com consentimento do paciente (PA17).
- Arquivo de calendário ou botão "Adicionar à minha agenda" já na confirmação do agendamento (PA04, PA14).
- Notificações *push* nativas (PA03) e cache *offline* básico (PA18).

**Não contempla (não citados nas fontes)**
- Financeiro, pagamentos, estoque e comissões.

## Perfis de usuário
| Perfil | Área | O que faz no sistema |
|--|--|--|
| Paciente | Externo | Cadastra-se com e-mail e senha, consulta e reserva horários, confirma presença, assina contratos, recebe lembretes. |
| Recepção | Atendimento da clínica | Busca e cadastra pacientes, agenda em nome deles, marca presença ou ausência e acompanha as confirmações. |
| Profissional | Equipe clínica | Consulta a própria grade (também pela Bella, no WhatsApp), marca presença ou ausência nos seus atendimentos, preenche anamnese, registra fotos, consulta histórico clínico de qualquer paciente da clínica, emite contratos e registra procedimentos realizados. |
| Administrador da clínica | Gestão da clínica | Cadastra profissionais, grades, procedimentos, modelos de contrato, modelos de anamnese, usuários e perfis de acesso; consulta todas as grades e todos os registros clínicos dos pacientes (somente leitura). |

## Aplicações envolvidas
- Plataforma web/PWA de gestão da clínica — aplicação nova, objeto deste projeto.
- WhatsApp — canal de envio do lembrete e do pedido de confirmação, e canal da Bella (assistente de IA dos profissionais).
- Serviço de IA (modelo de linguagem) — interpreta as perguntas do profissional à Bella e redige as respostas (a definir em ADR).
- E-mail transacional — canal de envio do lembrete com anexo de calendário, convite de ativação da equipe e recuperação/definição de senha.
- Google Agenda / Apple Calendar — agendas do paciente que recebem o compromisso pelo anexo.

## Requisitos não funcionais
1. Funcionar como *PWA*: carregamento rápido e instalação na tela inicial de celulares, sem loja de aplicativos.
1. Conformidade com a LGPD e com as normas de dados de saúde.
1. Criptografia de ponta a ponta para fotos e informações sensíveis (ver PA06).
1. Armazenamento não editável dos termos e contratos assinados.
1. Controle de acesso baseado em papéis (perfis).
1. Alta disponibilidade para suportar o volume de acessos simultâneos à agenda.

## Fluxo
1. O paciente, com login no aplicativo (ou a recepção, em nome dele), escolhe o procedimento e o profissional, consulta os horários livres e seleciona um.
1. O sistema reserva o horário por 5 minutos para quem selecionou primeiro; para os demais, ele aparece indisponível.
1. Confirmado dentro do prazo, o agendamento é gravado na situação "Agendamento Confirmado" e a disponibilidade é atualizada para todos; fora do prazo, o horário é liberado.
1. 24 horas antes, o paciente recebe o lembrete por WhatsApp, com pedido de confirmação, e por e-mail, com o anexo de calendário; se responder "Sim", o agendamento passa a "Presença confirmada"; se responder "Não", passa a "Cancelado" e o horário é liberado; se não responder, o agendamento é mantido em "Agendamento Confirmado".
1. No dia do atendimento, a recepção ou o profissional registra "Presença confirmada" ou "Ausente". Quando o paciente comparece, o profissional preenche a anamnese do procedimento (ou reaproveita a já preenchida pelo paciente para o mesmo procedimento) e registra as fotos "Antes".
1. Se o procedimento for invasivo, o contrato é gerado e o paciente assina em tela cheia no dispositivo do profissional; sem contrato assinado, o procedimento invasivo não pode ser registrado como realizado (nos procedimentos não invasivos, o registro como realizado é direto).
1. Após o procedimento, o profissional registra o atendimento como realizado e envia as fotos "Depois"; tudo fica no histórico do paciente.

```mermaid
flowchart LR
  subgraph PA[Paciente]
    A([Acessa o PWA]) --> B[Consulta horários<br/>HU08]
    B --> C[Seleciona horário<br/>HU09]
    E[Confirma agendamento<br/>HU10]
    L[Responde ao lembrete<br/>HU23]
    P[Assina contrato<br/>HU19]
  end
  subgraph RE[Recepção]
    R[Agenda em nome<br/>do paciente HU11]
  end
  subgraph SI[Sistema]
    D{Horário livre?}
    F{Dentro de 5 minutos?}
    G([Agendamento confirmado])
    X([Horário liberado])
    K[Envia lembrete 24h<br/>WhatsApp e e-mail<br/>HU21 HU22]
  end
  subgraph PR[Profissional]
    M[Preenche anamnese<br/>HU14]
    N[Registra fotos Antes<br/>HU16]
    O{Procedimento invasivo?}
    Q[Gera contrato<br/>HU18]
    S[Realiza procedimento<br/>e registra fotos Depois]
    T([Histórico atualizado<br/>HU17])
  end
  C --> D
  R --> D
  D -->|Não| B
  D -->|Sim| E
  E --> F
  F -->|Sim| G
  F -->|Não| X
  G --> K
  K --> L
  L -->|Sim ou sem resposta| M
  L -->|Não: cancela| X
  M --> N --> O
  O -->|Sim| Q --> P --> S
  O -->|Não| S
  S --> T
  classDef ok fill:#adf0c7,stroke:#067429
  classDef nok fill:#ffc6c6,stroke:#bd0a0a
  class G,T ok
  class X nok
```


# Regras de negócio
---
| ID | Regra | Origem |
|--|--|--|
| RN01 | Cada profissional tem agenda própria e independente; a disponibilidade é calculada por profissional. | Descrição do projeto |
| RN02 | Ao ser selecionado, o horário fica reservado por 5 minutos para quem o selecionou e aparece indisponível para os demais. | MVP |
| RN03 | Tem prioridade quem selecionou o horário primeiro; em seleções simultâneas, apenas a primeira é aceita. | MVP |
| RN04 | A reserva não confirmada em 5 minutos expira e o horário volta a ficar disponível. | MVP |
| RN05 | Um horário de um profissional admite um único agendamento confirmado; a confirmação é gravada por inteiro ou não é gravada. | Descrição do projeto |
| RN06 | Após a confirmação, a disponibilidade é atualizada imediatamente para todos os usuários. | MVP |
| RN07 | O lembrete é enviado por WhatsApp e por e-mail 24 horas antes do atendimento. Os atendimentos das próximas 24 horas são verificados a cada 30 minutos, então o envio ocorre até 30 minutos depois de completar 24 horas de antecedência. Agendamento feito com menos de 24 horas de antecedência recebe o lembrete uma única vez, na primeira verificação após a confirmação. | Descrição do projeto, MVP e proposta; Tech Lead 08/12/2026 (PD04) |
| RN08 | As situações do agendamento são "Agendamento Confirmado", "Presença confirmada", "Ausente" e "Cancelado". O lembrete por WhatsApp solicita a confirmação do horário, com as opções "Sim" e "Não": se o paciente responder "Sim", o agendamento passa a "Presença confirmada"; se responder "Não", passa a "Cancelado" e o horário volta a ficar disponível (RN06); se não responder, o agendamento é mantido em "Agendamento Confirmado". No dia do atendimento, a recepção (em qualquer grade) ou o profissional responsável (na própria grade) também podem marcar manualmente "Presença confirmada" ou "Ausente", ficando registrado quem marcou e quando, com possibilidade de correção enquanto o atendimento não for registrado como realizado. | MVP e proposta; PO 09/12/2026 (PD03) e 23/12/2026 (issue #24) |
| RN09 | O e-mail de lembrete traz anexo de calendário compatível com Google Agenda e Apple Calendar. | MVP |
| RN10 | A anamnese usa o modelo da clínica correspondente ao procedimento do atendimento, exportável em PDF. Antes, o MVP previa formulários fixos. | MVP; Tech Lead 08/12/2026 e PO 09/12/2026 (PD05) |
| RN11 | As fotos do paciente são classificadas como "Antes" ou "Depois" e ficam no histórico individual do paciente. | MVP |
| RN12 | Procedimentos invasivos têm contrato gerado a partir de modelo parametrizável e assinado digitalmente pelo paciente. O administrador da clínica indica, no cadastro de procedimentos, quais são invasivos. Ao concluir o atendimento, o profissional registra o procedimento como realizado: em procedimentos não invasivos o registro é direto; em procedimentos invasivos ele só é permitido depois que o contrato estiver assinado. | Descrição do projeto e MVP; PO 09/12/2026 (PD06) e 23/12/2026 (issue #24) |
| RN13 | Contrato ou termo assinado não pode ser alterado nem excluído; fica vinculado ao perfil do paciente em PDF não editável. | Descrição do projeto e proposta |
| RN14 | Fotos, anamneses e contratos são dados clínicos sensíveis, protegidos por criptografia e restritos aos perfis autorizados: o Profissional consulta e registra o histórico clínico de qualquer paciente da clínica; o Administrador apenas consulta (somente leitura e exportação de PDF, sem preencher, enviar ou gerar registros clínicos); a Recepção vê apenas dados cadastrais e de agenda, sem acesso a dados clínicos. | Descrição do projeto; PO 23/12/2026 (issue #24, ADR 0003) |
| RN15 | As funcionalidades são liberadas conforme o perfil do usuário, ocultando menus e ações não autorizados. | Descrição do projeto |
| RN16 | A duração do horário é definida pelo tipo de procedimento. | Proposta |
| RN17 | O paciente escolhe obrigatoriamente o procedimento e um profissional habilitado para realizá-lo (RN32) — não há opção "qualquer profissional" — e vê o calendário filtrado por eles. | Proposta; PO 09/12/2026 (PD01) |
| RN18 | Apenas o administrador da clínica cadastra e altera a grade base de cada profissional (dias, horários e intervalos). O profissional vê apenas a própria grade e pode apenas bloquear horários livres dela como folga (horário bloqueado não é oferecido para agendamento); recepção e administrador veem as grades de todos os profissionais. | Proposta; PO 09/12/2026 (PD11) |
| RN19 | O contrato tem como variáveis: nome do paciente, CPF, procedimento, valor, data e riscos envolvidos. O valor padrão é cadastrado no procedimento e preenchido automaticamente na geração do contrato, podendo ser ajustado pelo profissional antes da assinatura (sem configurar módulo financeiro, PA09). | Proposta; PO 23/12/2026 (issue #24) |
| RN20 | A Bella (assistente de IA no WhatsApp) só consulta informações; não cria, altera nem cancela agendamentos ou registros. Responde apenas com dados que o profissional já pode ver no sistema pelo seu perfil (RN15). | Reunião do POD 16/11/2026; ADR 0003 e PO 23/12/2026 (issue #24) |
| RN21 | A Bella responde apenas com nome do cliente, data, horário, procedimento e situação do agendamento. Telefone, anamnese, fotos, contratos e demais dados de saúde não são enviados pelo WhatsApp. | PO 17/11/2026 (PD13) e 23/12/2026 (issue #24) |
| RN22 | A Bella é usada apenas pelo perfil Profissional, sobre a própria agenda e os próprios clientes, e o reconhece obrigatoriamente pelo número de WhatsApp vinculado ao seu cadastro (o nome serve apenas como apoio e não basta sozinho). Recepção e administrador consultam pelo sistema. | PO 17/11/2026, 09/12/2026 (PD12, PD14) e 23/12/2026 (issue #24) |
| RN23 | Os modelos de anamnese são criados, editados e removidos apenas pelo administrador da clínica, conforme a necessidade da clínica. Os campos do modelo são de texto, escolha ou sim/não, cada um obrigatório ou opcional. | Tech Lead 08/12/2026; PO 09/12/2026 (PD05) |
| RN24 | Editar um modelo de anamnese cria nova versão. A anamnese já preenchida mantém a versão em que foi preenchida e não muda. | Tech Lead 08/12/2026; PO 09/12/2026 (PD05) |
| RN25 | Cada procedimento tem o seu modelo de anamnese, com a própria lista de campos (por exemplo, limpeza de pele e botox podem ter perguntas diferentes). O mesmo modelo pode ser usado por mais de um procedimento. | Tech Lead 08/12/2026; PO 09/12/2026 (PD05) |
| RN26 | O sistema oferece um modelo padrão básico de anamnese, que o administrador pode copiar para gerar um novo modelo. | PO 09/12/2026 (PD05) |
| RN27 | A anamnese preenchida pelo paciente é reaproveitada nos atendimentos seguintes do mesmo procedimento. Um procedimento diferente exige uma nova anamnese, com o modelo desse procedimento; no atendimento com mais de um procedimento, cada um tem a sua anamnese. | PO 09/12/2026 (PD05) |
| RN28 | São obrigatórios no cadastro do paciente: nome completo, data de nascimento, telefone/WhatsApp, e-mail e aceite do termo de consentimento (no auto-cadastro pelo aplicativo também é obrigatória a criação de senha). O CPF é opcional no cadastro e exigido apenas ao gerar contrato (RN19), podendo ser informado e salvo no cadastro posteriormente pelo profissional na geração do contrato, pelo próprio paciente em seus dados ou pela recepção. | PO 09/12/2026 (PD09) e 23/12/2026 (issue #24) |
| RN29 | O paciente precisa entrar no aplicativo com o seu login para agendar, pois só assim é identificado para receber os lembretes. O agendamento feito pela recepção em nome do paciente não exige o login dele. | PO 09/12/2026 (PD09) |
| RN30 | O paciente pode cancelar o seu agendamento pelo aplicativo a qualquer momento antes do atendimento, sem antecedência mínima; o horário cancelado volta imediatamente a ficar disponível (RN06). A remarcação pelo aplicativo é permitida sem limite de vezes, desde que feita com no mínimo 24 horas de antecedência do atendimento. | PO 09/12/2026 (PD02) |
| RN31 | Fotos de evolução, anamneses e contratos assinados são guardados por no mínimo 20 anos, conforme a LGPD, e não podem ser excluídos nesse período. Apenas dados cadastrais de paciente sem atendimento registrado podem ser excluídos. | PO 09/12/2026 (PD10) |
| RN32 | Cada profissional possui a lista de procedimentos que realiza, definida pelo administrador da clínica. No agendamento, só podem ser escolhidos profissionais habilitados para o procedimento selecionado. | PO 09/12/2026 (PD01) |
| RN33 | O acesso ao sistema usa e-mail e senha em todos os perfis. Usuários da equipe cadastrados pelo administrador recebem link por e-mail para definir senha e ativar a conta; qualquer usuário (inclusive paciente cadastrado pela recepção sem senha inicial) pode definir ou recuperar sua senha por link enviado ao e-mail cadastrado. Cada usuário mantém apenas uma sessão autenticada ativa por vez: novo login com sessão ativa é recusado, e a sessão encerra-se automaticamente após 30 minutos de inatividade. Na assinatura presencial de contrato, o paciente assina em tela cheia e sem menu de navegação na sessão autenticada do profissional. | ADR 0003; PO 23/12/2026 (issue #24) |


# Histórias de usuário
---

## Administração da clínica

### HU01 - Configurar a agenda do profissional

**Como** administrador da clínica, **quero** cadastrar o profissional com a sua grade de atendimento, o número de WhatsApp vinculado e a lista de procedimentos que ele realiza, **para** que os horários dele fiquem disponíveis para agendamento apenas nos procedimentos habilitados e ele possa consultar a Bella.

**Regras relacionadas:** RN01, RN18, RN22, RN32

**Critérios de aceite**
1. **Dado** um profissional cadastrado com grade definida pelo administrador, **quando** o paciente consultar os horários, **então** apenas os horários da grade desse profissional são oferecidos para ele (RN01, RN18).
1. **Dado** um profissional cadastrado com a lista de procedimentos que realiza, **quando** o paciente ou a recepção agendar, **então** esse profissional só fica disponível para os procedimentos dessa lista (RN32).
1. **Dado** dois profissionais com grades diferentes, **quando** um deles tiver um horário ocupado, **então** a disponibilidade do outro não é afetada.
1. **Dado** um profissional cadastrado com número de WhatsApp vinculado, **quando** ele consultar a Bella a partir desse número, **então** é reconhecido pelo sistema para acessar a própria agenda (RN22).
1. **Dado** um usuário com perfil de profissional, **quando** tentar cadastrar ou alterar a própria grade base de atendimento, **então** a ação não é permitida (RN18).
1. **Dado** um usuário sem o perfil de administrador, **quando** acessar a configuração de profissionais, **então** a ação não é exibida.

### HU02 - Cadastrar procedimentos

**Como** administrador da clínica, **quero** cadastrar os procedimentos oferecidos, com duração, valor padrão e indicação de invasivo, **para** que possam ser agendados e, quando invasivos, exijam contrato preenchido com o valor sugerido.

**Regras relacionadas:** RN12, RN16, RN19, RN25, RN32

**Critérios de aceite**
1. **Dado** um procedimento cadastrado e vinculado a pelo menos um profissional, **quando** o paciente for agendar, **então** o procedimento aparece entre as opções (RN32).
1. **Dado** um procedimento com duração de 60 minutos, **quando** o paciente o escolher, **então** só são oferecidos horários com 60 minutos livres seguidos na grade do profissional.
1. **Dado** um procedimento sem duração informada, **quando** o administrador tentar salvar, **então** a gravação é bloqueada e o campo é indicado.
1. **Dado** um procedimento em cadastro, **quando** o administrador informar o valor padrão e salvar, **então** esse valor passa a ser preenchido automaticamente na geração do contrato desse procedimento, podendo ser ajustado pelo profissional antes da assinatura (RN19).
1. **Dado** um procedimento em cadastro, **quando** o administrador o salvar, **então** pode marcá-lo como invasivo (RN12).
1. **Dado** um procedimento marcado como invasivo, **quando** for realizado um atendimento com ele, **então** o sistema indica que é necessário contrato.
1. **Dado** um procedimento cadastrado, **quando** o administrador o salvar, **então** pode indicar o modelo de anamnese dele (RN25).
1. **Dado** um usuário sem o perfil de administrador, **quando** acessar o cadastro de procedimentos, **então** a ação não é exibida.

### HU03 - Gerenciar usuários e perfis de acesso

**Como** administrador da clínica, **quero** cadastrar usuários da equipe, enviar convite de ativação e atribuir a cada um um perfil, **para** que cada pessoa acesse apenas o que sua função exige.

**Regras relacionadas:** RN13, RN14, RN15, RN18, RN33

**Critérios de aceite**
1. **Dado** um usuário com perfil de recepção, **quando** ele acessar o sistema, **então** vê as funções de cadastro de pacientes e agenda, e não vê anamnese, fotos, contratos nem configurações (RN14, RN15).
1. **Dado** um usuário com perfil de profissional, **quando** ele acessar o sistema, **então** vê apenas a própria grade de atendimento e pode consultar e registrar o histórico clínico de qualquer paciente da clínica (RN14, RN18).
1. **Dado** um usuário com perfil de administrador, **quando** ele acessar os dados clínicos de pacientes, **então** pode consultar histórico, anamneses, fotos e contratos assinados (inclusive exportar PDF), sem ações de preencher anamnese, enviar fotos, gerar contratos ou alterar/excluir contrato assinado (RN13, RN14, RN15).
1. **Dado** um novo usuário da equipe cadastrado pelo administrador com nome, e-mail e perfil, **quando** o cadastro for salvo, **então** o sistema envia um link por e-mail para o usuário definir sua senha e ativar a conta (RN33).
1. **Dado** um usuário desativado, **quando** tentar entrar, **então** o acesso é negado.
1. **Dado** um usuário já autenticado em uma sessão ativa, **quando** tentar entrar novamente em outro dispositivo ou navegador, **então** o novo acesso é recusado com aviso de sessão ativa; após 30 minutos de inatividade, a sessão é encerrada automaticamente (RN33).
1. **Dado** um usuário sem o perfil de administrador, **quando** acessar a gestão de usuários, **então** a ação não é exibida.

### HU04 - Manter modelos de contrato

**Como** administrador da clínica, **quero** cadastrar modelos de contrato com campos variáveis, **para** gerar contratos dos procedimentos invasivos sem redigi-los a cada atendimento.

**Regras relacionadas:** RN12, RN19

**Critérios de aceite**
1. **Dado** um modelo com as variáveis nome do paciente, CPF, procedimento, valor, data e riscos envolvidos, **quando** um contrato for gerado a partir dele, **então** as variáveis são preenchidas com os dados do paciente, do procedimento e do atendimento.
1. **Dado** um modelo sem o texto de riscos do procedimento, **quando** o administrador tentar salvá-lo, **então** a gravação é bloqueada (proposta; ver PD07).
1. **Dado** um modelo alterado, **quando** já existirem contratos assinados com a versão anterior, **então** os contratos assinados permanecem como foram assinados.
1. **Dado** um usuário sem o perfil de administrador, **quando** acessar os modelos de contrato, **então** a ação não é exibida.

### HU27 - Manter modelos de anamnese

**Como** administrador da clínica, **quero** criar e editar os modelos de anamnese conforme a necessidade da clínica, **para** coletar as informações de saúde que o meu atendimento exige.

**Regras relacionadas:** RN10, RN14, RN23, RN24, RN25, RN26

**Critérios de aceite**
1. **Dado** um administrador, **quando** criar um modelo com campos de texto, escolha ou sim/não, **então** o modelo fica disponível para ser associado a procedimentos.
1. **Dado** o modelo padrão básico do sistema, **quando** o administrador o copiar, **então** é gerado um novo modelo com os mesmos campos, que ele pode editar (RN26).
1. **Dado** um modelo de anamnese, **quando** o administrador o associar a um procedimento, **então** o profissional o vê ao abrir a anamnese de um atendimento com esse procedimento (RN25).
1. **Dado** um modelo associado a mais de um procedimento, **quando** o profissional abrir a anamnese de qualquer um deles, **então** o mesmo modelo é exibido.
1. **Dado** um campo marcado como obrigatório, **quando** o profissional salvar a anamnese sem preenchê-lo, **então** a gravação é bloqueada (HU14).
1. **Dado** um modelo editado, **quando** já existirem anamneses preenchidas com a versão anterior, **então** elas permanecem como foram preenchidas (RN24).
1. **Dado** um modelo sem nenhum campo, **quando** o administrador tentar salvá-lo, **então** a gravação é bloqueada.
1. **Dado** um modelo já usado em anamneses preenchidas, **quando** o administrador o remover, **então** ele deixa de ser oferecido para novos atendimentos e as anamneses existentes são mantidas.
1. **Dado** um usuário sem o perfil de administrador, **quando** acessar os modelos de anamnese, **então** a ação não é exibida.

## Cadastro e acesso do paciente

### HU05 - Instalar o aplicativo na tela inicial

**Como** paciente, **quero** acessar o sistema pelo navegador e instalá-lo na tela inicial do celular, **para** agendar sem baixar aplicativo em loja.

**Critérios de aceite**
1. **Dado** um paciente acessando pelo navegador do celular, **quando** escolher instalar, **então** o atalho do aplicativo é adicionado à tela inicial.
1. **Dado** o aplicativo instalado, **quando** o paciente o abrir pela tela inicial, **então** ele abre sem a barra do navegador, na tela inicial do sistema.
1. **Dado** um navegador que não permite instalação, **quando** o paciente acessar, **então** consegue usar todas as funções pelo próprio navegador.

### HU06 - Cadastrar-se como paciente

**Como** paciente, **quero** fazer meu cadastro informando meus contatos, criando minha senha e aceitando o tratamento dos meus dados, **para** poder entrar no aplicativo, agendar e receber lembretes.

**Regras relacionadas:** RN14, RN28, RN29, RN31, RN33

**Critérios de aceite**
1. **Dado** um paciente que preencheu os dados obrigatórios e aceitou o termo de consentimento, **quando** concluir o cadastro, **então** pode entrar com e-mail e senha e agendar horários. Dados obrigatórios no auto-cadastro (RN28, RN33): nome completo, data de nascimento, telefone/WhatsApp, e-mail e senha; o CPF não é exigido no cadastro e pode ser informado depois em "Meus dados".
1. **Dado** um dado obrigatório não preenchido, **quando** o paciente tentar concluir o cadastro, **então** o cadastro não é concluído e o campo é indicado (RN28).
1. **Dado** um paciente sem login no aplicativo, **quando** tentar agendar, **então** é solicitado que entre com e-mail e senha ou se cadastre (RN29, RN33).
1. **Dado** um paciente que não aceitou o termo de consentimento, **quando** tentar concluir o cadastro, **então** o cadastro não é concluído e o motivo é informado.
1. **Dado** um paciente que já possui cadastro com o mesmo contato (inclusive quando cadastrado pela recepção sem senha), **quando** tentar se cadastrar de novo, **então** é orientado a acessar o cadastro existente ou definir/recuperar sua senha por e-mail (RN33).
1. **Dado** um usuário cadastrado (paciente ou equipe) que esqueceu a senha ou ainda não definiu senha, **quando** solicitar a recuperação/definição de senha informando seu e-mail na tela de login, **então** recebe por e-mail o link para cadastrar uma nova senha (RN33).
1. **Dado** um paciente cadastrado sem nenhum atendimento registrado, **quando** solicitar a exclusão dos seus dados, **então** os dados cadastrais podem ser excluídos (RN31).

### HU07 - Cadastrar paciente pela recepção

**Como** recepção, **quero** buscar ou cadastrar um paciente que procurou a clínica por telefone ou presencialmente, **para** localizar cadastros existentes, atualizar seus dados ou agendar em nome dele.

**Regras relacionadas:** RN14, RN15, RN28, RN33

**Critérios de aceite**
1. **Dado** os dados obrigatórios preenchidos, **quando** a recepção salvar, **então** o paciente fica disponível para agendamento sem exigir criação de senha no ato (RN28, RN29, RN33). Dados obrigatórios (RN28): nome completo, data de nascimento, telefone/WhatsApp, e-mail e aceite do termo de consentimento; o CPF é opcional no cadastro (podendo ser informado ou atualizado pela recepção) e exigido apenas ao gerar contrato (HU18).
1. **Dado** pacientes cadastrados na clínica, **quando** a recepção pesquisar por nome, telefone ou e-mail, **então** vê os cadastros correspondentes com apenas dados cadastrais (sem dados clínicos) para abrir o cadastro ou seguir para o agendamento (RN14, RN15).
1. **Dado** um paciente já cadastrado com o mesmo contato, **quando** a recepção tentar cadastrá-lo, **então** o sistema avisa e mostra o cadastro existente.
1. **Dado** um usuário com perfil de profissional, **quando** acessar a área de pacientes, **então** a inclusão de novo cadastro não é exibida (RN15).

## Agendamento

### HU08 - Consultar horários disponíveis

**Como** paciente, **quero** ver os horários livres por procedimento e profissional, **para** escolher o que me atende.

**Regras relacionadas:** RN01, RN02, RN06, RN16, RN17, RN18, RN32

**Critérios de aceite**
1. **Dado** um procedimento e um profissional escolhidos, **quando** o paciente consultar o calendário, **então** são exibidos apenas os horários livres desse profissional com a duração do procedimento.
1. **Dado** um procedimento escolhido, **quando** o paciente selecionar o profissional, **então** são exibidos apenas os profissionais que realizam esse procedimento (RN17, RN32).
1. **Dado** um paciente na tela de agendamento sem profissional escolhido, **quando** consultar o calendário, **então** os horários não são exibidos até que um profissional e um procedimento sejam selecionados (RN17).
1. **Dado** um paciente consultando o calendário, **quando** trocar o filtro de profissional ou de procedimento, **então** os horários exibidos são atualizados conforme o novo filtro.
1. **Dado** um horário bloqueado como folga pelo profissional, **quando** o paciente consultar o calendário, **então** o horário não é oferecido.
1. **Dado** um horário reservado temporariamente por outra pessoa, **quando** o paciente consultar a agenda, **então** esse horário aparece indisponível.
1. **Dado** um horário confirmado por outra pessoa enquanto o paciente está na tela, **quando** a confirmação ocorrer, **então** o horário passa a aparecer indisponível sem que o paciente precise recarregar a página.

### HU09 - Reservar horário temporariamente

**Como** paciente, **quero** que o horário que selecionei fique guardado para mim enquanto concluo a marcação, **para** não perdê-lo para outra pessoa.

**Regras relacionadas:** RN02, RN03, RN04

**Critérios de aceite**
1. **Dado** um horário livre, **quando** o paciente o selecionar, **então** o horário fica reservado para ele por 5 minutos e o tempo restante é exibido (proposta: exibir contagem).
1. **Dado** duas pessoas selecionando o mesmo horário ao mesmo tempo, **quando** as seleções chegarem, **então** apenas a primeira obtém a reserva e a segunda é avisada de que o horário não está mais disponível.
1. **Dado** um horário reservado por outra pessoa, **quando** o paciente tentar selecioná-lo, **então** a seleção é recusada e ele é convidado a escolher outro horário.
1. **Dado** uma reserva não confirmada, **quando** se passarem 5 minutos, **então** a reserva expira e o horário volta a aparecer livre para todos.

### HU10 - Confirmar o agendamento

**Como** paciente, **quero** confirmar o horário reservado, **para** garantir o meu atendimento.

**Regras relacionadas:** RN04, RN05, RN06, RN08

**Critérios de aceite**
1. **Dado** uma reserva dentro dos 5 minutos, **quando** o paciente confirmar, **então** o agendamento é gravado na situação "Agendamento Confirmado" e ele recebe a confirmação na tela.
1. **Dado** uma reserva expirada, **quando** o paciente tentar confirmar, **então** a confirmação é recusada e ele é avisado de que precisa escolher o horário de novo.
1. **Dado** uma falha durante a confirmação, **quando** o agendamento não puder ser gravado por inteiro, **então** nada é gravado e o paciente é avisado para tentar novamente.
1. **Dado** um agendamento confirmado, **quando** qualquer outro usuário consultar a agenda, **então** o horário aparece ocupado.

### HU11 - Agendar em nome do paciente

**Como** recepção, **quero** reservar e confirmar horários em nome de um paciente cadastrado, **para** atender quem marca por telefone ou presencialmente.

**Regras relacionadas:** RN02, RN03, RN04, RN05, RN08, RN17, RN29, RN32

**Critérios de aceite**
1. **Dado** um paciente localizado pela busca (por nome, telefone ou e-mail) ou recém-cadastrado e um horário livre de um profissional habilitado para o procedimento, **quando** a recepção selecionar e confirmar em até 5 minutos, **então** o agendamento é gravado no nome do paciente na situação "Agendamento Confirmado" (RN08, RN32).
1. **Dado** um profissional que não realiza o procedimento escolhido, **quando** a recepção for agendar, **então** esse profissional não é oferecido para o procedimento (RN32).
1. **Dado** um horário que o paciente selecionou pelo aplicativo segundos antes, **quando** a recepção tentar selecioná-lo, **então** a seleção da recepção é recusada (mesma regra de prioridade do paciente).
1. **Dado** um usuário com perfil de paciente, **quando** acessar o sistema, **então** não consegue agendar em nome de outra pessoa.

### HU12 - Visualizar a grade diária

**Como** profissional, **quero** ver a minha grade do dia com os pacientes, procedimentos e situações dos agendamentos, **para** organizar meus atendimentos e registrar presença ou ausência.

**Regras relacionadas:** RN01, RN06, RN08, RN15, RN18

**Critérios de aceite**
1. **Dado** um profissional com agendamentos no dia, **quando** abrir o painel, **então** vê os horários em ordem, com paciente, procedimento e situação do agendamento ("Agendamento Confirmado", "Presença confirmada", "Ausente" ou "Cancelado").
1. **Dado** um novo agendamento confirmado para ele, **quando** o profissional estiver com o painel aberto, **então** o agendamento aparece sem recarregar a página.
1. **Dado** um profissional, **quando** abrir o painel, **então** vê apenas a própria grade e não vê a grade de outros profissionais (RN15, RN18).
1. **Dado** um usuário com perfil de recepção ou de administrador, **quando** consultar a agenda, **então** pode visualizar as grades de todos os profissionais (RN15, RN18).
1. **Dado** um agendamento do dia em "Agendamento Confirmado" ou "Presença confirmada" ainda não registrado como realizado, **quando** a recepção (em qualquer grade) ou o profissional responsável (na própria grade) marcar "Presença confirmada" ou "Ausente", **então** a situação do agendamento é atualizada registrando quem marcou e quando, podendo ser corrigida enquanto o atendimento não for registrado como realizado (RN08).
1. **Dado** um profissional ou um administrador, **quando** o profissional tentar marcar presença/ausência em grade alheia ou o administrador consultar a agenda, **então** a marcação manual não é permitida (exclusiva da recepção e do profissional responsável pelo atendimento) (RN08, RN15, RN18).

### HU13 - Cancelar ou remarcar agendamento

**Como** paciente, **quero** cancelar ou remarcar meu agendamento, **para** liberar o horário quando não puder comparecer.

**Regras relacionadas:** RN04, RN06, RN08, RN30

**Critérios de aceite**
1. **Dado** um agendamento confirmado ainda não realizado, **quando** o paciente cancelar pelo aplicativo a qualquer momento antes do atendimento, **então** o agendamento passa à situação "Cancelado" e o horário volta a ficar livre para todos (RN06, RN08, RN30).
1. **Dado** um atendimento já realizado, **quando** o paciente tentar cancelá-lo ou remarcá-lo pelo aplicativo, **então** a ação não é permitida (RN30).
1. **Dado** um agendamento confirmado a 24 horas ou mais do horário do atendimento, **quando** o paciente remarcar escolhendo um novo horário (sem limite de remarcações), **então** valem as mesmas regras de reserva temporária e prioridade da HU09 e, confirmada a remarcação, o horário anterior volta a ficar livre (RN06, RN30).
1. **Dado** um agendamento confirmado a menos de 24 horas do horário do atendimento, **quando** o paciente tentar remarcar pelo aplicativo, **então** a remarcação é recusada e ele é orientado a falar com a clínica ou cancelar o agendamento (RN30).
1. **Dado** um paciente remarcando com um novo horário reservado temporariamente, **quando** a reserva de 5 minutos do novo horário expirar sem confirmação (ou o paciente desistir antes de confirmar), **então** a reserva do novo horário é liberada e o agendamento original permanece mantido e inalterado (RN04, RN30).

### HU25 - Bloquear horários de folga

**Como** profissional, **quero** bloquear horários de folga na minha grade, **para** que não sejam oferecidos para agendamento.

**Regras relacionadas:** RN01, RN18

**Critérios de aceite**
1. **Dado** um horário livre na grade, **quando** o profissional o bloquear como folga, **então** o horário deixa de ser oferecido para agendamento imediatamente.
1. **Dado** um horário com agendamento confirmado, **quando** o profissional tentar bloqueá-lo, **então** o bloqueio é recusado e ele é avisado do agendamento existente (RN18).
1. **Dado** um bloqueio de folga, **quando** o profissional o retirar, **então** o horário volta a ser oferecido.
1. **Dado** um profissional, **quando** tentar bloquear horário na grade de outro profissional, **então** a ação não é permitida.

## Atendimento e documentação clínica

### HU14 - Preencher a anamnese

**Como** profissional, **quero** preencher a anamnese do paciente no modelo da clínica e registrar o atendimento de procedimento não invasivo como realizado, **para** documentar as informações de saúde e a conclusão do procedimento.

**Regras relacionadas:** RN10, RN12, RN14, RN15, RN24, RN25, RN27

**Critérios de aceite**
1. **Dado** um paciente em atendimento sem anamnese preenchida para o procedimento, **quando** o profissional abrir a anamnese, **então** é exibido o modelo de anamnese do procedimento do atendimento, na versão vigente.
1. **Dado** um paciente com anamnese já preenchida para o mesmo procedimento, **quando** o profissional abrir a anamnese, **então** a anamnese existente é apresentada para reaproveitamento (RN27).
1. **Dado** um paciente com anamnese preenchida apenas para outro procedimento, **quando** o profissional abrir a anamnese, **então** é exibido o modelo do procedimento do atendimento para uma nova anamnese (RN27).
1. **Dado** um procedimento sem modelo de anamnese, **quando** o profissional abrir a anamnese, **então** é avisado de que falta o modelo.
1. **Dado** um campo obrigatório não preenchido, **quando** o profissional salvar, **então** a gravação é bloqueada e o campo é indicado.
1. **Dado** uma anamnese salva, **quando** o histórico do paciente for consultado, **então** ela aparece com data e profissional responsável.
1. **Dado** um atendimento de procedimento não invasivo, **quando** o profissional concluir o atendimento e registrá-lo como realizado, **então** o registro é gravado no histórico do paciente sem exigir contrato assinado (RN12).
1. **Dado** um usuário com perfil de administrador, **quando** acessar uma anamnese salva, **então** visualiza o conteúdo em modo somente leitura (e pode exportar em PDF), sem opção de preencher ou editar (RN14, RN15).
1. **Dado** um usuário com perfil de recepção, **quando** tentar acessar a anamnese, **então** o conteúdo não é exibido (RN14, RN15).

### HU15 - Exportar a anamnese em PDF

**Como** profissional ou administrador, **quero** exportar a anamnese preenchida em PDF, **para** imprimir, arquivar ou entregar ao paciente.

**Regras relacionadas:** RN10, RN14, RN15

**Critérios de aceite**
1. **Dado** uma anamnese salva, **quando** o profissional ou o administrador pedir a exportação, **então** é gerado um PDF com todas as respostas, os dados do paciente, a data e o profissional (RN10, RN14).
1. **Dado** uma anamnese ainda não salva, **quando** o profissional tentar exportar, **então** a exportação não é oferecida.
1. **Dado** um usuário sem acesso à anamnese, **quando** tentar exportá-la, **então** a ação não é exibida.

### HU16 - Registrar fotos "Antes" e "Depois"

**Como** profissional, **quero** enviar fotos do paciente classificadas como "Antes" ou "Depois", **para** acompanhar a evolução do tratamento.

**Regras relacionadas:** RN11, RN14, RN15

**Critérios de aceite**
1. **Dado** um paciente em atendimento, **quando** o profissional enviar uma foto e marcá-la como "Antes" ou "Depois", **então** a foto fica no histórico do paciente com data e classificação.
1. **Dado** uma foto sem classificação, **quando** o profissional tentar salvá-la, **então** a gravação é bloqueada até escolher "Antes" ou "Depois".
1. **Dado** um arquivo que não é imagem, **quando** o profissional tentar enviá-lo, **então** o envio é recusado com aviso.
1. **Dado** um usuário com perfil de administrador, **quando** abrir as fotos do paciente, **então** visualiza a galeria em modo somente leitura, sem ação de enviar novas fotos (RN14, RN15).
1. **Dado** um usuário sem acesso a dados clínicos, **quando** consultar o paciente, **então** as fotos não são exibidas.

### HU17 - Consultar o histórico do paciente

**Como** profissional ou administrador, **quero** buscar qualquer paciente da clínica e consultar em um só lugar seus atendimentos, anamneses, fotos e contratos, **para** conhecer o histórico clínico completo.

**Regras relacionadas:** RN11, RN13, RN14, RN15, RN31

**Critérios de aceite**
1. **Dado** pacientes cadastrados na clínica, **quando** o profissional ou o administrador pesquisar por nome, telefone ou e-mail, **então** pode localizar qualquer paciente da clínica (inclusive atendido por outro profissional) e abrir o seu histórico (RN14, RN15).
1. **Dado** um paciente com atendimentos anteriores, **quando** o profissional ou o administrador abrir o histórico, **então** vê os registros em ordem cronológica, com anamneses, fotos e contratos.
1. **Dado** um usuário com perfil de administrador, **quando** consultar o histórico do paciente, **então** tem acesso somente leitura aos registros e PDFs, sem ações de preencher anamnese, enviar fotos ou gerar contratos (RN14, RN15).
1. **Dado** um paciente sem atendimentos, **quando** o profissional ou o administrador abrir o histórico, **então** é informado de que não há registros.
1. **Dado** um paciente com atendimento, anamnese, foto ou contrato registrado, **quando** houver solicitação de exclusão dos dados, **então** a exclusão é recusada e os registros são mantidos pelo prazo mínimo de 20 anos (RN13, RN31).
1. **Dado** um usuário sem acesso a dados clínicos, **quando** tentar abrir o histórico, **então** o acesso é negado.

## Contratos

### HU18 - Gerar contrato do procedimento invasivo

**Como** profissional, **quero** gerar o contrato do procedimento invasivo a partir do modelo, **para** formalizar o atendimento com o paciente.

**Regras relacionadas:** RN12, RN14, RN15, RN19, RN28

**Critérios de aceite**
1. **Dado** um atendimento de procedimento invasivo, **quando** o profissional gerar o contrato, **então** o texto do modelo é exibido com nome do paciente, CPF, procedimento, valor (preenchido com o valor padrão do procedimento e ajustável pelo profissional antes da geração), data e riscos preenchidos (RN19).
1. **Dado** um paciente sem CPF no cadastro, **quando** o profissional tentar gerar o contrato, **então** é avisado e pode informar o CPF na própria tela, salvando-o no cadastro do paciente antes de prosseguir com a geração (RN19, RN28).
1. **Dado** um procedimento invasivo sem modelo de contrato cadastrado, **quando** o profissional tentar gerar o contrato, **então** é avisado de que falta o modelo.
1. **Dado** um procedimento invasivo sem contrato assinado, **quando** o profissional tentar registrar o procedimento como realizado, **então** o sistema bloqueia o registro (RN12).
1. **Dado** um procedimento invasivo com contrato assinado, **quando** o profissional registrar o procedimento como realizado, **então** o registro é gravado (RN12).
1. **Dado** um usuário com perfil de administrador, **quando** consultar o histórico do paciente, **então** a ação de gerar novo contrato não é exibida, cabendo-lhe apenas consultar contratos assinados (RN14, RN15).

### HU19 - Assinar o contrato no dispositivo

**Como** paciente, **quero** assinar o contrato com o dedo na tela do dispositivo do atendimento, **para** formalizar meu consentimento sem papel.

**Regras relacionadas:** RN12, RN13, RN14, RN33

**Critérios de aceite**
1. **Dado** um contrato gerado, **quando** o paciente desenhar a assinatura e confirmar, **então** o contrato é gravado como assinado, com data e hora, em PDF não editável vinculado ao perfil do paciente (RN13).
1. **Dado** o campo de assinatura em branco, **quando** o paciente tentar confirmar, **então** a confirmação é bloqueada.
1. **Dado** uma assinatura borrada antes da confirmação, **quando** o paciente pedir para limpar, **então** pode assinar de novo.
1. **Dado** um contrato aberto para assinatura presencial no dispositivo do atendimento, **quando** a tela de assinatura for exibida na sessão autenticada do profissional, **então** abre em tela cheia e sem menu de navegação, sem exigir login do paciente e impedindo a navegação pela sessão do profissional (RN14, RN33).

### HU20 - Consultar contrato assinado

**Como** profissional ou administrador, **quero** consultar o contrato assinado do paciente, **para** comprovar o consentimento quando necessário.

**Regras relacionadas:** RN13, RN14, RN15, RN31

**Critérios de aceite**
1. **Dado** um contrato assinado, **quando** o profissional ou o administrador abri-lo, **então** vê o texto e a assinatura exatamente como no momento da assinatura e pode abrir/baixar o PDF (RN13, RN14).
1. **Dado** um contrato assinado, **quando** qualquer usuário, inclusive o administrador, tentar alterá-lo ou excluí-lo, **então** a ação não é permitida.
1. **Dado** um usuário sem acesso a dados clínicos, **quando** tentar abrir o contrato, **então** o acesso é negado.

## Comunicação com o paciente

### HU21 - Receber lembrete por WhatsApp

**Como** paciente, **quero** receber um lembrete no WhatsApp 24 horas antes do atendimento, **para** não esquecer e confirmar minha presença.

**Regras relacionadas:** RN07, RN08

**Critérios de aceite**
1. **Dado** um agendamento confirmado, **quando** a verificação periódica encontrar o atendimento a 24 horas ou menos de acontecer, **então** o paciente recebe no WhatsApp a mensagem com data, hora, profissional e procedimento, e o pedido de confirmação com as opções "Sim" e "Não".
1. **Dado** um lembrete já enviado para o agendamento, **quando** ocorrer a verificação seguinte, **então** o lembrete não é enviado de novo.
1. **Dado** um agendamento feito com menos de 24 horas de antecedência, **quando** ocorrer a verificação, **então** o lembrete é enviado uma única vez, na primeira verificação após a confirmação (RN07).
1. **Dado** um agendamento cancelado antes do envio, **quando** chegar o momento do lembrete, **então** nenhuma mensagem é enviada.
1. **Dado** uma falha no envio, **quando** o lembrete não for entregue, **então** a falha fica registrada como indicador de entrega do lembrete (separado da situação do agendamento) e visível para a recepção.
1. **Dado** um paciente sem número de WhatsApp, **quando** chegar o momento do lembrete, **então** apenas o e-mail é enviado (ver PA10).

### HU22 - Receber lembrete por e-mail com anexo de calendário

**Como** paciente, **quero** receber um e-mail de lembrete com o compromisso anexado, **para** incluí-lo no Google Agenda ou no Apple Calendar com um toque.

**Regras relacionadas:** RN07, RN09

**Critérios de aceite**
1. **Dado** um agendamento confirmado, **quando** a verificação periódica encontrar o atendimento a 24 horas ou menos de acontecer, **então** o paciente recebe o e-mail com o resumo do atendimento, o endereço da clínica e o anexo de calendário.
1. **Dado** o anexo aberto no Google Agenda ou no Apple Calendar, **quando** o paciente aceitar, **então** o compromisso é criado com data, hora, duração e endereço da clínica.
1. **Dado** um agendamento cancelado antes do envio, **quando** chegar o momento do lembrete, **então** nenhum e-mail é enviado.

### HU23 - Confirmar presença pelo lembrete

**Como** paciente, **quero** responder ao lembrete confirmando ou não minha presença, **para** que a clínica saiba se vou comparecer.

**Regras relacionadas:** RN06, RN08

**Critérios de aceite**
1. **Dado** um lembrete recebido, **quando** o paciente responder "Sim", **então** o agendamento passa à situação "Presença confirmada".
1. **Dado** um lembrete recebido, **quando** o paciente responder "Não", **então** o agendamento passa à situação "Cancelado" e o horário volta a ficar livre para todos (RN06, RN08).
1. **Dado** um lembrete sem resposta do paciente, **quando** chegar o momento do atendimento, **então** o agendamento é mantido na situação "Agendamento Confirmado" (RN08).

### HU24 - Acompanhar as confirmações

**Como** recepção, **quero** ver a situação de confirmação dos agendamentos do dia seguinte e atualizar presença ou ausência quando necessário, **para** contatar quem não respondeu e reaproveitar horários.

**Regras relacionadas:** RN08

**Critérios de aceite**
1. **Dado** os agendamentos do dia seguinte, **quando** a recepção abrir o acompanhamento, **então** vê cada agendamento com a situação unificada ("Agendamento Confirmado", "Presença confirmada", "Ausente" ou "Cancelado") e, em separado, o indicador de "Falha no envio" quando o lembrete não tiver sido entregue, podendo também marcar manualmente "Presença confirmada" ou "Ausente" nos atendimentos do dia (RN08).
1. **Dado** uma resposta do paciente, **quando** ela chegar, **então** a situação é atualizada sem recarregar a página.
1. **Dado** um usuário com perfil de paciente, **quando** acessar o sistema, **então** não vê os agendamentos de outros pacientes.


## Bella — Assistente de IA no WhatsApp

### HU26 - Consultar agenda, clientes e procedimentos pela Bella no WhatsApp

**Como** profissional, **quero** perguntar à Bella pelo WhatsApp sobre a minha agenda do dia, meus clientes e os procedimentos, **para** ter a informação entre um atendimento e outro sem abrir o sistema.

**Regras relacionadas:** RN01, RN14, RN15, RN20, RN21, RN22

**Critérios de aceite**
1. **Dado** um profissional reconhecido pelo número de WhatsApp vinculado ao seu cadastro, **quando** perguntar à Bella pela agenda do dia, **então** recebe os atendimentos em ordem de horário, com nome do cliente, data, horário, procedimento e situação do agendamento, iguais aos da grade diária (HU12).
1. **Dado** um profissional reconhecido, **quando** perguntar sobre um cliente ou um procedimento da sua agenda, **então** recebe apenas nome do cliente, data, horário, procedimento e situação do agendamento (RN21).
1. **Dado** um profissional reconhecido, **quando** pedir telefone, anamnese, fotos, contrato ou outro dado de saúde, **então** a Bella informa que esse dado só está disponível no sistema (RN21).
1. **Dado** um número de WhatsApp não vinculado a um profissional (mesmo que a mensagem informe o nome de um profissional cadastrado), **quando** enviar uma pergunta, **então** nenhuma informação da clínica é respondida (RN22).
1. **Dado** um usuário com perfil Recepção ou Administrador, **quando** enviar uma pergunta à Bella, **então** é orientado a consultar pelo sistema (RN22).
1. **Dado** um profissional, **quando** perguntar sobre a agenda ou um cliente de outro profissional, **então** a Bella não responde com esses dados (RN22).
1. **Dado** um pedido para marcar, alterar ou cancelar, **quando** o profissional o enviar, **então** a Bella informa que só faz consultas (RN20).
1. **Dado** uma pergunta sem resposta nos dados do sistema, **quando** a Bella responder, **então** informa que não encontrou a informação, sem inventar.


# Conteúdos padrão do MVP
---
Conteúdos funcionais aprovados pela Product Owner em 23/12/2026 (issue #24) para destravar a implementação e os testes do MVP (`PD05`, `PD07`, `PD09` e `PA07`). Para operação comercial em produção, os textos jurídicos e regulatórios devem passar por revisão formal do Jurídico e do Encarregado de Dados (DPO) de cada clínica, além da aprovação de modelo (*template*) junto ao provedor oficial do WhatsApp.

## 1. Modelo padrão básico de anamnese (PD05, RN26, HU27)
Modelo inicial fornecido pelo sistema com o nome **"Anamnese Padrão — Estética Geral"**, copiável pelo administrador para criar modelos específicos por procedimento:

| # | Campo / pergunta | Tipo | Obrigatoriedade |
|--|--|--|--|
| 1 | Queixa principal e objetivo com o procedimento | Texto | Obrigatório |
| 2 | Possui alergias conhecidas (medicamentos, cosméticos, anestésicos ou látex)? | Sim/Não | Obrigatório |
| 3 | Se sim, descreva as alergias | Texto | Opcional |
| 4 | Faz uso contínuo de medicamentos ou ácidos dermatológicos? | Sim/Não | Obrigatório |
| 5 | Se sim, informe quais medicamentos ou ácidos utiliza | Texto | Opcional |
| 6 | Possui condição crônica ou sistêmica (diabetes, hipertensão, cardiopatia, doença autoimune ou distúrbio de coagulação)? | Sim/Não | Obrigatório |
| 7 | Está gestante ou lactante? | Escolha (`Não`, `Gestante`, `Lactante`, `Não se aplica`) | Obrigatório |
| 8 | Possui histórico de queloide, herpes recorrente ou alteração de cicatrização? | Sim/Não | Obrigatório |
| 9 | Realizou procedimento estético ou cirúrgico na região nos últimos 6 meses? | Sim/Não | Obrigatório |
| 10 | Observações clínicas complementares | Texto | Opcional |

## 2. Texto-base padrão de contrato para procedimentos invasivos (PD07, RN12, RN19, HU04, HU18)
Modelo inicial parametrizável com as seis variáveis obrigatórias da RN19 (`{{nome_paciente}}`, `{{cpf_paciente}}`, `{{procedimento}}`, `{{valor}}`, `{{data_atendimento}}` e `{{riscos_procedimento}}`):

> **TERMO DE PRESTAÇÃO DE SERVIÇOS E CONSENTIMENTO ESCLARECIDO**
>
> Pelo presente instrumento, **{{nome_paciente}}**, inscrito(a) no CPF sob o nº **{{cpf_paciente}}**, autoriza a realização do procedimento invasivo **{{procedimento}}**, na data **{{data_atendimento}}**, pelo valor acordado de **{{valor}}**.
>
> **Riscos e orientações específicas do procedimento:** {{riscos_procedimento}}
>
> O(A) paciente declara ter informado com veracidade seu histórico de saúde na anamnese, ter recebido esclarecimentos sobre os cuidados pré e pós-procedimento e concordar livremente com a realização do atendimento, firmando este documento eletronicamente na tela do dispositivo da clínica, em formato PDF inalterável (RN13).

## 3. Termo de consentimento LGPD e comunicações (PD09, PA07, RN28, RN31, HU06, HU07)
Texto padrão exibido para aceite obrigatório no cadastro do paciente:

> **Termo de Consentimento para Tratamento de Dados Pessoais e de Saúde (LGPD)**
>
> Autorizo a clínica, na condição de Controladora, a tratar meus dados cadastrais (nome, data de nascimento, telefone/WhatsApp, e-mail e, quando aplicável a contratos, CPF) e meus dados clínicos sensíveis (anamneses, registros de atendimento, fotos clínicas de evolução "Antes" e "Depois" e contratos assinados) exclusivamente para agendamento, execução e acompanhamento assistencial dos procedimentos estéticos.
>
> Estou ciente de que: (1) receberei lembretes transacionais e pedidos de confirmação de presença pelos canais informados de **WhatsApp oficial e e-mail**; (2) os profissionais responsáveis poderão consultar dados estritamente de agenda (nome, data, horário, procedimento e situação, sem dados clínicos ou telefone) por meio da assistente **Bella** no WhatsApp; (3) os registros clínicos e contratos assinados são armazenados de forma protegida pelo prazo legal mínimo de **20 anos** (RN31), sendo a exclusão cadastral aplicável apenas na ausência de atendimentos registrados; e (4) posso exercer meus direitos previstos na Lei nº 13.709/2018 (LGPD) junto ao Encarregado de Dados (DPO) pelos canais oficiais de atendimento da clínica. Este aceite **não** autoriza uso comercial ou divulgação de imagem em marketing (PA17).

## 4. Modelo de mensagem do lembrete no WhatsApp (PA07, RN07, RN08, HU21, HU23)
Modelo transacional padrão (*Utility*) para envio 24 horas antes do atendimento, com botões de resposta rápida:

- **Mensagem principal:** *"Olá, {{1}}! Lembramos do seu atendimento de {{2}} com {{3}} em {{4}}, às {{5}}. Você confirma sua presença?"* — Botões: **`Sim`** | **`Não`**.
- **Resposta automática para `Sim`:** *"Presença confirmada! Esperamos você no horário agendado."* (atualiza para `Presença confirmada`).
- **Resposta automática para `Não`:** *"Seu agendamento foi cancelado e o horário foi liberado. Quando precisar, você pode agendar um novo horário pelo aplicativo."* (atualiza para `Cancelado` e libera o horário).


# Pendências de definição
---
| ID | Pendência | Impacta | Responsável | Status |
|--|--|--|--|--|
| PD01 | ~~Ordem de escolha no agendamento e origem da duração do horário.~~ O paciente escolhe obrigatoriamente procedimento e profissional habilitado para realizá-lo (sem opção "qualquer profissional", e cada profissional tem a lista de procedimentos que realiza; definido pela PO em 09/12/2026), e a duração vem do tipo de procedimento (RN16, RN17, RN32). | HU01, HU02, HU08, HU11 | Clínica / PO | Resolvida |
| PD02 | ~~Política de cancelamento e remarcação.~~ A PO definiu (09/12/2026): o paciente pode cancelar pelo aplicativo a qualquer momento antes do atendimento, sem antecedência mínima; a remarcação pelo aplicativo é permitida sem limite de vezes, desde que feita com no mínimo 24 horas de antecedência do atendimento (RN30). Conferido em 23/12/2026 (issue #24): se a nova reserva de 5 minutos expirar durante uma remarcação, o agendamento antigo permanece mantido (HU13). | HU13 | Clínica / PO | Resolvida |
| PD03 | ~~O que fazer quando o paciente responde "Não" ou não responde ao lembrete.~~ A PO definiu (09/12/2026) e consolidou a nomenclatura em 23/12/2026 (issue #24): situações unificadas "Agendamento Confirmado", "Presença confirmada", "Ausente" e "Cancelado", com marcação manual de presença/ausência pela recepção e pelo profissional responsável e "Falha no envio" como indicador separado (RN08). | HU12, HU23, HU24 | Clínica / PO | Resolvida |
| PD04 | ~~Tolerância do envio "24 horas antes".~~ O Tech Lead definiu (08/12/2026): verificação a cada 30 minutos; agendamento com menos de 24 horas de antecedência recebe o lembrete na primeira verificação após a confirmação (RN07). | RN07, HU21, HU22 | Clínica / Tech Lead | Resolvida |
| PD05 | ~~Modelo de anamnese.~~ Modelos personalizados por procedimento com versionamento e reaproveitamento confirmados em 09/12/2026 (HU27, RN23 a RN27; RN24 conferida em 23/12/2026). Em 23/12/2026 (issue #24), a PO aprovou os 10 campos do modelo padrão básico ("Anamnese Padrão — Estética Geral", seção "Conteúdos padrão do MVP"). | HU02, HU14, HU15, HU27 | Clínica / PO | Resolvida |
| PD06 | ~~Quais procedimentos são invasivos e se a falta de contrato assinado bloqueia o procedimento ou apenas alerta.~~ A PO definiu (09/12/2026 e 23/12/2026): o administrador indica quais procedimentos são invasivos; o profissional registra procedimentos não invasivos diretamente como realizados (HU14) e os invasivos somente após contrato assinado (RN12, HU18). | RN12, HU02, HU14, HU18 | Clínica / PO | Resolvida |
| PD07 | ~~Campos variáveis e texto-base dos contratos.~~ Variáveis definidas na RN19 (com valor padrão no procedimento editável na geração do contrato) e texto-base padrão aprovado pela PO para o MVP em 23/12/2026 (issue #24, seção "Conteúdos padrão do MVP"), sujeito a revisão jurídica para uso comercial em produção. | HU02, HU04, HU18 | Jurídico / PO | Resolvida |
| PD08 | ~~Requisitos de validade jurídica da assinatura por *touchscreen*: identificação do signatário, evidências guardadas, envio de cópia ao paciente.~~ No MVP, o paciente assina em tela cheia e sem menu na sessão autenticada do profissional (RN33), gravando data, hora e PDF não editável vinculado ao perfil do paciente (RN13, HU19); OTP, manifesto IP/dispositivo/hash SHA-256 e envio automático de cópia ficam para versão futura (PA19). | HU19 | Jurídico / PO | Resolvida |
| PD09 | ~~Dados obrigatórios do cadastro do paciente, login e termo LGPD.~~ Obrigatórios definidos em RN28 e RN33 (com senha no auto-cadastro e recuperação/definição por e-mail); login obrigatório para o paciente agendar (RN29). Texto padrão do termo de consentimento LGPD (incluindo WhatsApp e Bella, sem marketing de imagem) aprovado pela PO para o MVP em 23/12/2026 (issue #24), sujeito a revisão do DPO para produção. | HU06, HU07, HU18 | Jurídico (DPO) / PO | Resolvida |
| PD10 | ~~Prazo de guarda de fotos, anamneses e contratos, e tratamento de pedido de exclusão de dados.~~ A PO definiu (09/12/2026): guarda mínima de 20 anos para fotos de evolução, anamneses e contratos, conforme a LGPD; apenas dados cadastrais de pacientes sem atendimento podem ser excluídos (RN31). | RN13, RN14, RN31, HU06, HU17, HU20 | Jurídico (DPO) / PO | Resolvida |
| PD11 | ~~Bloqueios, cadastro e visibilidade da grade.~~ A PO definiu (09/12/2026): apenas o administrador da clínica cadastra e altera a grade base de cada profissional; o profissional vê apenas a própria grade e pode apenas bloquear horários livres dela; recepção e administrador veem as grades de todos os profissionais (RN18, HU01, HU12, HU25). | HU01, HU12, HU25 | Clínica / PO | Resolvida |
| PD12 | ~~Como o assistente identifica o profissional.~~ A PO definiu (17/11/2026, revisado em 09/12/2026): obrigatoriamente pelo número de WhatsApp vinculado ao cadastro do profissional; o nome serve apenas como apoio e não basta sozinho (RN22). | HU26 | POD / PO | Resolvida |
| PD13 | ~~Quais dados de cliente o assistente pode responder no WhatsApp.~~ A PO definiu, para o início: nome, data, horário, procedimento e situação da confirmação (RN21). | HU26, RN14 | Clínica / Jurídico (DPO) | Resolvida |
| PD14 | ~~Quem usa o assistente.~~ A PO definiu, para o início: só o profissional; recepção e administrador consultam pelo sistema (RN22). | HU26, PD11 | Clínica | Resolvida |


# Pontos em aberto
---
| ID | Ponto | Observação |
|--|--|--|
| PA01 | Campos de assinatura e marcações anatômicas nos modelos de anamnese e importação de documentos legados. O construtor básico de modelos por procedimento (texto, escolha e sim/não) faz parte do MVP (PD05, HU27). | Entrega futura (proposta). |
| PA02 | Comparador visual das fotos de evolução, lado a lado ou com controle deslizante. | Entrega futura (proposta). |
| PA03 | Notificações *push* nativas para paciente e profissional. | Entrega futura (proposta). |
| PA04 | Botão "Adicionar à minha agenda" (Google Calendar / Apple Calendar) além do anexo de calendário. | Entrega futura (proposta). |
| PA05 | "Atualizar a disponibilidade para toda a rede": o sistema atenderá várias clínicas ou unidades? | Afeta perfis, cadastros e separação de dados. |
| PA06 | Criptografia de ponta a ponta de fotos e dados × necessidade de visualizar, gerar PDF e enviar lembretes. | Validar na especificação técnica. |
| PA07 | WhatsApp: canal oficial exige consentimento do paciente, escolha de provedor (ADR pendente) e homologação de modelos de mensagem com custo por envio. | Consentimento no cadastro (PD09) e texto-base do modelo definidos para o MVP em 23/12/2026 (issue #24); restam ADR do provedor e homologação operacional. |
| PA08 | Anamnese prévia preenchida pelo paciente, por link enviado antes da consulta. | Entrega futura (proposta). |
| PA09 | Financeiro, pagamentos, estoque e comissões. | Não citados nas fontes; o cadastro do procedimento traz apenas um valor padrão para preenchimento do contrato (RN19, HU02). |
| PA10 | Paciente sem e-mail ou sem WhatsApp. | Os dois são obrigatórios no cadastro (RN28, PD09); paciente sem algum deles não conclui o cadastro. |
| PA11 | Visões semanal e mensal da grade do profissional. | Entrega futura (proposta); o MVP tem a visão diária (HU12). |
| PA12 | Registro, por sessão, de produtos, marcas, lotes e insumos aplicados e das observações do profissional. | Entrega futura (proposta). |
| PA13 | Fotos vinculadas à sessão de atendimento, e não só ao paciente. | Entrega futura (proposta). |
| PA14 | Envio do arquivo de calendário já na confirmação do agendamento. | Entrega futura (proposta); no MVP vai no lembrete de 24h (HU22). |
| PA15 | Envio do link do contrato e da anamnese prévia logo após o agendamento. | Entrega futura (proposta, passo 3 do fluxo recomendado). |
| PA16 | Assinatura remota do contrato por link no e-mail ou no WhatsApp, antes do procedimento. | Entrega futura (proposta); no MVP a assinatura é na tela do dispositivo (HU19). |
| PA17 | Marca d'água automática da clínica nas fotos exportadas para marketing, com consentimento prévio do paciente. | Entrega futura (proposta); depende do termo de uso de imagem (PD09). |
| PA18 | Cache *offline* básico do PWA. | Entrega futura (proposta). |
| PA19 | Evidências adicionais de validade jurídica na assinatura por *touchscreen* (confirmação por código OTP, manifesto com IP, identificação do dispositivo e hash SHA-256, e envio automático de cópia do PDF assinado por e-mail/WhatsApp ao paciente). | Entrega futura (definido pela PO em 09/12/2026, PD08); no MVP vale a gravação com assinatura, data e hora em PDF não editável no perfil do paciente (RN13, HU19). |
| PA20 | Inteligência operacional e preditiva (painel de ocupação, horários ociosos, padrões de cancelamento, risco de ausência e recomendações para a gestão). | Em aberto: deverá ser definido em conjunto pelo time (POD) se entra no produto e quando (issue #24, 23/12/2026). Até decisão conjunta e atualização da especificação e do MoSCoW, não gera telas nem implementação. |


# Histórico de reuniões
---
| Data | Tema | Áreas | Principais decisões |
|--|--|--|--|
| 10/10/2026 | Levantamento inicial a partir da descrição do projeto e do MVP | — | Escopo da especificação restrito ao MVP; visão completa registrada como fase futura. |
| 10/10/2026 | Alinhamento com a proposta "Arquitetura, módulos e funcionalidades" | — | A proposta resolveu em parte PD01, PD04, PD07 e PD11 (RN16 a RN19, HU25); os demais itens da proposta ficaram como entrega futura (PA01 a PA04, PA08, PA11 a PA18); perfil Recepção mantido. |
| 16/11/2026 | IA no produto | POD | A IA do produto é um assistente no WhatsApp para os profissionais consultarem agenda do dia, clientes e procedimentos (HU26, RN20); a previsão do risco de falta foi descartada. Abertas PD12 a PD14. |
| 17/11/2026 | Assistente de IA no WhatsApp | PO | RN20 confirmada; PD12 a PD14 resolvidas: reconhecimento pelo número ou pelo nome, respostas com nome, data, horário e procedimento, uso só pelo profissional (RN21, RN22). |
| 18/11/2026 | Assistente de IA no WhatsApp | PO | Situação da confirmação incluída nas respostas do assistente (RN21). |
| 08/12/2026 | Resolução de pendências (issue #9) | Tech Lead | PD04 resolvida: verificação a cada 30 minutos e lembrete na primeira verificação para agendamentos com menos de 24 horas (RN07). PD05, PD06 e PD09 receberam proposta e aguardam validação da PO, do Jurídico e do DPO. |
| 08/12/2026 | Anamnese personalizada (issue #9) | Tech Lead | Proposta: modelos de anamnese personalizados pela clínica, com CRUD do administrador e versionamento (HU27, RN23, RN24), no lugar do formulário fixo. Aguarda confirmação da PO, pois altera RN10 e o escopo (PA01). |
| 08/12/2026 | Anamnese por procedimento (issue #9) | Tech Lead | Proposta: cada procedimento tem seu modelo de anamnese, reutilizável entre procedimentos (RN25, HU02, HU14, HU27). Aguarda confirmação da PO. |
| 09/12/2026 | Pendências críticas e demais PDs (issue #9) | PO | PD01 resolvida: escolha obrigatória de profissional e lista de procedimentos realizados por cada profissional (RN17, RN32). PD02 resolvida: cancelamento pelo app a qualquer momento antes do atendimento e remarcação sem limite de vezes com no mínimo 24 horas de antecedência (RN30, HU13). PD03 resolvida: resposta "Não" cancela o agendamento e libera o horário; sem resposta mantém (RN08). PD05 resolvida em parte (falta o conteúdo do modelo padrão): modelos de anamnese confirmados, com modelo padrão básico copiável, reaproveitamento no mesmo procedimento, uma anamnese por procedimento no mesmo atendimento e aviso de procedimento sem modelo (RN26, RN27, HU14). PD06 resolvida: administrador marca procedimentos invasivos e contrato assinado é exigido para registrar como realizado (RN12). PD07 mantida para definição posterior dos textos-base. PD08 resolvida para o MVP: assinatura na tela grava data, hora e PDF não editável no perfil (RN13, HU19), ficando OTP, trilha IP/dispositivo/hash SHA-256 e envio automático de cópia para versão futura (PA19). PD09 resolvida em parte: campos obrigatórios e login do paciente para agendar (RN28, RN29); falta o texto do termo LGPD. PD10 resolvida: guarda mínima de 20 anos para fotos, anamneses e contratos; exclusão apenas de cadastro sem atendimento (RN31). PD11 resolvida: só o administrador cadastra a grade base, o profissional vê apenas a própria grade e bloqueia apenas horários livres dela, e recepção/administrador veem todas as grades (RN18, HU12). PD12 revisada: número de WhatsApp vinculado obrigatório para reconhecer o profissional no assistente (RN22). |
| 23/12/2026 | Validações e decisões das interfaces do checkpoint 03 (issue #24) | PO | Formalizadas as decisões do ADR 0003 e sanadas as lacunas de design sem criar novas HUs: situações unificadas ("Agendamento Confirmado", "Presença confirmada", "Ausente" e "Cancelado"), com marcação manual de presença/ausência em HU12 e HU24 e "Falha no envio" como indicador separado (RN08); registro como realizado de procedimento não invasivo incorporado em HU14 (RN12); valor padrão no cadastro de procedimento (HU02) sugerido e ajustável ao gerar contrato (RN19, HU18); CPF pós-cadastro informável na geração do contrato (HU18) e nos dados cadastrais (HU06, HU07, RN28); login por e-mail e senha, convite de equipe por e-mail, recuperação/definição de senha por e-mail, sessão única com recusa de segundo login, inatividade de 30 minutos e assinatura presencial em tela cheia sem menu na sessão do profissional (RN33, HU03, HU06, HU19); busca de pacientes por nome, telefone ou e-mail incorporada em HU07/HU11 (recepção, só dados cadastrais) e HU17 (profissional e administrador, qualquer paciente da clínica); administrador com acesso somente leitura aos dados clínicos (RN14, HU03, HU14 a HU20); remarcação com reserva expirada mantém o horário antigo (HU13); conferidas e mantidas RN30 e RN24; aprovados os conteúdos padrão do MVP para PD05, PD07, PD09 e PA07; registrado PA20 (inteligência operacional a decidir em conjunto com o time se entra e quando); adotado o nome "Bella" para a assistente no WhatsApp (RN20 a RN22, HU26). |
