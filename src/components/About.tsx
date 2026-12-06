import React from 'react';
import { PROFILE } from '../data/portfolioData';
import { GsapChapterReveal, ParallaxShift, Reveal } from './MotionPrimitives';

export const About: React.FC = () => {
  return (
    <section id="about" className="cinematic-section" style={{ overflow: 'hidden' }}>
      <div className="container">
        <div className="avatar-safe-wide" style={{ position: 'relative' }}>
          {/* Subtle floating editorial geometry */}
          <ParallaxShift distance={18}>
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              style={{
                position: 'absolute',
                right: '2rem',
                top: '-1rem',
                width: '180px',
                height: '180px',
                opacity: 0.22,
                pointerEvents: 'none',
              }}
            >
              <circle
                cx="110"
                cy="110"
                r="92"
                fill="none"
                stroke="#916BFF"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle cx="110" cy="110" r="56" fill="none" stroke="#729CFF" strokeWidth="0.9" />
              <circle cx="110" cy="110" r="5" fill="#B69AFF" />
            </svg>
          </ParallaxShift>

          <GsapChapterReveal>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              01 // Editorial Story
            </div>
            <h2 className="section-heading" style={{ maxWidth: '18ch' }}>
              Engineering with <em>clarity</em> and purposeful intelligence.
            </h2>
          </GsapChapterReveal>

          {/* Editorial Split — No Boxy Profile Card */}
          <div className="about-story-grid" style={{ marginTop: '2.5rem' }}>
            <Reveal delay={0.08}>
              <blockquote
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.55rem, 2.5vw, 2.1rem)',
                  lineHeight: 1.32,
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  borderLeft: '2px solid var(--accent-violet)',
                  paddingLeft: '1.5rem',
                }}
              >
                &ldquo;{PROFILE.intro}&rdquo;
              </blockquote>
            </Reveal>

            <Reveal delay={0.14}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.65rem' }}>
                <p style={{ fontSize: '0.98rem', color: 'var(--text-muted)', lineHeight: 1.78 }}>
                  My engineering focus bridges full-stack web architecture with applied AI—building
                  permission-aware Retrieval-Augmented Generation systems, sentence-embedding
                  semantic search engines, real-time collaborative tools, and data-driven workflows.
                </p>

                {/* Minimalist Editorial Milestone Strips */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                    gap: '1.25rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid rgba(182, 154, 255, 0.2)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.14em',
                        color: 'var(--accent-lavender)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Degree
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.35rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        marginTop: '0.2rem',
                      }}
                    >
                      B.Tech Information Technology
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      Saveetha School of Engineering
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.14em',
                        color: 'var(--accent-blue)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Academic Standing
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.75rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        marginTop: '0.1rem',
                      }}
                    >
                      9.06 / 10
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      CGPA · 2024–2028
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.14em',
                        color: 'var(--accent-lavender)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Languages
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        marginTop: '0.2rem',
                      }}
                    >
                      English &amp; Tamil
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      Fluent · Native
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <style>{`
        .about-story-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.25rem;
          align-items: start;
        }
        @media (min-width: 900px) {
          .about-story-grid {
            grid-template-columns: 1.05fr 0.95fr;
            gap: 3rem;
          }
        }
      `}</style>
    </section>
  );
};
