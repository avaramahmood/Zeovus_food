import { useState } from 'react'
import { ENQUIRY_TYPES } from '../data/partnerOptions'

// Defaults to the last type ('General') by position rather than a hardcoded
// index, so adding a type to the list can't silently change the default.
const INITIAL_FIELDS = {
  name: '',
  company: '',
  country: '',
  enquiryType: ENQUIRY_TYPES.at(-1),
  message: '',
}

// UI-only: styled, stateful, shows a client-side confirmation on submit.
// There's no backend in this project, so no network call is made.
export default function EnquiryForm() {
  const [fields, setFields] = useState(INITIAL_FIELDS)
  const [submitted, setSubmitted] = useState(false)

  const update = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="enquiry-form__success">
        <h3>Thanks, {fields.name.split(' ')[0] || 'there'} — we&rsquo;ll be in touch.</h3>
        <p>Our team reviews every brief personally and typically responds within 2 business days.</p>
      </div>
    )
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="enquiry-form__field">
        <label htmlFor="ef-name">Name</label>
        <input id="ef-name" type="text" required value={fields.name} onChange={update('name')} />
      </div>

      <div className="enquiry-form__field">
        <label htmlFor="ef-company">Company</label>
        <input id="ef-company" type="text" required value={fields.company} onChange={update('company')} />
      </div>

      <div className="enquiry-form__field">
        <label htmlFor="ef-country">Country</label>
        <input id="ef-country" type="text" required value={fields.country} onChange={update('country')} />
      </div>

      <div className="enquiry-form__field">
        <label htmlFor="ef-type">Enquiry type</label>
        <select id="ef-type" value={fields.enquiryType} onChange={update('enquiryType')}>
          {ENQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="enquiry-form__field enquiry-form__field--full">
        <label htmlFor="ef-message">Message</label>
        <textarea id="ef-message" required value={fields.message} onChange={update('message')} />
      </div>

      <button type="submit" className="btn btn--primary enquiry-form__submit">
        Send enquiry
      </button>
    </form>
  )
}
