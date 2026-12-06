import React from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Eye } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticWrapper, TextReveal } from './MotionPrimitives';

interface HeroProps {
  onViewResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewResume }) => {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'clamp(7rem, 11vw, 8.8rem)',
        paddingBottom: 'clamp(4.5rem, 7vw, 6rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Atmospheric Layered Radial Lights */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-14%',
          left: '-8%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(145, 107, 255, 0.2) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '8%',
          width: '460px',
          height: '460px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(114, 156, 255, 0.16) 0%, transparent 72%)',
          filter: 'blur(48px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        {/* Left side kept clean & asymmetrical; right side hosts the persistent 3D avatar */}
        <div className="avatar-safe-column">
          {/* Availability Indicator */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.42rem 1rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(16, 16, 28, 0.72)',
              border: '1px solid rgba(182, 154, 255, 0.28)',
              backdropFilter: 'blur(12px)',
              fontSize: '0.82rem',
              fontWeight: 500,
              color: 'var(--text-primary)',
              marginBottom: '1.45rem',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-lavender)',
                boxShadow: '0 0 12px var(--accent-violet)',
              }}
            />
            {PROFILE.availability}
          </div>

          {/* Name */}
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 500,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'var(--accent-lavender)',
              marginBottom: '0.7rem',
            }}
          >
            {PROFILE.name}
          </div>

          {/* Oversized Cinematic Headline */}
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.7rem, 5.6vw, 4.75rem)',
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
              color: 'var(--text-primary)',
              marginBottom: '1.35rem',
              maxWidth: '18ch',
            }}
          >
            <TextReveal delay={0.05}>Building</TextReveal>{' '}
            <TextReveal delay={0.12}>
              <em
                style={{
                  fontStyle: 'italic',
                  fontWeight: 500,
                  background:
                    'linear-gradient(125deg, var(--accent-lavender) 0%, var(--accent-blue) 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                Intelligent
              </em>
            </TextReveal>{' '}
            <TextReveal delay={0.2}>Experiences with AI &amp; Technology.</TextReveal>
          </h1>

          {/* Identity Strip */}
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.76rem, 1.1vw, 0.86rem)',
              color: 'var(--accent-blue)',
              letterSpacing: '0.03em',
              paddingBlock: '0.68rem',
              borderTop: '1px solid rgba(182, 154, 255, 0.16)',
              borderBottom: '1px solid rgba(182, 154, 255, 0.16)',
              marginBottom: '1.35rem',
              maxWidth: '64ch',
            }}
          >
            {PROFILE.identity}
          </p>

          {/* Supporting Description */}
          <p
            style={{
              fontSize: '1.08rem',
              color: 'var(--text-muted)',
              lineHeight: 1.72,
              maxWidth: '56ch',
              marginBottom: '2rem',
            }}
          >
            {PROFILE.heroDescription}
          </p>

          {/* Primary CTAs */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.9rem',
              marginBottom: '1.85rem',
            }}
          >
            <MagneticWrapper>
              <a href="#projects" className="btn-editorial btn-violet-glow">
                Explore My Work <ArrowDownRight size={17} />
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="btn-editorial btn-outline-glow"
              >
                <Download size={16} /> Download Resume
              </a>
            </MagneticWrapper>

            <button
              type="button"
              onClick={onViewResume}
              className="btn-editorial"
              style={{
                backgroundColor: 'transparent',
                color: 'var(--accent-lavender)',
                padding: '0.8rem 1rem',
                fontSize: '0.88rem',
              }}
            >
              <Eye size={16} /> Preview PDF
            </button>
          </div>

          {/* Social Links */}
          <div
            className="hero-social-links"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '1.4rem', alignItems: 'center' }}
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(182, 154, 255, 0.35)',
                paddingBottom: '2px',
              }}
            >
              <Github size={16} style={{ color: 'var(--accent-lavender)' }} /> GitHub (@preethika03)
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(114, 156, 255, 0.35)',
                paddingBottom: '2px',
              }}
            >
              <Linkedin size={16} style={{ color: 'var(--accent-blue)' }} /> LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 767px) {
          .hero-social-links {
            padding-right: 112px;
          }
        }
      `}</style>
    </section>
  );
};
