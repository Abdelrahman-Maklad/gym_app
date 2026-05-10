import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { I18nManager } from 'react-native';

type Language = 'en' | 'ar';

type LanguageContextValue = {
  language: Language;
  isRTL: boolean;
  toggleLanguage: () => void;
  setLanguage: (language: Language) => void;
  t: (en: string, ar: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>('en');
  const isRTL = language === 'ar';

  useEffect(() => {
    I18nManager.allowRTL(true);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      isRTL,
      setLanguage,
      toggleLanguage: () => setLanguage((current) => (current === 'en' ? 'ar' : 'en')),
      t: (en, ar) => (language === 'ar' ? ar : en),
    }),
    [language, isRTL],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return context;
}
