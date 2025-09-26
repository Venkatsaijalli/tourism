import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Dynamic import function for language resources
const loadLanguageResource = async (lang: string) => {
  try {
    const resource = await import(`@/locales/${lang}.json`)
    return resource.default || resource
  } catch (error) {
    console.warn(`Failed to load language resource for ${lang}:`, error)
    return {}
  }
}

// Initialize with basic English resources
const resources = {
  en: { 
    translation: {
      "common": {
        "loading": "Loading...",
        "error": "Error",
        "success": "Success",
        "cancel": "Cancel",
        "save": "Save",
        "delete": "Delete",
        "edit": "Edit",
        "add": "Add",
        "search": "Search",
        "filter": "Filter",
        "close": "Close",
        "back": "Back",
        "next": "Next",
        "previous": "Previous",
        "home": "Home",
        "dashboard": "Dashboard",
        "profile": "Profile",
        "settings": "Settings",
        "logout": "Logout",
        "login": "Login",
        "register": "Register"
      }
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    
    interpolation: {
      escapeValue: false // react already does escaping
    },

    // Simplified configuration to avoid loading issues
    react: {
      useSuspense: false
    }
  })

// Load additional language resources dynamically
const loadAdditionalLanguages = async () => {
  const languages = ['hi', 'bn', 'ta', 'te', 'mr', 'gu', 'kn', 'ml', 'pa', 'or']
  
  for (const lang of languages) {
    try {
      const resource = await loadLanguageResource(lang)
      if (resource && Object.keys(resource).length > 0) {
        i18n.addResourceBundle(lang, 'translation', resource, true, true)
      }
    } catch (error) {
      console.warn(`Failed to load ${lang} language pack:`, error)
    }
  }
}

// Load additional languages after initialization
if (typeof window !== 'undefined') {
  loadAdditionalLanguages()
}

export default i18n

// Language configuration
export const languages = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳' }
]

// Helper function to change language
export const changeLanguage = (languageCode: string) => {
  i18n.changeLanguage(languageCode)
  localStorage.setItem('i18nextLng', languageCode)
}

// Helper function to get current language
export const getCurrentLanguage = () => {
  return i18n.language || 'en'
}
