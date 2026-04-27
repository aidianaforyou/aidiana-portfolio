import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function Studio() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 pb-24 px-8 lg:px-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-7xl lg:text-9xl mb-16 leading-none">{t('studio.title')}</h1>

          {/* Philosophy */}
          <section className="mb-24">
            <h2 className="text-5xl mb-8">{t('studio.philosophy.title')}</h2>
            <div className="space-y-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              <p className="text-lg leading-relaxed opacity-80" style={{ maxWidth: '65ch' }}>
                {t('studio.philosophy.p1')}
              </p>
              <p className="text-lg leading-relaxed opacity-80" style={{ maxWidth: '65ch' }}>
                {t('studio.philosophy.p2')}
              </p>
            </div>
          </section>

          {/* Services */}
          <section className="mb-24">
            <h2 className="text-5xl mb-8">{t('studio.services.title')}</h2>
            <div className="space-y-12">
              <div className="border-t border-foreground/10 pt-6">
                <h3 className="text-3xl mb-4">{t('studio.services.1.title')}</h3>
                <p className="text-base leading-relaxed opacity-70" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '65ch' }}>
                  {t('studio.services.1.description')}
                </p>
              </div>

              <div className="border-t border-foreground/10 pt-6">
                <h3 className="text-3xl mb-4">{t('studio.services.2.title')}</h3>
                <p className="text-base leading-relaxed opacity-70" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '65ch' }}>
                  {t('studio.services.2.description')}
                </p>
              </div>

              <div className="border-t border-foreground/10 pt-6">
                <h3 className="text-3xl mb-4">{t('studio.services.3.title')}</h3>
                <p className="text-base leading-relaxed opacity-70" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '65ch' }}>
                  {t('studio.services.3.description')}
                </p>
              </div>
            </div>
          </section>

          {/* The Process */}
          <section className="mb-24">
            <h2 className="text-5xl mb-8">{t('studio.process.title')}</h2>
            <div className="space-y-8" style={{ fontFamily: 'Inter, sans-serif' }}>
              <div>
                <h4 className="text-xl mb-3 opacity-90">{t('studio.process.1.title')}</h4>
                <p className="text-base leading-relaxed opacity-70" style={{ maxWidth: '65ch' }}>
                  {t('studio.process.1.description')}
                </p>
              </div>

              <div>
                <h4 className="text-xl mb-3 opacity-90">{t('studio.process.2.title')}</h4>
                <p className="text-base leading-relaxed opacity-70" style={{ maxWidth: '65ch' }}>
                  {t('studio.process.2.description')}
                </p>
              </div>

              <div>
                <h4 className="text-xl mb-3 opacity-90">{t('studio.process.3.title')}</h4>
                <p className="text-base leading-relaxed opacity-70" style={{ maxWidth: '65ch' }}>
                  {t('studio.process.3.description')}
                </p>
              </div>

              <div>
                <h4 className="text-xl mb-3 opacity-90">{t('studio.process.4.title')}</h4>
                <p className="text-base leading-relaxed opacity-70" style={{ maxWidth: '65ch' }}>
                  {t('studio.process.4.description')}
                </p>
              </div>
            </div>
          </section>

          {/* Clients */}
          <section>
            <h2 className="text-5xl mb-8">{t('studio.clients.title')}</h2>
            <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-sm opacity-50" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              <p>{t('studio.clients.1')}</p>
              <p>{t('studio.clients.2')}</p>
              <p>{t('studio.clients.3')}</p>
              <p>{t('studio.clients.4')}</p>
              <p>{t('studio.clients.5')}</p>
              <p>{t('studio.clients.6')}</p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
