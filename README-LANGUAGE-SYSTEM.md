# 🌍 Système de Sélection de Langue Multi-plateforme

Ce système complet de gestion des langues permet de basculer facilement entre différentes langues avec synchronisation frontend-backend.

## ✨ Fonctionnalités

- **🎯 Icône de langue toujours visible** en haut de page
- **📋 Liste déroulante** avec drapeaux des pays
- **🔄 Traduction instantanée** du frontend
- **🔗 Communication avec Laravel** pour les messages backend
- **💾 Sauvegarde des préférences** utilisateur
- **🎨 Interface moderne** avec animations
- **📱 Design responsive**
- **🌐 Support RTL** pour l'arabe

## 🗣️ Langues Supportées

- 🇫🇷 **Français** (fr)
- 🇺🇸 **English** (en)
- 🇪🇸 **Español** (es)
- 🇩🇪 **Deutsch** (de)
- 🇮🇹 **Italiano** (it)
- 🇲🇦 **العربية** (ar)

## 📁 Structure des Fichiers

### Frontend (JavaScript)
```
js/
├── translations.js      # Traductions et configuration des langues
└── language-manager.js  # Gestionnaire principal des langues
```

### Backend (Laravel)
```
laravel-backend-example/
├── routes/api.php                                    # Routes API
├── app/Http/Controllers/Api/LanguageController.php   # Contrôleur des langues
└── resources/lang/
    ├── fr/messages.php                              # Traductions françaises
    └── en/messages.php                              # Traductions anglaises
```

## 🚀 Installation et Configuration

### 1. Frontend

1. **Incluez les scripts** dans votre HTML avant la fermeture de `</body>` :
```html
<!-- Language Management Scripts -->
<script src="./js/translations.js"></script>
<script src="./js/language-manager.js"></script>
```

2. **Ajoutez le sélecteur de langue** dans votre header :
```html
<!-- Language Selector -->
<div class="language-selector">
  <button class="language-btn" id="languageBtn">
    <i class="fas fa-globe"></i>
    <span id="currentLang">FR</span>
    <i class="fas fa-chevron-down"></i>
  </button>
  <div class="language-dropdown" id="languageDropdown">
    <!-- Options de langue avec drapeaux -->
  </div>
</div>
```

3. **Ajoutez les attributs de traduction** à vos éléments :
```html
<a href="#home" data-translate="nav.home">Accueil</a>
<h1 data-translate="hero.title">Titre de la page</h1>
```

### 2. Backend Laravel

1. **Ajoutez les routes** dans `routes/api.php` :
```php
Route::prefix('language')->group(function () {
    Route::post('/', [LanguageController::class, 'setLanguage']);
    Route::get('/current', [LanguageController::class, 'getCurrentLanguage']);
    Route::get('/available', [LanguageController::class, 'getAvailableLanguages']);
});
```

2. **Créez le contrôleur** `LanguageController.php`

3. **Ajoutez les fichiers de traduction** dans `resources/lang/`

4. **Optionnel : Ajoutez la colonne à la table users** :
```php
Schema::table('users', function (Blueprint $table) {
    $table->string('preferred_language', 5)->default('fr');
});
```

## 🎮 Utilisation

### JavaScript

```javascript
// Changer la langue programmatiquement
window.languageManager.changeLanguage('en');

// Obtenir la langue actuelle
const currentLang = window.languageManager.getCurrentLanguage();

// Traduire un texte
const translated = window.languageManager.translate('nav.home');
```

### PHP Laravel

```php
// Dans un contrôleur
return response()->json([
    'message' => __('messages.welcome'),
    'nav' => __('messages.nav')
]);

// Dans une vue Blade
{{ __('messages.welcome') }}
@lang('messages.auth.login_successful')
```

## 🔧 Personnalisation

### Ajouter une nouvelle langue

1. **Frontend** - Ajoutez dans `translations.js` :
```javascript
const translations = {
  // ... langues existantes
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      // ...
    }
  }
};

const languageConfig = {
  // ... configurations existantes
  pt: { name: "Português", flag: "https://flagcdn.com/24x18/br.png", code: "PT", dir: "ltr" }
};
```

2. **Backend** - Ajoutez dans `LanguageController.php` :
```php
protected $supportedLanguages = [
    // ... langues existantes
    'pt' => ['name' => 'Português', 'flag' => 'br', 'dir' => 'ltr'],
];
```

3. **Créez** `resources/lang/pt/messages.php`

### Modifier l'apparence

Le CSS du sélecteur de langue est dans `style.css` sous la section `#LANGUAGE SELECTOR`. Vous pouvez personnaliser :

- 🎨 **Couleurs** : Modifiez les variables CSS
- 📐 **Tailles** : Ajustez `padding`, `font-size`
- ✨ **Animations** : Changez les `transition`
- 📱 **Responsive** : Adaptez les media queries

## 🌐 API Endpoints

### POST `/api/language`
Change la langue de l'utilisateur
```json
{
  "language": "en",
  "locale": "en"
}
```

### GET `/api/language/current`
Récupère la langue actuelle

### GET `/api/language/available`
Liste toutes les langues disponibles

### GET `/api/language/translations/{locale}`
Récupère les traductions pour une langue

## 🔍 Débogage

1. **Console du navigateur** : Les messages de debug s'affichent dans la console
2. **Réseau** : Vérifiez les appels API dans l'onglet Network
3. **LocalStorage** : La préférence est sauvée sous `preferred-language`
4. **Laravel Log** : Vérifiez `storage/logs/laravel.log`

## 📝 Notes Importantes

- Le système fonctionne **même sans backend** (mode graceful fallback)
- Les **préférences utilisateur** sont sauvegardées localement et en base
- Le **support RTL** est automatique pour l'arabe
- Les **drapeaux** sont chargés depuis flagcdn.com
- **CSRF protection** est intégrée pour Laravel

## 🤝 Contribution

Pour ajouter de nouvelles fonctionnalités :
1. Ajoutez les traductions frontend et backend
2. Mettez à jour la configuration des langues
3. Testez la synchronisation frontend-backend
4. Documentez les changements

## 📞 Support

En cas de problème :
- Vérifiez la console JavaScript
- Validez les routes API Laravel
- Confirmez que les fichiers de traduction existent
- Testez avec différents navigateurs