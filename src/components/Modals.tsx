import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Download,
  ExternalLink,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}

const ModalShell: React.FC<ModalShellProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = '960px',
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2200,
            backgroundColor: 'rgba(6, 6, 14, 0.88)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth,
              maxHeight: '92vh',
              backgroundColor: 'var(--bg-obsidian)',
              color: 'var(--text-primary)',
              borderRadius: '18px',
              border: '1px solid rgba(182, 154, 255, 0.3)',
              boxShadow: '0 28px 70px rgba(0, 0, 0, 0.65)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                padding: '1rem 1.35rem',
                borderBottom: '1px solid rgba(182, 154, 255, 0.18)',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.4rem',
                    fontWeight: 600,
                    lineHeight: 1.2,
                  }}
                >
                  {title}
                </h3>
                {subtitle && (
                  <p
                    style={{
                      fontSize: '0.82rem',
                      color: 'var(--accent-lavender)',
                      marginTop: '0.15rem',
                    }}
                  >
                    {subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(182, 154, 255, 0.3)',
                  backgroundColor: 'rgba(145, 107, 255, 0.14)',
                  color: 'var(--text-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: '1.25rem', overflowY: 'auto' }}>{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- LIGHTBOX MODAL ---------------- */
export interface LightboxState {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  caption?: string;
}

export const ImageLightboxModal: React.FC<{
  item: LightboxState | null;
  onClose: () => void;
}> = ({ item, onClose }) => (
  <ModalShell
    isOpen={Boolean(item)}
    onClose={onClose}
    title={item?.title ?? ''}
    subtitle={item?.subtitle}
    maxWidth="880px"
  >
    {item && (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div
          style={{
            borderRadius: '12px',
            overflow: 'hidden',
            backgroundColor: '#080810',
            border: '1px solid rgba(182, 154, 255, 0.2)',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <img
            src={item.src}
            alt={item.alt}
            style={{
              maxHeight: '68vh',
              width: 'auto',
              objectFit: 'contain',
            }}
          />
        </div>
        {item.caption && (
          <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            {item.caption}
          </p>
        )}
      </div>
    )}
  </ModalShell>
);

/* ---------------- PDF VIEWER MODAL ---------------- */
export interface PdfModalState {
  url: string;
  title: string;
  subtitle?: string;
  downloadName?: string;
}

export const PdfViewerModal: React.FC<{
  item: PdfModalState | null;
  onClose: () => void;
}> = ({ item, onClose }) => (
  <ModalShell
    isOpen={Boolean(item)}
    onClose={onClose}
    title={item?.title ?? ''}
    subtitle={item?.subtitle}
    maxWidth="960px"
  >
    {item && (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            justifyContent: 'flex-end',
          }}
        >
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial btn-outline-glow"
            style={{ padding: '0.55rem 1.1rem', fontSize: '0.84rem' }}
          >
            <ExternalLink size={15} /> Open in New Tab
          </a>
          <a
            href={item.url}
            download={item.downloadName ?? true}
            className="btn-editorial btn-violet-glow"
            style={{ padding: '0.55rem 1.1rem', fontSize: '0.84rem' }}
          >
            <Download size={15} /> Download PDF
          </a>
        </div>
        <div
          style={{
            width: '100%',
            height: '68vh',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid rgba(182, 154, 255, 0.25)',
            backgroundColor: '#FFFFFF',
          }}
        >
          <iframe
            src={item.url}
            title={item.title}
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        </div>
      </div>
    )}
  </ModalShell>
);

/* ---------------- VIDEO DEMO MODAL ---------------- */
export interface VideoModalState {
  src: string;
  poster: string;
  title: string;
  projectTitle: string;
  caption: string;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const VideoDemoModal: React.FC<{
  item: VideoModalState | null;
  onClose: () => void;
}> = ({ item, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    setIsPlaying(false);
    setIsMuted(true);
    setCurrentTime(0);
    setDuration(0);
  }, [item]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const toggleFullscreen = () => {
    const target = videoRef.current || containerRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (target.requestFullscreen) {
      void target.requestFullscreen();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v) return;
    const next = Number(e.target.value);
    v.currentTime = next;
    setCurrentTime(next);
  };

  return (
    <ModalShell
      isOpen={Boolean(item)}
      onClose={onClose}
      title={item?.title ?? ''}
      subtitle={item?.projectTitle}
      maxWidth="1040px"
    >
      {item && (
        <div
          ref={containerRef}
          style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
        >
          <div
            style={{
              position: 'relative',
              borderRadius: '14px',
              overflow: 'hidden',
              backgroundColor: '#080810',
              border: '1px solid rgba(182, 154, 255, 0.28)',
            }}
          >
            <video
              ref={videoRef}
              src={item.src}
              poster={item.poster}
              preload="none"
              muted={isMuted}
              playsInline
              controls
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
              style={{
                width: '100%',
                maxHeight: '65vh',
                display: 'block',
                backgroundColor: '#080810',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.85rem',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              backgroundColor: 'rgba(21, 23, 42, 0.72)',
              border: '1px solid rgba(182, 154, 255, 0.2)',
            }}
          >
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 0.9rem',
                borderRadius: '9999px',
                border: '1px solid rgba(182, 154, 255, 0.4)',
                background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-blue))',
                color: '#FFFFFF',
                fontWeight: 600,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--accent-lavender)',
                minWidth: '88px',
              }}
            >
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>

            <input
              type="range"
              aria-label="Seek video timeline"
              min={0}
              max={duration || 100}
              step={0.5}
              value={currentTime}
              onChange={handleSeek}
              style={{
                flex: '1 1 180px',
                accentColor: '#916BFF',
                cursor: 'pointer',
              }}
            />

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.75rem',
                borderRadius: '9999px',
                border: '1px solid rgba(182, 154, 255, 0.3)',
                backgroundColor: 'transparent',
                color: 'var(--text-primary)',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              {isMuted ? 'Muted' : 'Sound'}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen video"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.85rem',
                borderRadius: '9999px',
                border: '1px solid rgba(182, 154, 255, 0.3)',
                backgroundColor: 'transparent',
                color: 'var(--text-primary)',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              <Maximize size={15} /> Fullscreen
            </button>
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            {item.caption}
          </p>
        </div>
      )}
    </ModalShell>
  );
};
