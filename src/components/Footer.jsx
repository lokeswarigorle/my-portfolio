import { Github, Mail, Linkedin } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer({ onPlaceholderLink }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand-name">{PERSONAL_INFO.fullName}</div>
            <div className="footer__brand-role">{PERSONAL_INFO.headline}</div>
          </div>

          <ul className="footer__nav" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>

          <div className="footer__socials">
            <a
              href={PERSONAL_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn icon-btn--sm"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github size={17} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="icon-btn icon-btn--sm"
              aria-label="Send email"
              title="Email"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
            {PERSONAL_INFO.social.linkedin ? (
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn icon-btn--sm"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <Linkedin size={17} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                className="icon-btn icon-btn--sm"
                aria-label="LinkedIn placeholder"
                title="LinkedIn URL not set yet"
                onClick={() => onPlaceholderLink('LinkedIn')}
              >
                <Linkedin size={17} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {year} {PERSONAL_INFO.fullName}. All rights reserved.</p>
          <p>Built with React.js, JavaScript, HTML5 &amp; CSS3</p>
        </div>
      </div>
    </footer>
  );
}
