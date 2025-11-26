// Results Page JavaScript
class ResultsPage {
    constructor() {
        this.currentWord = null;
        this.currentLanguage = 'pt';
        this.favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        this.init();
    }

    init() {
        this.loadWordFromURL();
        this.setupScrollAnimations();
    }

    loadWordFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        const word = urlParams.get('word');
        const lang = urlParams.get('lang') || 'pt';
        
        if (word) {
            this.currentLanguage = lang;
            this.loadWord(word, lang);
        } else {
            this.showError();
        }
    }

    loadWord(word, language) {
        const wordData = DictionaryAPI.searchWord(word, language);
        
        if (wordData) {
            this.currentWord = wordData;
            this.renderWordHeader(wordData);
            this.renderDefinitions(wordData);
            this.renderSynonyms(wordData);
            this.renderAntonyms(wordData);
            this.renderExamples(wordData);
            this.renderEtymology(wordData);
            this.renderTranslations(wordData);
            this.renderRelatedWords(wordData);
            this.updateFavoriteButton();
        } else {
            this.showNotFound(word);
        }
    }

    renderWordHeader(wordData) {
        const header = document.getElementById('wordHeader');
        header.innerHTML = `
            <h1 class="title-font text-3xl font-bold mb-2">${wordData.word}</h1>
            <div class="flex items-center justify-center gap-4 mb-2">
                <span class="text-sm opacity-90">${wordData.pronunciation}</span>
                <button onclick="results.playPronunciation()" class="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">
                    <i class="fas fa-volume-up mr-1"></i>Ouvir
                </button>
            </div>
            <div class="flex items-center justify-center gap-2">
                <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs">${this.getCategoryName(wordData.category)}</span>
            </div>
        `;
    }

    renderDefinitions(wordData) {
        const container = document.getElementById('definitionsContent');
        
        container.innerHTML = `
            <div class="mb-4">
                <h4 class="font-semibold text-gray-800 mb-2">Significado Denotativo</h4>
                <p class="text-gray-600 leading-relaxed">${wordData.denotative}</p>
            </div>
            
            ${wordData.connotative ? `
                <div class="border-t pt-4">
                    <h4 class="font-semibold text-gray-800 mb-2">Significado Conotativo</h4>
                    <p class="text-gray-600 leading-relaxed">${wordData.connotative}</p>
                </div>
            ` : ''}
        `;
    }

    renderSynonyms(wordData) {
        const container = document.getElementById('synonymsContent');
        
        if (wordData.synonyms && wordData.synonyms.length > 0) {
            container.innerHTML = `
                <div class="flex flex-wrap gap-2">
                    ${wordData.synonyms.map(synonym => `
                        <button class="synonym-chip" onclick="results.searchSynonym('${synonym}')">
                            ${synonym}
                        </button>
                    `).join('')}
                </div>
            `;
        } else {
            container.innerHTML = '<p class="text-gray-500 text-sm">Nenhum sinônimo encontrado</p>';
        }
    }

    renderAntonyms(wordData) {
        const container = document.getElementById('antonymsContent');
        
        if (wordData.antonyms && wordData.antonyms.length > 0) {
            container.innerHTML = `
                <div class="flex flex-wrap gap-2">
                    ${wordData.antonyms.map(antonym => `
                        <span class="antonym-chip">${antonym}</span>
                    `).join('')}
                </div>
            `;
        } else {
            container.innerHTML = '<p class="text-gray-500 text-sm">Nenhum antônimo encontrado</p>';
        }
    }

    renderExamples(wordData) {
        const container = document.getElementById('examplesContent');
        
        if (wordData.examples && wordData.examples.length > 0) {
            container.innerHTML = wordData.examples.map(example => `
                <div class="example-card">
                    <p class="text-gray-700 italic">"${example}"</p>
                </div>
            `).join('');
        } else {
            container.innerHTML = '<p class="text-gray-500 text-sm">Nenhum exemplo disponível</p>';
        }
    }

    renderEtymology(wordData) {
        const container = document.getElementById('etymologyContent');
        
        if (wordData.etymology) {
            container.innerHTML = `
                <p class="text-gray-700 leading-relaxed">${wordData.etymology}</p>
            `;
        } else {
            container.innerHTML = '<p class="text-gray-500 text-sm">Informação etimológica não disponível</p>';
        }
    }

    renderTranslations(wordData) {
        const container = document.getElementById('translationsContent');
        
        if (wordData.translations) {
            const translations = Object.entries(wordData.translations);
            
            container.innerHTML = `
                <div class="space-y-3">
                    ${translations.map(([lang, translation]) => `
                        <div class="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3">
                                <span class="translation-badge">${lang.toUpperCase()}</span>
                                <span class="font-medium">${translation}</span>
                            </div>
                            <button onclick="results.searchTranslation('${translation}', '${lang}')" class="text-gray-400 hover:text-blue-500">
                                <i class="fas fa-external-link-alt"></i>
                            </button>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            container.innerHTML = '<p class="text-gray-500 text-sm">Traduções não disponíveis</p>';
        }
    }

    renderRelatedWords(wordData) {
        const container = document.getElementById('relatedContent');
        
        // Get words from the same category
        const relatedWords = DictionaryAPI.getWordsByCategory(wordData.category, this.currentLanguage)
            .filter(word => word.word !== wordData.word)
            .slice(0, 6);
        
        if (relatedWords.length > 0) {
            container.innerHTML = `
                <div class="grid grid-cols-2 gap-3">
                    ${relatedWords.map(word => `
                        <div class="bg-gray-50 p-3 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors" onclick="results.viewRelatedWord('${word.word}')">
                            <h4 class="font-medium text-sm mb-1">${word.word}</h4>
                            <p class="text-xs text-gray-500">${word.denotative.substring(0, 40)}...</p>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            container.innerHTML = '<p class="text-gray-500 text-sm">Nenhuma palavra relacionada encontrada</p>';
        }
    }

    updateFavoriteButton() {
        const btn = document.getElementById('favoriteBtn');
        const isFavorite = this.favorites.some(fav => 
            fav.word === this.currentWord.word && fav.language === this.currentLanguage
        );
        
        if (isFavorite) {
            btn.innerHTML = '<i class="fas fa-heart text-xl text-red-500"></i>';
        } else {
            btn.innerHTML = '<i class="far fa-heart text-xl"></i>';
        }
    }

    toggleFavorite() {
        const favoriteIndex = this.favorites.findIndex(fav => 
            fav.word === this.currentWord.word && fav.language === this.currentLanguage
        );
        
        if (favoriteIndex > -1) {
            this.favorites.splice(favoriteIndex, 1);
        } else {
            this.favorites.push({
                word: this.currentWord.word,
                language: this.currentLanguage,
                data: this.currentWord,
                timestamp: Date.now()
            });
        }
        
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
        this.updateFavoriteButton();
        
        // Show feedback
        this.showToast(favoriteIndex > -1 ? 'Removido dos favoritos' : 'Adicionado aos favoritos');
    }

    searchSynonym(synonym) {
        window.location.href = `results.html?word=${encodeURIComponent(synonym)}&lang=${this.currentLanguage}`;
    }

    searchTranslation(translation, language) {
        window.location.href = `results.html?word=${encodeURIComponent(translation)}&lang=${language}`;
    }

    viewRelatedWord(word) {
        window.location.href = `results.html?word=${encodeURIComponent(word)}&lang=${this.currentLanguage}`;
    }

    playPronunciation() {
        // Simulate pronunciation
        this.showToast('Reproduzindo pronúncia...');
    }

    shareWord() {
        if (navigator.share) {
            navigator.share({
                title: `Dicionário - ${this.currentWord.word}`,
                text: `${this.currentWord.word}: ${this.currentWord.denotative}`,
                url: window.location.href
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            this.showToast('Link copiado para área de transferência');
        }
    }

    showError() {
        document.body.innerHTML = `
            <div class="min-h-screen flex items-center justify-center px-4">
                <div class="text-center">
                    <i class="fas fa-exclamation-triangle text-4xl text-red-500 mb-4"></i>
                    <h2 class="text-xl font-semibold mb-2">Erro</h2>
                    <p class="text-gray-600 mb-4">Não foi possível carregar a palavra.</p>
                    <button onclick="goHome()" class="bg-amber-600 text-white px-6 py-2 rounded-lg">
                        Voltar ao início
                    </button>
                </div>
            </div>
        `;
    }

    showNotFound(word) {
        document.body.innerHTML = `
            <div class="min-h-screen flex items-center justify-center px-4">
                <div class="text-center">
                    <i class="fas fa-search text-4xl text-gray-400 mb-4"></i>
                    <h2 class="text-xl font-semibold mb-2">Palavra não encontrada</h2>
                    <p class="text-gray-600 mb-4">"${word}" não foi encontrada no dicionário.</p>
                    <div class="flex gap-3 justify-center">
                        <button onclick="goHome()" class="bg-gray-500 text-white px-6 py-2 rounded-lg">
                            Voltar
                        </button>
                        <button onclick="location.reload()" class="bg-amber-600 text-white px-6 py-2 rounded-lg">
                            Tentar novamente
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg z-50';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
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
}

// Global functions
function toggleSection(section) {
    const content = document.getElementById(section + 'Content');
    const icon = document.getElementById(section + 'Icon');
    
    if (content.classList.contains('expanded')) {
        content.classList.remove('expanded');
        icon.style.transform = 'rotate(0deg)';
    } else {
        content.classList.add('expanded');
        icon.style.transform = 'rotate(180deg)';
    }
}

function goBack() {
    window.history.back();
}

function goHome() {
    window.location.href = 'index.html';
}

function showFavorites() {
    window.location.href = 'favorites.html';
}

function showHistory() {
    window.location.href = 'history.html';
}

function showSettings() {
    window.location.href = 'settings.html';
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.results = new ResultsPage();
});