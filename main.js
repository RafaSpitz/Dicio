// Main JavaScript - Dicionário Multi-idioma
class DictionaryApp {
    constructor() {
        this.currentLanguage = 'pt';
        this.recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
        this.favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initTypedTitle();
        this.loadWordOfTheDay();
        this.loadCategories();
        this.loadTrendingWords();
        this.loadRecentSearches();
        this.setupScrollAnimations();
    }

    setupEventListeners() {
        // Language selector
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchLanguage(e.target.dataset.lang));
        });

        // Search input
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => this.handleSearchInput(e.target.value));
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.performSearch();
        });

        // Search button
        document.getElementById('searchBtn').addEventListener('click', () => this.performSearch());

        // Click outside to close suggestions
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#searchInput') && !e.target.closest('#suggestions')) {
                this.hideSuggestions();
            }
        });
    }

    initTypedTitle() {
        new Typed('#typed-title', {
            strings: ['Dicionário Multi-idioma', 'Dictionary Multilingual', 'Dictionnaire Multilingue'],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    switchLanguage(lang) {
        this.currentLanguage = lang;
        
        // Update UI
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.classList.remove('active');
            btn.classList.add('bg-gray-100');
        });
        
        const activeBtn = document.querySelector(`[data-lang="${lang}"]`);
        activeBtn.classList.add('active');
        activeBtn.classList.remove('bg-gray-100');

        // Update placeholders and content
        this.updateLanguageContent(lang);
        this.loadWordOfTheDay();
        this.loadCategories();
        this.loadTrendingWords();
    }

    updateLanguageContent(lang) {
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        const placeholders = {
            pt: 'Buscar palavra...',
            en: 'Search word...',
            fr: 'Chercher mot...'
        };
        
        const buttonTexts = {
            pt: 'Buscar',
            en: 'Search',
            fr: 'Chercher'
        };
        
        searchInput.placeholder = placeholders[lang];
        searchBtn.innerHTML = `<i class="fas fa-search mr-2"></i>${buttonTexts[lang]}`;
    }

    handleSearchInput(value) {
        if (value.length > 0) {
            this.showSuggestions(value);
        } else {
            this.hideSuggestions();
        }
    }

    showSuggestions(prefix) {
        const suggestions = DictionaryAPI.getSuggestions(prefix, this.currentLanguage, 8);
        const suggestionsContainer = document.getElementById('suggestions');
        
        if (suggestions.length > 0) {
            suggestionsContainer.innerHTML = suggestions.map(word => `
                <div class="suggestion-item" onclick="app.selectSuggestion('${word.word}')">
                    <div class="flex justify-between items-center">
                        <span class="font-medium">${word.word}</span>
                        <span class="text-xs text-gray-500">${word.category}</span>
                    </div>
                    <div class="text-sm text-gray-600 mt-1">${word.denotative.substring(0, 60)}...</div>
                </div>
            `).join('');
            suggestionsContainer.classList.remove('hidden');
        } else {
            this.hideSuggestions();
        }
    }

    selectSuggestion(word) {
        document.getElementById('searchInput').value = word;
        this.hideSuggestions();
        this.performSearch();
    }

    hideSuggestions() {
        document.getElementById('suggestions').classList.add('hidden');
    }

    performSearch() {
        const searchTerm = document.getElementById('searchInput').value.trim();
        if (!searchTerm) return;

        // Add to recent searches
        this.addToRecentSearches(searchTerm);
        
        // Hide suggestions
        this.hideSuggestions();
        
        // Navigate to results page
        window.location.href = `results.html?word=${encodeURIComponent(searchTerm)}&lang=${this.currentLanguage}`;
    }

    addToRecentSearches(word) {
        // Remove if already exists
        this.recentSearches = this.recentSearches.filter(item => item !== word);
        // Add to beginning
        this.recentSearches.unshift(word);
        // Keep only last 10
        this.recentSearches = this.recentSearches.slice(0, 10);
        
        localStorage.setItem('recentSearches', JSON.stringify(this.recentSearches));
        this.loadRecentSearches();
    }

    loadWordOfTheDay() {
        const wordOfDay = DictionaryAPI.getWordOfTheDay(this.currentLanguage);
        const container = document.getElementById('wordOfDayContent');
        
        if (wordOfDay) {
            container.innerHTML = `
                <div class="flex items-start justify-between">
                    <div class="flex-1">
                        <div class="flex items-center gap-2 mb-2">
                            <h4 class="font-bold text-lg">${wordOfDay.word}</h4>
                            <span class="category-chip">${this.getCategoryName(wordOfDay.category)}</span>
                        </div>
                        <p class="text-sm opacity-90 mb-2">${wordOfDay.denotative}</p>
                        <div class="flex gap-2">
                            <button onclick="app.playPronunciation('${wordOfDay.word}')" class="text-xs bg-white bg-opacity-20 px-2 py-1 rounded">
                                <i class="fas fa-volume-up mr-1"></i>${wordOfDay.pronunciation}
                            </button>
                        </div>
                    </div>
                    <button onclick="app.viewWordDetails('${wordOfDay.word}')" class="text-white opacity-80 hover:opacity-100">
                        <i class="fas fa-arrow-right text-lg"></i>
                    </button>
                </div>
            `;
        }
    }

    loadCategories() {
        const categories = DictionaryAPI.getCategories(this.currentLanguage);
        const container = document.getElementById('categoriesGrid');
        
        const categoryIcons = {
            pt: {
                'emoções': 'fas fa-smile',
                'velocidade': 'fas fa-tachometer-alt',
                'beleza': 'fas fa-palette',
                'inteligência': 'fas fa-brain',
                'força': 'fas fa-dumbbell'
            },
            en: {
                'emotions': 'fas fa-smile',
                'speed': 'fas fa-tachometer-alt',
                'beauty': 'fas fa-palette',
                'intelligence': 'fas fa-brain',
                'strength': 'fas fa-dumbbell'
            },
            fr: {
                'émotions': 'fas fa-smile',
                'vitesse': 'fas fa-tachometer-alt',
                'beauté': 'fas fa-palette',
                'intelligence': 'fas fa-brain',
                'force': 'fas fa-dumbbell'
            }
        };
        
        container.innerHTML = categories.map(category => `
            <div class="word-card p-4 cursor-pointer" onclick="app.viewCategory('${category}')">
                <div class="text-center">
                    <i class="${categoryIcons[this.currentLanguage][category] || 'fas fa-tag'} text-2xl text-pink-600 mb-2"></i>
                    <h4 class="font-medium text-sm">${this.getCategoryName(category)}</h4>
                    <p class="text-xs text-gray-500 mt-1">
                        ${DictionaryAPI.getWordsByCategory(category, this.currentLanguage).length} palavras
                    </p>
                </div>
            </div>
        `).join('');
    }

    loadTrendingWords() {
        const trending = DictionaryAPI.getTrendingWords(this.currentLanguage);
        const container = document.getElementById('trendingWords');
        
        container.innerHTML = trending.map((word, index) => `
            <div class="word-card p-3 cursor-pointer" onclick="app.viewWordDetails('${word.word}')">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                        <span class="text-sm font-bold text-pink-600">#${index + 1}</span>
                        <div>
                            <h4 class="font-medium text-sm">${word.word}</h4>
                            <p class="text-xs text-gray-500">${word.category}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-xs text-gray-400">${word.synonyms.length} sinônimos</span>
                        <i class="fas fa-chevron-right text-gray-400 text-xs"></i>
                    </div>
                </div>
            </div>
        `).join('');
    }

    loadRecentSearches() {
        const container = document.getElementById('recentSearches');
        
        if (this.recentSearches.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-sm text-center py-4">Nenhuma busca recente</p>';
            return;
        }
        
        container.innerHTML = this.recentSearches.map(word => `
            <div class="flex items-center justify-between py-2 px-3 bg-white rounded-lg shadow-sm">
                <span class="text-sm font-medium cursor-pointer" onclick="app.searchRecent('${word}')">${word}</span>
                <button onclick="app.removeRecentSearch('${word}')" class="text-gray-400 hover:text-red-500">
                    <i class="fas fa-times text-xs"></i>
                </button>
            </div>
        `).join('');
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    getCategoryName(category) {
        const categoryNames = {
            pt: {
                'emoções': 'Emoções',
                'velocidade': 'Velocidade',
                'beleza': 'Beleza',
                'inteligência': 'Inteligência',
                'força': 'Força'
            },
            en: {
                'emotions': 'Emotions',
                'speed': 'Speed',
                'beauty': 'Beauty',
                'intelligence': 'Intelligence',
                'strength': 'Strength'
            },
            fr: {
                'émotions': 'Émotions',
                'vitesse': 'Vitesse',
                'beauté': 'Beauté',
                'intelligence': 'Intelligence',
                'force': 'Force'
            }
        };
        
        return categoryNames[this.currentLanguage][category] || category;
    }

    // Navigation methods
    viewWordDetails(word) {
        window.location.href = `results.html?word=${encodeURIComponent(word)}&lang=${this.currentLanguage}`;
    }

    viewCategory(category) {
        window.location.href = `category.html?cat=${encodeURIComponent(category)}&lang=${this.currentLanguage}`;
    }

    searchRecent(word) {
        document.getElementById('searchInput').value = word;
        this.performSearch();
    }

    removeRecentSearch(word) {
        this.recentSearches = this.recentSearches.filter(item => item !== word);
        localStorage.setItem('recentSearches', JSON.stringify(this.recentSearches));
        this.loadRecentSearches();
    }

    playPronunciation(word) {
        // Simulate pronunciation feedback
        const btn = event.target;
        btn.innerHTML = '<i class="fas fa-volume-up mr-1"></i>Reproduzindo...';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-volume-up mr-1"></i>Pronúncia';
        }, 1000);
    }

    // Navigation functions for bottom nav
    showFavorites() {
        window.location.href = 'favorites.html';
    }

    showHistory() {
        window.location.href = 'history.html';
    }

    showSettings() {
        window.location.href = 'settings.html';
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new DictionaryApp();
});

// Global functions for onclick handlers
window.showFavorites = () => app.showFavorites();
window.showHistory = () => app.showHistory();
window.showSettings = () => app.showSettings();