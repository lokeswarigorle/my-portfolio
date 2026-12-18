import { useEffect } from 'react';
import { X, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import ProjectPreview from './ProjectPreview';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="icon-btn icon-btn--sm modal__close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="modal__preview">
          <ProjectPreview project={project} />
        </div>

        <div className="modal__content">
          <span className="project-card__category">{project.category}</span>
          <h3 id="project-modal-title" className="modal__title">
            {project.title}
          </h3>
          <p className="modal__desc">{project.fullDescription}</p>

          <h4 className="modal__section-title">Key Features</h4>
          <ul className="modal__features">
            {project.features.map((feature, idx) => (
              <li key={idx}>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <h4 className="modal__section-title">Technology Stack</h4>
          <div className="project-card__tech" style={{ marginBottom: '22px' }}>
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>

          <div className="modal__actions">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <Github size={15} aria-hidden="true" />
                Source Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                <ExternalLink size={15} aria-hidden="true" />
                View Project
              </a>
            )}
            <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
