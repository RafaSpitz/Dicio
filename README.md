# Dicionário Multi-idioma Mobile

Um aplicativo web responsivo de dicionário completo com suporte para português, inglês e francês.

## 🚀 Funcionalidades

### Principais
- **Três idiomas**: Português, English, Français
- **Banco de dados offline**: Palavras com definições denotativas e conotativas
- **Sinônimos e antônimos**: Extensa lista de palavras relacionadas
- **Busca inteligente**: Autocomplete e sugestões em tempo real
- **Pronúncia fonética**: Guia de pronúncia para cada palavra
- **Traduções cruzadas**: Equivalentes nos três idiomas suportados

### Recursos Adicionais
- **Palavra do dia**: Palavra destacada diariamente com definição completa
- **Favoritos**: Sistema de salvamento de palavras para estudo
- **Histórico**: Registro de palavras buscadas
- **Categorias temáticas**: Palavras organizadas por temas
- **Etimologia**: Origem e história das palavras
- **Exemplos de uso**: Frases contextualizadas

## 📱 Interface Mobile

### Design
- **Mobile-first**: Otimizado para dispositivos móveis
- **Design editorial**: Inspiração em dicionários clássicos com toque moderno
- **Cores terrosas**: Paleta sofisticada com marrom, bege e dourado
- **Tipografia elegante**: Playfair Display para títulos, Inter para corpo
- **Animações suaves**: Transições fluidas usando Anime.js

### Navegação
- **Bottom navigation**: Menu fixo na parte inferior
- **Interface intuitiva**: Gestos e toques otimizados para mobile
- **Scroll infinito**: Carregamento suave de conteúdo
- **Feedback visual**: Respostas imediatas para interações

## 🛠️ Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Estilos modernos com Tailwind CSS
- **JavaScript ES6+**: Código moderno e modular
- **Tailwind CSS**: Framework utilitário para estilos

### Bibliotecas
- **Anime.js**: Animações fluidas e performáticas
- **Typed.js**: Efeito de digitação no título
- **Font Awesome**: Ícones consistentes
- **Google Fonts**: Tipografia web otimizada

### Armazenamento
- **LocalStorage**: Dados persistentes no navegador
- **JSON**: Formato de dados estruturados
- **Cache**: Otimização de performance

## 📁 Estrutura do Projeto

```
/
├── index.html          # Página principal com busca
├── results.html        # Página de resultados detalhados
├── favorites.html      # Lista de favoritos
├── history.html        # Histórico de buscas
├── settings.html       # Configurações do app
├── main.js            # Lógica principal
├── results.js         # Lógica da página de resultados
├── favorites.js       # Gerenciamento de favoritos
├── history.js         # Gerenciamento de histórico
├── settings.js        # Configurações e preferências
├── database.js        # Banco de dados simulado
├── interaction.md     # Documentação de interações
├── design.md          # Documentação de design
└── README.md          # Este arquivo
```

## 🎯 Banco de Dados

### Estrutura das Palavras
Cada palavra contém:
- **Informações básicas**: Palavra, pronúncia, categoria
- **Definições**: Significado denotativo e conotativo
- **Relacionadas**: Sinônimos e antônimos
- **Contexto**: Exemplos de uso em frases
- **Etimologia**: Origem e história da palavra
- **Traduções**: Equivalentes nos três idiomas

### Categorias
- **Emoções**: feliz, triste, alegre, etc.
- **Velocidade**: rápido, lento, ágil, etc.
- **Beleza**: bonito, feio, elegante, etc.
- **Inteligência**: inteligente, sábio, esperto, etc.
- **Força**: forte, fraco, poderoso, etc.

## 🎨 Design Visual

### Paleta de Cores
- **Primária**: #8B4513 (Marrom profundo)
- **Secundária**: #F5F5DC (Bege suave)
- **Acento**: #DAA520 (Dourado)
- **Texto**: #2C2C2C (Preto carvão)

### Tipografia
- **Títulos**: Playfair Display (serif elegante)
- **Corpo**: Inter (sans-serif moderna)
- **UI**: Fontes do sistema para performance

### Elementos Visuais
- **Cards**: Com sombras sutis e bordas arredondadas
- **Botões**: Estilo flat com estados hover
- **Ícones**: Outline minimalista
- **Animações**: Transições suaves de 200ms

## 📱 Funcionalidades Mobile

### Touch
- **Touch targets**: Mínimo 44px para acessibilidade
- **Gestos**: Swipe e tap otimizados
- **Feedback**: Resposta visual imediata
- **Scroll**: Suavidade e performance

### Performance
- **Lazy loading**: Carregamento sob demanda
- **Cache local**: Dados armazenados no navegador
- **Imagens otimizadas**: Formato e tamanho adequados
- **CSS minificado**: Arquivos otimizados

## 🚀 Como Usar

### Instalação
1. Clone ou baixe os arquivos
2. Abra `index.html` em um navegador
3. Para melhor experiência, use um servidor local

### Uso Básico
1. **Busca**: Digite uma palavra no campo de busca
2. **Idiomas**: Alterne entre PT/EN/FR usando os botões
3. **Resultados**: Veja definições, sinônimos e exemplos
4. **Favoritos**: Salve palavras para estudo posterior
5. **Navegação**: Use o menu inferior para acessar seções

### Recursos Avançados
- **Autocomplete**: Sugestões aparecem ao digitar
- **Pronúncia**: Clique no ícone de áudio
- **Traduções**: Veja equivalentes em outros idiomas
- **Etimologia**: Saiba a origem das palavras
- **Categorias**: Explore palavras por temas

## 🔧 Personalização

### Estilos
- Edite as variáveis CSS em cada arquivo HTML
- Modifique as cores na seção `:root`
- Ajuste fontes no Google Fonts import

### Conteúdo
- Adicione palavras em `database.js`
- Modifique categorias e traduções
- Atualize exemplos e etimologias

### Funcionalidades
- Habilite/desabilite recursos em `settings.js`
- Ajuste comportamento dos toogles
- Modifique lógica de busca em `main.js`

## 🌟 Futuras Melhorias

### Funcionalidades Planejadas
- [ ] Modo offline completo
- [ ] Sincronização em nuvem
- [ ] Quiz de vocabulário
- [ ] Flashcards interativos
- [ ] Compartilhamento social
- [ ] Temas personalizados

### Otimizações
- [ ] PWA (Progressive Web App)
- [ ] Service Worker
- [ ] IndexedDB para mais dados
- [ ] Compressão de imagens
- [ ] Bundle optimization

## 📄 Licença

Este projeto é educacional e demonstrativo. 
As palavras e definições são para fins de exemplo.

## 🤝 Contribuições

Sugestões e melhorias são bem-vindas!

---

**Dicionário Multi-idioma Mobile** - Aprendizado através das palavras 📝✨