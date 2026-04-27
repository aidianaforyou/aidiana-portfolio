import { Link } from 'react-router';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <h1 className="text-9xl lg:text-[12rem] mb-8 leading-none opacity-20">404</h1>
        <h2 className="text-4xl lg:text-6xl mb-8">{t('notfound.title')}</h2>
        <p className="text-lg opacity-60 mb-12" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '50ch', margin: '0 auto 3rem' }}>
          {t('notfound.description')}
        </p>
        <Link
          to="/"
          className="inline-block px-8 py-4 border border-foreground hover:bg-foreground hover:text-background transition-all duration-500 no-underline"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {t('notfound.home')}
        </Link>
      </motion.div>
    </div>
  );
}
