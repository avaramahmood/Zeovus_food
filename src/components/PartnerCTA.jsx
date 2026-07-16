import { useState } from 'react'
import Reveal from './Reveal'
import './PartnerCTA.css'

const INTERESTS = ['Flours', 'Pulses', 'Spices', 'Ready to Eat', 'Distribution']

export default function PartnerCTA() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section partner">
      <div className="container partner__grid">
        <div className="partner__intro">
          <Reveal as="p" className="eyebrow">
            Become A Partner
          </Reveal>
          <Reveal as="h2" delay={1} className="section-heading">
            Bring Zeovus quality to your shelves.
          </Reveal>
          <Reveal as="p" delay={2} className="section-sub partner__lede">
            50+ retail partners across 15+ countries already trust Zeovus.
            Tell us what you&rsquo;re looking for and our team will follow up
            with catalogs, pricing, and samples.
          </Reveal>

          <Reveal delay={3} className="partner__contact">
            <a href="mailto:connect@zeovus.com">connect@zeovus.com</a>
            <span>India · Dubai · London</span>
          </Reveal>
        </div>

        <Reveal delay={2} className="partner__form-wrap">
          {submitted ? (
            <div className="partner__success">
              <h3>Thank you.</h3>
              <p>Your inquiry has been noted. Our partnerships team will reach out shortly.</p>
            </div>
          ) : (
            <form className="partner__form" onSubmit={handleSubmit}>
              <div className="partner__row">
                <label>
                  <span>Full name</span>
                  <input type="text" name="name" required />
                </label>
                <label>
                  <span>Company</span>
                  <input type="text" name="company" />
                </label>
              </div>

              <div className="partner__row">
                <label>
                  <span>Email</span>
                  <input type="email" name="email" required />
                </label>
                <label>
                  <span>Phone</span>
                  <input type="tel" name="phone" />
                </label>
              </div>

              <fieldset className="partner__interests">
                <legend>I&rsquo;m interested in</legend>
                <div className="partner__checks">
                  {INTERESTS.map((item) => (
                    <label key={item} className="partner__check">
                      <input type="checkbox" name="interest" value={item} />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="partner__message">
                <span>Message</span>
                <textarea name="message" rows={4} />
              </label>

              <label className="partner__consent">
                <input type="checkbox" name="consent" required />
                <span>
                  I agree to be contacted by Zeovus Food regarding my inquiry
                  and consent to the processing of my data in line with the
                  Privacy Policy.
                </span>
              </label>

              <button type="submit" className="btn btn--primary">
                Become a Partner
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
