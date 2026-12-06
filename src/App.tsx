import React, { useEffect, useState } from 'react';
import { MotionConfig, useScroll, useSpring, motion } from 'framer-motion';
import { NAV_ITEMS, PROFILE } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AvatarCanvas } from './components/AvatarCanvas';
import { AmbientEffects } from './components/AmbientEffects';
import {
  ImageLightboxModal,
  LightboxState,
  PdfModalState,
  PdfViewerModal,
  VideoDemoModal,
  VideoModalState,
} from './components/Modals';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<LightboxState | null>(null);
  const [pdfItem, setPdfItem] = useState<PdfModalState | null>(null);
  const [videoItem, setVideoItem] = useState<VideoModalState | null>(null);
  const [bookSpread, setBookSpread] = useState<
    'awards' | 'hackathons' | 'certifications' | null
  >(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const updateActiveFromScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      if (scrollBottom >= document.documentElement.scrollHeight - 48) {
        setActiveSection('contact');
        return;
      }
      const probeY = window.scrollY + window.innerHeight * 0.35;
      let current: string = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onHashChange = () => {
      if (window.location.hash === '#certifications') {
        setBookSpread('certifications');
      }
    };

    updateActiveFromScroll();
    onHashChange();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const openResumeViewer = () => {
    setPdfItem({
      url: PROFILE.resumeUrl,
      title: 'Preethika M — Curriculum Vitae',
      subtitle: 'B.Tech Information Technology · Saveetha School of Engineering',
      downloadName: PROFILE.resumeFilename,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2.5px',
          background:
            'linear-gradient(90deg, var(--accent-violet), var(--accent-lavender), var(--accent-blue))',
          transformOrigin: '0% 50%',
          scaleX,
          zIndex: 1200,
        }}
      />

      <AmbientEffects />

      <AvatarCanvas
        activeSection={activeSection}
        hoveredProject={hoveredProject}
      />

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero onViewResume={openResumeViewer} />
        <About />
        <Skills />
        <Projects
          onOpenVideo={setVideoItem}
          onHoverProject={setHoveredProject}
        />
        <Achievements
          onOpenLightbox={setLightboxItem}
          onOpenPdf={setPdfItem}
          requestedSpread={bookSpread}
        />
        <Education />
        <Contact onViewResume={openResumeViewer} />
      </main>

      <Footer />

      <ImageLightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
      <PdfViewerModal item={pdfItem} onClose={() => setPdfItem(null)} />
      <VideoDemoModal item={videoItem} onClose={() => setVideoItem(null)} />
    </MotionConfig>
  );
};

export default App;
