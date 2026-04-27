import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-2 items-center">
      <button
        onClick={() => setLanguage('ru')}
        className="relative text-xs tracking-wide uppercase transition-opacity duration-500"
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          opacity: language === 'ru' ? 1 : 0.4,
        }}
      >
        RU
        {language === 'ru' && (
          <motion.div
            layoutId="language-indicator"
            className="absolute -bottom-1 left-0 right-0 h-px bg-foreground"
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        )}
      </button>
      <span className="text-xs opacity-20">/</span>
      <button
        onClick={() => setLanguage('en')}
        className="relative text-xs tracking-wide uppercase transition-opacity duration-500"
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          opacity: language === 'en' ? 1 : 0.4,
        }}
      >
        EN
        {language === 'en' && (
          <motion.div
            layoutId="language-indicator"
            className="absolute -bottom-1 left-0 right-0 h-px bg-foreground"
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        )}
      </button>
    </div>
  );
}
