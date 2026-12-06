import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  Layout,
  Server,
  Code2,
  Database,
  Wrench,
  Cpu,
  ChevronDown,
} from 'lucide-react';
import { GsapChapterReveal } from './MotionPrimitives';

interface ConstellationCluster {
  id: string;
  label: string;
  shortLabel: string;
  angleDeg: number;
  summary: string;
  skills: string[];
  icon: React.ReactNode;
}

const CLUSTERS: ConstellationCluster[] = [
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    shortLabel: 'AI & Agents',
    angleDeg: -90,
    summary:
      'Building Retrieval-Augmented Generation pipelines, embeddings, and agentic workflows.',
    skills: ['Generative AI', 'Agentic AI'],
    icon: <Sparkles size={16} />,
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    shortLabel: 'Frontend',
    angleDeg: -38,
    summary:
      'Crafting responsive, accessible, interactive interfaces with React and modern web standards.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    icon: <Layout size={16} />,
  },
  {
    id: 'backend',
    label: 'Backend Development',
    shortLabel: 'Backend',
    angleDeg: 14,
    summary:
      'Designing server-side services, WebSocket synchronization, and RESTful APIs.',
    skills: ['Node.js'],
    icon: <Server size={16} />,
  },
  {
    id: 'programming',
    label: 'Programming',
    shortLabel: 'Languages',
    angleDeg: 66,
    summary:
      'Multi-paradigm engineering across Python AI backends, Java, and C++ systems.',
    skills: ['Python', 'Java', 'C++'],
    icon: <Code2 size={16} />,
  },
  {
    id: 'databases',
    label: 'Databases',
    shortLabel: 'Databases',
    angleDeg: 118,
    summary:
      'Relational schema design, SQL querying, and vector similarity search with pgvector.',
    skills: ['PostgreSQL', 'MySQL', 'SQL', 'pgvector'],
    icon: <Database size={16} />,
  },
  {
    id: 'core',
    label: 'Core Computer Science',
    shortLabel: 'Core CS',
    angleDeg: 170,
    summary:
      'Foundational computer science principles applied across full-stack and AI products.',
    skills: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'API Development',
      'Authentication & Authorization',
    ],
    icon: <Cpu size={16} />,
  },
  {
    id: 'tools',
    label: 'Tools',
    shortLabel: 'Tools',
    angleDeg: 220,
    summary:
      'Version control, collaborative code review, and daily engineering environment.',
    skills: ['Git', 'GitHub', 'VS Code'],
    icon: <Wrench size={16} />,
  },
];

export const Skills: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('ai');
  const prefersReduced = useReducedMotion();

  const activeCluster = CLUSTERS.find((c) => c.id === activeId) ?? CLUSTERS[0];

  return (
    <section id="skills" className="cinematic-section">
      <div className="container">
        <div className="avatar-safe-wide">
          <GsapChapterReveal>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              03 // Interactive Technology Constellation
            </div>
            <h2 className="section-heading">
              Connected <em>engineering</em> constellation.
            </h2>
            <p className="section-lead">
              Explore any orbital cluster around the central node to inspect its technologies and
              foundational computer science disciplines.
            </p>
          </GsapChapterReveal>

          {/* DESKTOP / TABLET CONSTELLATION */}
          <div className="constellation-desktop">
            <div className="constellation-stage dark-glass">
              {/* Animated Orbital Rings & SVG Connections */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 460"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none',
                }}
              >
                <defs>
                  <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#916BFF" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#916BFF" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="300" cy="230" r="195" fill="url(#centerGlow)" />
                <circle
                  cx="300"
                  cy="230"
                  r="165"
                  fill="none"
                  stroke="rgba(182, 154, 255, 0.16)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="300"
                  cy="230"
                  r="110"
                  fill="none"
                  stroke="rgba(114, 156, 255, 0.14)"
                  strokeWidth="1"
                />

                {CLUSTERS.map((cluster) => {
                  const rad = (cluster.angleDeg * Math.PI) / 180;
                  const nx = 300 + Math.cos(rad) * 165;
                  const ny = 230 + Math.sin(rad) * 165;
                  const isActive = cluster.id === activeId;
                  return (
                    <line
                      key={cluster.id}
                      x1="300"
                      y1="230"
                      x2={nx}
                      y2={ny}
                      stroke={isActive ? '#B69AFF' : 'rgba(182, 154, 255, 0.22)'}
                      strokeWidth={isActive ? 2.2 : 1}
                      strokeDasharray={isActive ? 'none' : '3 4'}
                    />
                  );
                })}
              </svg>

              {/* Central Node: PREETHIKA */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '116px',
                  height: '116px',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle at 35% 30%, #916BFF 0%, #251A36 72%, #10101C 100%)',
                  border: '1.5px solid rgba(182, 154, 255, 0.65)',
                  boxShadow: '0 0 42px rgba(145, 107, 255, 0.48)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  zIndex: 3,
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.16em',
                    color: '#FFFFFF',
                    fontWeight: 600,
                  }}
                >
                  PREETHIKA
                </span>
                <span
                  style={{
                    fontSize: '0.65rem',
                    color: 'var(--accent-lavender)',
                    marginTop: '0.2rem',
                  }}
                >
                  Core Stack
                </span>
              </div>

              {/* Orbital Cluster Nodes */}
              {CLUSTERS.map((cluster) => {
                const rad = (cluster.angleDeg * Math.PI) / 180;
                const leftPct = 50 + (Math.cos(rad) * 165 * 100) / 600;
                const topPct = 50 + (Math.sin(rad) * 165 * 100) / 460;
                const isActive = cluster.id === activeId;

                return (
                  <motion.button
                    key={cluster.id}
                    type="button"
                    onMouseEnter={() => setActiveId(cluster.id)}
                    onClick={() => setActiveId(cluster.id)}
                    aria-pressed={isActive}
                    animate={
                      prefersReduced
                        ? undefined
                        : {
                            scale: isActive ? 1.08 : 1,
                          }
                    }
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    style={{
                      position: 'absolute',
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: 'translate(-50%, -50%)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.52rem 0.92rem',
                      borderRadius: '9999px',
                      background: isActive
                        ? 'linear-gradient(135deg, rgba(145,107,255,0.45), rgba(114,156,255,0.35))'
                        : 'rgba(16, 16, 28, 0.9)',
                      border: isActive
                        ? '1.5px solid var(--accent-lavender)'
                        : '1px solid rgba(182, 154, 255, 0.28)',
                      color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                      boxShadow: isActive
                        ? '0 0 26px rgba(145, 107, 255, 0.45)'
                        : '0 8px 20px rgba(4, 4, 12, 0.45)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      zIndex: isActive ? 4 : 2,
                    }}
                  >
                    <span style={{ color: isActive ? '#FFFFFF' : 'var(--accent-lavender)' }}>
                      {cluster.icon}
                    </span>
                    <span>{cluster.shortLabel}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Cluster Inspector Panel */}
            <div className="dark-glass constellation-inspector">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCluster.id}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-lavender)',
                      marginBottom: '0.65rem',
                    }}
                  >
                    {activeCluster.icon} Selected Cluster
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '2rem',
                      fontWeight: 600,
                      lineHeight: 1.1,
                      color: 'var(--text-primary)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {activeCluster.label}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.94rem',
                      color: 'var(--text-muted)',
                      lineHeight: 1.68,
                      marginBottom: '1.4rem',
                    }}
                  >
                    {activeCluster.summary}
                  </p>

                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-blue)',
                      marginBottom: '0.65rem',
                    }}
                  >
                    Technologies &amp; Concepts
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                    {activeCluster.skills.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          padding: '0.45rem 0.92rem',
                          borderRadius: '9999px',
                          background:
                            'linear-gradient(135deg, rgba(145,107,255,0.22), rgba(114,156,255,0.16))',
                          border: '1px solid rgba(182, 154, 255, 0.36)',
                          color: '#FFFFFF',
                          fontSize: '0.86rem',
                          fontWeight: 500,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Quick Cluster Switcher Dots */}
              <div
                style={{
                  marginTop: '1.8rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(182, 154, 255, 0.16)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                }}
              >
                {CLUSTERS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveId(c.id)}
                    style={{
                      padding: '0.28rem 0.65rem',
                      borderRadius: '9999px',
                      border:
                        c.id === activeId
                          ? '1px solid var(--accent-lavender)'
                          : '1px solid rgba(182, 154, 255, 0.2)',
                      backgroundColor:
                        c.id === activeId ? 'rgba(145, 107, 255, 0.25)' : 'transparent',
                      color: c.id === activeId ? '#FFFFFF' : 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      cursor: 'pointer',
                    }}
                  >
                    {c.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* MOBILE EXPANDABLE RADIAL / ACCORDION CONSTELLATION */}
          <div className="constellation-mobile">
            {CLUSTERS.map((cluster) => {
              const isOpen = cluster.id === activeId;
              return (
                <div
                  key={cluster.id}
                  className="dark-glass"
                  style={{ borderRadius: '14px', overflow: 'hidden' }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveId(cluster.id)}
                    style={{
                      width: '100%',
                      padding: '1rem 1.15rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.98rem',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                      <span style={{ color: 'var(--accent-lavender)' }}>{cluster.icon}</span>
                      <span>{cluster.label}</span>
                    </span>
                    <ChevronDown
                      size={16}
                      style={{
                        color: 'var(--accent-lavender)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: '0 1.15rem 1.15rem',
                        borderTop: '1px solid rgba(182, 154, 255, 0.14)',
                      }}
                    >
                      <p
                        style={{
                          fontSize: '0.86rem',
                          color: 'var(--text-muted)',
                          marginBlock: '0.7rem',
                        }}
                      >
                        {cluster.summary}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {cluster.skills.map((skill) => (
                          <span
                            key={skill}
                            style={{
                              padding: '0.35rem 0.75rem',
                              borderRadius: '9999px',
                              backgroundColor: 'rgba(145, 107, 255, 0.2)',
                              border: '1px solid rgba(182, 154, 255, 0.3)',
                              fontSize: '0.82rem',
                              color: '#FFFFFF',
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .constellation-desktop {
          display: none;
          margin-top: 2.5rem;
          gap: 1.5rem;
        }
        .constellation-stage {
          position: relative;
          height: 460px;
          border-radius: 20px;
          overflow: hidden;
        }
        .constellation-inspector {
          border-radius: 20px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .constellation-mobile {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 2rem;
        }
        @media (min-width: 820px) {
          .constellation-desktop {
            display: grid;
            grid-template-columns: 1.25fr 0.75fr;
            align-items: stretch;
          }
          .constellation-mobile {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};
