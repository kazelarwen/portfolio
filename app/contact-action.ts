'use server'

import { Resend } from 'resend'

type Result = { kind: 'success' | 'error'; message: string }

const success: Result = { kind: 'success', message: 'Thanks! Your message was sent.' }
const unavailable: Result = { kind: 'error', message: 'Email is temporarily unavailable. Please try again later or use one of the social links.' }

function readText(form: FormData, name: string) {
  const value = form.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function sendContact(form: FormData): Promise<Result> {
  if (readText(form, 'website')) return success

  const firstName = readText(form, 'first-name')
  const lastName = readText(form, 'last-name')
  const email = readText(form, 'email')
  const rawPhone = readText(form, 'phone')
  const phone = rawPhone.replace(/\D/g, '')
  const message = readText(form, 'message')

  if (!firstName || !lastName || firstName.length > 80 || lastName.length > 80
    || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || (rawPhone && (!/^[\d ()-]{1,24}$/.test(rawPhone) || phone.length !== 10))
    || !message || message.length > 4000) {
    return { kind: 'error', message: 'Check your name, email, and message. If you include a phone number, enter 10 digits after +63.' }
  }

  const key = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL
  if (!key || !from || !to) return unavailable

  try {
    const resend = new Resend(key)
    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: 'New portfolio message',
      text: [
        'Name: ' + firstName + ' ' + lastName,
        'Email: ' + email,
        ...(phone ? ['Phone: +63' + phone] : []),
        '',
        message,
      ].join('\n'),
    })

    if (!error && data?.id) return success
    console.error('Contact delivery rejected', error?.name ?? 'missing message ID')
  } catch {
    console.error('Contact delivery request failed')
  }

  return unavailable
}