import { BadgeCheck, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import { TechIcon } from '../components/Icons';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Certifications"
            title="Verified training and coursework credentials"
            subtitle="Structured certifications reinforcing Python programming, Data Structures and Algorithms, and JavaScript fundamentals."
          />
        </ScrollReveal>

        <div className="certs__grid">
          {CERTIFICATIONS.map((cert, idx) => (
            <ScrollReveal key={cert.id} delay={idx * 65}>
              <article className="glass-card cert-card">
                <div className={`cert-card__icon cert-card__icon--${cert.accent}`}>
                  <TechIcon name={cert.icon} size={24} />
                </div>

                <div className="cert-card__body">
                  <h3 className="cert-card__title">{cert.title}</h3>
                  <p className="cert-card__issuer">
                    <BadgeCheck size={15} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} aria-hidden="true" />
                    <span>{cert.issuer}</span>
                  </p>
                  {cert.certificateUrl && (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost btn--sm cert-card__link"
                    >
                      View Certificate
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
