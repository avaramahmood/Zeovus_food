import { Fragment } from 'react'
import './Pipeline.css'

// "How it works" pipeline (Partner page) — 5 big image cards, fixed straight
// (no tilt) in strict left-to-right order, joined by arrows so the row reads
// as a single flow rather than a grid. Same rounded, shadowed tile language
// as ProcessGallery's image tiles (Manufacturing).
export default function Pipeline({ steps }) {
  return (
    <div className="pipeline">
      {steps.map((step, i) => (
        <Fragment key={step.label}>
          <div className="pipeline__step">
            <div className="pipeline__card">
              <img className="pipeline__media-img" src={step.src} alt={step.media.replace(/^IMAGE:\s*/i, '')} />
              <span className="pipeline__num">{i + 1}</span>
            </div>
            <p className="pipeline__label">{step.label}</p>
          </div>

          {i < steps.length - 1 && (
            <svg
              className="pipeline__arrow"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6 3v18l16-9Z" />
            </svg>
          )}
        </Fragment>
      ))}
    </div>
  )
}
