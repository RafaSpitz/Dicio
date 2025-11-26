# Design Visual - Dicionário Multi-idioma

## Filosofia de Design
Design editorial moderno que evoca a seriedade do conhecimento tradicional combinada com a acessibilidade digital contemporânea. A interface deve ser limpa, sofisticada e focada na legibilidade, inspirada em dicionários clássicos mas adaptada para a experiência mobile.

## Paleta de Cores
- **Cor Primária**: Marrom profundo (#8B4513) - evoca conhecimento tradicional e seriedade acadêmica
- **Cor Secundária**: Bege suave (#F5F5DC) - fundo agradável e neutro para leitura prolongada
- **Cor de Acordo**: Dourado suave (#DAA520) - destaques e elementos interativos
- **Texto Primário**: Preto carvão (#2C2C2C) - máximo contraste para legibilidade
- **Texto Secundário**: Cinza médio (#666666) - informações complementares

## Tipografia
- **Título Principal**: Playfair Display (serif elegante) - para o nome do app e palavras buscadas
- **Corpo do Texto**: Inter (sans-serif limpa) - para definições e conteúdo principal
- **Elementos UI**: System fonts - para menus e navegação
- **Tamanhos**: 
  - Palavra buscada: 32px bold
  - Definições: 16px regular
  - Exemplos: 14px itálico
  - Informações complementares: 12px

## Elementos Visuais
- **Cards de definição**: Com sombras sutis e bordas arredondadas suaves
- **Separadores**: Linhas finas em marrom claro para organizar seções
- **Ícones**: Minimalistas em estilo outline para idiomas e funções
- **Botões**: Estilo flat com hover states suaves
- **Indicadores visuais**: Badges coloridos para diferentes tipos de informação

## Layout Mobile
- **Grid system**: Container fluido com padding lateral de 16px
- **Espaçamento**: 8px base para consistência rítmica
- **Cards**: Largura full com margem lateral adequada
- **Navegação**: Bottom navigation bar fixa
- **Scroll**: Vertical fluido com lazy loading de conteúdo

## Efeitos Visuais
- **Transições**: Animações suaves de 200ms para interações
- **Hover states**: Elevação sutil e mudança de opacidade
- **Loading states**: Skeleton screens elegantes
- **Micro-interações**: Feedback visual para ações do usuário
- **Scroll animations**: Parallax sutil nos headers

## Estados de Componentes
- **Default**: Estado normal com cores primárias
- **Active**: Estado pressionado com tom mais escuro
- **Disabled**: Opacidade reduzida e cursor blocked
- **Error**: Vermelho suave para mensagens de erro
- **Success**: Verde oliva para confirmações

## Acessibilidade
- **Contraste**: Mínimo 4.5:1 para todos os textos
- **Tamanhos touch**: Mínimo 44px para áreas clicáveis
- **Focus indicators**: Anéis de foco visíveis para navegação por teclado
- **Font scaling**: Suporte para aumento de fonte do sistema