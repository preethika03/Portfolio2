import React, { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: '0.85rem',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(calc(100% - 1.5rem), 1240px)',
          zIndex: 1000,
          borderRadius: '9999px',
          backgroundColor: scrolled
            ? 'rgba(10, 10, 20, 0.84)'
            : 'rgba(16, 16, 28, 0.62)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: scrolled
            ? '1px solid rgba(182, 154, 255, 0.28)'
            : '1px solid rgba(182, 154, 255, 0.16)',
          boxShadow: scrolled
            ? '0 16px 40px rgba(4, 4, 12, 0.55)'
            : '0 8px 24px rgba(4, 4, 12, 0.35)',
          transition: 'all 0.28s ease',
        }}
      >
        <div
          style={{
            height: '62px',
            paddingInline: '1.15rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          {/* Monogram & Wordmark */}
          <a
            href="#home"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              textDecoration: 'none',
              color: 'var(--text-primary)',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background:
                  'linear-gradient(135deg, var(--accent-violet), var(--accent-blue))',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-serif)',
                fontSize: '1rem',
                fontWeight: 700,
                boxShadow: '0 0 18px rgba(145, 107, 255, 0.45)',
              }}
            >
              {PROFILE.monogram}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.2rem',
                fontWeight: 600,
                letterSpacing: '0.02em',
              }}
            >
              Preethika M
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="desktop-nav">
            <ul
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.18rem',
                listStyle: 'none',
              }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'page' : undefined}
                      style={{
                        position: 'relative',
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '0.42rem 0.72rem',
                        borderRadius: '9999px',
                        textDecoration: 'none',
                        fontSize: '0.82rem',
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? '#FFFFFF' : 'var(--text-muted)',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: '9999px',
                            background:
                              'linear-gradient(135deg, rgba(145,107,255,0.38), rgba(114,156,255,0.28))',
                            border: '1px solid rgba(182, 154, 255, 0.45)',
                            zIndex: -1,
                          }}
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Resume Action + Mobile Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="btn-editorial btn-outline-glow desktop-resume-btn"
              style={{ padding: '0.46rem 1rem', fontSize: '0.8rem' }}
            >
              <Download size={14} /> Resume
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '9999px',
                border: '1px solid var(--glass-border)',
                backgroundColor: 'rgba(21, 23, 42, 0.85)',
                color: 'var(--text-primary)',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            style={{
              position: 'fixed',
              top: '5.5rem',
              left: '0.75rem',
              right: '0.75rem',
              bottom: '0.75rem',
              zIndex: 999,
              borderRadius: '20px',
              backgroundColor: 'rgba(10, 10, 20, 0.96)',
              backdropFilter: 'blur(20px)',
              padding: '1.35rem',
              overflowY: 'auto',
              border: '1px solid var(--glass-border)',
            }}
          >
            <nav aria-label="Mobile navigation">
              <ul
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                }}
              >
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMobileOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.9rem 1rem',
                          borderRadius: '12px',
                          textDecoration: 'none',
                          background: isActive
                            ? 'linear-gradient(135deg, rgba(145,107,255,0.28), rgba(114,156,255,0.2))'
                            : 'rgba(21, 23, 42, 0.55)',
                          color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                          border: isActive
                            ? '1px solid rgba(182, 154, 255, 0.45)'
                            : '1px solid var(--glass-border)',
                          fontWeight: 600,
                          fontSize: '1rem',
                        }}
                      >
                        <span>{item.label}</span>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.75rem',
                            color: 'var(--accent-lavender)',
                          }}
                        >
                          0{index + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div style={{ marginTop: '1.35rem' }}>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="btn-editorial btn-violet-glow"
                style={{ width: '100%' }}
              >
                <Download size={16} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .desktop-nav { display: none; }
        .desktop-resume-btn { display: none !important; }
        .mobile-menu-toggle { display: inline-flex; }
        @media (min-width: 1024px) {
          .desktop-nav { display: block; }
          .desktop-resume-btn { display: inline-flex !important; }
          .mobile-menu-toggle { display: none !important; }
        }
      `}</style>
    </>
  );
};
