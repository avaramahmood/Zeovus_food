import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ProcessAccordion from '../components/ProcessAccordion'
import CertList from '../components/CertList'
import { useInView } from '../hooks/useInView'

export default function ManufacturingPage() {
  const process = useInView()
  const certs = useInView()

  return (
    <>
      <PageHero
        variant="manufacturing"
        eyebrow="This is where trust is built."
        title="We are a manufacturing company that happens to sell food."
        sub="Every product carries the Zeovus Quality Assurance seal — engineered by our R&D team, scaled by our manufacturing lines. Innovation and manufacturing are the same department here."
      />

      <section className="page-section" ref={process.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${process.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">How it&rsquo;s built</p>
            <h2 className="section-heading">Sourcing to shipment, one system.</h2>
          </div>
          <div className={`reveal reveal-delay-1 ${process.isVisible ? 'is-visible' : ''}`}>
            <ProcessAccordion />
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" ref={certs.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${certs.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">Certifications</p>
            <h2 className="section-heading">Trust, verified.</h2>
          </div>
          <CertList />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2.5rem' }}>
            <Link to="/partner" className="btn btn--primary">
              Partner with us
            </Link>
            <button type="button" className="btn btn--outline">
              Download our capability overview
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
