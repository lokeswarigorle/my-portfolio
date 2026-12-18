import { useState } from 'react';
import { CheckCircle2, ExternalLink, Eye, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import ProjectPreview from '../components/ProjectPreview';
import ProjectModal from '../components/ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Featured Projects"
            title="Academic and practical software applications"
            subtitle="Three projects showcasing backend logic, database design, automated PDF workflows, NLP categorization, document integrity hashing, and clean web interfaces."
          />
        </ScrollReveal>

        <div className="projects__grid">
          {PROJECTS.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 75}>
              <article className="glass-card project-card">
                <div className="project-card__preview">
                  <ProjectPreview project={project} />
                </div>

                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span className="project-card__category">{project.category}</span>
                    <span className="project-card__index">#{project.index}</span>
                  </div>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">{project.shortDescription}</p>

                  <ul className="project-card__features">
                    {project.features.map((feature, fIdx) => (
                      <li key={fIdx} className="project-card__feature">
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="project-card__tech">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__footer">
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Eye size={14} aria-hidden="true" />
                      View Details
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--ghost btn--sm"
                      >
                        <Github size={14} aria-hidden="true" />
                        GitHub
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary btn--sm"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        View Project
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
