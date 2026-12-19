import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

// Netlify Forms name. A matching hidden form in index.html lets Netlify detect the fields.
const FORM_NAME = 'brochure-download'
const STORAGE_KEY = 'xsq-brochure-lead'

const PROJECT_LOGOS = {
  'Nava Harihara': '/assets/nava-harihara-logo.webp',
  'Nava Manchanballe': '/assets/nava-manchanabelle-logo.webp',
  'Nava Kandavara': '/assets/nava-kandwara-logo.webp',
}

const readSaved = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

const startDownload = (href, fileName) => {
  const link = document.createElement('a')
  link.href = href
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
}

/**
 * A "Download Brochure" button that first asks for name, phone and (optional) email,
 * records the lead with Netlify Forms, then downloads the PDF.
 */
const BrochureButton = ({ href, fileName, project, className, style, children }) => {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const firstInput = useRef(null)
  const trigger = useRef(null)

  const openForm = (e) => {
    e.preventDefault()
    const saved = readSaved()
    setForm({ name: saved.name || '', phone: saved.phone || '', email: saved.email || '' })
    setError('')
    setOpen(true)
  }

  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    firstInput.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') close() }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const phone = form.phone.trim()
    const email = form.email.trim()

    if (!name) return setError('Please enter your name.')
    if (phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid phone number.')
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Please enter a valid email, or leave it blank.')

    setError('')
    setSubmitting(true)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ name, phone, email }))
    } catch { /* storage unavailable; the form still works */ }

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': FORM_NAME, name, phone, email, project }).toString(),
      })
      if (!res.ok) console.error('Brochure lead not recorded:', res.status)
    } catch (err) {
      console.error('Brochure lead not recorded:', err)
    }

    // The visitor gets the brochure even if recording the lead failed.
    startDownload(href, fileName)
    setSubmitting(false)
    close()
  }

  const titleId = `brochure-title-${fileName}`

  return (
    <>
      <a
        ref={trigger}
        href={href}
        onClick={openForm}
        aria-label="Download Brochure"
        title="Download Brochure"
        className={className}
        style={style}
      >
        {children}
      </a>

      {open && createPortal(
        <div className="brochure-modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }} data-lenis-prevent>
          <div className="brochure-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
            <button type="button" className="brochure-modal-close" onClick={close} aria-label="Close">&times;</button>
            <h2 id={titleId} className="brochure-modal-title">Download Brochure</h2>
            {PROJECT_LOGOS[project]
              ? <img src={PROJECT_LOGOS[project]} alt={project} className="brochure-modal-logo" />
              : <p className="brochure-modal-sub">{project}</p>}

            <form onSubmit={handleSubmit} noValidate>
              <label className="brochure-field">
                <span>Name*</span>
                <input ref={firstInput} name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} required />
              </label>
              <label className="brochure-field">
                <span>Phone Number*</span>
                <input name="phone" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={handleChange} required />
              </label>
              <label className="brochure-field">
                <span>Email <em>(optional)</em></span>
                <input name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} />
              </label>

              {error && <p className="brochure-error" role="alert">{error}</p>}

              <button type="submit" className="brochure-submit" disabled={submitting}>
                {submitting ? 'Please wait…' : 'Download'}
              </button>
            </form>
          </div>
        </div>,
        document.body
      )}

      <style>{`
        .brochure-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 10000;
          background: rgba(30, 20, 18, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .brochure-modal {
          position: relative;
          width: 100%;
          max-width: 440px;
          background: #687D5F;
          color: #FFFFFF;
          padding: 2.5rem 2rem 2rem;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
          text-align: left;
        }
        .brochure-modal-close {
          position: absolute;
          top: 0.5rem;
          right: 0.75rem;
          background: none;
          border: 0;
          font-size: 2rem;
          line-height: 1;
          color: #FFFFFF;
          cursor: pointer;
          padding: 0.25rem 0.5rem;
        }
        .brochure-modal-title {
          font-family: 'MontserratSemiBold', 'Montserrat', sans-serif;
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
          color: #FFFFFF;
        }
        .brochure-modal-logo {
          display: block;
          height: 56px;
          width: auto;
          max-width: 100%;
          margin: 1rem 0 1.75rem;
        }
        .brochure-modal-sub {
          font-family: 'MontserratRegular', 'Montserrat', sans-serif;
          font-size: 0.95rem;
          color: #F3793C;
          margin: 0.35rem 0 1.5rem;
        }
        .brochure-field {
          display: block;
          margin-bottom: 1rem;
        }
        .brochure-field span {
          display: block;
          font-family: 'MontserratSemiBold', 'Montserrat', sans-serif;
          font-size: 0.8rem;
          letter-spacing: 0.04em;
          margin-bottom: 0.35rem;
          color: #FFFFFF;
        }
        .brochure-field em {
          font-style: normal;
          font-family: 'MontserratRegular', 'Montserrat', sans-serif;
          opacity: 0.9;
        }
        .brochure-field input {
          width: 100%;
          font-family: 'MontserratRegular', 'Montserrat', sans-serif;
          font-size: 1rem;
          color: #4E2520;
          background: #FFFFF3;
          border: 1px solid transparent;
          padding: 0.75rem 0.85rem;
          outline: none;
        }
        .brochure-field input:focus {
          border-color: #FFFFFF;
          box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.45);
        }
        .brochure-error {
          font-family: 'MontserratRegular', 'Montserrat', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          color: #FFFFFF;
          background: rgba(78, 37, 32, 0.45);
          padding: 0.5rem 0.75rem;
          margin: 0 0 1rem;
        }
        .brochure-submit {
          width: 100%;
          margin-top: 0.5rem;
          padding: 0.95rem 1rem;
          background: #FFFFF3;
          color: #4E2520;
          border: 0;
          font-family: 'MontserratSemiBold', 'Montserrat', sans-serif;
          font-size: 1rem;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }
        .brochure-submit:hover { background: #B7C6A9; }
        .brochure-submit:disabled { opacity: 0.7; cursor: default; }
      `}</style>
    </>
  )
}

export default BrochureButton
