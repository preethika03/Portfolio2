import React from 'react';
import {
  Play,
  Github,
  ExternalLink,
  CheckCircle2,
  Film,
  Lock,
  Layers,
} from 'lucide-react';
import {
  PRIMARY_PROJECTS,
  ADDITIONAL_PROJECTS,
  PrimaryProject,
} from '../data/portfolioData';
import { GsapChapterReveal, Reveal } from './MotionPrimitives';
import { ProjectSchematic } from './Schematics';
import { VideoModalState } from './Modals';

interface ProjectsProps {
  onOpenVideo: (video: VideoModalState) => void;
  onHoverProject: (projectId: string | null) => void;
}

const PROJECT_GLOWS: Record<string, string> = {
  'campus-knowledge-assistant': 'rgba(145, 107, 255, 0.22)',
  'semantic-search-engine': 'rgba(114, 156, 255, 0.22)',
  'ai-whiteboard': 'rgba(182, 154, 255, 0.2)',
  'ai-study-planner': 'rgba(114, 156, 255, 0.18)',
};

export const Projects: React.FC<ProjectsProps> = ({
  onOpenVideo,
  onHoverProject,
}) => {
  const handleLaunchVideo = (project: PrimaryProject) => {
    if (!project.video) return;
    onOpenVideo({
      src: project.video.src,
      poster: project.video.poster,
      title: project.video.title,
      projectTitle: `Project ${project.number} · ${project.title}`,
      caption: project.video.caption,
    });
  };

  return (
    <section id="projects" className="cinematic-section">
      <div className="container">
        <div className="avatar-safe-wide">
          <GsapChapterReveal>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              02 // Selected Engineering Work
            </div>
            <h2 className="section-heading">
              Flagship <em>AI &amp; Full-Stack</em> Builds
            </h2>
            <p className="section-lead">
              Production-oriented systems spanning permission-aware Retrieval-Augmented Generation,
              semantic vector search, collaborative real-time canvases, and adaptive planning.
            </p>
          </GsapChapterReveal>

          {/* Primary 4 Editorial Project Showcases */}
          <div
            style={{
              marginTop: '3.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '2.75rem',
            }}
          >
            {PRIMARY_PROJECTS.map((project, idx) => {
              const visualFirst = idx % 2 === 1;
              const accentGlow =
                PROJECT_GLOWS[project.id] ?? 'rgba(145, 107, 255, 0.2)';
              return (
                <Reveal key={project.id} delay={0.05}>
                  <article
                    aria-labelledby={`proj-title-${project.id}`}
                    onMouseEnter={() => onHoverProject(project.id)}
                    onMouseLeave={() => onHoverProject(null)}
                    className="dark-glass project-showcase-card"
                    style={{
                      position: 'relative',
                      borderRadius: '20px',
                      padding: 'clamp(1.45rem, 3vw, 2.35rem)',
                      overflow: 'hidden',
                      transition: 'border-color 0.3s ease, transform 0.3s ease',
                    }}
                  >
                    {/* Project-specific subtle atmospheric glow */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: '-90px',
                        right: visualFirst ? 'auto' : '-90px',
                        left: visualFirst ? '-90px' : 'auto',
                        width: '320px',
                        height: '320px',
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${accentGlow} 0%, transparent 70%)`,
                        filter: 'blur(30px)',
                        pointerEvents: 'none',
                      }}
                    />

                    <div
                      className={`project-showcase-grid ${
                        visualFirst ? 'project-showcase-reversed' : ''
                      }`}
                      style={{ position: 'relative', zIndex: 1 }}
                    >
                      {/* Editorial Narrative Column */}
                      <div className="project-copy-col">
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem',
                            marginBottom: '0.9rem',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.76rem',
                              letterSpacing: '0.14em',
                              color: 'var(--accent-lavender)',
                            }}
                          >
                            PROJECT {project.number}
                          </span>
                          {project.video && (
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                padding: '0.26rem 0.7rem',
                                borderRadius: '9999px',
                                backgroundColor: 'rgba(145, 107, 255, 0.16)',
                                border: '1px solid rgba(182, 154, 255, 0.38)',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.7rem',
                                color: 'var(--text-primary)',
                              }}
                            >
                              <Film size={12} /> {project.video.durationLabel}
                            </span>
                          )}
                        </div>

                        <h3
                          id={`proj-title-${project.id}`}
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(1.85rem, 2.9vw, 2.5rem)',
                            fontWeight: 600,
                            lineHeight: 1.08,
                            color: 'var(--text-primary)',
                          }}
                        >
                          {project.title}
                        </h3>
                        <p
                          style={{
                            fontSize: '0.92rem',
                            color: 'var(--accent-blue)',
                            marginTop: '0.35rem',
                            marginBottom: '1.1rem',
                            fontWeight: 500,
                          }}
                        >
                          {project.subtitle}
                        </p>

                        {/* Stack Pills */}
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.45rem',
                            marginBottom: '1.2rem',
                          }}
                        >
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              style={{
                                padding: '0.3rem 0.72rem',
                                borderRadius: '9999px',
                                backgroundColor: 'rgba(21, 23, 42, 0.85)',
                                border: '1px solid rgba(182, 154, 255, 0.28)',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.73rem',
                                color: 'var(--text-primary)',
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <p
                          style={{
                            color: 'var(--text-muted)',
                            fontSize: '0.97rem',
                            lineHeight: 1.72,
                            marginBottom: '1.3rem',
                          }}
                        >
                          {project.description}
                        </p>

                        {/* Key Features */}
                        <div style={{ marginBottom: '1.55rem' }}>
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.7rem',
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              color: 'var(--accent-lavender)',
                              marginBottom: '0.6rem',
                            }}
                          >
                            Key Capabilities
                          </div>
                          <ul
                            style={{
                              listStyle: 'none',
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                              gap: '0.48rem 0.9rem',
                            }}
                          >
                            {project.features.map((feat) => (
                              <li
                                key={feat}
                                style={{
                                  display: 'flex',
                                  alignItems: 'flex-start',
                                  gap: '0.5rem',
                                  fontSize: '0.87rem',
                                  color: 'var(--text-primary)',
                                  lineHeight: 1.45,
                                }}
                              >
                                <CheckCircle2
                                  size={15}
                                  style={{
                                    color: 'var(--accent-lavender)',
                                    marginTop: '3px',
                                    flexShrink: 0,
                                  }}
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Action Links */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                          {project.video && (
                            <button
                              type="button"
                              onClick={() => handleLaunchVideo(project)}
                              className="btn-editorial btn-violet-glow"
                            >
                              <Play size={15} /> Watch Demo Video
                            </button>
                          )}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-editorial btn-violet-glow"
                            >
                              <ExternalLink size={15} /> Live Demo
                            </a>
                          )}

                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-editorial btn-outline-glow"
                            >
                              <Github size={15} /> View Source
                            </a>
                          ) : (
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.45rem',
                                padding: '0.75rem 1.15rem',
                                borderRadius: '9999px',
                                border: '1px dashed rgba(182, 154, 255, 0.35)',
                                color: 'var(--text-muted)',
                                fontSize: '0.82rem',
                              }}
                            >
                              <Lock size={14} /> Private / Local Repository
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Visual / Video Demonstration Column */}
                      <div className="project-visual-col">
                        {project.video ? (
                          <div
                            style={{
                              borderRadius: '16px',
                              overflow: 'hidden',
                              backgroundColor: 'var(--bg-midnight)',
                              border: '1px solid rgba(182, 154, 255, 0.28)',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '0.6rem 0.95rem',
                                borderBottom: '1px solid rgba(182, 154, 255, 0.16)',
                                backgroundColor: 'rgba(21, 23, 42, 0.7)',
                              }}
                            >
                              <div style={{ display: 'flex', gap: '0.4rem' }}>
                                <span
                                  style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--accent-violet)',
                                  }}
                                />
                                <span
                                  style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--accent-blue)',
                                  }}
                                />
                                <span
                                  style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--accent-lavender)',
                                  }}
                                />
                              </div>
                              <span
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '0.7rem',
                                  color: 'var(--accent-lavender)',
                                }}
                              >
                                {project.id}-demo.mp4
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleLaunchVideo(project)}
                              aria-label={`Play demonstration video for ${project.title}`}
                              style={{
                                position: 'relative',
                                display: 'block',
                                width: '100%',
                                border: 'none',
                                padding: 0,
                                cursor: 'pointer',
                                backgroundColor: '#080810',
                              }}
                            >
                              <img
                                src={project.video.poster}
                                alt={`${project.title} application demonstration preview`}
                                loading="lazy"
                                style={{
                                  width: '100%',
                                  aspectRatio: '16 / 9',
                                  objectFit: 'cover',
                                  objectPosition: 'top',
                                  display: 'block',
                                }}
                              />
                              <div
                                style={{
                                  position: 'absolute',
                                  inset: 0,
                                  background:
                                    'linear-gradient(to top, rgba(8, 8, 16, 0.85) 0%, rgba(8, 8, 16, 0.2) 60%, rgba(8, 8, 16, 0.1) 100%)',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '0.6rem',
                                }}
                              >
                                <span
                                  style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '50%',
                                    background:
                                      'linear-gradient(135deg, var(--accent-violet), var(--accent-blue))',
                                    color: '#FFFFFF',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 0 32px rgba(145, 107, 255, 0.55)',
                                  }}
                                >
                                  <Play size={22} style={{ marginLeft: '3px' }} />
                                </span>
                                <span
                                  style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.74rem',
                                    letterSpacing: '0.08em',
                                    color: 'var(--text-primary)',
                                    backgroundColor: 'rgba(8, 8, 16, 0.82)',
                                    padding: '0.3rem 0.85rem',
                                    borderRadius: '9999px',
                                    border: '1px solid rgba(182, 154, 255, 0.35)',
                                  }}
                                >
                                  PLAY DEMONSTRATION ({project.video.durationLabel})
                                </span>
                              </div>
                            </button>

                            <div
                              style={{
                                padding: '0.85rem 1rem',
                                fontSize: '0.82rem',
                                color: 'var(--text-muted)',
                                borderTop: '1px solid rgba(182, 154, 255, 0.14)',
                              }}
                            >
                              {project.video.caption}
                            </div>
                          </div>
                        ) : (
                          <div
                            style={{
                              borderRadius: '16px',
                              overflow: 'hidden',
                              backgroundColor: 'var(--bg-midnight)',
                              border: '1px solid rgba(182, 154, 255, 0.25)',
                              padding: '1rem',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                marginBottom: '0.75rem',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.72rem',
                                color: 'var(--accent-lavender)',
                              }}
                            >
                              <span>SYSTEM ARCHITECTURE</span>
                              <span>{project.stack.join(' · ')}</span>
                            </div>
                            <ProjectSchematic
                              type={
                                project.schematicType === 'whiteboard'
                                  ? 'whiteboard'
                                  : 'planner'
                              }
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Additional Engineering Archive (Projects 05–08) */}
          <div style={{ marginTop: '4.5rem' }}>
            <Reveal>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  paddingBottom: '1.4rem',
                  borderBottom: '1px solid rgba(182, 154, 255, 0.16)',
                  marginBottom: '2rem',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-lavender)',
                      marginBottom: '0.45rem',
                    }}
                  >
                    <Layers size={14} /> Additional Engineering Archive
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(1.75rem, 2.8vw, 2.3rem)',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                    }}
                  >
                    More Applied AI &amp; Systems Projects
                  </h3>
                </div>
              </div>
            </Reveal>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))',
                gap: '1.35rem',
              }}
            >
              {ADDITIONAL_PROJECTS.map((proj, idx) => (
                <Reveal key={proj.id} delay={idx * 0.05}>
                  <article
                    onMouseEnter={() => onHoverProject(proj.id)}
                    onMouseLeave={() => onHoverProject(null)}
                    className="dark-glass project-showcase-card"
                    style={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      borderRadius: '16px',
                      padding: '1.55rem',
                      transition: 'border-color 0.25s ease, transform 0.25s ease',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '0.8rem',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.74rem',
                            color: 'var(--accent-lavender)',
                          }}
                        >
                          PROJECT {proj.number}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            color: 'var(--text-primary)',
                            backgroundColor: 'rgba(145, 107, 255, 0.16)',
                            border: '1px solid rgba(182, 154, 255, 0.25)',
                            padding: '0.2rem 0.62rem',
                            borderRadius: '9999px',
                          }}
                        >
                          {proj.category}
                        </span>
                      </div>

                      <h4
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.55rem',
                          fontWeight: 600,
                          lineHeight: 1.15,
                          color: 'var(--text-primary)',
                          marginBottom: '0.75rem',
                        }}
                      >
                        {proj.title}
                      </h4>

                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.4rem',
                          marginBottom: '0.95rem',
                        }}
                      >
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.7rem',
                              color: 'var(--accent-blue)',
                              border: '1px solid rgba(114, 156, 255, 0.28)',
                              padding: '0.18rem 0.52rem',
                              borderRadius: '6px',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <p
                        style={{
                          fontSize: '0.9rem',
                          color: 'var(--text-muted)',
                          lineHeight: 1.65,
                          marginBottom: '1rem',
                        }}
                      >
                        {proj.description}
                      </p>

                      <ul
                        style={{
                          listStyle: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.38rem',
                          marginBottom: '1.4rem',
                        }}
                      >
                        {proj.highlights.map((item) => (
                          <li
                            key={item}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '0.45rem',
                              fontSize: '0.82rem',
                              color: 'var(--text-primary)',
                              opacity: 0.92,
                            }}
                          >
                            <span style={{ color: 'var(--accent-lavender)' }}>→</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.6rem',
                        paddingTop: '1rem',
                        borderTop: '1px solid rgba(182, 154, 255, 0.14)',
                      }}
                    >
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-editorial btn-violet-glow"
                          style={{ padding: '0.5rem 0.98rem', fontSize: '0.8rem' }}
                        >
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      )}
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-editorial btn-outline-glow"
                        style={{ padding: '0.5rem 0.98rem', fontSize: '0.8rem' }}
                      >
                        <Github size={14} /> GitHub Repository
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .project-showcase-card:hover {
          border-color: var(--glass-border-strong);
          transform: translateY(-3px);
        }
        .project-showcase-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          align-items: center;
        }
        @media (min-width: 960px) {
          .project-showcase-grid {
            grid-template-columns: 1.05fr 0.95fr;
            gap: 2.5rem;
          }
          .project-showcase-reversed .project-copy-col {
            order: 2;
          }
          .project-showcase-reversed .project-visual-col {
            order: 1;
          }
        }
      `}</style>
    </section>
  );
};
