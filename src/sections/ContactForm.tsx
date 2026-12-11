import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send } from 'lucide-react'
import { portfolio } from '../data/portfolio'

const schema = z.object({
  name: z.string().trim().min(1, 'Enter your name.').max(100),
  email: z.email('Enter a valid email address.').max(254),
  subject: z.string().trim().min(1, 'Enter a subject.').max(150),
  message: z.string().trim().min(1, 'Enter a message.').max(4000),
})

const fields = [
  { name: 'name', label: 'Name', autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'Email', autoComplete: 'email', maxLength: 254 },
  { name: 'subject', label: 'Subject', maxLength: 150 },
  { name: 'message', label: 'Message', maxLength: 4000 },
] as const
const service = import.meta.env.VITE_EMAILJS_SERVICE_ID
const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const emailConfigured = Boolean(service && template && publicKey)
const emailLink = portfolio.contact.find(({ href }) => href.startsWith('mailto:'))?.href

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) })
  const [status, setStatus] = useState('')

  async function send(values: z.infer<typeof schema>) {
    if (!emailConfigured) {
      if (!emailLink) {
        setStatus('No contact email is available. Your draft is still here.')
        return
      }
      const body = `Name: ${values.name}\r\nEmail: ${values.email}\r\n\r\n${values.message}`
      window.location.href = `${emailLink}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
      setStatus('Send the draft from your email app. Your message is still here if the app doesn’t open.')
      return
    }
    setStatus('')
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id: service, template_id: template, user_id: publicKey, template_params: values }),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Email service rejected the request')
      reset()
      setStatus('The email service accepted your message.')
    } catch {
      setStatus('The email service could not confirm your message. Your draft is still here.')
    }
  }

  return <form className="contact-form" noValidate onSubmit={handleSubmit(send)}>
    {fields.map(({ name, label, maxLength, ...options }) => {
      const input = { id: `contact-${name}`, maxLength, required: true, 'aria-invalid': !!errors[name],
        'aria-describedby': errors[name] ? `error-${name}` : undefined, ...register(name) }
      return <div className={`form-field field-${name}`} key={name}>
        <label htmlFor={input.id}>{label}</label>
        {name === 'message' ? <textarea {...input} rows={5} /> : <input {...input}
          type={name === 'email' ? 'email' : 'text'} autoComplete={'autoComplete' in options ? options.autoComplete : undefined} />}
        {errors[name] && <p className="form-error" id={`error-${name}`} role="alert">{errors[name]?.message}</p>}
      </div>
    })}
    {!emailConfigured && <p className="form-notice meta">Opens a draft in your email app.</p>}
    <button type="submit" className="action action-primary" disabled={isSubmitting}>
      {emailConfigured ? (isSubmitting ? 'Sending…' : 'Send Message') : 'Open Email Draft'} <Send size={17} aria-hidden="true" />
    </button>
    <p className="form-status" role="status">{status}</p>
  </form>
}
