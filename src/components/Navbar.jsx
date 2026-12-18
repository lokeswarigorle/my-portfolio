import { useEffect, useState } from 'react';
import { Download, Menu, X, ChevronRight } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ theme, onToggleTheme, activeSection, onDownloadResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#home" className="navbar__brand" aria-label={`${PERSONAL_INFO.fullName} home`}>
            <span className="navbar__logo" aria-hidden="true">
              <span>{PERSONAL_INFO.initials}</span>
            </span>
            <span className="navbar__brand-text">
              <span className="navbar__brand-name">{PERSONAL_INFO.fullName}</span>
              <span className="navbar__brand-role">Software Engineer</span>
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`navbar__link ${
                      activeSection === link.id ? 'navbar__link--active' : ''
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              className="btn btn--secondary btn--sm navbar__resume-btn"
              onClick={onDownloadResume}
            >
              <Download size={15} aria-hidden="true" />
              Resume
            </button>
            <button
              type="button"
              className="icon-btn icon-btn--sm navbar__hamburger"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-nav ${mobileOpen ? 'mobile-nav--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <ul className="mobile-nav__list">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                tabIndex={mobileOpen ? 0 : -1}
                className={`mobile-nav__link ${
                  activeSection === link.id ? 'mobile-nav__link--active' : ''
                }`}
                onClick={handleLinkClick}
              >
                <span>{link.label}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          tabIndex={mobileOpen ? 0 : -1}
          className="btn btn--primary"
          style={{ width: '100%' }}
          onClick={() => {
            setMobileOpen(false);
            onDownloadResume();
          }}
        >
          <Download size={16} aria-hidden="true" />
          Download Resume
        </button>
      </div>
    </>
  );
}
