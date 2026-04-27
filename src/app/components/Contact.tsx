import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function Contact() {
  const { t } = useLanguage();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-8 lg:px-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-4xl"
      >
        <h1 className="text-8xl lg:text-[12rem] mb-12 leading-none">{t('contact.title')}</h1>

        <div className="mb-16 space-y-6">
          <a
            href="mailto:aidianaforyou@protonmail.com"
            className="block text-3xl lg:text-5xl hover:opacity-60 transition-opacity duration-700 no-underline"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            aidianaforyou@protonmail.com
          </a>
          <a
            href="tel:+79128567189"
            className="block text-2xl lg:text-3xl hover:opacity-60 transition-opacity duration-700 no-underline opacity-80"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            +7 (912) 856-71-89
          </a>
          <div className="flex gap-6 justify-center pt-4">
            <a
              href="https://t.me/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-500 flex items-center justify-center no-underline"
            >
              <span className="text-xl">TG</span>
            </a>
            <a
              href="https://wa.me/79128567189"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-500 flex items-center justify-center no-underline"
            >
              <span className="text-xl">WA</span>
            </a>
            <a
              href="https://instagram.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-500 flex items-center justify-center no-underline"
            >
              <span className="text-xl">IG</span>
            </a>
          </div>
        </div>

        <div className="space-y-2 text-sm opacity-40" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          <p>{t('contact.location')}</p>
          <p>{t('contact.appointment')}</p>
        </div>

        <div className="mt-24 pt-12 border-t border-foreground/10 space-y-3">
          <p className="text-xs opacity-50" style={{ fontFamily: 'Inter, sans-serif' }}>
            ИП Перевозчикова Диана Алексеевна
          </p>
          <p className="text-xs opacity-40" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            ИНН 183115682060
          </p>
          <p className="text-xs opacity-30 pt-2" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t('contact.copyright')}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
