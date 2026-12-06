import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Sparkles } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import { AvatarControlState, RiggedGlbAvatar } from './RiggedGlbAvatar';

interface AvatarCanvasProps {
  activeSection: string;
  hoveredProject: string | null;
}

const GLB_PATH = '/assets/avatar/preethika-avatar.glb';

class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const SECTION_CAPTIONS: Record<string, string> = {
  home: 'Welcoming · Eye tracking active',
  about: 'Attentive · Editorial story',
  skills: 'Curious · Tech constellation',
  projects: 'Focused · Reviewing builds',
  achievements: 'Celebratory · 3D Archive Book',
  certifications: 'Confident · Credentials',
  education: 'Engaged · Academic timeline',
  contact: 'Welcoming · Ready to connect',
};

export const AvatarCanvas: React.FC<AvatarCanvasProps> = ({
  activeSection,
  hoveredProject,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const [isMobile, setIsMobile] = useState(false);

  const controlRef = useRef<AvatarControlState>({
    cursorX: 0,
    cursorY: 0,
    cursorActive: false,
    scrollProgress: 0,
    activeSection: 'home',
    hoveredProject: null,
    reducedMotion: prefersReduced,
  });

  useEffect(() => {
    controlRef.current.activeSection = activeSection;
  }, [activeSection]);

  useEffect(() => {
    controlRef.current.hoveredProject = hoveredProject;
  }, [hoveredProject]);

  useEffect(() => {
    controlRef.current.reducedMotion = prefersReduced;
  }, [prefersReduced]);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener('resize', checkViewport);

    let inactivityTimer: number | undefined;
    const onPointerMove = (e: PointerEvent) => {
      controlRef.current.cursorX = (e.clientX / window.innerWidth) * 2 - 1;
      controlRef.current.cursorY = -((e.clientY / window.innerHeight) * 2 - 1);
      controlRef.current.cursorActive = true;
      window.clearTimeout(inactivityTimer);
      inactivityTimer = window.setTimeout(() => {
        controlRef.current.cursorActive = false;
      }, 3200);
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      controlRef.current.scrollProgress = window.scrollY / maxScroll;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('resize', checkViewport);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(inactivityTimer);
    };
  }, []);

  return (
    <aside
      aria-label="Interactive 3D Female Avatar"
      className={`persistent-avatar-stage ${isMobile ? 'avatar-mobile' : ''}`}
    >
      {/* Atmospheric Halo Behind Avatar */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '6% 8% 10% 8%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(145, 107, 255, 0.28) 0%, rgba(114, 156, 255, 0.14) 48%, transparent 72%)',
          filter: 'blur(28px)',
          pointerEvents: 'none',
        }}
      />

      <CanvasErrorBoundary
        fallback={
          <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', textAlign: 'center' }}>
            WebGL 3D Avatar unavailable.
          </div>
        }
      >
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.04, 1.78], fov: 33 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          {/* Studio + Dark Cinematic Rim Lighting for Realistic Skin, Hair & Blazer */}
          <ambientLight intensity={0.65} color="#f5f3fa" />
          <hemisphereLight args={['#e5deff', '#161224', 0.55]} />
          <directionalLight position={[1.4, 1.9, 2.6]} intensity={1.85} color="#fff6ee" />
          <directionalLight position={[-1.6, 1.2, 2.0]} intensity={0.85} color="#c7d7ff" />
          <directionalLight position={[-2.2, 1.4, -1.5]} intensity={2.1} color="#916bff" />
          <directionalLight position={[2.2, 0.8, -1.6]} intensity={1.7} color="#729cff" />

          <Environment preset="city" environmentIntensity={0.38} />

          {!prefersReduced && (
            <Sparkles
              count={16}
              scale={[1.8, 2.0, 1.0]}
              size={1.4}
              speed={0.25}
              opacity={0.38}
              color="#b69aff"
            />
          )}

          <Suspense fallback={null}>
            <RiggedGlbAvatar url={GLB_PATH} controlRef={controlRef} />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>

      {!isMobile && (
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '0.32rem 0.78rem',
            borderRadius: '9999px',
            backgroundColor: 'rgba(10, 10, 20, 0.82)',
            border: '1px solid rgba(182, 154, 255, 0.28)',
            backdropFilter: 'blur(12px)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.66rem',
            letterSpacing: '0.05em',
            color: 'var(--accent-lavender)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            textAlign: 'center',
          }}
        >
          {hoveredProject
            ? 'Inspecting selected project'
            : SECTION_CAPTIONS[activeSection] ?? SECTION_CAPTIONS.home}
        </div>
      )}

      <style>{`
        .persistent-avatar-stage {
          position: fixed;
          right: clamp(0.5rem, 2vw, 2.25rem);
          top: 52%;
          transform: translateY(-50%);
          width: clamp(250px, 25vw, 370px);
          height: clamp(360px, 62vh, 540px);
          z-index: 40;
          pointer-events: none;
        }
        @media (max-width: 1079px) {
          .persistent-avatar-stage {
            right: 0.75rem;
            top: auto;
            bottom: 0.85rem;
            transform: none;
            width: 175px;
            height: 230px;
          }
        }
        @media (max-width: 767px) {
          .persistent-avatar-stage.avatar-mobile {
            right: 0.65rem;
            bottom: 0.65rem;
            width: 92px;
            height: 112px;
            border-radius: 18px;
            background: rgba(8, 8, 16, 0.72);
            border: 1px solid rgba(182, 154, 255, 0.28);
            backdrop-filter: blur(10px);
          }
        }
      `}</style>
    </aside>
  );
};
