import { Link } from 'react-router-dom'
import VideoHero from '../components/VideoHero'
import ProcessGallery from '../components/ProcessGallery'
import { useInView } from '../hooks/useInView'

export default function ManufacturingPage() {
  const process = useInView()
  const closing = useInView()

  return (
    <>
      <VideoHero
        video="/Videos/manufacturing.mp4"
        id="manufacturing"
        kicker="Where"
        line2="high volume"
        line3Lead="meets pristine"
        line3Word="quality"
      />

      <section className="process-section" ref={process.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${process.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow process-section__eyebrow">How it&rsquo;s built</p>
            <h2 className="section-heading process-section__heading">
              Sourcing to shipment, one system.
            </h2>
          </div>
        </div>
        <ProcessGallery />
      </section>

      <section className="page-section" ref={closing.ref}>
        <div className="container">
          <blockquote className={`callout-quote reveal ${closing.isVisible ? 'is-visible' : ''}`}>
            <p className="callout-quote__text">
              <span className="callout-quote__mark" aria-hidden="true">&ldquo;</span>
              Every batch that leaves our lines answers to the same standard — the{' '}
              <span className="callout-quote__hl">ZQA</span> standard — whether it&rsquo;s
              ten kilos or ten thousand, because{' '}
              <span className="callout-quote__hl">consistency at scale</span> isn&rsquo;t a
              promise we make, it&rsquo;s a system we built, so that{' '}
              <span className="callout-quote__hl">precision never gets diluted</span> by volume.
              <span className="callout-quote__mark" aria-hidden="true">&rdquo;</span>
            </p>
            <div className="callout-quote__actions">
              <Link to="/partner" className="callout-quote__author">
                <span className="callout-quote__avatar" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 17H7a5 5 0 0 1 0-10h2" />
                    <path d="M15 7h2a5 5 0 0 1 0 10h-2" />
                    <path d="M8 12h8" />
                  </svg>
                </span>
                <span className="callout-quote__name">Partner with us</span>
              </Link>
              <button type="button" className="callout-quote__author">
                <span className="callout-quote__avatar" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v12" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M5 21h14" />
                  </svg>
                </span>
                <span className="callout-quote__name">Download our capability overview</span>
              </button>
            </div>
          </blockquote>
        </div>
      </section>
    </>
  )
}
