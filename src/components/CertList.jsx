import { CERTIFICATIONS, CERT_ICON_PATHS } from '../data/certifications'
import { useInView } from '../hooks/useInView'

// Static certifications-with-meaning grid. Used full-size on the
// Manufacturing page and again ("logo row repeats") on the Partner page.
export default function CertList() {
  const { ref, isVisible } = useInView()

  return (
    <div className="cert-grid" ref={ref}>
      {CERTIFICATIONS.map((cert, i) => (
        <div
          className={`cert-chip reveal ${isVisible ? 'is-visible' : ''}`}
          key={cert.name}
          style={{ transitionDelay: `${i * 70}ms` }}
        >
          <span className="cert-chip__icon" style={{ background: cert.color }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
              <path d={CERT_ICON_PATHS[cert.icon]} />
            </svg>
          </span>
          <span>
            <span className="cert-chip__name">{cert.name}</span>
            <p className="cert-chip__meaning">{cert.meaning}</p>
          </span>
        </div>
      ))}
    </div>
  )
}
