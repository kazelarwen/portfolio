'use client'

import { useActionState, useState, type ChangeEvent } from 'react'
import { sendContact } from '../app/contact-action'

const initialValues = { 'first-name': '', 'last-name': '', email: '', phone: '', message: '' }

export function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [result, formAction, pending] = useActionState(async (_previous: Awaited<ReturnType<typeof sendContact>> | null, form: FormData) => {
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
      <div hidden>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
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