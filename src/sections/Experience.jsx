import { CheckCircle2, Building2 } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { MetaIcon } from '../components/Icons';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Internship Experience"
            title="Hands-on learning through structured internships"
            subtitle="Practical exposure across AI/ML, Generative AI workflows, software development, debugging, Data Structures, and Git-based collaboration."
            align="center"
          />
        </ScrollReveal>

        <div className="timeline">
          {INTERNSHIPS.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 80} className="timeline__item">
              <div className="timeline__node" aria-hidden="true">
                <span className="timeline__node-dot" />
              </div>

              <article className="glass-card timeline__card">
                <div className="timeline__header">
                  <div className="timeline__role-wrap">
                    <div className="timeline__icon">
                      <MetaIcon name={item.icon} size={22} />
                    </div>
                    <div>
                      <h3 className="timeline__role">{item.role}</h3>
                      {item.organization && (
                        <p className="timeline__org">
                          <Building2
                            size={14}
                            style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }}
                            aria-hidden="true"
                          />
                          {item.organization}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="timeline__type-badge">{item.type}</span>
                </div>

                <ul className="timeline__list">
                  {item.responsibilities.map((point, pIdx) => (
                    <li key={pIdx}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="timeline__tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tech-badge">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
