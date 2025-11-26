// Favorites Page JavaScript
class FavoritesPage {
    constructor() {
        this.favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        this.filteredFavorites = [...this.favorites];
        this.init();
    }

    init() {
        this.loadFavorites();
        this.setupScrollAnimations();
    }

    loadFavorites() {
        const count = document.getElementById('favoritesCount');
        const list = document.getElementById('favoritesList');
        const emptyState = document.getElementById('emptyState');
        
        count.textContent = this.favorites.length;
        
        if (this.favorites.length === 0) {
            list.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }
        
        emptyState.classList.add('hidden');
        this.renderFavoritesList(this.filteredFavorites);
    }

    renderFavoritesList(favorites) {
        const list = document.getElementById('favoritesList');
        
        list.innerHTML = favorites.map((favorite, index) => `
            <div class="favorite-card p-4 cursor-pointer" onclick="favorites.viewWord('${favorite.word}', '${favorite.language}')">
                <div class="flex items-start justify-between">
                    <div class="flex-1">
                        <div class="flex items-center gap-2 mb-2">
                            <h3 class="font-semibold text-lg">${favorite.word}</h3>
                            <span class="language-badge">${favorite.language.toUpperCase()}</span>
                        </div>
                        <p class="text-sm text-gray-600 mb-2">${favorite.data.denotative.substring(0, 100)}...</p>
                        <div class="flex items-center gap-4 text-xs text-gray-500">
                            <span>
                                <i class="fas fa-link mr-1"></i>
                                ${favorite.data.synonyms ? favorite.data.synonyms.length : 0} sinônimos
                            </span>
                            <span>
                                <i class="fas fa-tag mr-1"></i>
                                ${this.getCategoryName(favorite.data.category)}
                            </span>
                        </div>
                    </div>
                    <div class="flex flex-col gap-2">
                        <button onclick="event.stopPropagation(); favorites.removeFavorite(${index})" class="text-red-500 hover:text-red-700">
                            <i class="fas fa-trash"></i>
                        </button>
                        <button onclick="event.stopPropagation(); favorites.shareWord('${favorite.word}', '${favorite.language}')" class="text-blue-500 hover:text-blue-700">
                            <i class="fas fa-share-alt"></i>
                        </button>
                    </div>
                </div>
                <div class="mt-3 text-xs text-gray-400">
                    Adicionado ${new Date(favorite.timestamp).toLocaleDateString()}
                </div>
            </div>
        `).join('');
    }

    filterFavorites() {
        const filter = document.getElementById('languageFilter').value;
        
        if (filter === 'all') {
            this.filteredFavorites = [...this.favorites];
        } else {
            this.filteredFavorites = this.favorites.filter(fav => fav.language === filter);
        }
        
        this.renderFavoritesList(this.filteredFavorites);
    }

    removeFavorite(index) {
        const favorite = this.filteredFavorites[index];
        
        // Find the actual index in the main favorites array
        const actualIndex = this.favorites.findIndex(fav => 
            fav.word === favorite.word && fav.language === favorite.language
        );
        
        if (actualIndex > -1) {
            this.favorites.splice(actualIndex, 1);
            localStorage.setItem('favorites', JSON.stringify(this.favorites));
            
            // Update filtered array
            this.filteredFavorites = this.filteredFavorites.filter((_, i) => i !== index);
            
            this.loadFavorites();
            this.showToast('Removido dos favoritos');
        }
    }

    clearFavorites() {
        if (this.favorites.length === 0) {
            this.showToast('Nenhum favorito para limpar');
            return;
        }
        
        if (confirm('Tem certeza que deseja limpar todos os favoritos?')) {
            this.favorites = [];
            this.filteredFavorites = [];
            localStorage.removeItem('favorites');
            this.loadFavorites();
            this.showToast('Todos os favoritos foram removidos');
        }
    }

    viewWord(word, language) {
        window.location.href = `results.html?word=${encodeURIComponent(word)}&lang=${language}`;
    }

    shareWord(word, language) {
        const url = `${window.location.origin}/results.html?word=${encodeURIComponent(word)}&lang=${language}`;
        
        if (navigator.share) {
            navigator.share({
                title: `Dicionário - ${word}`,
                text: `Confira a palavra "${word}" no dicionário`,
                url: url
            });
        } else {
            navigator.clipboard.writeText(url);
            this.showToast('Link copiado para área de transferência');
        }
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
        
        return categoryNames[this.currentLanguage] && categoryNames[this.currentLanguage][category] ? 
               categoryNames[this.currentLanguage][category] : category;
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
function goBack() {
    window.history.back();
}

function goHome() {
    window.location.href = 'index.html';
}

function showHistory() {
    window.location.href = 'history.html';
}

function showSettings() {
    window.location.href = 'settings.html';
}

function filterFavorites() {
    favorites.filterFavorites();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.favorites = new FavoritesPage();
});