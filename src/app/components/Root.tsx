import { Outlet, Link, useLocation } from 'react-router';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

export function Root() {
  const location = useLocation();
  const { t } = useLanguage();

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm">
        <div className="px-8 lg:px-32 py-8 flex justify-between items-center">
          <Link to="/" className="no-underline">
            <h1 className="text-4xl lg:text-5xl tracking-tight">{t('site.title')}</h1>
          </Link>

          <div className="flex items-center gap-8 lg:gap-12">
            <nav className="flex gap-8 lg:gap-12">
              <Link
                to="/work"
                className="text-sm tracking-wide uppercase no-underline hover:opacity-60 transition-opacity duration-500"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
              >
                {t('nav.work')}
              </Link>
              <Link
                to="/studio"
                className="text-sm tracking-wide uppercase no-underline hover:opacity-60 transition-opacity duration-500"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
              >
                {t('nav.studio')}
              </Link>
              <Link
                to="/contact"
                className="text-sm tracking-wide uppercase no-underline hover:opacity-60 transition-opacity duration-500"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
              >
                {t('nav.contact')}
              </Link>
            </nav>

            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Page content with transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
