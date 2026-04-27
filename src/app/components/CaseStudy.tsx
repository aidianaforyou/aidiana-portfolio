import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

const caseStudies: Record<string, any> = {
  '1': {
    title: 'Ethereal Portraits',
    category: 'Personal Branding',
    year: '2026',
    client: 'Private Client',
    description: 'A meditation on presence and identity through computational photography. This project explores the intersection of human essence and algorithmic interpretation.',
    heroImage: 'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=90&w=1600',
    detailImages: [
      'https://images.unsplash.com/photo-1776262145093-ab3f69760686?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
      'https://images.unsplash.com/photo-1776262144945-5093e4409323?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
    ],
    process: [
      'Initial concept development through analog sketching',
      'AI model training on curated aesthetic references',
      'Iterative refinement of lighting and composition',
      'Final color grading and textural post-production',
    ],
  },
  '2': {
    title: 'Corporate Elegance',
    category: 'Business Campaign',
    year: '2026',
    client: 'Fortune 500',
    description: 'Redefining executive portraiture for a new era of leadership. Clean, confident, and devoid of traditional corporate clichés.',
    heroImage: 'https://images.unsplash.com/photo-1601673125183-a1221a59ff4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=90&w=1600',
    detailImages: [
      'https://images.unsplash.com/photo-1762843353007-e198859f36b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
      'https://images.unsplash.com/photo-1776262145095-39d46d047537?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
    ],
    process: [
      'Brand audit and visual language development',
      'Environmental scanning and location scouting',
      'Custom AI model calibration for brand consistency',
      'Multi-format asset delivery and style guide creation',
    ],
  },
  '3': {
    title: 'Editorial Series',
    category: 'Magazine Feature',
    year: '2025',
    client: 'Vogue Business',
    description: 'A visual essay examining contemporary luxury through the lens of computational artistry.',
    heroImage: 'https://images.unsplash.com/photo-1550387055-f03115f831b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=90&w=1600',
    detailImages: [
      'https://images.unsplash.com/photo-1758922584983-82ffd5720c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
      'https://images.unsplash.com/photo-1763551229559-a16b9376c60c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
    ],
    process: [
      'Editorial concept alignment with creative director',
      'Reference curation and mood board development',
      'AI-assisted composition and lighting tests',
      'Final retouching and editorial delivery',
    ],
  },
  '4': {
    title: 'Minimalist Commerce',
    category: 'E-commerce',
    year: '2025',
    client: 'Luxury Retail',
    description: 'Product photography stripped to its essence, allowing form and materiality to speak.',
    heroImage: 'https://images.unsplash.com/photo-1758922584983-82ffd5720c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=90&w=1600',
    detailImages: [
      'https://images.unsplash.com/photo-1772443326328-e13f44bec2b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
      'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
    ],
    process: [
      'Product analysis and material study',
      'Lighting setup optimization',
      'AI-enhanced detail preservation',
      'Multi-angle asset generation',
    ],
  },
  '5': {
    title: 'Architectural Presence',
    category: 'Brand Identity',
    year: '2026',
    client: 'Design Firm',
    description: 'Environmental portraiture that positions individuals within carefully composed architectural spaces.',
    heroImage: 'https://images.unsplash.com/photo-1763551229559-a16b9376c60c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=90&w=1600',
    detailImages: [
      'https://images.unsplash.com/photo-1601673125183-a1221a59ff4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
      'https://images.unsplash.com/photo-1550387055-f03115f831b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
    ],
    process: [
      'Space evaluation and natural light mapping',
      'Compositional studies and perspective tests',
      'AI integration for environmental enhancement',
      'Final architectural retouching',
    ],
  },
  '6': {
    title: 'Tactile Narratives',
    category: 'Art Direction',
    year: '2025',
    client: 'Private Collection',
    description: 'Exploring texture, materiality, and the sensory experience of photography through AI.',
    heroImage: 'https://images.unsplash.com/photo-1772443326328-e13f44bec2b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=90&w=1600',
    detailImages: [
      'https://images.unsplash.com/photo-1763906472796-e983e71a5afc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
      'https://images.unsplash.com/photo-1776262145093-ab3f69760686?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=800',
    ],
    process: [
      'Conceptual development and material sourcing',
      'Tactile experimentation and surface studies',
      'AI texture enhancement and grain overlay',
      'Print production and archival finishing',
    ],
  },
};

export function CaseStudy() {
  const { id } = useParams();
  const { t } = useLanguage();
  const study = caseStudies[id || '1'] || caseStudies['1'];

  return (
    <div className="pt-32 pb-24 px-8 lg:px-32">
      <Link
        to="/"
        className="inline-flex items-center gap-2 mb-12 text-sm uppercase tracking-wide opacity-60 hover:opacity-100 transition-opacity duration-500 no-underline"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        <ArrowLeft size={14} />
        {t('case.back')}
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Hero */}
        <div className="mb-20">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-7xl lg:text-9xl mb-4 leading-none">{t(`project.${id}.title`)}</h1>
              <p className="text-lg opacity-60" style={{ fontFamily: 'Inter, sans-serif' }}>
                {t(`project.${id}.category`)} — {t(`case.${id}.client`)}
              </p>
            </div>
            <span className="text-sm opacity-40" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              {study.year}
            </span>
          </div>

          <div className="max-w-3xl">
            <p className="text-xl lg:text-2xl leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '65ch' }}>
              {t(`case.${id}.description`)}
            </p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <ImageWithFallback
              src={study.heroImage}
              alt={study.title}
              className="w-full object-cover"
              style={{
                aspectRatio: '16/9',
                filter: 'contrast(1.05) saturate(0.9)',
                boxShadow: '0 8px 48px rgba(0,0,0,0.12)',
                transform: 'rotate(-0.5deg)',
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4wMyIvPjwvc3ZnPg==)',
                opacity: 0.5,
              }}
            />
          </motion.div>
        </div>

        {/* Process Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-24">
          <div className="lg:col-span-4">
            <h3 className="text-4xl mb-6">{t('case.process')}</h3>
          </div>
          <div className="lg:col-span-8">
            <div className="space-y-6">
              {study.process.map((_: string, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                  className="border-l-2 border-foreground/20 pl-6"
                >
                  <p className="text-lg" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '65ch' }}>
                    {t(`case.${id}.process.${index + 1}`)}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          {study.detailImages.map((imageUrl: string, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.8 }}
            >
              <ImageWithFallback
                src={imageUrl}
                alt={`${study.title} detail ${index + 1}`}
                className="w-full object-cover"
                style={{
                  aspectRatio: index === 0 ? '3/4' : '1/1',
                  filter: 'contrast(1.05) saturate(0.9)',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Texture Detail */}
        <div className="text-center py-16">
          <p className="text-sm opacity-40 tracking-widest uppercase" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            {t('case.materials')}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
