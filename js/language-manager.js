/**
 * Language Manager - Gestion des traductions et communication avec Laravel
 */

class LanguageManager {
  constructor() {
    this.currentLanguage = 'fr'; // Langue par défaut
    this.apiBaseUrl = '/api'; // URL de base pour l'API Laravel
    this.init();
  }

  /**
   * Initialisation du gestionnaire de langues
   */
  init() {
    // Charger la langue sauvegardée
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage && translations[savedLanguage]) {
      this.currentLanguage = savedLanguage;
    }

    // Configurer les événements
    this.setupEventListeners();
    
    // Appliquer la langue initiale
    this.applyLanguage(this.currentLanguage);
    
    // Mettre à jour l'affichage du sélecteur
    this.updateLanguageSelector();
  }

  /**
   * Configuration des écouteurs d'événements
   */
  setupEventListeners() {
    const languageBtn = document.getElementById('languageBtn');
    const languageDropdown = document.getElementById('languageDropdown');
    const languageOptions = document.querySelectorAll('.language-option');

    // Toggle dropdown
    if (languageBtn) {
      languageBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleDropdown();
      });
    }

    // Sélection de langue
    languageOptions.forEach(option => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        const selectedLang = option.getAttribute('data-lang');
        this.changeLanguage(selectedLang);
      });
    });

    // Fermer dropdown en cliquant ailleurs
    document.addEventListener('click', () => {
      this.closeDropdown();
    });

    // Empêcher la fermeture en cliquant sur le dropdown
    if (languageDropdown) {
      languageDropdown.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
  }

  /**
   * Basculer l'affichage du dropdown
   */
  toggleDropdown() {
    const dropdown = document.getElementById('languageDropdown');
    const btn = document.getElementById('languageBtn');
    
    if (dropdown && btn) {
      const isOpen = dropdown.classList.contains('show');
      
      if (isOpen) {
        this.closeDropdown();
      } else {
        dropdown.classList.add('show');
        btn.classList.add('active');
      }
    }
  }

  /**
   * Fermer le dropdown
   */
  closeDropdown() {
    const dropdown = document.getElementById('languageDropdown');
    const btn = document.getElementById('languageBtn');
    
    if (dropdown && btn) {
      dropdown.classList.remove('show');
      btn.classList.remove('active');
    }
  }

  /**
   * Changer la langue
   * @param {string} languageCode - Code de la langue
   */
  async changeLanguage(languageCode) {
    if (!translations[languageCode]) {
      console.error(`Language ${languageCode} not supported`);
      return;
    }

    // Afficher un loader
    this.showLoadingState();

    try {
      // Communiquer avec le backend Laravel
      await this.notifyBackend(languageCode);
      
      // Appliquer la langue
      this.currentLanguage = languageCode;
      this.applyLanguage(languageCode);
      
      // Sauvegarder la préférence
      localStorage.setItem('preferred-language', languageCode);
      
      // Mettre à jour le sélecteur
      this.updateLanguageSelector();
      
      // Fermer le dropdown
      this.closeDropdown();
      
      // Afficher un message de succès
      this.showSuccessMessage();
      
    } catch (error) {
      console.error('Error changing language:', error);
      this.showErrorMessage();
    } finally {
      this.hideLoadingState();
    }
  }

  /**
   * Appliquer les traductions à la page
   * @param {string} languageCode - Code de la langue
   */
  applyLanguage(languageCode) {
    const langTranslations = translations[languageCode];
    if (!langTranslations) return;

    // Traduire tous les éléments avec data-translate
    const elementsToTranslate = document.querySelectorAll('[data-translate]');
    
    elementsToTranslate.forEach(element => {
      const key = element.getAttribute('data-translate');
      const translation = this.getTranslation(key, langTranslations);
      
      if (translation) {
        element.textContent = translation;
      }
    });

    // Appliquer la direction RTL pour l'arabe
    const config = languageConfig[languageCode];
    if (config) {
      document.documentElement.setAttribute('dir', config.dir);
      document.documentElement.setAttribute('lang', languageCode);
    }

    // Mettre à jour le titre de la page si nécessaire
    const pageTitle = document.title;
    if (langTranslations.hero && langTranslations.hero.title) {
      document.title = `${langTranslations.hero.title} - Espace des étudiants`;
    }
  }

  /**
   * Obtenir une traduction par clé
   * @param {string} key - Clé de traduction (ex: "nav.home")
   * @param {object} translations - Objet des traductions
   * @returns {string|null} La traduction ou null
   */
  getTranslation(key, translations) {
    const keys = key.split('.');
    let current = translations;
    
    for (const k of keys) {
      if (current && current[k]) {
        current = current[k];
      } else {
        return null;
      }
    }
    
    return typeof current === 'string' ? current : null;
  }

  /**
   * Mettre à jour l'affichage du sélecteur de langue
   */
  updateLanguageSelector() {
    const currentLangSpan = document.getElementById('currentLang');
    const languageOptions = document.querySelectorAll('.language-option');
    
    if (currentLangSpan && languageConfig[this.currentLanguage]) {
      currentLangSpan.textContent = languageConfig[this.currentLanguage].code;
    }

    // Marquer l'option active
    languageOptions.forEach(option => {
      const lang = option.getAttribute('data-lang');
      option.classList.toggle('active', lang === this.currentLanguage);
    });
  }

  /**
   * Notifier le backend Laravel du changement de langue
   * @param {string} languageCode - Code de la langue
   */
  async notifyBackend(languageCode) {
    try {
      const response = await fetch(`${this.apiBaseUrl}/language`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': this.getCSRFToken()
        },
        body: JSON.stringify({
          language: languageCode,
          locale: languageCode
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Backend language updated:', data);
      
      return data;
    } catch (error) {
      console.error('Error notifying backend:', error);
      // Ne pas bloquer l'interface si le backend n'est pas disponible
      return null;
    }
  }

  /**
   * Obtenir le token CSRF pour Laravel
   * @returns {string} Token CSRF
   */
  getCSRFToken() {
    const tokenMeta = document.querySelector('meta[name="csrf-token"]');
    return tokenMeta ? tokenMeta.getAttribute('content') : '';
  }

  /**
   * Afficher l'état de chargement
   */
  showLoadingState() {
    const btn = document.getElementById('languageBtn');
    if (btn) {
      btn.style.opacity = '0.6';
      btn.style.pointerEvents = 'none';
    }
  }

  /**
   * Masquer l'état de chargement
   */
  hideLoadingState() {
    const btn = document.getElementById('languageBtn');
    if (btn) {
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
    }
  }

  /**
   * Afficher un message de succès
   */
  showSuccessMessage() {
    this.showNotification(
      this.getTranslation('common.success', translations[this.currentLanguage]) || 'Succès',
      'success'
    );
  }

  /**
   * Afficher un message d'erreur
   */
  showErrorMessage() {
    this.showNotification(
      this.getTranslation('common.error', translations[this.currentLanguage]) || 'Erreur',
      'error'
    );
  }

  /**
   * Afficher une notification
   * @param {string} message - Message à afficher
   * @param {string} type - Type de notification (success, error, info)
   */
  showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `language-notification ${type}`;
    notification.textContent = message;
    
    // Styles de base
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '12px 24px',
      borderRadius: '8px',
      color: 'white',
      fontWeight: '500',
      fontSize: '14px',
      zIndex: '10000',
      transform: 'translateX(100%)',
      transition: 'transform 0.3s ease',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
    });

    // Couleurs selon le type
    const colors = {
      success: '#22c55e',
      error: '#ef4444',
      info: '#3b82f6'
    };
    notification.style.backgroundColor = colors[type] || colors.info;

    // Ajouter au DOM
    document.body.appendChild(notification);

    // Animation d'entrée
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);

    // Suppression automatique
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  /**
   * Obtenir la langue actuelle
   * @returns {string} Code de la langue actuelle
   */
  getCurrentLanguage() {
    return this.currentLanguage;
  }

  /**
   * Traduire un texte selon la langue actuelle
   * @param {string} key - Clé de traduction
   * @returns {string} Texte traduit
   */
  translate(key) {
    return this.getTranslation(key, translations[this.currentLanguage]) || key;
  }
}

// Initialiser le gestionnaire de langues quand le DOM est prêt
document.addEventListener('DOMContentLoaded', () => {
  window.languageManager = new LanguageManager();
});

// Export pour utilisation dans d'autres scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LanguageManager;
}