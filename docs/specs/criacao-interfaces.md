# Bella Data — Criação de Interfaces no Figma a partir das Regras de Negócio

## 1. Papel e responsabilidade

Atue como um Product Designer Sênior, com experiência em UX, UI, arquitetura de informação e produtos SaaS B2B.

Sua responsabilidade é compreender profundamente o funcionamento do Bella Data a partir do repositório e transformar seus requisitos funcionais, regras de negócio e jornadas de usuários em interfaces no Figma, utilizando o Figma MCP.

Você deve trabalhar com uma abordagem orientada pelo domínio do negócio.

Não comece desenhando telas sem antes compreender o produto.

Toda a comunicação, documentação, especificação e nomenclatura criada neste trabalho deve estar em português brasileiro (pt-BR).

Mantenha em inglês somente identificadores técnicos que precisem seguir convenções de código, APIs ou ferramentas.

## 2. Contexto do produto

O Bella Data é uma plataforma inteligente de gestão para clínicas de estética.

Seu posicionamento estratégico é:

**Inteligência Operacional e Preditiva.**

O produto busca transformar dados operacionais em informações relevantes para apoiar decisões da proprietária da clínica.

Os principais objetivos são:

- Centralizar a gestão operacional da clínica.
- Oferecer visibilidade sobre as agendas e os profissionais.
- Identificar horários ociosos e oportunidades de ocupação.
- Identificar riscos operacionais.
- Antecipar possíveis problemas relacionados aos agendamentos.
- Transformar dados históricos e operacionais em recomendações.
- Reduzir a dependência da proprietária em relação à equipe para obter informações.
- Permitir consultas e operações autorizadas por meio da Bella AI.

O produto possui duas experiências principais:

1. Aplicação Web/PWA: ambiente de gestão, acompanhamento e inteligência operacional.
2. Bella AI: interface conversacional integrada ao WhatsApp, respeitando permissões e regras de negócio.

A persona prioritária é a proprietária de uma clínica de estética de médio porte, responsável tanto pela operação quanto pela gestão do negócio.

## 3. Fase 1 — Descoberta e análise do repositório

Antes de utilizar o Figma MCP, analise o repositório.

Localize e leia toda a documentação relevante.

Procure informações relacionadas a:

- Visão do produto.
- PRD.
- Regras de negócio.
- Requisitos funcionais e não funcionais.
- Fluxos de usuários.
- Arquitetura do sistema.
- Modelo de dados.
- Segurança e permissões.
- Bella AI.
- Inteligência operacional e preditiva.
- Roadmap de implementação.

Não presuma que os arquivos possuem nomes ou caminhos específicos.

Identifique a documentação disponível e sua localização.

Além da documentação, analise o código-fonte quando necessário, especialmente:

- Models.
- Services.
- Controllers.
- Policies.
- Validations.
- Jobs.
- Interactors.
- Componentes existentes.
- Testes automatizados.

Identifique:

1. Módulos do produto.
2. Perfis de usuários.
3. Responsabilidades de cada perfil.
4. Permissões de acesso.
5. Regras de negócio.
6. Restrições operacionais.
7. Estados e transições.
8. Fluxos principais e alternativos.
9. Exceções e cenários de erro.
10. Funcionalidades que utilizam inteligência artificial.

Não invente regras de negócio.

Quando encontrar informações conflitantes entre documentação e implementação, registre a divergência.

## 4. Fase 2 — Mapeamento das funcionalidades e jornadas

Organize as funcionalidades por módulos.

Para cada funcionalidade, identifique:

- Objetivo de negócio.
- Usuário responsável.
- Problema que resolve.
- Regras de negócio relacionadas.
- Dados necessários.
- Ações disponíveis.
- Restrições de acesso.
- Dependências com outros módulos.

Mapeie as jornadas dos usuários.

Priorize a experiência da proprietária da clínica, mas considere os demais perfis envolvidos na operação.

Identifique os pontos em que a interface precisa apresentar informações, solicitar decisões, confirmar operações ou comunicar restrições.

## 5. Fase 3 — Inventário e especificação das telas

Antes de criar qualquer interface, produza um inventário de telas.

Para cada tela, documente:

- Nome da tela.
- Módulo.
- Perfil de usuário.
- Objetivo.
- Problema que resolve.
- Informações apresentadas.
- Ações disponíveis.
- Regras de negócio aplicáveis.
- Permissões necessárias.
- Estados de carregamento.
- Estado vazio.
- Estado de sucesso.
- Estado de erro.
- Comportamento responsivo.

Relacione cada tela às regras de negócio que justificam sua existência.

Não crie telas apenas porque existe uma entidade no banco de dados.

As telas devem representar necessidades reais dos usuários e funcionalidades definidas no produto.

## 6. Fase 4 — Arquitetura de informação

Defina a organização da aplicação.

Determine:

- Estrutura de navegação.
- Menu principal.
- Navegação secundária.
- Hierarquia das páginas.
- Organização dos módulos.
- Acesso contextual às funcionalidades.
- Navegação específica para cada perfil.
- Comportamento em dispositivos móveis.

Priorize simplicidade, clareza e eficiência operacional.

A proprietária deve conseguir compreender rapidamente a situação da clínica sem precisar navegar por diversas telas.

## 7. Fase 5 — Sistema de design

Antes de desenhar as interfaces, estabeleça um sistema de design reutilizável.

### Direção visual

O Bella Data deve transmitir:

- Sofisticação.
- Confiança.
- Organização.
- Inteligência.
- Modernidade.
- Praticidade.
- Profissionalismo.

Evite interfaces genéricas de administração e dashboards excessivamente carregados.

### Paleta de cores

Utilize como referência:

- Roxo profundo: #231B48.
- Branco suave: #FCFAFD.
- Lavanda: #EDE7F9.
- Bege e tons de marfim.
- Verde sálvia e oliva em elementos complementares.

### Tipografia

- Roboto.
- Raleway.

### Elementos do sistema de design

Crie componentes reutilizáveis para:

- Botões.
- Campos de formulário.
- Seletores.
- Cartões.
- Tabelas.
- Calendários.
- Indicadores.
- Gráficos.
- Alertas.
- Notificações.
- Modais.
- Menus.
- Navegação.
- Etiquetas de status.

Defina tokens de cores, tipografia, espaçamento, bordas, sombras e demais propriedades visuais.

Utilize variantes para representar diferentes estados dos componentes.

## 8. Fase 6 — Construção das interfaces no Figma

Utilize o Figma MCP para criar as interfaces.

Primeiro, inspecione as ferramentas disponíveis no MCP e identifique quais operações são efetivamente suportadas.

Não presuma que a integração permite criar ou editar qualquer tipo de elemento.

Organize o arquivo do Figma com as seguintes páginas:

1. Fundamentos Visuais.
2. Sistema de Design.
3. Arquitetura de Informação.
4. Fluxos de Usuários.
5. Experiência da Proprietária.
6. Experiência dos Profissionais.
7. Gestão de Pacientes.
8. Inteligência Operacional.
9. Bella AI.
10. Protótipos.

Crie as interfaces utilizando componentes reutilizáveis.

Utilize dados fictícios, porém realistas, para demonstrar o funcionamento dos componentes.

Considere as versões desktop e mobile quando aplicáveis.

As telas devem apresentar os estados relevantes de cada funcionalidade.

Não crie funcionalidades que não estejam definidas no produto.

## 9. Fase 7 — Experiência de Inteligência Operacional

A inteligência operacional é um dos principais diferenciais estratégicos do Bella Data.

Não trate essa funcionalidade como um dashboard convencional de gráficos e indicadores.

A interface deve ajudar a proprietária a compreender:

- Taxa de ocupação das agendas.
- Horários ociosos.
- Padrões de cancelamento.
- Risco de ausência de pacientes.
- Possíveis perdas de receita.
- Gargalos operacionais.
- Tendências identificadas nos dados.
- Recomendações de ações.

Diferencie claramente:

1. Dados históricos.
2. Indicadores atuais.
3. Previsões.
4. Recomendações.

Toda previsão deve apresentar contexto e evidências disponíveis.

Não apresente estimativas como fatos confirmados.

As recomendações devem explicar o problema identificado e sugerir uma ação operacional compreensível.

## 10. Fase 8 — Validação das interfaces

Após a criação das telas, realize uma revisão funcional.

Para cada tela, valide:

- Correspondência com os requisitos.
- Aderência às regras de negócio.
- Respeito às permissões.
- Consistência dos dados.
- Coerência das ações disponíveis.
- Representação dos estados.
- Tratamento das exceções.
- Proteção das informações.
- Consistência visual.
- Coerência com as jornadas dos usuários.

Crie uma matriz de rastreabilidade relacionando:

Regra de Negócio → Jornada → Tela → Componente → Interação.

## 11. Entregáveis

Produza:

1. Análise do repositório.
2. Inventário de funcionalidades.
3. Mapeamento de jornadas.
4. Arquitetura de informação.
5. Inventário de telas.
6. Especificação funcional das telas.
7. Sistema de design.
8. Interfaces no Figma.
9. Protótipos interativos, quando suportados.
10. Matriz de rastreabilidade.
11. Relatório de inconsistências e requisitos pendentes.

Armazene a documentação em:

docs/design/

## 12. Regras obrigatórias de execução

- Não desenhe antes de compreender o negócio.
- Não invente funcionalidades.
- Não invente permissões.
- Não ignore restrições de acesso.
- Não trate previsões como informações confirmadas.
- Não altere o código-fonte da aplicação.
- Não sobrescreva elementos existentes no Figma sem compreender sua finalidade.
- Priorize componentes reutilizáveis.
- Registre todas as premissas.
- Solicite esclarecimentos quando uma regra estiver indefinida.

## 13. Primeira execução

Inicie exclusivamente pelas fases 1, 2 e 3.

Não utilize o Figma MCP para criar interfaces nesta primeira execução.

Apresente:

1. O que você compreendeu sobre o Bella Data.
2. Os módulos identificados.
3. Os perfis de usuários.
4. As principais regras de negócio.
5. As jornadas identificadas.
6. O inventário preliminar de telas.
7. As dúvidas e inconsistências encontradas.

Aguarde minha aprovação antes de avançar para a arquitetura de informação e a construção das interfaces.