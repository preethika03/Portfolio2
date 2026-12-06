import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Download,
  Eye,
  Send,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GsapChapterReveal, Reveal, MagneticWrapper } from './MotionPrimitives';

interface ContactProps {
  onViewResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onViewResume }) => {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject =
      subject.trim() || `Portfolio Inquiry${name.trim() ? ` from ${name.trim()}` : ''}`;
    const bodyLines = [
      name.trim() ? `Hi Preethika,\n\nMy name is ${name.trim()}.` : 'Hi Preethika,',
      '',
      message.trim() ||
        'I would love to connect regarding an internship or engineering opportunity.',
    ];
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      mailSubject,
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="cinematic-section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-120px',
          left: '15%',
          width: '480px',
          height: '480px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(145, 107, 255, 0.16) 0%, transparent 70%)',
          filter: 'blur(42px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <div className="avatar-safe-wide">
          <div className="contact-editorial-grid">
            <GsapChapterReveal>
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-rule" />
                  07 // Get In Touch
                </div>
                <h2 className="section-heading">
                  Have an interesting idea? Let&apos;s build something <em>meaningful</em>.
                </h2>
                <p className="section-lead" style={{ marginBottom: '1.65rem' }}>
                  Currently seeking software engineering and AI engineering internship
                  opportunities where I can contribute to intelligent systems, full-stack web
                  products, and practical problem-solving.
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.8rem',
                    marginBottom: '1.85rem',
                  }}
                >
                  <div
                    className="dark-glass"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      padding: '0.95rem 1.15rem',
                      borderRadius: '14px',
                    }}
                  >
                    <a
                      href={`mailto:${PROFILE.email}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        textDecoration: 'none',
                        color: 'var(--text-primary)',
                        fontWeight: 500,
                        wordBreak: 'break-word',
                      }}
                    >
                      <Mail size={18} style={{ color: 'var(--accent-lavender)', flexShrink: 0 }} />
                      <span>{PROFILE.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: '0.36rem 0.78rem',
                        borderRadius: '9999px',
                        border: '1px solid rgba(182, 154, 255, 0.34)',
                        backgroundColor: 'rgba(145, 107, 255, 0.14)',
                        color: 'var(--text-primary)',
                        fontSize: '0.76rem',
                        cursor: 'pointer',
                      }}
                    >
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
                      gap: '0.8rem',
                    }}
                  >
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dark-glass social-hover-tile"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.95rem 1.15rem',
                        borderRadius: '14px',
                        textDecoration: 'none',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
                        <Linkedin size={18} style={{ color: 'var(--accent-blue)' }} />
                        <span>LinkedIn</span>
                      </span>
                      <ArrowUpRight size={16} style={{ color: 'var(--accent-lavender)' }} />
                    </a>

                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dark-glass social-hover-tile"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.95rem 1.15rem',
                        borderRadius: '14px',
                        textDecoration: 'none',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
                        <Github size={18} style={{ color: 'var(--accent-lavender)' }} />
                        <span>GitHub</span>
                      </span>
                      <ArrowUpRight size={16} style={{ color: 'var(--accent-blue)' }} />
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                  <MagneticWrapper>
                    <a
                      href={PROFILE.resumeUrl}
                      download={PROFILE.resumeFilename}
                      className="btn-editorial btn-violet-glow"
                    >
                      <Download size={16} /> Download Resume
                    </a>
                  </MagneticWrapper>

                  <button
                    type="button"
                    onClick={onViewResume}
                    className="btn-editorial btn-outline-glow"
                  >
                    <Eye size={16} /> View Resume PDF
                  </button>
                </div>
              </div>
            </GsapChapterReveal>

            <Reveal delay={0.1}>
              <form
                onSubmit={handleComposeSubmit}
                aria-label="Draft an email to Preethika M"
                className="dark-glass"
                style={{
                  borderRadius: '20px',
                  padding: 'clamp(1.4rem, 2.8vw, 2.1rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-lavender)',
                  }}
                >
                  Direct Email Composer
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    style={{
                      display: 'block',
                      fontSize: '0.84rem',
                      color: 'var(--text-muted)',
                      marginBottom: '0.38rem',
                    }}
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or collaborator name"
                    className="contact-field"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    style={{
                      display: 'block',
                      fontSize: '0.84rem',
                      color: 'var(--text-muted)',
                      marginBottom: '0.38rem',
                    }}
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Software / AI Internship Opportunity"
                    className="contact-field"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    style={{
                      display: 'block',
                      fontSize: '0.84rem',
                      color: 'var(--text-muted)',
                      marginBottom: '0.38rem',
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, project ideas, or a time to connect..."
                    className="contact-field"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.8rem',
                    marginTop: '0.2rem',
                  }}
                >
                  <span style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                    Opens your email client pre-addressed to {PROFILE.email}
                  </span>
                  <button type="submit" className="btn-editorial btn-violet-glow">
                    <Send size={15} /> Open in Email Client
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>

      <style>{`
        .contact-editorial-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.25rem;
          align-items: start;
        }
        @media (min-width: 940px) {
          .contact-editorial-grid {
            grid-template-columns: 1.05fr 0.95fr;
            gap: 2.5rem;
          }
        }
        .social-hover-tile {
          transition: border-color 0.22s ease, transform 0.22s ease;
        }
        .social-hover-tile:hover {
          border-color: var(--glass-border-strong);
          transform: translateY(-2px);
        }
        .contact-field {
          width: 100%;
          padding: 0.82rem 1rem;
          border-radius: 10px;
          border: 1px solid rgba(182, 154, 255, 0.24);
          background-color: rgba(8, 8, 16, 0.78);
          color: var(--text-primary);
          font-size: 0.94rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .contact-field::placeholder {
          color: rgba(165, 161, 180, 0.55);
        }
        .contact-field:focus {
          outline: none;
          border-color: var(--accent-lavender);
          box-shadow: 0 0 0 3px rgba(145, 107, 255, 0.18);
        }
      `}</style>
    </section>
  );
};
