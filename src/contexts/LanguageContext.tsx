import React, { createContext, useState, useContext } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    'app.title': 'AsrarHub',
    'home.welcome': 'Bienvenue sur AsrarHub',
    'home.instruction': 'Veuillez m\'indiquer « USER » ou « ADMIN » dans le chat. Conformément à vos instructions, je construirai chaque partie de manière séparée et unique pour garantir une séparation parfaite du code (et un fonctionnement optimal sur Capacitor).',
    'category.all': 'Tout',
    'category.wird': 'Wirds',
    'category.secret': 'Secrets',
    'category.recette': 'Recettes',
    'search.placeholder': 'Rechercher un verset, secret...',
    'post.readMore': 'Lire la suite',
    'post.back': 'Retour',
    'post.verse': 'Verset',
    'post.noResults': 'Aucun résultat trouvé.',
  },
  en: {
    'app.title': 'AsrarHub',
    'home.welcome': 'Welcome to AsrarHub',
    'home.instruction': 'Please reply with "USER" or "ADMIN" in the chat. As requested, I will build each part independently to maintain a strict separation of concerns (and optimized for Capacitor).',
    'category.all': 'All',
    'category.wird': 'Wirds',
    'category.secret': 'Secrets',
    'category.recette': 'Recipes',
    'search.placeholder': 'Search a verse, secret...',
    'post.readMore': 'Read more',
    'post.back': 'Back',
    'post.verse': 'Verse',
    'post.noResults': 'No results found.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['fr']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
