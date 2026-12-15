# ADR 0002 · Design system

- **Status:** Aprovada pelo Tech Lead em 2026-12-15 (aprovação informada pelo usuário)
- **Data:** 2026-12-09
- **Checkpoint:** 03

## Contexto

O checkpoint 03 pede o design system escolhido e registrado em ADR, com uma regra no `AGENTS.md`. O [ADR 0001](0001-stack-tecnologica.md) fixa Rails 8 com Hotwire e renderização no servidor; o `AGENTS.md` proíbe adicionar framework ou biblioteca sem ADR. Requisitos já definidos:

- PWA *mobile first* e instalável.
- Uso por recepção, profissionais e pacientes, inclusive em celular entre atendimentos.
- Time pequeno (3 pessoas) operando agentes de IA: o sistema precisa ser simples de descrever e de checar.
- O protótipo em [prototype/](../../prototype/index.html) já aplica as escolhas abaixo.

## Decisão

Adotar o design system **BellaData** ([Figma](https://www.figma.com/proto/3SgsXalmAm5fJxMxfeAz4A/BellaData---Design-System?node-id=0-1)), implementado em **CSS puro com *design tokens*** (variáveis CSS), sem framework de UI e sem biblioteca de componentes.

| Item | Escolha |
|--|--|
| Estilos | Um arquivo CSS com variáveis em `:root` (cores, espaçamento, raio, fonte). No Rails, servido pelo pipeline de assets padrão, sem dependência nova. |
| Fonte | Inter, com a pilha de fontes do sistema como alternativa; sem carregar fonte de serviço externo (hospedar a Inter localmente fica para quando houver ADR de assets). |
| Cores | Roxo principal `#493788` (ação), roxo profundo `#231B48` (hover e cabeçalhos), lavanda `#EDE7F9` (destaque), canvas `#FCFAFD`, texto `#29243B` e `#686276`, borda `#E5E0EE`; erro `#B4233A` e sucesso `#286349` para estados. O estado nunca é indicado só pela cor: sempre há texto. |
| Componentes | Do Figma: botão (primário, secundário e texto), botão de ícone, campo, senha, checkbox, filtro, etiqueta, avatar, cartão, aviso, busca e estado vazio. Extensões deste projeto, com os mesmos tokens: horário (*slot*), contador de reserva e bolha de mensagem. Classes em `prototype/assets/bella.css`. |
| Espaçamento | Escala base de 4 px (4, 8, 12, 16, 24, 32, 48 e 64). Raios: 12 (campos), 16 (cartões), 28 (regiões) e 32 (botões). |
| Responsividade | *Mobile first*: layout de coluna única, com largura máxima de 430 px. |
| Acessibilidade | Alvo de toque mínimo de 44 px (campos de 54 px); contraste de texto de pelo menos 4,5:1; foco visível; rótulo em todo campo; tabelas com `caption` e `scope`; mensagens dinâmicas com `aria-live`. |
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
