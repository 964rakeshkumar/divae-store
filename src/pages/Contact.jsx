import { useState } from 'react'
import { ContactDetails } from '../components/ContactLinks'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="page">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h1>Write to us</h1>
        <p className="lede">
          A question, a note, a hello. We would be glad to hear from you.
        </p>

        <div className="contact-grid" style={{ marginTop: 40 }}>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="6" required />
            </div>
            <button className="btn btn-primary" type="submit">
              Send message
            </button>
            {sent ? (
              <p className="success">Thank you. [Contact form — to be connected]</p>
            ) : (
              <p className="form-note">[Contact form — to be connected]</p>
            )}
          </form>

          <aside className="contact-card">
            <h2>Find us</h2>
            <ContactDetails />
          </aside>
        </div>
      </div>
    </div>
  )
}
