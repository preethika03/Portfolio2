import React from 'react';
import {
  FileText,
  Clock,
  Calendar,
  Eye,
  ExternalLink,
  CheckCircle2,
  BookmarkCheck,
} from 'lucide-react';
import {
  VERIFIED_CERTIFICATES,
  TEXT_CERTIFICATES,
  CertificateItem,
} from '../data/portfolioData';
import { GsapChapterReveal, Reveal } from './MotionPrimitives';
import { LightboxState, PdfModalState } from './Modals';

interface CertificationsProps {
  onOpenLightbox: (item: LightboxState) => void;
  onOpenPdf: (item: PdfModalState) => void;
}

export const Certifications: React.FC<CertificationsProps> = ({
  onOpenLightbox,
  onOpenPdf,
}) => {
  const handleViewCertificate = (cert: CertificateItem) => {
    if (cert.fileType === 'pdf') {
      onOpenPdf({
        url: cert.fileUrl,
        title: cert.title,
        subtitle: `${cert.provider} · ${cert.date}`,
        downloadName: `${cert.id}.pdf`,
      });
    } else {
      onOpenLightbox({
        src: cert.fileUrl,
        alt: `${cert.title} certificate from ${cert.provider}`,
        title: cert.title,
        subtitle: `${cert.provider} · ${cert.date}${cert.duration ? ` · ${cert.duration}` : ''}`,
        caption: cert.summary,
      });
    }
  };

  return (
    <section id="certifications" className="cinematic-section">
      <div className="container">
        <div className="avatar-safe-wide">
          <GsapChapterReveal>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              05 // Verified Credentials
            </div>
            <h2 className="section-heading">
              Technical <em>Certifications</em>
            </h2>
            <p className="section-lead">
              Completed bootcamps and industry job simulations with original certificate documents
              available for direct inspection.
            </p>
          </GsapChapterReveal>

          <div
            style={{
              marginTop: '2.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(275px, 1fr))',
              gap: '1.4rem',
            }}
          >
            {VERIFIED_CERTIFICATES.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.05}>
                <article
                  className="dark-glass"
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderRadius: '18px',
                    overflow: 'hidden',
                  }}
                >
                  <div>
                    {cert.fileType === 'image' ? (
                      <button
                        type="button"
                        onClick={() => handleViewCertificate(cert)}
                        aria-label={`Inspect certificate image for ${cert.title}`}
                        style={{
                          width: '100%',
                          aspectRatio: '16 / 11',
                          border: 'none',
                          padding: '0.5rem',
                          overflow: 'hidden',
                          backgroundColor: '#FFFFFF',
                          borderBottom: '1px solid rgba(182, 154, 255, 0.2)',
                          cursor: 'pointer',
                        }}
                      >
                        <img
                          src={cert.fileUrl}
                          alt={`${cert.title} certificate issued by ${cert.provider}`}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            objectPosition: 'center',
                          }}
                        />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleViewCertificate(cert)}
                        aria-label={`Open PDF certificate for ${cert.title}`}
                        style={{
                          width: '100%',
                          aspectRatio: '16 / 11',
                          border: 'none',
                          padding: '1.4rem',
                          background:
                            'linear-gradient(135deg, var(--bg-plum) 0%, var(--bg-navy) 100%)',
                          color: 'var(--text-primary)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          textAlign: 'left',
                          cursor: 'pointer',
                          borderBottom: '1px solid rgba(182, 154, 255, 0.2)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            width: '100%',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.72rem',
                              letterSpacing: '0.12em',
                              color: 'var(--accent-lavender)',
                            }}
                          >
                            VERIFIED PDF CERTIFICATE
                          </span>
                          <FileText size={20} style={{ color: 'var(--accent-blue)' }} />
                        </div>
                        <div>
                          <div
                            style={{
                              fontFamily: 'var(--font-serif)',
                              fontSize: '1.5rem',
                              fontWeight: 600,
                              lineHeight: 1.15,
                            }}
                          >
                            Tata / Forage
                          </div>
                          <div
                            style={{
                              fontSize: '0.84rem',
                              color: 'var(--text-muted)',
                              marginTop: '0.25rem',
                            }}
                          >
                            Click to inspect official PDF credential
                          </div>
                        </div>
                      </button>
                    )}

                    <div style={{ padding: '1.35rem' }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.6rem',
                          alignItems: 'center',
                          marginBottom: '0.6rem',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.73rem',
                          color: 'var(--accent-lavender)',
                        }}
                      >
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                          {cert.provider}
                        </span>
                        <span>·</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Calendar size={12} /> {cert.date}
                        </span>
                        {cert.duration && (
                          <>
                            <span>·</span>
                            <span
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                            >
                              <Clock size={12} /> {cert.duration}
                            </span>
                          </>
                        )}
                      </div>

                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.46rem',
                          fontWeight: 600,
                          lineHeight: 1.16,
                          color: 'var(--text-primary)',
                          marginBottom: '0.7rem',
                        }}
                      >
                        {cert.title}
                      </h3>

                      <p
                        style={{
                          fontSize: '0.89rem',
                          color: 'var(--text-muted)',
                          lineHeight: 1.62,
                          marginBottom: cert.topics ? '0.95rem' : 0,
                        }}
                      >
                        {cert.summary}
                      </p>

                      {cert.topics && (
                        <ul
                          style={{
                            listStyle: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.38rem',
                          }}
                        >
                          {cert.topics.map((topic) => (
                            <li
                              key={topic}
                              style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '0.45rem',
                                fontSize: '0.82rem',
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
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '0.95rem 1.35rem 1.3rem',
                      borderTop: '1px solid rgba(182, 154, 255, 0.14)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.6rem',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleViewCertificate(cert)}
                      className="btn-editorial btn-violet-glow"
                      style={{ padding: '0.52rem 1.05rem', fontSize: '0.8rem' }}
                    >
                      <Eye size={14} /> View Certificate
                    </button>
                    {cert.fileType === 'pdf' && (
                      <a
                        href={cert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-editorial btn-outline-glow"
                        style={{ padding: '0.52rem 1rem', fontSize: '0.8rem' }}
                      >
                        <ExternalLink size={14} /> Open PDF
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div
              className="dark-glass"
              style={{
                marginTop: '2rem',
                borderRadius: '16px',
                padding: '1.45rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.73rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-lavender)',
                  marginBottom: '0.95rem',
                }}
              >
                <BookmarkCheck size={15} /> Additional Certifications Listed on Resume
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1rem',
                }}
              >
                {TEXT_CERTIFICATES.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: 'rgba(8, 8, 16, 0.65)',
                      border: '1px solid rgba(182, 154, 255, 0.18)',
                      borderRadius: '12px',
                      padding: '1.1rem 1.2rem',
                    }}
                  >
                    <h4
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.3rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {item.title}
                    </h4>
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--accent-blue)',
                        marginTop: '0.2rem',
                      }}
                    >
                      {item.provider}
                    </p>
                    <p
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--text-muted)',
                        marginTop: '0.5rem',
                      }}
                    >
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
