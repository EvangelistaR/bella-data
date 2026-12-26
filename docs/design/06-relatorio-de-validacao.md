# Relatório de validação e pendências das interfaces

Fecha a fase 6 (construção no Figma) e a fase 8 (validação) do trabalho de design. Atualizado em 23/12/2026 com as decisões da Product Owner na issue #24. Rastreabilidade em [05-matriz-de-rastreabilidade.md](05-matriz-de-rastreabilidade.md).

## 1. Como a validação foi feita

- **Visual:** captura de tela de cada página do Figma depois de montada, com correção do que apareceu (texto cortado, sobreposição, ícone errado). Cada defeito corrigido foi conferido de novo.
- **Estrutural:** as telas usam instâncias dos componentes do arquivo, cores e espaçamentos ligados às variáveis e estilos de texto existentes.
- **Não foi feito:** teste automatizado de acessibilidade, medição de alvo de toque tela a tela, teste de uso com pessoas e execução dos protótipos no modo Apresentar. As conexões foram criadas pela API e contadas, não clicadas.
- **Contraste:** cálculo documentado em [04-sistema-de-design.md](04-sistema-de-design.md). Todas as combinações de texto ficam em 4,5:1 ou mais; a exceção é o ponto de presença "online" (3,14:1), usado só como indicador, nunca como texto.

## 2. Cobertura

| Item | Previsto | Desenhado |
|--|--|--|
| Telas do inventário (T01 a T30, sem T17) | 29 | 29, com pelo menos um estado ou variação cada |
| Versão web | telas principais (ADR 0003) | T11, T15, T20 e as de administração (T23 a T27, incluindo cadastro e editor) |
| Janela compacta (1024 px) | previsto no ADR 0003 | não desenhada |
| Protótipo clicável | — | paciente (T01 a T09, T03, T04), recepção (mobile), profissional (mobile e web), administrador (web) |

Telas e estados da especificação que ficaram de fora:

- **Estados vazios, de erro e de carregamento:** foram desenhados só os que a especificação destaca (sessão ativa recusada, remarcar recusado, exclusão recusada, falha no envio, recusas da Bella, assinatura em branco e assinada). Os demais "vazio" e "erro de campo" estão descritos nas fichas, sem tela.
- **Editores de T24 (procedimento) e T26 (modelo de contrato):** só a lista.
- **Administração em mobile:** não desenhada.
- **Telas próprias do administrador para Agenda e Pacientes:** não existem. O menu lateral mostra os itens, mas sem tela ligada.
- **Interações sem protótipo:** recepção em web, T02, T28 a T30. Os botões de salvar só navegam; não simulam resultado.

## 3. Divergências entre as telas e a especificação

Pontos em que a tela desenhada não reproduz por completo a ficha. Nenhum foi decidido sozinho; ficam para correção ou decisão.

| # | Tela | Divergência | Situação após issue #24 (23/12/2026) |
|--|--|--|--|
| 1 | T25 Usuários | a lista não mostra a situação (ativo, convite pendente ou desativado) e o filtro não tem "Recepção" (vieram do componente existente) | ajuste visual pendente no Figma: incluir coluna de situação e o filtro Recepção |
| 2 | T25 Usuários | não há ação visível de desativar nem de atribuir perfil; ficam no menu de ações da linha | ajuste visual pendente no Figma: desenhar o menu aberto e a ação de convite por e-mail (`RN33`) |
| 3 | T12 Cadastrar paciente | a busca por paciente existente está na mesma tela | **validado pela PO:** busca incorporada em `HU07`/`HU11` |
| 4 | T21 Gerar contrato | o valor, o CPF e o texto de riscos são fictícios; faltava a origem do valor na HU02 | **decidido pela PO:** valor padrão em `HU02` (ajustável em `HU18`), CPF informável e salvo em `HU18` e texto-base padrão aprovado (`PD07`) |
| 5 | T11, T15 | a marcação de "Presença confirmada" e "Ausente" não tinha ação visível; só a etiqueta | **decidido pela PO:** regra incorporada em `HU12` e `HU24` (`RN08`); na implementação e em revisão futura do Figma, exibir a ação para Recepção e Profissional responsável |
| 6 | Aviso | o componente existente tem um ícone de envelope fixo; aparece também em avisos que não falam de e-mail (T04, T16, T18) | pendente com Tech Lead e design: variante de Aviso sem ícone fixo |
| 7 | T19 Fotos | os espaços de foto são retângulos lavanda, sem imagem real | aceitável para o desenho; trocar por exemplos fictícios na implementação |
| 8 | T27 Editor | o rodapé cita RN24 para a regra "anamnese já preenchida não muda"; conferir se o texto está certo na especificação | **conferido e confirmado pela PO:** a `RN24` está correta na especificação funcional |

## 4. Inconsistências e lacunas da especificação (resolvidas em 23/12/2026 · issue #24)

Já registradas em [01-analise-e-inventario.md](01-analise-e-inventario.md) (I1 a I12) e na tabela de [03-especificacao-das-telas.md](03-especificacao-das-telas.md). Situação após as decisões da Product Owner na issue #24:

1. **Marcar "Presença confirmada" e "Ausente":** incorporado em `HU12` e `HU24` (`RN08`), para Recepção e Profissional responsável, sem criar nova HU.
2. **Origem do valor do contrato (`RN19`):** valor padrão incluído em `HU02` (T24), preenchido automaticamente e ajustável pelo profissional em `HU18` (T21).
3. **Como informar o CPF depois do cadastro:** permitido informar e salvar no cadastro diretamente ao gerar o contrato (`HU18`, T21) e nos dados cadastrais (`HU06` T04, `HU07` T12; `RN28`).
4. **Convite ou ativação de usuário da equipe:** envio de link por e-mail para definição de senha e ativação da conta (`HU03`, `RN33`, T25).
5. **Lista e busca de pacientes:** busca por nome, telefone ou e-mail incorporada em `HU07`/`HU11` (Recepção, só dados cadastrais) e `HU17` (Profissional e Administrador, qualquer paciente da clínica).
6. **Senha, identificador de login e recuperação de senha:** e-mail + senha em todos os perfis, senha obrigatória no auto-cadastro (`HU06`) e recuperação/definição por link de e-mail (`RN33`, T01, T02).
7. **Remarcação cuja nova reserva expira (`I11`):** a nova reserva é liberada e o agendamento antigo permanece mantido e inalterado (`HU13`, critério 5, T09).
8. **Registro como "realizado" para procedimento não invasivo:** incorporado em `HU14` (`RN12`), sem exigir contrato assinado.
9. **Tempo de inatividade da sessão e ADR para o Devise:** inatividade definida pela PO em **30 minutos** (`RN33`); o ADR do Devise permanece com o Tech Lead.
10. **Administrador e dados clínicos:** confirmado acesso **somente consulta** (leitura e exportação de PDF, sem preencher anamnese, enviar fotos ou gerar contratos; `RN14`, `HU03`, `HU14` a `HU20`).
11. **Assinatura em tela cheia, sem menu:** aprovada pela PO na sessão autenticada do profissional (`HU19`, `RN33`, T10).
12. **Confirmação da exclusão do cadastro:** coberta pelo padrão de confirmação de ações destrutivas do design system (`04-sistema-de-design.md`, seção 5) e pela `RN31` (`HU06`, `HU17`).
13. **Conteúdos do MVP e modelos de mensagem (`PD05`, `PD07`, `PD09`, `PA07`):** campos do modelo padrão de anamnese, texto-base de contrato, termo LGPD e template de lembrete do WhatsApp aprovados para o MVP na especificação funcional (com nota de revisão jurídica/DPO e homologação no provedor para produção).

## 5. Premissas assumidas no desenho

- Procedimento "Limpeza de pele" e demais nomes, pessoas, e-mails, telefones, CPF, valores e endereço são fictícios.
- Itens de menu do administrador: Agenda e Pacientes (áreas) e Profissionais, Procedimentos, Usuários, Modelos de contrato e Modelos de anamnese (gestão da clínica).
- Em T23, os dias de atendimento e o intervalo seguem a grade base da HU01; a granularidade exata não está na especificação.
- O protótipo usa transição suave de 0,25 s entre telas; é só demonstração.

## 6. Decisões pendentes

| Decisão | Quem | Situação |
|--|--|--|
| Lacunas 1 a 8, 10, 11 e 13 da seção 4 e tempo de inatividade (30 min) | Product Owner | **Resolvidas em 23/12/2026** (issue #24) |
| ADR do Devise (e provedores de e-mail, WhatsApp, IA, assinatura e fotos) | Tech Lead | Pendente antes da implementação (`AGENTS.md`) |
| Variante de Aviso sem ícone fixo e ajustes visuais das divergências 1, 2 e 5 no Figma | Tech Lead e design | Pendente |
| Inteligência operacional (`PA20`: decidir se entra e quando) | Time (POD) e Product Owner | Em aberto para decisão conjunta do time |
| Desenhar janela compacta e administração em mobile no Figma, ou seguir na implementação pelas regras responsivas do ADR 0003 | Product Owner / Tech Lead | Regras responsivas já definidas no ADR 0003 |

## 7. Artefatos

- Figma: páginas "Componentes do Produto", "Arquitetura de Informação", "Fluxos de Usuários", "Experiência do Paciente", "Experiência da Recepção", "Experiência dos Profissionais", "Experiência do Administrador", "Gestão de Pacientes", "Bella" e "Protótipos".
- Documentos: `docs/design/01` a `06` e [ADR 0003](../adr/0003-design-system-web-e-navegacao.md).
- Pontos de partida do protótipo: "Paciente · instalar e entrar", "Paciente · agendar, cancelar e privacidade", "Recepção · mobile", "Profissional · mobile", "Profissional · web", "Administrador · web".
