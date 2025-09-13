'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations, Translations } from '@/lib/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translations;
  isLoaded: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved language preference on mount
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('language') as Language;
      if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ko')) {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      // localStorage might not be available
      console.warn('Could not access localStorage:', error);
    }
    setIsLoaded(true);
  }, []);

  // Save language preference when changed
  const handleSetLanguage = (newLanguage: Language) => {
    setLanguage(newLanguage);
    if (isLoaded) {
      try {
        localStorage.setItem('language', newLanguage);
      } catch (error) {
        console.warn('Could not save to localStorage:', error);
      }
    }
  };

  const value = {
    language,
    setLanguage: handleSetLanguage,
    t: translations[language],
    isLoaded,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    // Return default fallback during SSR
    return {
      language: 'en' as Language,
      setLanguage: () => {},
      t: translations.en,
      isLoaded: false,
    };
  }
  return context;
}