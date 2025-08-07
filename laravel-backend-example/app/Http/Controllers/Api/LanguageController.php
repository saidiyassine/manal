<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\File;
use Illuminate\Http\JsonResponse;

class LanguageController extends Controller
{
    /**
     * Langues supportées par l'application
     */
    protected $supportedLanguages = [
        'fr' => ['name' => 'Français', 'flag' => 'fr', 'dir' => 'ltr'],
        'en' => ['name' => 'English', 'flag' => 'us', 'dir' => 'ltr'],
        'es' => ['name' => 'Español', 'flag' => 'es', 'dir' => 'ltr'],
        'de' => ['name' => 'Deutsch', 'flag' => 'de', 'dir' => 'ltr'],
        'it' => ['name' => 'Italiano', 'flag' => 'it', 'dir' => 'ltr'],
        'ar' => ['name' => 'العربية', 'flag' => 'ma', 'dir' => 'rtl'],
    ];

    /**
     * Définir la langue de l'application
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function setLanguage(Request $request): JsonResponse
    {
        $request->validate([
            'language' => 'required|string|in:' . implode(',', array_keys($this->supportedLanguages)),
            'locale' => 'sometimes|string'
        ]);

        $language = $request->input('language');
        $locale = $request->input('locale', $language);

        try {
            // Définir la locale de l'application
            App::setLocale($language);
            
            // Sauvegarder en session
            Session::put('locale', $language);
            Session::put('language_preference', $language);
            
            // Si l'utilisateur est connecté, sauvegarder sa préférence
            if (auth()->check()) {
                auth()->user()->update([
                    'preferred_language' => $language
                ]);
            }

            return response()->json([
                'success' => true,
                'message' => __('messages.language_changed_successfully'),
                'language' => $language,
                'locale' => App::getLocale(),
                'config' => $this->supportedLanguages[$language] ?? null,
                'timestamp' => now()->toISOString()
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => __('messages.language_change_failed'),
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Obtenir la langue actuelle
     *
     * @return JsonResponse
     */
    public function getCurrentLanguage(): JsonResponse
    {
        $currentLanguage = App::getLocale();
        
        return response()->json([
            'success' => true,
            'current_language' => $currentLanguage,
            'config' => $this->supportedLanguages[$currentLanguage] ?? null,
            'session_language' => Session::get('locale'),
            'user_preference' => auth()->check() ? auth()->user()->preferred_language : null
        ]);
    }

    /**
     * Obtenir la liste des langues disponibles
     *
     * @return JsonResponse
     */
    public function getAvailableLanguages(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'languages' => $this->supportedLanguages,
            'current' => App::getLocale()
        ]);
    }

    /**
     * Obtenir les traductions pour une locale donnée
     *
     * @param string $locale
     * @return JsonResponse
     */
    public function getTranslations(string $locale): JsonResponse
    {
        if (!array_key_exists($locale, $this->supportedLanguages)) {
            return response()->json([
                'success' => false,
                'message' => 'Langue non supportée'
            ], 400);
        }

        try {
            $translations = $this->loadTranslations($locale);
            
            return response()->json([
                'success' => true,
                'locale' => $locale,
                'translations' => $translations,
                'config' => $this->supportedLanguages[$locale]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors du chargement des traductions',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Charger les traductions pour une locale
     *
     * @param string $locale
     * @return array
     */
    private function loadTranslations(string $locale): array
    {
        $translations = [];
        $langPath = resource_path("lang/{$locale}");
        
        if (!File::exists($langPath)) {
            return $translations;
        }

        // Charger tous les fichiers de traduction
        $files = File::files($langPath);
        
        foreach ($files as $file) {
            $filename = pathinfo($file->getFilename(), PATHINFO_FILENAME);
            $fileTranslations = include $file->getPathname();
            
            if (is_array($fileTranslations)) {
                $translations[$filename] = $fileTranslations;
            }
        }

        return $translations;
    }

    /**
     * Middleware pour définir la langue basée sur la session ou l'utilisateur
     */
    public static function setAppLocale()
    {
        // Priorité : Préférence utilisateur > Session > Défaut
        $locale = 'fr'; // Langue par défaut

        if (auth()->check() && auth()->user()->preferred_language) {
            $locale = auth()->user()->preferred_language;
        } elseif (Session::has('locale')) {
            $locale = Session::get('locale');
        }

        App::setLocale($locale);
    }
}