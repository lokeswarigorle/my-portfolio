import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { CategoryIcon, TechIcon } from '../components/Icons';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Technical Skills"
            title="Core technologies and engineering fundamentals"
            subtitle="Organized strictly around the languages, frameworks, databases, tools, and Computer Science principles I have studied and applied."
          />
        </ScrollReveal>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category, idx) => (
            <ScrollReveal
              key={category.id}
              delay={idx * 55}
              className={category.id === 'core-cs' ? 'skill-card--full' : ''}
            >
              <article className="glass-card skill-card">
                <div className="skill-card__head">
                  <div className={`skill-card__icon skill-card__icon--${category.accent}`}>
                    <CategoryIcon id={category.id} size={20} />
                  </div>
                  <div>
                    <h3 className="skill-card__title">{category.title}</h3>
                    <p className="skill-card__desc">{category.description}</p>
                  </div>
                </div>

                <div className="skill-chips">
                  {category.skills.map((skill) => (
                    <span key={`${category.id}-${skill.name}`} className="skill-chip">
                      <span className="skill-chip__icon">
                        <TechIcon name={skill.icon} size={16} />
                      </span>
                      <span>{skill.name}</span>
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
