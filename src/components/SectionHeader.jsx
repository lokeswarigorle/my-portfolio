export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <div className={`section-header ${align === 'center' ? 'section-header--center' : ''}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
