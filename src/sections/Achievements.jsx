import { Github, ExternalLink } from 'lucide-react';
import { ACHIEVEMENTS, PERSONAL_INFO } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { MetaIcon, TechIcon } from '../components/Icons';

export default function Achievements({ onPlaceholderLink }) {
  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Achievements"
            title="Coding practice and academic engagement"
            subtitle="Consistent effort across problem-solving platforms, project presentations, and collaborative college activities."
          />
        </ScrollReveal>

        <div className="achievements__grid">
          {ACHIEVEMENTS.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 55}>
              <article className="glass-card achievement-card" style={{ height: '100%' }}>
                <div className="achievement-card__icon">
                  <MetaIcon name={item.icon} size={20} />
                </div>
                <h3 className="achievement-card__title">{item.title}</h3>
                <p className="achievement-card__desc">{item.description}</p>
              </article>
            </ScrollReveal>
          ))}

          <ScrollReveal delay={280}>
            <article className="glass-card achievement-card achievement-card--profiles" style={{ height: '100%' }}>
              <div>
                <h3 className="achievement-card__title" style={{ marginBottom: 8 }}>
                  Coding Profiles
                </h3>
                <p className="achievement-card__desc">
                  Explore my code repositories on GitHub or connect my LeetCode profile URL as practice continues.
                </p>
              </div>
              <div className="profile-links">
                <a
                  href={PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <Github size={15} aria-hidden="true" />
                  GitHub
                  <ExternalLink size={12} aria-hidden="true" />
                </a>

                {PERSONAL_INFO.social.leetcode ? (
                  <a
                    href={PERSONAL_INFO.social.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary btn--sm"
                  >
                    <TechIcon name="leetcode" size={15} />
                    LeetCode
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => onPlaceholderLink('LeetCode')}
                    title="Add your LeetCode URL in src/data/portfolioData.js"
                  >
                    <TechIcon name="leetcode" size={15} />
                    LeetCode (Add URL)
                  </button>
                )}
              </div>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
