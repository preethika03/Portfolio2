import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        backgroundColor: 'rgba(8, 8, 16, 0.92)',
        color: 'var(--text-primary)',
        borderTop: '1px solid rgba(182, 154, 255, 0.16)',
        paddingBlock: '2.5rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div className="container">
        <div
          className="avatar-safe-wide"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.35rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              {PROFILE.displayName}
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--accent-lavender)', marginTop: '0.2rem' }}>
              {PROFILE.identity}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul
              style={{
                listStyle: 'none',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem 1.25rem',
              }}
            >
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-muted)',
                      textDecoration: 'none',
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Preethika M"
              className="footer-icon-link"
            >
              <Mail size={16} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="footer-icon-link"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="footer-icon-link"
            >
              <Github size={16} />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="footer-icon-link"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-violet), var(--accent-blue))',
                color: '#FFFFFF',
                borderColor: 'transparent',
              }}
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>

        <div
          className="avatar-safe-wide"
          style={{
            marginTop: '1.65rem',
            paddingTop: '1.2rem',
            borderTop: '1px solid rgba(182, 154, 255, 0.14)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.74rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>
            © {new Date().getFullYear()} {PROFILE.displayName}. Built with React, Three.js,
            GSAP &amp; Framer Motion.
          </span>
          <span>Interactive 3D Digital Human Portfolio</span>
        </div>
      </div>

      <style>{`
        .footer-icon-link {
          width: 36px;
          height: 36px;
          border-radius: 9999px;
          border: 1px solid rgba(182, 154, 255, 0.28);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          text-decoration: none;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .footer-icon-link:hover {
          transform: translateY(-2px);
          border-color: var(--accent-lavender);
        }
      `}</style>
    </footer>
  );
};
