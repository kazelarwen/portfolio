'use client'

import { useRef, useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'

const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim()
const unavailable = 'The contact form is unavailable. Please use one of the social links.'

export function ContactForm() {
  const busy = useRef(false)
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<{ message: string; error: boolean }>()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!key || busy.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const read = (name: string) => String(data.get(name) ?? '').trim()
    const first = read('first-name')
    const last = read('last-name')
    const email = read('email')
    const message = read('message')
    const rawPhone = read('phone')
    const phone = rawPhone.replace(/\D/g, '')

    if (data.has('botcheck') || !first || !last || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      || (rawPhone && (!/^[\d ()-]+$/.test(rawPhone) || phone.length !== 10))) {
      setResult({ error: true, message: 'Check your name, email, and message. If you include a phone number, enter 10 digits after +63.' })
      return
    }

    busy.current = true
    setPending(true)
    setResult(undefined)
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
          ...(phone ? { phone: '+63' + phone } : {}),
          message,
        }),
      })
      if (!response.ok || (await response.json()).success !== true) throw new Error('Delivery failed')
      form.reset()
      setResult({ error: false, message: 'Thanks! Your message was sent.' })
    } catch {
      setResult({ error: true, message: 'Your message could not be sent. Please try again or use one of the social links.' })
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  return <form className="contact-form" onSubmit={submit} aria-busy={pending}>
    <fieldset disabled={pending}>
      <div className="form-names">
        <label>First name<input name="first-name" autoComplete="given-name" maxLength={80} required /></label>
        <label>Last name<input name="last-name" autoComplete="family-name" maxLength={80} required /></label>
      </div>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label><span>Phone number <span className="optional">(optional)</span></span>
        <span className="phone-field"><span aria-hidden>+63</span><input name="phone" type="tel" autoComplete="tel-national" maxLength={24} aria-describedby="phone-help" /></span>
      </label>
      <span id="phone-help" className="sr-only">Enter 10 digits after +63.</span>
      <label>What would you like to talk about?<textarea name="message" rows={4} maxLength={4000} required /></label>
      <label hidden>Website<input type="checkbox" name="botcheck" autoComplete="off" tabIndex={-1} /></label>
      <p className="form-note">{key ? 'Your message is processed by Web3Forms and sent to my inbox.' : unavailable}</p>
      <button type="submit" className="button button-light" disabled={!key || pending}>{pending ? 'Sending…' : 'Send message'}<Send size={16} aria-hidden /></button>
    </fieldset>
    <p role="status" className={result?.error ? 'status-error' : 'status'}>{result?.message}</p>
  </form>
}
