'use client'

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { Send } from 'lucide-react'

const configuredKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim()
const key = configuredKey === 'YOUR_ACCESS_KEY_HERE' ? undefined : configuredKey
const unavailable = 'The contact form is unavailable. Please use one of the social links.'

const fadeDuration = 250
const countdownDuration = 4000
const successTiming = {
  '--contact-success-fade': fadeDuration + 'ms',
  '--contact-success-countdown': countdownDuration + 'ms',
} as CSSProperties

type Phase = 'idle' | 'sending' | 'sent' | 'unavailable'

export function ContactForm() {
  const busy = useRef(false)
  const [phase, setPhase] = useState<Phase>('idle')
  const [error, setError] = useState('')
  const pending = phase === 'sending'
  const sent = phase === 'sent'
  const serviceUnavailable = !key || phase === 'unavailable'

  useEffect(() => {
    if (!sent) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => {
      busy.current = false
      setPhase('idle')
    }, countdownDuration + (reduce ? 0 : fadeDuration * 2))
    return () => window.clearTimeout(timer)
  }, [sent])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (serviceUnavailable || busy.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const read = (name: string) => String(data.get(name) ?? '').trim()
    const first = read('first-name')
    const last = read('last-name')
    const email = read('email')
    const message = read('message')
    const phone = read('phone')

    if (data.has('botcheck') || !first || !last || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Check your name, email, and message.')
      return
    }

    busy.current = true
    setPhase('sending')
    setError('')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          access_key: key,
          subject: 'New portfolio message',
          name: first + ' ' + last,
          email,
          ...(phone ? { phone } : {}),
          message,
        }),
      })
      const result = await response.json().catch(() => null)
      const invalidKey = response.status === 400 && typeof result?.message === 'string'
        && /^invalid (?:form[_ ]id\/)?access[_ ]key\b/i.test(result.message)
      if (response.status === 401 || response.status === 403 || invalidKey) {
        busy.current = false
        setPhase('unavailable')
        return
      }
      if (!response.ok || result?.success !== true) throw new Error('Delivery failed')

      form.reset()
      setPhase('sent')
    } catch {
      busy.current = false
      setPhase('idle')
      setError('Your message could not be sent. Please try again or use one of the social links.')
    }
  }

  return <form className="contact-form" onSubmit={submit} aria-busy={pending}>
    <fieldset disabled={pending || sent}>
      <div className="form-names">
        <label>First name<input name="first-name" autoComplete="given-name" maxLength={80} required /></label>
        <label>Last name<input name="last-name" autoComplete="family-name" maxLength={80} required /></label>
      </div>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label><span>Phone number <span className="optional">(optional)</span></span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="Enter your phone number" maxLength={64} />
      </label>
      <label>What would you like to talk about?<textarea name="message" rows={4} maxLength={4000} required /></label>
      <label hidden>Website<input type="checkbox" name="botcheck" autoComplete="off" tabIndex={-1} /></label>
      <p className="form-note">{serviceUnavailable ? unavailable : 'Your message will be sent to my inbox.'}</p>
      <button type="submit" className="button button-light" disabled={serviceUnavailable || pending || sent}>{pending ? 'Sending…' : 'Send message'}<Send size={16} aria-hidden /></button>
    </fieldset>
    <p role="alert" className="status-error">{error}</p>
    <p role="status" className="sr-only">{sent ? 'Message Sent' : ''}</p>
    {sent && <div className="contact-success" style={successTiming} aria-hidden="true">
      <svg className="contact-success-check" width="28" height="20" viewBox="0 0 14 10" shapeRendering="crispEdges">
        <path fill="currentColor" d="M0 4h2v2H0z M2 6h2v2H2z M4 8h2v2H4z M6 6h2v2H6z M8 4h2v2H8z M10 2h2v2h-2z M12 0h2v2h-2z" />
      </svg>
      <p className="pixel">Message Sent</p>
      <svg className="contact-success-timer" width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2">
        <circle className="contact-success-track" cx="13" cy="13" r="11" />
        <circle className="contact-success-countdown" cx="13" cy="13" r="11" pathLength="100" />
      </svg>
    </div>}
  </form>
}
