import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Award,
  Code,
  BookOpen,
  FileText,
  Expand,
  ExternalLink,
  CheckCircle2,
  X,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ACHIEVEMENTS,
  VERIFIED_CERTIFICATES,
  TEXT_CERTIFICATES,
} from '../data/portfolioData';
import { GsapChapterReveal } from './MotionPrimitives';
import { LightboxState, PdfModalState } from './Modals';

interface AchievementsProps {
  onOpenLightbox: (item: LightboxState) => void;
  onOpenPdf: (item: PdfModalState) => void;
  requestedSpread?: 'awards' | 'hackathons' | 'certifications' | null;
}

type CategoryKey = 'all' | 'awards' | 'hackathons' | 'certifications';

interface ShowcaseItem {
  id: string;
  categoryKey: Exclude<CategoryKey, 'all'>;
  categoryLabel: 'Award' | 'Hackathon Participation' | 'Certification';
  title: string;
  organization: string;
  date?: string;
  duration?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  pdfUrl?: string;
  topics?: string[];
  note?: string;
  tags: string[];
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: ACHIEVEMENTS[0].id,
    categoryKey: 'awards',
    categoryLabel: 'Award',
    title: ACHIEVEMENTS[0].title,
    organization: ACHIEVEMENTS[0].institution,
    date: ACHIEVEMENTS[0].date,
    description: ACHIEVEMENTS[0].caption,
    image: ACHIEVEMENTS[0].image,
    imageAlt: ACHIEVEMENTS[0].alt,
    tags: ['Best Presenter', 'Agnito 2025'],
  },
  {
    id: ACHIEVEMENTS[1].id,
    categoryKey: 'awards',
    categoryLabel: 'Award',
    title: ACHIEVEMENTS[1].title,
    organization: ACHIEVEMENTS[1].institution,
    date: ACHIEVEMENTS[1].date,
    description: ACHIEVEMENTS[1].caption,
    image: ACHIEVEMENTS[1].image,
    imageAlt: ACHIEVEMENTS[1].alt,
    tags: ['International Conference', 'ICRIMR 2025'],
  },
  {
    id: ACHIEVEMENTS[3].id,
    categoryKey: 'hackathons',
    categoryLabel: 'Hackathon Participation',
    title: ACHIEVEMENTS[3].title,
    organization: ACHIEVEMENTS[3].institution,
    date: ACHIEVEMENTS[3].date,
    description: ACHIEVEMENTS[3].caption,
    image: ACHIEVEMENTS[3].image,
    imageAlt: ACHIEVEMENTS[3].alt,
    tags: ['24-Hour Hackathon', 'Participation'],
  },
  {
    id: ACHIEVEMENTS[2].id,
    categoryKey: 'hackathons',
    categoryLabel: 'Hackathon Participation',
    title: ACHIEVEMENTS[2].title,
    organization: ACHIEVEMENTS[2].institution,
    date: ACHIEVEMENTS[2].date,
    description: ACHIEVEMENTS[2].caption,
    image: ACHIEVEMENTS[2].image,
    imageAlt: ACHIEVEMENTS[2].alt,
    tags: ['8-Hour Hackathon', 'Participation'],
  },
  {
    id: VERIFIED_CERTIFICATES[0].id,
    categoryKey: 'certifications',
    categoryLabel: 'Certification',
    title: VERIFIED_CERTIFICATES[0].title,
    organization: VERIFIED_CERTIFICATES[0].provider,
    date: VERIFIED_CERTIFICATES[0].date,
    description: VERIFIED_CERTIFICATES[0].summary,
    pdfUrl: VERIFIED_CERTIFICATES[0].fileUrl,
    topics: VERIFIED_CERTIFICATES[0].topics,
    tags: ['Tata / Forage', 'GenAI Analytics'],
  },
  {
    id: VERIFIED_CERTIFICATES[1].id,
    categoryKey: 'certifications',
    categoryLabel: 'Certification',
    title: VERIFIED_CERTIFICATES[1].title,
    organization: VERIFIED_CERTIFICATES[1].provider,
    date: VERIFIED_CERTIFICATES[1].date,
    duration: VERIFIED_CERTIFICATES[1].duration,
    description: VERIFIED_CERTIFICATES[1].summary,
    image: VERIFIED_CERTIFICATES[1].fileUrl,
    imageAlt: `${VERIFIED_CERTIFICATES[1].title} certificate issued by Udemy`,
    tags: ['Udemy', '55 Hours'],
  },
  {
    id: VERIFIED_CERTIFICATES[2].id,
    categoryKey: 'certifications',
    categoryLabel: 'Certification',
    title: VERIFIED_CERTIFICATES[2].title,
    organization: VERIFIED_CERTIFICATES[2].provider,
    date: VERIFIED_CERTIFICATES[2].date,
    duration: VERIFIED_CERTIFICATES[2].duration,
    description: VERIFIED_CERTIFICATES[2].summary,
    image: VERIFIED_CERTIFICATES[2].fileUrl,
    imageAlt: `${VERIFIED_CERTIFICATES[2].title} certificate issued by Udemy`,
    tags: ['Udemy', '9 Hours SQL'],
  },
  {
    id: TEXT_CERTIFICATES[0].id,
    categoryKey: 'certifications',
    categoryLabel: 'Certification',
    title: TEXT_CERTIFICATES[0].title,
    organization: TEXT_CERTIFICATES[0].provider,
    description:
      'Foundational Artificial Intelligence certification listed on resume, covering core AI concepts and applied perspectives.',
    note: TEXT_CERTIFICATES[0].note,
    tags: ['AI Foundations', 'Resume Credential'],
  },
  {
    id: TEXT_CERTIFICATES[1].id,
    categoryKey: 'certifications',
    categoryLabel: 'Certification',
    title: TEXT_CERTIFICATES[1].title,
    organization: TEXT_CERTIFICATES[1].provider,
    description:
      'NPTEL coursework certification covering Internet of Things fundamentals, sensor networks, and connected systems.',
    note: TEXT_CERTIFICATES[1].note,
    tags: ['NPTEL', 'IoT'],
  },
];

const CATEGORIES: { key: CategoryKey; label: string; count: number }[] = [
  { key: 'all', label: 'All Highlights', count: SHOWCASE_ITEMS.length },
  { key: 'awards', label: 'Awards', count: 2 },
  { key: 'hackathons', label: 'Hackathon Participation', count: 2 },
  { key: 'certifications', label: 'Certifications', count: 5 },
];

export const Achievements: React.FC<AchievementsProps> = ({
  onOpenLightbox,
  onOpenPdf,
  requestedSpread,
}) => {
  const [category, setCategory] = useState<CategoryKey>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [detailOpen, setDetailOpen] = useState<boolean>(false);
  const prefersReduced = useReducedMotion();

  const dragStartX = useRef<number | null>(null);
  const dragging = useRef<boolean>(false);

  const items = useMemo(
    () =>
      category === 'all'
        ? SHOWCASE_ITEMS
        : SHOWCASE_ITEMS.filter((item) => item.categoryKey === category),
    [category],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [category]);

  useEffect(() => {
    if (requestedSpread === 'awards') setCategory('awards');
    else if (requestedSpread === 'hackathons') setCategory('hackathons');
    else if (requestedSpread === 'certifications') setCategory('certifications');
  }, [requestedSpread]);

  // Escape closes detail view
  useEffect(() => {
    if (!detailOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailOpen(false);
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  });

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const selectedItem = items[activeIndex] ?? items[0];

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setDetailOpen(true);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    dragging.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    if (Math.abs(e.clientX - dragStartX.current) > 12) {
      dragging.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (dx < -45) goNext();
    else if (dx > 45) goPrev();
    dragStartX.current = null;
    window.setTimeout(() => {
      dragging.current = false;
    }, 40);
  };

  const getCircularOffset = (idx: number) => {
    const n = items.length;
    let diff = idx - activeIndex;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    return diff;
  };

  const handleEnlarge = (item: ShowcaseItem) => {
    if (item.pdfUrl) {
      onOpenPdf({
        url: item.pdfUrl,
        title: item.title,
        subtitle: `${item.organization}${item.date ? ` · ${item.date}` : ''}`,
        downloadName: `${item.id}.pdf`,
      });
    } else if (item.image) {
      onOpenLightbox({
        src: item.image,
        alt: item.imageAlt ?? item.title,
        title: item.title,
        subtitle: `${item.organization}${item.date ? ` · ${item.date}` : ''}`,
        caption: item.description,
      });
    }
  };

  return (
    <section id="achievements" className="cinematic-section">
      <div id="certifications" style={{ position: 'relative', top: '-40px' }} />

      <div className="container">
        <div className="avatar-safe-wide">
          <GsapChapterReveal>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              04 // 3D Achievements &amp; Certifications Gallery
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: '1.25rem',
              }}
            >
              <div>
                <h2 className="section-heading">
                  Awards, Hackathons &amp; <em>Certifications</em>
                </h2>
                <p className="section-lead">
                  Drag, swipe, or navigate through the 3D coverflow showcase to inspect verified
                  awards, hackathon participations, and technical certifications.
                </p>
              </div>
            </div>
          </GsapChapterReveal>

          {/* Independently Navigable Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter achievements and certifications"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.55rem',
              marginTop: '2rem',
            }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(cat.key)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.48rem 1rem',
                    borderRadius: '9999px',
                    border: isActive
                      ? '1px solid var(--accent-lavender)'
                      : '1px solid var(--glass-border)',
                    background: isActive
                      ? 'linear-gradient(135deg, rgba(145,107,255,0.34), rgba(114,156,255,0.26))'
                      : 'var(--glass-bg)',
                    color: isActive ? '#FFFFFF' : 'var(--text-muted)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.22s ease',
                  }}
                >
                  <span>{cat.label}</span>
                  <span
                    style={{
                      opacity: 0.78,
                      fontSize: '0.68rem',
                    }}
                  >
                    0{cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ==================== 3D HORIZONTAL COVERFLOW STAGE ==================== */}
          <div
            tabIndex={0}
            role="region"
            aria-label="3D Achievements and Certifications Coverflow Carousel"
            onKeyDown={handleStageKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="coverflow-stage"
          >
            {/* Ambient Spotlight Behind Active Center Card */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '50%',
                top: '52%',
                transform: 'translate(-50%, -50%)',
                width: '420px',
                height: '320px',
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(145, 107, 255, 0.28) 0%, rgba(114, 156, 255, 0.14) 45%, transparent 72%)',
                filter: 'blur(34px)',
                pointerEvents: 'none',
              }}
            />

            <AnimatePresence mode="popLayout">
              {items.map((item, idx) => {
                const offset = getCircularOffset(idx);
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;
                const isVisible = absOffset <= 2;
                if (!isVisible) return null;

                const translateX = offset * 215;
                const translateZ = -absOffset * 110;
                const rotateY = offset * -16;
                const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : 0.72;
                const opacity = isCenter ? 1 : absOffset === 1 ? 0.78 : 0.42;
                const zIndex = 30 - absOffset * 5;
                const isHovered = hoveredIdx === idx;

                return (
                  <motion.article
                    key={item.id}
                    initial={
                      prefersReduced
                        ? undefined
                        : { opacity: 0, scale: 0.85 }
                    }
                    animate={{
                      x: translateX,
                      z: translateZ,
                      rotateY,
                      scale: isHovered && !isCenter ? scale * 1.03 : scale,
                      y: isHovered ? -6 : 0,
                      opacity,
                    }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.85 }}
                    transition={{
                      type: 'spring',
                      stiffness: 230,
                      damping: 26,
                      mass: 0.85,
                    }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => {
                      if (dragging.current) return;
                      if (isCenter) {
                        setDetailOpen(true);
                      } else {
                        setActiveIndex(idx);
                      }
                    }}
                    className={`coverflow-card ${isCenter ? 'coverflow-card-active' : ''}`}
                    style={{ zIndex }}
                  >
                    {/* Card Header Meta */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.7rem',
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.67rem',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color:
                            item.categoryLabel === 'Award'
                              ? 'var(--accent-lavender)'
                              : item.categoryLabel === 'Hackathon Participation'
                              ? 'var(--accent-blue)'
                              : 'var(--accent-lavender)',
                        }}
                      >
                        {item.categoryLabel === 'Award' ? (
                          <Award size={12} />
                        ) : item.categoryLabel === 'Hackathon Participation' ? (
                          <Code size={12} />
                        ) : (
                          <BookOpen size={12} />
                        )}
                        {item.categoryLabel}
                      </span>

                      {item.date && (
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.66rem',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {item.date}
                        </span>
                      )}
                    </div>

                    {/* Visual Preview */}
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '16 / 10',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        backgroundColor: '#080810',
                        border: '1px solid rgba(182, 154, 255, 0.2)',
                        marginBottom: '0.85rem',
                      }}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.imageAlt ?? item.title}
                          loading="lazy"
                          draggable={false}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center',
                          }}
                        />
                      ) : item.pdfUrl ? (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            background:
                              'linear-gradient(135deg, rgba(37,26,54,0.9), rgba(16,16,28,0.95))',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.45rem',
                            padding: '1rem',
                            textAlign: 'center',
                          }}
                        >
                          <FileText size={28} style={{ color: 'var(--accent-lavender)' }} />
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.72rem',
                              color: 'var(--text-primary)',
                            }}
                          >
                            Verified PDF Certificate
                          </span>
                        </div>
                      ) : (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            background:
                              'linear-gradient(135deg, rgba(21,23,42,0.9), rgba(8,8,16,0.95))',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.4rem',
                            padding: '1rem',
                            textAlign: 'center',
                          }}
                        >
                          <Sparkles size={24} style={{ color: 'var(--accent-blue)' }} />
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.7rem',
                              color: 'var(--text-muted)',
                            }}
                          >
                            Resume Credential
                          </span>
                        </div>
                      )}

                      {/* Reference-video style floating OPEN pill on hover */}
                      {isHovered && (
                        <span
                          style={{
                            position: 'absolute',
                            right: '0.65rem',
                            bottom: '0.65rem',
                            padding: '0.28rem 0.68rem',
                            borderRadius: '9999px',
                            background:
                              'linear-gradient(135deg, var(--accent-violet), var(--accent-blue))',
                            color: '#FFFFFF',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.66rem',
                            fontWeight: 600,
                            letterSpacing: '0.06em',
                            boxShadow: '0 6px 18px rgba(145, 107, 255, 0.55)',
                          }}
                        >
                          • {isCenter ? 'OPEN' : 'FOCUS'}
                        </span>
                      )}
                    </div>

                    {/* Title, Org & Description */}
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.38rem',
                        fontWeight: 600,
                        lineHeight: 1.15,
                        color: 'var(--text-primary)',
                        marginBottom: '0.28rem',
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--accent-blue)',
                        marginBottom: '0.55rem',
                        fontWeight: 500,
                      }}
                    >
                      {item.organization}
                    </p>
                    <p
                      style={{
                        fontSize: '0.83rem',
                        color: 'var(--text-muted)',
                        lineHeight: 1.5,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        marginBottom: '0.85rem',
                      }}
                    >
                      {item.description}
                    </p>

                    {/* Footer Tags & Action */}
                    <div
                      style={{
                        marginTop: 'auto',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        paddingTop: '0.65rem',
                        borderTop: '1px solid rgba(182, 154, 255, 0.14)',
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.64rem',
                              padding: '0.18rem 0.5rem',
                              borderRadius: '9999px',
                              backgroundColor: 'rgba(21, 23, 42, 0.85)',
                              border: '1px solid rgba(182, 154, 255, 0.24)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {isCenter && (
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.68rem',
                            color: 'var(--accent-lavender)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Inspect →
                        </span>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>

            {/* Left / Right Floating Navigation Arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous achievement or certificate"
              className="coverflow-arrow coverflow-arrow-left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next achievement or certificate"
              className="coverflow-arrow coverflow-arrow-right"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Pagination Dots & Quick Open Detail Button */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginTop: '1.1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Select ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    width: idx === activeIndex ? '26px' : '9px',
                    height: '9px',
                    borderRadius: '9999px',
                    border: 'none',
                    background:
                      idx === activeIndex
                        ? 'linear-gradient(90deg, var(--accent-violet), var(--accent-blue))'
                        : 'rgba(182, 154, 255, 0.28)',
                    cursor: 'pointer',
                    transition: 'all 0.22s ease',
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDetailOpen(true)}
              className="btn-editorial btn-outline-glow"
              style={{ padding: '0.52rem 1.05rem', fontSize: '0.82rem' }}
            >
              <Expand size={14} /> Open Expanded View
            </button>
          </div>
        </div>
      </div>

      {/* ==================== EXPANDED DETAIL SHOWCASE MODAL ==================== */}
      <AnimatePresence>
        {detailOpen && selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setDetailOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2150,
              backgroundColor: 'rgba(6, 6, 14, 0.9)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '940px',
                maxHeight: '92vh',
                borderRadius: '22px',
                backgroundColor: 'var(--bg-obsidian)',
                border: '1px solid rgba(182, 154, 255, 0.32)',
                boxShadow: '0 30px 80px rgba(0, 0, 0, 0.72)',
                overflowY: 'auto',
                position: 'relative',
              }}
            >
              {/* Top Visual Showcase Stage (inspired by reference video expanded view) */}
              <div
                style={{
                  position: 'relative',
                  background:
                    'radial-gradient(circle at 50% 40%, rgba(37,26,54,0.85), rgba(8,8,16,0.98))',
                  padding: '2rem 3.5rem',
                  borderBottom: '1px solid rgba(182, 154, 255, 0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: '320px',
                }}
              >
                <button
                  type="button"
                  onClick={() => setDetailOpen(false)}
                  aria-label="Close detail view"
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    width: '38px',
                    height: '38px',
                    borderRadius: '9999px',
                    border: '1px solid rgba(182, 154, 255, 0.3)',
                    backgroundColor: 'rgba(16, 16, 28, 0.85)',
                    color: 'var(--text-primary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X size={18} />
                </button>

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous item in detail view"
                  className="coverflow-arrow coverflow-arrow-left"
                >
                  <ChevronLeft size={19} />
                </button>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedItem.id}
                    initial={prefersReduced ? undefined : { opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, x: -18 }}
                    transition={{ duration: 0.22 }}
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      width: '100%',
                    }}
                  >
                    {selectedItem.image ? (
                      <img
                        src={selectedItem.image}
                        alt={selectedItem.imageAlt ?? selectedItem.title}
                        style={{
                          maxHeight: '42vh',
                          width: 'auto',
                          borderRadius: '10px',
                          boxShadow: '0 18px 45px rgba(0, 0, 0, 0.55)',
                          objectFit: 'contain',
                        }}
                      />
                    ) : selectedItem.pdfUrl ? (
                      <div
                        style={{
                          padding: '2.5rem',
                          borderRadius: '14px',
                          border: '1px solid rgba(182, 154, 255, 0.28)',
                          backgroundColor: 'rgba(16, 16, 28, 0.8)',
                          textAlign: 'center',
                        }}
                      >
                        <FileText
                          size={44}
                          style={{ color: 'var(--accent-lavender)', margin: '0 auto 0.75rem' }}
                        />
                        <div
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.65rem',
                            color: 'var(--text-primary)',
                          }}
                        >
                          Tata / Forage Official PDF Credential
                        </div>
                      </div>
                    ) : (
                      <div
                        style={{
                          padding: '2.5rem',
                          borderRadius: '14px',
                          border: '1px dashed rgba(182, 154, 255, 0.28)',
                          backgroundColor: 'rgba(16, 16, 28, 0.7)',
                          textAlign: 'center',
                        }}
                      >
                        <BookOpen
                          size={38}
                          style={{ color: 'var(--accent-blue)', margin: '0 auto 0.65rem' }}
                        />
                        <div
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.55rem',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {selectedItem.title}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next item in detail view"
                  className="coverflow-arrow coverflow-arrow-right"
                >
                  <ChevronRight size={19} />
                </button>
              </div>

              {/* Bottom Structured Details */}
              <div style={{ padding: '1.65rem 2rem 2rem' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.73rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-blue)',
                    marginBottom: '0.45rem',
                  }}
                >
                  {selectedItem.categoryLabel} · {selectedItem.organization}
                  {selectedItem.date ? ` · ${selectedItem.date}` : ''}
                  {selectedItem.duration ? ` · ${selectedItem.duration}` : ''}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    lineHeight: 1.12,
                    marginBottom: '0.8rem',
                  }}
                >
                  {selectedItem.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.68,
                    marginBottom: '1.1rem',
                  }}
                >
                  {selectedItem.description}
                </p>

                {selectedItem.topics && (
                  <ul
                    style={{
                      listStyle: 'none',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                      gap: '0.45rem 1rem',
                      marginBottom: '1.25rem',
                    }}
                  >
                    {selectedItem.topics.map((topic) => (
                      <li
                        key={topic}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.45rem',
                          fontSize: '0.84rem',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <CheckCircle2
                          size={14}
                          style={{
                            color: 'var(--accent-lavender)',
                            marginTop: '3px',
                            flexShrink: 0,
                          }}
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {selectedItem.note && (
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: 'var(--accent-lavender)',
                      marginBottom: '1.15rem',
                    }}
                  >
                    {selectedItem.note}
                  </p>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {(selectedItem.image || selectedItem.pdfUrl) && (
                    <button
                      type="button"
                      onClick={() => handleEnlarge(selectedItem)}
                      className="btn-editorial btn-violet-glow"
                      style={{ padding: '0.58rem 1.2rem', fontSize: '0.84rem' }}
                    >
                      <Expand size={15} />
                      {selectedItem.pdfUrl ? 'Open PDF Viewer' : 'Enlarge Original Image'}
                    </button>
                  )}
                  {selectedItem.pdfUrl && (
                    <a
                      href={selectedItem.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial btn-outline-glow"
                      style={{ padding: '0.58rem 1.1rem', fontSize: '0.84rem' }}
                    >
                      <ExternalLink size={15} /> Open in New Tab
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .coverflow-stage {
          position: relative;
          margin-top: 2rem;
          height: 465px;
          perspective: 1400px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          touch-action: pan-y;
          user-select: none;
          outline: none;
        }
        .coverflow-card {
          position: absolute;
          width: min(370px, 84vw);
          min-height: 395px;
          border-radius: 18px;
          padding: 1.25rem;
          background: linear-gradient(160deg, rgba(21, 23, 42, 0.92) 0%, rgba(12, 12, 22, 0.96) 100%);
          border: 1px solid rgba(182, 154, 255, 0.22);
          backdrop-filter: blur(16px);
          box-shadow: 0 24px 55px rgba(4, 4, 12, 0.65);
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transform-style: preserve-3d;
        }
        .coverflow-card-active {
          border-color: rgba(182, 154, 255, 0.56);
          box-shadow:
            0 28px 65px rgba(4, 4, 12, 0.8),
            0 0 38px rgba(145, 107, 255, 0.25);
        }
        .coverflow-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 45;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(182, 154, 255, 0.34);
          background-color: rgba(16, 16, 28, 0.85);
          backdrop-filter: blur(10px);
          color: var(--text-primary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
        }
        .coverflow-arrow:hover {
          border-color: var(--accent-lavender);
          background-color: rgba(145, 107, 255, 0.28);
        }
        .coverflow-arrow-left { left: 0.75rem; }
        .coverflow-arrow-right { right: 0.75rem; }
      `}</style>
    </section>
  );
};
