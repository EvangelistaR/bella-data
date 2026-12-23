# Relatório de validação e pendências das interfaces

Fecha a fase 6 (construção no Figma) e a fase 8 (validação) do trabalho de design. Atualizado em 15/12/2026. Rastreabilidade em [05-matriz-de-rastreabilidade.md](05-matriz-de-rastreabilidade.md).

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

| # | Tela | Divergência | Proposta |
|--|--|--|--|
| 1 | T25 Usuários | a lista não mostra a situação (ativo ou desativado) e o filtro não tem "Recepção" (vieram do componente existente) | incluir coluna de situação e o filtro Recepção |
| 2 | T25 Usuários | não há ação visível de desativar nem de atribuir perfil; ficam no menu de ações da linha | desenhar o menu aberto |
| 3 | T12 Cadastrar paciente | a busca por paciente existente está na mesma tela, mas é premissa a confirmar (lacuna 5) | aguardar PO |
| 4 | T21 Gerar contrato | o valor, o CPF e o texto de riscos são fictícios; a origem do valor não existe na HU02 (lacuna 2) | aguardar PO |
| 5 | T11, T15 | a marcação de "Presença confirmada" e "Ausente" não tem ação visível; só a etiqueta (lacuna 1) | aguardar HU |
| 6 | Aviso | o componente existente tem um ícone de envelope fixo; aparece também em avisos que não falam de e-mail (T04, T16, T18) | variante de Aviso sem ícone fixo (novo componente a aprovar) |
| 7 | T19 Fotos | os espaços de foto são retângulos lavanda, sem imagem real | aceitável para o desenho; trocar por exemplos fictícios na implementação |
| 8 | T27 Editor | o rodapé cita RN24 para a regra "anamnese já preenchida não muda"; conferir se o texto está certo na especificação | revisar |

## 4. Inconsistências e lacunas da especificação

Já registradas em [01-analise-e-inventario.md](01-analise-e-inventario.md) (I1 a I12) e na tabela de lacunas de [03-especificacao-das-telas.md](03-especificacao-das-telas.md). As que apareceram de novo ao desenhar:

1. Marcar "Presença confirmada" e "Ausente": sem HU (decisão sobre quem marca está no ADR 0003).
2. Origem do valor do contrato (RN19): a HU02 não tem o campo.
3. Como informar o CPF depois do cadastro: sem HU.
4. Convite ou ativação de usuário da equipe: sem HU.
5. Lista e busca de pacientes: sem HU própria.
6. Senha, identificador de login e recuperação de senha: não definidos.
7. Remarcação cuja nova reserva expira: o efeito sobre o horário antigo não está definido (I11).
8. Registro como "realizado" para procedimento não invasivo: sem HU.
9. Tempo de inatividade da sessão e ADR para o Devise.
10. Administrador: só consulta anamnese e fotos (suposição do ADR 0003).
11. Assinatura em tela cheia, sem menu (proposta de design).
12. Tela de confirmação da exclusão do cadastro: a ficha pede, a especificação não detalha o texto.
13. Telas da Bella e dos lembretes dependem de modelos de mensagem aprovados e consentimento (PA07).

## 5. Premissas assumidas no desenho

- Procedimento "Limpeza de pele" e demais nomes, pessoas, e-mails, telefones, CPF, valores e endereço são fictícios.
- Itens de menu do administrador: Agenda e Pacientes (áreas) e Profissionais, Procedimentos, Usuários, Modelos de contrato e Modelos de anamnese (gestão da clínica).
- Em T23, os dias de atendimento e o intervalo seguem a grade base da HU01; a granularidade exata não está na especificação.
- O protótipo usa transição suave de 0,25 s entre telas; é só demonstração.

## 6. Decisões que precisam de alguém

| Decisão | Quem |
|--|--|
| ADR do Devise e tempo de inatividade | Tech Lead |
| Variante de Aviso sem ícone fixo | Tech Lead e design |
| Lacunas 1 a 8 da seção 4 | Product Owner |
| Inteligência operacional (em discussão, não desenhada) | time e Product Owner |
| Desenhar janela compacta e administração em mobile, ou aceitar só web | Product Owner |

## 7. Artefatos

- Figma: páginas "Componentes do Produto", "Arquitetura de Informação", "Fluxos de Usuários", "Experiência do Paciente", "Experiência da Recepção", "Experiência dos Profissionais", "Experiência do Administrador", "Gestão de Pacientes", "Bella" e "Protótipos".
- Documentos: `docs/design/01` a `06` e [ADR 0003](../adr/0003-design-system-web-e-navegacao.md).
- Pontos de partida do protótipo: "Paciente · instalar e entrar", "Paciente · agendar, cancelar e privacidade", "Recepção · mobile", "Profissional · mobile", "Profissional · web", "Administrador · web".
