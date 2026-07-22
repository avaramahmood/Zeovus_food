import VideoHero from '../components/VideoHero'
import TraitCards from '../components/TraitCards'
import ProcessGallery from '../components/ProcessGallery'
import Pipeline from '../components/Pipeline'
import EnquiryForm from '../components/EnquiryForm'
import {
  PARTNERSHIP_TRAITS,
  WHY_ZEOVUS,
  WHY_ZEOVUS_LAYOUT,
  WHY_ZEOVUS_CANVAS_HEIGHT,
  HOW_IT_WORKS,
} from '../data/partnerOptions'
import { useInView } from '../hooks/useInView'

export default function PartnerPage() {
  const why = useInView()
  const how = useInView()
  const form = useInView()

  return (
    <>
      <VideoHero
        id="partner"
        kicker="We build"
        line2="what"
        line2Width={1.9}
        line3Lead="you"
        line3Word="sell."
        line3Width={4.9}
      />

      <TraitCards
        id="options"
        eyebrow="Partnership options"
        heading="Four ways to work with us."
        items={PARTNERSHIP_TRAITS}
      />

      <section className="process-section" ref={why.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${why.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow process-section__eyebrow">Why Zeovus</p>
            <h2 className="section-heading process-section__heading">
              Six reasons brands manufacture with us.
            </h2>
          </div>
        </div>
        <ProcessGallery items={WHY_ZEOVUS} layout={WHY_ZEOVUS_LAYOUT} canvasHeight={WHY_ZEOVUS_CANVAS_HEIGHT} />
      </section>

      <section className="page-section" ref={how.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${how.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">How it works</p>
            <h2 className="section-heading">From brief to shelf.</h2>
          </div>
        </div>
        <Pipeline steps={HOW_IT_WORKS} />
      </section>

      <section className="page-section page-section--tint" ref={form.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${form.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">Get in touch</p>
            <h2 className="section-heading">
              Tell us what you&rsquo;re building — we&rsquo;ll tell you how fast we can
              manufacture it.
            </h2>
          </div>
          <div className={`reveal reveal-delay-1 ${form.isVisible ? 'is-visible' : ''}`}>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}
