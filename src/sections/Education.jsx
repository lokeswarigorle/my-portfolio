import { GraduationCap, Building2, Calendar, Landmark } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';

export default function Education() {
  return (
    <section id="education" className="section section--alt">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Education"
            title="Academic background"
            subtitle="Formal Computer Science engineering foundation preparing me for software development roles."
            align="center"
          />
        </ScrollReveal>

        {EDUCATION.map((edu) => (
          <ScrollReveal key={edu.id} delay={80}>
            <article className="glass-card education-card">
              <div className="education-card__top">
                <div className="education-card__identity">
                  <div className="education-card__icon">
                    <GraduationCap size={26} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="education-card__degree">{edu.degree}</h3>
                    <p className="education-card__branch">{edu.branch}</p>
                  </div>
                </div>

                <div className="education-card__score">
                  <span className="education-card__score-label">{edu.scoreLabel}</span>
                  <span className="education-card__score-value">{edu.scoreValue}</span>
                </div>
              </div>

              <div className="education-card__grid">
                <div className="education-card__meta">
                  <span className="education-card__meta-label">
                    <Building2 size={13} aria-hidden="true" />
                    College
                  </span>
                  <span className="education-card__meta-value">{edu.institution}</span>
                </div>

                <div className="education-card__meta">
                  <span className="education-card__meta-label">
                    <Calendar size={13} aria-hidden="true" />
                    Duration
                  </span>
                  <span className="education-card__meta-value">{edu.duration}</span>
                </div>

                <div className="education-card__meta">
                  <span className="education-card__meta-label">
                    <Landmark size={13} aria-hidden="true" />
                    Affiliation
                  </span>
                  <span className="education-card__meta-value">{edu.affiliation}</span>
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
