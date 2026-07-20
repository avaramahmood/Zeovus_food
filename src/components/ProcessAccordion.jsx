import { useState } from 'react'
import { PROCESS_GROUPS } from '../data/processGroups'

// Expand/collapse process cards, grouped into Sourcing / Processing
// technologies / Quality & trust / Scale & export (per brief), so the page
// reads as a system rather than a flat list.
export default function ProcessAccordion() {
  const [openKey, setOpenKey] = useState(PROCESS_GROUPS[0].items[0].key)

  return (
    <div className="accordion">
      {PROCESS_GROUPS.map((group) => (
        <div className="accordion-group" key={group.key}>
          <p className="accordion-group__label">{group.label}</p>
          {group.items.map((item) => {
            const isOpen = openKey === item.key
            return (
              <div className={`accordion-item ${isOpen ? 'is-open' : ''}`} key={item.key}>
                <button
                  type="button"
                  className="accordion-item__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenKey(isOpen ? null : item.key)}
                >
                  {item.hook}
                  <span className="accordion-item__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div className="accordion-item__panel">
                  <div className="accordion-item__panel-inner">
                    <p>{item.body}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
