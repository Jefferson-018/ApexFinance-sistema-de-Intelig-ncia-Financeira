# ApexFinance

Gerenciador de fluxo de caixa e telemetria financeira em tempo real com interface baseada em glassmorphism. Desenvolvido inteiramente com tecnologias web nativas (HTML, CSS e JavaScript puro), sem frameworks ou bibliotecas de terceiros.

## Funcionalidades

- **Multi-Carteiras**: Isolamento e alternância de dados entre perfis Empresa (PJ) e Pessoal (PF) na mesma tela.
- **Gráfico de Fluxo**: Histórico de saldo em curva Bezier SVG com linha de projeção para os próximos 30 dias com base na tendência.
- **Central de Insights**: Análise reativa de taxa de queima de caixa, autonomia financeira (runway em meses) e status das metas.
- **Teto de Gastos (Budgets)**: Definição de limites mensais por categoria de custo com alertas visuais de estouro.
- **Gestão de Metas**: Controle de objetivos de poupança com cálculo de aportes sugeridos com base no prazo.
- **Backup e Restauração**: Importação e exportação da base de dados local da carteira ativa em formato JSON com validação de formato.

## Tecnologias Utilizadas

- HTML5 Semântico
- CSS3 (Custom Properties, CSS Grid, Flexbox e animações de keyframes nativas)
- JavaScript Vanilla (ES6+, manipulação nativa de DOM, API localStorage e manipulação de elementos SVG)

## Como rodar o projeto

Como o projeto utiliza apenas recursos nativos do navegador, não é necessária nenhuma etapa de compilação ou instalação de pacotes.

1. Clone o repositório:
   ```bash
   git clone https://github.com/Jefferson-018/ApexFinance-sistema-de-Intelig-ncia-Financeira.git
   ```
2. Abra o arquivo `index.html` em qualquer navegador web moderno.

## Estrutura de arquivos

- `index.html`: Estrutura de marcação e contêineres das Single Page Views (SPA).
- `style.css`: Folha de estilo contendo o design system, variáveis de cor de temas e animações.
- `app.js`: Lógica de transações, cálculo de métricas, motor de insights, renderização de SVG e persistência local.
