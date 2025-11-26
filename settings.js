// Settings Page JavaScript
class SettingsPage {
    constructor() {
        this.settings = JSON.parse(localStorage.getItem('appSettings') || '{}');
        this.init();
    }

    init() {
        this.loadSettings();
        this.setupScrollAnimations();
    }

    loadSettings() {
        // Load saved settings or set defaults
        const defaultSettings = {
            defaultLanguage: 'pt',
            darkMode: false,
            notifications: false,
            autocomplete: true,
            autoPronunciation: false,
            searchHistory: true
        };
        
        // Merge with saved settings
        this.settings = { ...defaultSettings, ...this.settings };
        
        // Update UI
        document.getElementById('defaultLanguage').value = this.settings.defaultLanguage;
        this.updateToggleStates();
    }

    updateToggleStates() {
        const toggles = {
            darkMode: this.settings.darkMode,
            notifications: this.settings.notifications,
            autocomplete: this.settings.autocomplete,
            autoPronunciation: this.settings.autoPronunciation,
            searchHistory: this.settings.searchHistory
        };
        
        Object.entries(toggles).forEach(([key, value]) => {
            const toggle = this.findToggle(key);
            if (toggle) {
                if (value) {
                    toggle.classList.add('active');
                } else {
                    toggle.classList.remove('active');
                }
            }
        });
    }

    findToggle(settingName) {
        // Find toggle by onclick attribute
        const toggles = document.querySelectorAll('.toggle-switch');
        for (let toggle of toggles) {
            const onclick = toggle.getAttribute('onclick');
            if (onclick && onclick.includes(settingName)) {
                return toggle;
            }
        }
        return null;
    }

    saveSettings() {
        localStorage.setItem('appSettings', JSON.stringify(this.settings));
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

function showHistory() {
    window.location.href = 'history.html';
}

// Settings functions
function toggleDarkMode() {
    const settings = window.settingsPage.settings;
    settings.darkMode = !settings.darkMode;
    window.settingsPage.saveSettings();
    window.settingsPage.updateToggleStates();
    window.settingsPage.showToast(settings.darkMode ? 'Modo escuro ativado' : 'Modo escuro desativado');
}

function toggleNotifications() {
    const settings = window.settingsPage.settings;
    settings.notifications = !settings.notifications;
    window.settingsPage.saveSettings();
    window.settingsPage.updateToggleStates();
    window.settingsPage.showToast(settings.notifications ? 'Notificações ativadas' : 'Notificações desativadas');
}

function toggleAutocomplete() {
    const settings = window.settingsPage.settings;
    settings.autocomplete = !settings.autocomplete;
    window.settingsPage.saveSettings();
    window.settingsPage.updateToggleStates();
    window.settingsPage.showToast(settings.autocomplete ? 'Autocomplete ativado' : 'Autocomplete desativado');
}

function toggleAutoPronunciation() {
    const settings = window.settingsPage.settings;
    settings.autoPronunciation = !settings.autoPronunciation;
    window.settingsPage.saveSettings();
    window.settingsPage.updateToggleStates();
    window.settingsPage.showToast(settings.autoPronunciation ? 'Pronúncia automática ativada' : 'Pronúncia automática desativada');
}

function toggleSearchHistory() {
    const settings = window.settingsPage.settings;
    settings.searchHistory = !settings.searchHistory;
    window.settingsPage.saveSettings();
    window.settingsPage.updateToggleStates();
    window.settingsPage.showToast(settings.searchHistory ? 'Histórico ativado' : 'Histórico desativado');
}

function exportFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favorites.length === 0) {
        window.settingsPage.showToast('Nenhum favorito para exportar');
        return;
    }
    
    const dataStr = JSON.stringify(favorites, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'favoritos-dicionario.json';
    link.click();
    
    URL.revokeObjectURL(url);
    window.settingsPage.showToast('Favoritos exportados com sucesso');
}

function clearCache() {
    if (confirm('Tem certeza que deseja limpar o cache? Isso removerá dados temporários.')) {
        // Clear temporary data
        const keysToRemove = ['tempData', 'cache', 'offlineData'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        
        window.settingsPage.showToast('Cache limpo com sucesso');
    }
}

function showStatistics() {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const searchHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    const recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    
    const stats = `
Estatísticas do Dicionário:

📚 Palavras favoritas: ${favorites.length}
🔍 Buscas realizadas: ${searchHistory.length + recentSearches.length}
⭐ Idiomas disponíveis: 3 (PT, EN, FR)
📖 Categorias: 5 (Emoções, Velocidade, Beleza, Inteligência, Força)
    `;
    
    alert(stats);
}

function rateApp() {
    // Simulate rating
    const rating = prompt('Qual nota você daria para o aplicativo? (1-5 estrelas)');
    
    if (rating && rating >= 1 && rating <= 5) {
        window.settingsPage.showToast(`Obrigado pela avaliação de ${rating} estrela(s)!`);
    } else if (rating) {
        window.settingsPage.showToast('Por favor, insira uma nota válida (1-5)');
    }
}

// Language change handler
document.addEventListener('DOMContentLoaded', () => {
    const languageSelect = document.getElementById('defaultLanguage');
    languageSelect.addEventListener('change', (e) => {
        window.settingsPage.settings.defaultLanguage = e.target.value;
        window.settingsPage.saveSettings();
        window.settingsPage.showToast(`Idioma padrão alterado para ${e.target.selectedOptions[0].text}`);
    });
    
    window.settingsPage = new SettingsPage();
});