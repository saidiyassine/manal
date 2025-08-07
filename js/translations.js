// Translations object for multiple languages
const translations = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      images: "Images",
      services: "Services",
      contact: "Contactez-nous",
      login: "Se connecter"
    },
    hero: {
      title: "Bienvenue dans l'Espace des Étudiants",
      subtitle: "Découvrez nos services et ressources",
      cta: "Commencer"
    },
    common: {
      loading: "Chargement...",
      error: "Une erreur s'est produite",
      success: "Succès",
      cancel: "Annuler",
      confirm: "Confirmer",
      save: "Enregistrer",
      edit: "Modifier",
      delete: "Supprimer"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      images: "Images",
      services: "Services",
      contact: "Contact Us",
      login: "Sign In"
    },
    hero: {
      title: "Welcome to Student Space",
      subtitle: "Discover our services and resources",
      cta: "Get Started"
    },
    common: {
      loading: "Loading...",
      error: "An error occurred",
      success: "Success",
      cancel: "Cancel",
      confirm: "Confirm",
      save: "Save",
      edit: "Edit",
      delete: "Delete"
    }
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Acerca de",
      images: "Imágenes",
      services: "Servicios",
      contact: "Contáctanos",
      login: "Iniciar Sesión"
    },
    hero: {
      title: "Bienvenido al Espacio de Estudiantes",
      subtitle: "Descubre nuestros servicios y recursos",
      cta: "Comenzar"
    },
    common: {
      loading: "Cargando...",
      error: "Se produjo un error",
      success: "Éxito",
      cancel: "Cancelar",
      confirm: "Confirmar",
      save: "Guardar",
      edit: "Editar",
      delete: "Eliminar"
    }
  },
  de: {
    nav: {
      home: "Startseite",
      about: "Über uns",
      images: "Bilder",
      services: "Dienstleistungen",
      contact: "Kontakt",
      login: "Anmelden"
    },
    hero: {
      title: "Willkommen im Studentenbereich",
      subtitle: "Entdecken Sie unsere Services und Ressourcen",
      cta: "Loslegen"
    },
    common: {
      loading: "Lädt...",
      error: "Ein Fehler ist aufgetreten",
      success: "Erfolg",
      cancel: "Abbrechen",
      confirm: "Bestätigen",
      save: "Speichern",
      edit: "Bearbeiten",
      delete: "Löschen"
    }
  },
  it: {
    nav: {
      home: "Home",
      about: "Chi siamo",
      images: "Immagini",
      services: "Servizi",
      contact: "Contattaci",
      login: "Accedi"
    },
    hero: {
      title: "Benvenuto nello Spazio Studenti",
      subtitle: "Scopri i nostri servizi e risorse",
      cta: "Inizia"
    },
    common: {
      loading: "Caricamento...",
      error: "Si è verificato un errore",
      success: "Successo",
      cancel: "Annulla",
      confirm: "Conferma",
      save: "Salva",
      edit: "Modifica",
      delete: "Elimina"
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "حول",
      images: "الصور",
      services: "الخدمات",
      contact: "اتصل بنا",
      login: "تسجيل الدخول"
    },
    hero: {
      title: "مرحباً بك في مساحة الطلاب",
      subtitle: "اكتشف خدماتنا ومواردنا",
      cta: "ابدأ"
    },
    common: {
      loading: "جاري التحميل...",
      error: "حدث خطأ",
      success: "نجح",
      cancel: "إلغاء",
      confirm: "تأكيد",
      save: "حفظ",
      edit: "تعديل",
      delete: "حذف"
    }
  }
};

// Language configurations
const languageConfig = {
  fr: { name: "Français", flag: "https://flagcdn.com/24x18/fr.png", code: "FR", dir: "ltr" },
  en: { name: "English", flag: "https://flagcdn.com/24x18/us.png", code: "EN", dir: "ltr" },
  es: { name: "Español", flag: "https://flagcdn.com/24x18/es.png", code: "ES", dir: "ltr" },
  de: { name: "Deutsch", flag: "https://flagcdn.com/24x18/de.png", code: "DE", dir: "ltr" },
  it: { name: "Italiano", flag: "https://flagcdn.com/24x18/it.png", code: "IT", dir: "ltr" },
  ar: { name: "العربية", flag: "https://flagcdn.com/24x18/ma.png", code: "AR", dir: "rtl" }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { translations, languageConfig };
}