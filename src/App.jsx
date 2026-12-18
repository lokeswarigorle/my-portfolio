import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_LINKS, PERSONAL_INFO } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Toast from './components/Toast';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return document.documentElement.getAttribute('data-theme') || 'dark';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, variant = 'info') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, variant });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 4800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Sync theme attribute & localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#070b14' : '#f8fafc');
    }
    try {
      localStorage.setItem('lg-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  // Active navigation link highlighting while scrolling
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!sections.length) return;

    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.32;
      let current = sections[0].id;
      for (const section of sections) {
        if (section.offsetTop <= scrollMarker) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Verify the real PDF exists before triggering download (never fakes a PDF)
  const handleDownloadResume = useCallback(async () => {
    try {
      const response = await fetch(PERSONAL_INFO.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = PERSONAL_INFO.resumeUrl;
        link.download = PERSONAL_INFO.resumeFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        showToast('Downloading resume PDF…', 'success');
        return;
      }
    } catch {
      // Fall through to honest missing-file guidance
    }

    showToast(
      'Resume PDF not uploaded yet. Place your real PDF at public/assets/resume/Lokeswari_Gorle_Resume.pdf to enable direct downloads.',
      'info'
    );
  }, [showToast]);

  const handlePlaceholderLink = useCallback(
    (label) => {
      showToast(
        `${label} profile URL is currently a placeholder. Update PERSONAL_INFO.social in src/data/portfolioData.js to link your profile.`,
        'info'
      );
    },
    [showToast]
  );

  const handleCopy = useCallback(
    async (text, successMsg) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(successMsg, 'success');
      } catch {
        showToast('Unable to access clipboard. Please copy manually.', 'info');
      }
    },
    [showToast]
  );

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-orb ambient-orb--cyan" />
        <div className="ambient-orb ambient-orb--violet" />
        <div className="ambient-orb ambient-orb--blue" />
      </div>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        onDownloadResume={handleDownloadResume}
      />

      <main id="main-content">
        <Hero onDownloadResume={handleDownloadResume} onPlaceholderLink={handlePlaceholderLink} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements onPlaceholderLink={handlePlaceholderLink} />
        <Contact onCopy={handleCopy} onPlaceholderLink={handlePlaceholderLink} />
      </main>

      <Footer onPlaceholderLink={handlePlaceholderLink} />
      <BackToTop />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
