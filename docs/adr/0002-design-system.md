# ADR 0002 · Design system

- **Status:** Proposta (aguarda aprovação do Tech Lead)
- **Data:** 2026-12-09
- **Checkpoint:** 03

## Contexto

O checkpoint 03 pede o design system escolhido e registrado em ADR, com uma regra no `AGENTS.md`. O [ADR 0001](0001-stack-tecnologica.md) fixa Rails 8 com Hotwire e renderização no servidor; o `AGENTS.md` proíbe adicionar framework ou biblioteca sem ADR. Requisitos já definidos:

- PWA *mobile first* e instalável.
- Uso por recepção, profissionais e pacientes, inclusive em celular entre atendimentos.
- Time pequeno (3 pessoas) operando agentes de IA: o sistema precisa ser simples de descrever e de checar.
- O protótipo em [prototype/](../../prototype/index.html) já aplica as escolhas abaixo.

## Decisão

Design system próprio e mínimo, em **CSS puro com *design tokens*** (variáveis CSS), sem framework de UI e sem biblioteca de componentes.

| Item | Escolha |
|--|--|
| Estilos | Um arquivo CSS com variáveis em `:root` (cores, espaçamento, raio, fonte). No Rails, servido pelo pipeline de assets padrão, sem dependência nova. |
| Fonte | Pilha de fontes do sistema (`system-ui`), sem fonte externa. |
| Cores | Primária `#8a3b62` sobre fundo claro; verde, âmbar e vermelho só para estados (confirmado, aguardando, desistiu/erro). O estado nunca é indicado só pela cor: sempre há texto. |
| Componentes | Botão (primário e secundário), campo de formulário, cartão, horário (*slot*), selo de situação, aviso, tabela e bolha de mensagem. Cada um com uma classe própria em `styles.css`. |
| Espaçamento | Escala de 4, 8, 16, 24 e 32 px. |
| Responsividade | *Mobile first*: layout de coluna única até 480 px; telas da recepção podem ocupar até 760 px. |
| Acessibilidade | Alvo de toque mínimo de 44 px; contraste de texto de pelo menos 4,5:1; foco visível; rótulo em todo campo; tabelas com `caption` e `scope`; mensagens dinâmicas com `aria-live`. |
| Interação | HTML renderizado no servidor com Turbo e Stimulus (ADR 0001); o protótipo usa JavaScript simples só para ilustrar. |

## Alternativas consideradas

- **Tailwind CSS:** produtivo, mas exige *build* adicional e muitas classes por elemento, o que pesa em revisão de PR e na geração por agentes.
- **Bootstrap:** componentes prontos, mas aparência genérica, JavaScript próprio que concorre com Stimulus e dependência nova.
- **ViewComponent ou biblioteca de componentes:** adiciona dependência sem necessidade no tamanho atual do MVP.

## Consequências

- Nenhuma dependência nova; o `AGENTS.md` recebe uma regra de UI apontando para este ADR.
- A equipe mantém os componentes e a acessibilidade; novos componentes entram só com a HU que os exige.
- Revisar a decisão se o número de telas crescer a ponto de a manutenção do CSS próprio pesar.
- Contraste e acessibilidade devem ser conferidos com ferramenta (por exemplo, Lighthouse) antes do checkpoint 05; neste ADR a conformidade é meta, não resultado medido.
