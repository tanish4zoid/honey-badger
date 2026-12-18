'use client'

import { useState, type FormEvent } from 'react'

export default function ContactForm() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `Name: ${f.get('name')}\nOrganisation / Unit: ${f.get('org')}\nEmail: ${f.get('email')}\n\n${f.get('message')}`
    window.location.href = `mailto:info@honeybadgerttps.com?subject=${encodeURIComponent('Enquiry from ' + f.get('name'))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <input name="name" placeholder="Name" aria-label="Name" required />
        <input name="org" placeholder="Organisation / Unit" aria-label="Organisation / Unit" />
      </div>
      <input name="email" type="email" placeholder="Email" aria-label="Email" required />
      <textarea name="message" placeholder="Tell us about your requirement" aria-label="Requirement" rows={4} required />
      <div className="form-foot">
        <button type="submit" className="btn btn-dark">Send enquiry <span aria-hidden="true">→</span></button>
        {sent && <span className="small muted" role="status">Opening your email app…</span>}
      </div>
    </form>
  )
}
