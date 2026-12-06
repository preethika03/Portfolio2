import React from 'react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { GsapChapterReveal, Reveal } from './MotionPrimitives';

export const Education: React.FC = () => {
  return (
    <section id="education" className="cinematic-section">
      <div className="container">
        <div className="avatar-safe-wide">
          <GsapChapterReveal>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              05 // Academic Timeline
            </div>
            <h2 className="section-heading">
              Education <em>Milestones</em>
            </h2>
            <p className="section-lead">
              A focused academic progression in Information Technology and analytical foundations.
            </p>
          </GsapChapterReveal>

          {/* Open Cinematic Timeline — No Boxy Cards */}
          <div
            style={{
              marginTop: '3rem',
              position: 'relative',
              paddingLeft: 'clamp(1.75rem, 4vw, 3rem)',
              borderLeft: '2px solid rgba(145, 107, 255, 0.42)',
              display: 'flex',
              flexDirection: 'column',
              gap: '3.25rem',
            }}
          >
            {EDUCATION_TIMELINE.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.1}>
                <div style={{ position: 'relative' }}>
                  {/* Glowing Milestone Node */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 'calc(-1 * clamp(1.75rem, 4vw, 3rem) - 9px)',
                      top: '0.45rem',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background:
                        'linear-gradient(135deg, var(--accent-violet), var(--accent-blue))',
                      boxShadow:
                        '0 0 0 6px rgba(145, 107, 255, 0.16), 0 0 22px rgba(145, 107, 255, 0.75)',
                    }}
                  />

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '0.85rem',
                      marginBottom: '0.55rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        letterSpacing: '0.12em',
                        color: 'var(--accent-blue)',
                      }}
                    >
                      {item.duration}
                    </span>
                    <span
                      style={{
                        padding: '0.24rem 0.72rem',
                        borderRadius: '9999px',
                        background:
                          'linear-gradient(135deg, rgba(145,107,255,0.28), rgba(114,156,255,0.22))',
                        border: '1px solid rgba(182, 154, 255, 0.38)',
                        color: '#FFFFFF',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.76rem',
                        fontWeight: 500,
                      }}
                    >
                      {item.score}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
                      fontWeight: 600,
                      lineHeight: 1.12,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {item.degree}
                  </h3>

                  <div
                    style={{
                      fontSize: '1.02rem',
                      fontWeight: 600,
                      color: 'var(--accent-lavender)',
                      marginTop: '0.28rem',
                      marginBottom: '0.7rem',
                    }}
                  >
                    {item.institution}
                  </div>

                  <p
                    style={{
                      fontSize: '0.96rem',
                      color: 'var(--text-muted)',
                      lineHeight: 1.72,
                      maxWidth: '62ch',
                    }}
                  >
                    {item.details}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
