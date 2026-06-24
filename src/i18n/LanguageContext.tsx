'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from './translations';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: typeof translations.en;
    dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const VALID_LANGS: Language[] = ['en', 'ar', 'fr'];

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Always start with 'fr' on the server (SSR) to avoid hydration mismatch.
    // The real preference is synced from localStorage in useEffect after mount.
    const [language, setLanguageState] = useState<Language>('fr');

    // Step 1: On mount (client-only), read the saved language preference
    useEffect(() => {
        const saved = localStorage.getItem('preferred-language') as Language;
        if (VALID_LANGS.includes(saved)) {
            setLanguageState(saved);
        }
    }, []);

    // Step 2: Update <html> dir + lang attributes whenever language changes
    useEffect(() => {
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = language;
    }, [language]);

    // Persist the user's choice on every explicit language switch
    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('preferred-language', lang);
    };

    const value = {
        language,
        setLanguage,
        t: translations[language],
        dir: (language === 'ar' ? 'rtl' : 'ltr') as 'ltr' | 'rtl',
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
