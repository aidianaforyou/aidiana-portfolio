import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

const projects = [
  {
    id: 1,
    title: 'Ethereal Portraits',
    category: 'Personal Branding',
    aspectRatio: '3/4',
    year: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    id: 2,
    title: 'Corporate Elegance',
    category: 'Business Campaign',
    aspectRatio: '16/9',
    year: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1601673125183-a1221a59ff4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    id: 3,
    title: 'Editorial Series',
    category: 'Magazine Feature',
    aspectRatio: '1/1',
    year: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1550387055-f03115f831b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    id: 4,
    title: 'Minimalist Commerce',
    category: 'E-commerce',
    aspectRatio: '3/4',
    year: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1758922584983-82ffd5720c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    id: 5,
    title: 'Architectural Presence',
    category: 'Brand Identity',
    aspectRatio: '16/9',
    year: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1763551229559-a16b9376c60c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    id: 6,
    title: 'Tactile Narratives',
    category: 'Art Direction',
    aspectRatio: '1/1',
    year: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1772443326328-e13f44bec2b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
];

export function Home() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 pb-24 px-8 lg:px-32">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <div className="mb-16 max-w-2xl">
          <h2 className="text-6xl lg:text-8xl mb-6 leading-none" style={{ whiteSpace: 'pre-line' }}>
            {t('home.hero.title')}
          </h2>
          <p className="text-base lg:text-lg opacity-60" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '65ch' }}>
            {t('home.hero.description')}
          </p>
        </div>

        <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 768: 2, 1200: 3 }}>
          <Masonry gutter="2rem">
            {projects.map((project, index) => (
              <Link
                key={project.id}
                to={`/work/${project.id}`}
                className="group block no-underline"
                data-cursor-view
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="relative overflow-hidden bg-gray-200 mb-4">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      style={{ aspectRatio: project.aspectRatio }}
                      className="w-full"
                    >
                      <ImageWithFallback
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        style={{
                          filter: 'contrast(1.05) saturate(0.9)',
                          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                        }}
                      />
                    </motion.div>
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: 'url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4wMyIvPjwvc3ZnPg==)',
                        opacity: 0.4,
                      }}
                    />
                  </div>

                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl mb-1">{t(`project.${project.id}.title`)}</h3>
                      <p className="text-xs opacity-50" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                        {t(`project.${project.id}.category`)}
                      </p>
                    </div>
                    <span className="text-xs opacity-40" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                      {project.year}
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </Masonry>
        </ResponsiveMasonry>
      </motion.div>
    </div>
  );
}
