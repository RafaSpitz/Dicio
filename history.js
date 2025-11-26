// History Page JavaScript
class HistoryPage {
    constructor() {
        this.recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
        this.searchHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
        this.init();
    }

    init() {
        this.loadHistory();
        this.setupScrollAnimations();
    }

    loadHistory() {
        const count = document.getElementById('historyCount');
        const list = document.getElementById('historyList');
        const emptyState = document.getElementById('emptyState');
        
        const allHistory = [...new Set([...this.recentSearches, ...this.searchHistory])];
        count.textContent = allHistory.length;
        
        if (allHistory.length === 0) {
            list.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }
        
        emptyState.classList.add('hidden');
        this.renderHistoryList(allHistory);
    }

    renderHistoryList(history) {
        const list = document.getElementById('historyList');
        
        list.innerHTML = history.map((item, index) => `
            <div class="history-card p-4 cursor-pointer" onclick="history.searchWord('${item}')">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                            <i class="fas fa-search text-pink-600"></i>
                        </div>
                        <div>
                            <h3 class="font-medium">${item}</h3>
                            <p class="text-sm text-gray-500">Clique para buscar novamente</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="event.stopPropagation(); history.removeFromHistory(${index})" class="text-red-500 hover:text-red-700">
                            <i class="fas fa-times"></i>
                        </button>
                        <i class="fas fa-chevron-right text-gray-400 text-sm"></i>
                    </div>
                </div>
            </div>
        `).join('');
    }

    searchWord(word) {
        // Add to search history with timestamp
        const historyItem = {
            word: word,
            timestamp: Date.now(),
            language: 'pt' // Default language
        };
        
        // Remove if already exists
        this.searchHistory = this.searchHistory.filter(item => item.word !== word);
        // Add to beginning
        this.searchHistory.unshift(historyItem);
        // Keep only last 50
        this.searchHistory = this.searchHistory.slice(0, 50);
        
        localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory));
        
        // Navigate to results
        window.location.href = `results.html?word=${encodeURIComponent(word)}&lang=pt`;
    }

    removeFromHistory(index) {
        const allHistory = [...new Set([...this.recentSearches, ...this.searchHistory.map(item => item.word)])];
        const wordToRemove = allHistory[index];
        
        // Remove from both arrays
        this.recentSearches = this.recentSearches.filter(word => word !== wordToRemove);
        this.searchHistory = this.searchHistory.filter(item => item.word !== wordToRemove);
        
        // Save to localStorage
        localStorage.setItem('recentSearches', JSON.stringify(this.recentSearches));
        localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory));
        
        this.loadHistory();
        this.showToast('Item removido do histórico');
    }

    clearHistory() {
        if (this.recentSearches.length === 0 && this.searchHistory.length === 0) {
            this.showToast('Nenhum histórico para limpar');
            return;
        }
        
        if (confirm('Tem certeza que deseja limpar todo o histórico?')) {
            this.recentSearches = [];
            this.searchHistory = [];
            localStorage.removeItem('recentSearches');
            localStorage.removeItem('searchHistory');
            this.loadHistory();
            this.showToast('Histórico limpo com sucesso');
        }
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

function showFavorites() {
    window.location.href = 'favorites.html';
}

function showSettings() {
    window.location.href = 'settings.html';
}

function clearHistory() {
    history.clearHistory();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.history = new HistoryPage();
});