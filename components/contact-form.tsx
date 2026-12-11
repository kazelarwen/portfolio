'use client'

import { useActionState, useState, type ChangeEvent } from 'react'

type Result = { kind: 'success' | 'error'; message: string }

const initialValues = { 'first-name': '', 'last-name': '', email: '', phone: '', message: '' }
const success: Result = { kind: 'success', message: 'Thanks! Your message was sent.' }
const unavailable: Result = { kind: 'error', message: 'Email is temporarily unavailable. Please try again later or use one of the social links.' }

function readText(form: FormData, name: string) {
  const value = form.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

async function sendContact(form: FormData): Promise<Result> {
  if (form.has('botcheck')) return success

  const name = [readText(form, 'first-name'), readText(form, 'last-name')]
  const email = readText(form, 'email')
  const rawPhone = readText(form, 'phone')
  const phone = rawPhone.replace(/\D/g, '')
  const message = readText(form, 'message')

  if (name.some(part => !part || part.length > 80)
    || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || (rawPhone && (!/^[\d ()-]{1,24}$/.test(rawPhone) || phone.length !== 10))
    || !message || message.length > 4000) {
    return { kind: 'error', message: 'Check your name, email, and message. If you include a phone number, enter 10 digits after +63.' }
  }

  const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim()
  if (!key) return unavailable

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        access_key: key,
        subject: 'New portfolio message',
        name: name.join(' '),
        email,
        ...(phone ? { phone: '+63' + phone } : {}),
        message,
      }),
    })

    if (response.ok && (await response.json())?.success === true) return success
  } catch {
    return unavailable
  }

  return unavailable
}

export function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [result, formAction, pending] = useActionState(async (_previous: Result | null, form: FormData) => {
    const response = await sendContact(form).catch(() => ({
      kind: 'error' as const,
      message: 'The request could not complete. Please try again.',
    }))
    if (response.kind === 'success') setValues(initialValues)
    return response
  }, null)

  function bind(name: keyof typeof initialValues) {
    return {
      name,
      id: name,
      value: values[name],
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = event.target.value
        setValues(current => ({ ...current, [name]: value }))
      },
      readOnly: pending,
    }
  }

  return (
    <form action={formAction} className="flex min-w-0 flex-col gap-[22px] text-[13.5px]" aria-busy={pending}>
      <div className="grid gap-6 min-[561px]:grid-cols-2">
        <label className="grid min-w-0 gap-2">
          First Name
          <input {...bind('first-name')} className="contact-input" autoComplete="given-name" placeholder="Jane" maxLength={80} required />
        </label>
        <label className="grid min-w-0 gap-2">
          Last Name
          <input {...bind('last-name')} className="contact-input" autoComplete="family-name" placeholder="Doe" maxLength={80} required />
        </label>
      </div>
      <label className="grid gap-2">
        Email Address
        <input {...bind('email')} className="contact-input" type="email" autoComplete="email" placeholder="example@email.com" maxLength={254} required />
      </label>
      <label className="grid gap-2">
        Phone Number
        <span className="flex items-center gap-2 border-b border-border text-sm text-secondary focus-within:border-purple">
          <span aria-hidden="true">+63</span>
          <input {...bind('phone')} className="contact-input border-0 text-ink" type="tel" autoComplete="tel-national" placeholder="000 000 0000" maxLength={24} aria-describedby="phone-country-code" />
        </span>
        <span id="phone-country-code" className="sr-only">Optional. Enter 10 digits after +63.</span>
      </label>
      <label className="grid gap-2">
        What would you like to talk about?
        <textarea {...bind('message')} className="contact-input min-h-[90px] resize-y rounded-[10px] border p-3.5" maxLength={4000} placeholder="Enter your text here" required />
      </label>
      <p className="text-secondary">Your message is processed by Web3Forms and sent to my inbox.</p>
      <div hidden>
        <label>Website<input name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" disabled={pending} className="accent-button mt-2 min-h-[54px] text-[15px] shadow-[0_8px_24px_rgb(168_85_247_/_0.30)] disabled:cursor-wait disabled:opacity-75">
        {pending ? 'Sending…' : 'Send'}
      </button>
      <div role="status" className="empty:hidden">
        {!pending && result && <p className={result.kind === 'error' ? 'text-pink' : 'text-ink'}>{result.message}</p>}
      </div>
    </form>
  )
}