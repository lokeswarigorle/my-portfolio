import { ArrowRight, Download, Github, Mail, Linkedin, Code2, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero({ onDownloadResume, onPlaceholderLink }) {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content hero-enter">
          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>B.Tech CSE 2026 &bull; Open to Software Engineering Roles</span>
          </div>

          <p className="hero__greeting">Hi, I&apos;m {PERSONAL_INFO.fullName}</p>
          <h1 className="hero__title">
            <span className="gradient-text">{PERSONAL_INFO.headline}</span>
          </h1>
          <p className="hero__role">{PERSONAL_INFO.subHeadline}</p>
          <p className="hero__intro">{PERSONAL_INFO.heroIntro}</p>

          <div className="hero__cta-row">
            <a href="#projects" className="btn btn--primary">
              Explore My Projects
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <button type="button" className="btn btn--secondary" onClick={onDownloadResume}>
              <Download size={17} aria-hidden="true" />
              Download Resume
            </button>
          </div>

          <div className="hero__socials">
            <span className="hero__socials-label">Connect:</span>
            <a
              href={PERSONAL_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="Visit Lokeswari Gorle on GitHub"
            >
              <Github size={17} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="hero__social-link"
              aria-label="Email Lokeswari Gorle"
            >
              <Mail size={17} aria-hidden="true" />
              <span>Email</span>
            </a>
            {PERSONAL_INFO.social.linkedin ? (
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="Visit Lokeswari Gorle on LinkedIn"
              >
                <Linkedin size={17} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <button
                type="button"
                className="hero__social-link hero__social-link--placeholder"
                onClick={() => onPlaceholderLink('LinkedIn')}
                aria-label="LinkedIn profile placeholder"
                title="Add your LinkedIn URL in src/data/portfolioData.js"
              >
                <Linkedin size={17} aria-hidden="true" />
                <span>LinkedIn (Add URL)</span>
              </button>
            )}
          </div>
        </div>

        <div className="hero__visual hero-enter hero-enter--delay-2">
          <div className="hero__portrait-wrap">
            <div className="hero__portrait-glow" aria-hidden="true" />

            <div className="hero__float-chip hero__float-chip--top">
              <Code2 size={18} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
              <div>
                <span>Python &amp; Django</span>
                <span className="hero__float-sub">Backend &amp; SQL</span>
              </div>
            </div>

            <div className="hero__portrait-frame">
              <div className="hero__portrait-inner">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={`Portrait of ${PERSONAL_INFO.fullName}, Aspiring Software Engineer`}
                  className="hero__portrait-img"
                />
                <div className="hero__portrait-overlay" aria-hidden="true" />
              </div>
            </div>

            <div className="hero__float-chip hero__float-chip--bottom">
              <Sparkles size={18} style={{ color: 'var(--accent-violet)' }} aria-hidden="true" />
              <div>
                <span>CGPA 8.12 / 10</span>
                <span className="hero__float-sub">B.Tech CSE &bull; 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
