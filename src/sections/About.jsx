import { MapPin, GraduationCap, Mail, Code2 } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS, PERSONAL_INFO } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { MetaIcon } from '../components/Icons';

export default function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="About Me"
            title="Engineering foundations built with curiosity and discipline"
            subtitle="A recent Computer Science graduate focused on writing reliable Python software, designing clean relational databases, and growing into a well-rounded Software Engineer."
          />
        </ScrollReveal>

        <div className="about__grid">
          <ScrollReveal>
            <article className="glass-card about__story">
              <blockquote className="about__summary-quote">
                &ldquo;{PERSONAL_INFO.summary}&rdquo;
              </blockquote>
              <div className="about__paragraphs">
                {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="about__cards">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.id} className="glass-card info-card">
                  <div className="info-card__icon">
                    <MetaIcon name={item.icon} size={22} />
                  </div>
                  <div>
                    <h3 className="info-card__title">{item.label}</h3>
                    <p className="info-card__detail">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={140} className="about__meta-strip glass-card">
            <span className="about__meta-item">
              <MapPin size={17} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </span>
            <span className="about__meta-item">
              <GraduationCap size={17} style={{ color: 'var(--accent-violet)' }} aria-hidden="true" />
              <span>SRK Institute of Technology, Vijayawada</span>
            </span>
            <span className="about__meta-item">
              <Code2 size={17} style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
              <span>Python &bull; Django &bull; MySQL &bull; React.js</span>
            </span>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="about__meta-item">
              <Mail size={17} style={{ color: 'var(--accent-cyan)' }} aria-hidden="true" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
