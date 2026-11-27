import { useRef, useState, useSyncExternalStore } from 'react'
import contact from '@/data/contact.json'

const subscribe = () => () => {}
const clientReady = () => true
const serverReady = () => false

export default function Contact() {
    const ready = useSyncExternalStore(subscribe, clientReady, serverReady)
    const [status, setStatus] = useState('idle')
    const [error, setError] = useState('')
    const pending = useRef(false)
    const lastAttempt = useRef(0)

    async function submit(event) {
        event.preventDefault()
        const form = event.currentTarget
        if (pending.current || !form.reportValidity()) return
        const data = new FormData(form)
        const params = Object.fromEntries(['name', 'email', 'subject', 'message'].map(key => [key, String(data.get(key) || '').trim()]))
        if (Object.values(params).some(value => !value)) {
            setError('Please complete each field; spaces alone are not enough.')
            setStatus('error')
            return
        }
        if (data.get('website')) {
            setError('The message could not be submitted. Please use LinkedIn to get in touch.')
            setStatus('error')
            return
        }
        if (Date.now() - lastAttempt.current < 30000) {
            setError('Please wait 30 seconds between submission attempts.')
            setStatus('error')
            return
        }
        pending.current = true
        lastAttempt.current = Date.now()
        setError('')
        setStatus('sending')
        try {
            const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'omit',
                referrerPolicy: 'strict-origin-when-cross-origin',
                signal: AbortSignal.timeout(15000),
                body: JSON.stringify({ service_id: contact.serviceId, template_id: contact.templateId, user_id: contact.publicKey, template_params: params }),
            })
            if (!response.ok) {
                setError(response.status === 429 ? 'The message service is busy. Please try again later or contact me on LinkedIn.' : 'Your message could not be sent. Please try again later or contact me on LinkedIn.')
                setStatus('error')
                return
            }
            form.reset()
            setStatus('success')
        } catch {
            setError('Sending could not be confirmed. Please check your connection or contact me on LinkedIn.')
            setStatus('error')
        } finally {
            pending.current = false
        }
    }

    const inputClass = 'mt-2 w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-3 text-gray-900 dark:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary dark:focus-visible:outline-brand-accent'
    return (
        <section id="contact" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
            <span className="section-label">08 / Contact</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Get In Touch<span className="text-brand-accent">.</span></h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl">For software engineering opportunities in Bangladesh, international or remote roles, or to request a CV, send a message or contact me on LinkedIn. Please include the role or project you have in mind. CVs are shared privately.</p>
            <div className="flex flex-wrap gap-6 mt-4">
                <a href="https://www.linkedin.com/in/fayajnakib/" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-brand-primary dark:text-brand-accent underline underline-offset-4">Contact on LinkedIn</a>
                <a href="https://github.com/Fayaj-Nakib" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-brand-primary dark:text-brand-accent underline underline-offset-4">GitHub</a>
            </div>
            <form onSubmit={submit} method="post" aria-label="Contact form" aria-describedby="contact-privacy" className="mt-6 max-w-2xl">
                <fieldset disabled={!ready || status === 'sending'} className="space-y-4">
                    <legend className="sr-only">Send a message. All fields are required.</legend>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <label htmlFor="contact-name" className="block text-sm font-medium text-gray-900 dark:text-white">Name (required)<input id="contact-name" name="name" autoComplete="name" maxLength={100} required className={inputClass} /></label>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-gray-900 dark:text-white">Email (required)<input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required className={inputClass} /></label>
                    </div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-900 dark:text-white">Subject (required)<input id="contact-subject" name="subject" maxLength={200} required className={inputClass} /></label>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-gray-900 dark:text-white">Message (required)<textarea id="contact-message" name="message" rows={6} maxLength={5000} required className={inputClass} /></label>
                    <div className="hidden" aria-hidden="true"><label htmlFor="contact-website">Leave this blank<input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></label></div>
                    <button type="submit" className="min-h-11 rounded-xl bg-brand-primary dark:bg-brand-accent px-6 py-3 font-semibold text-white dark:text-gray-950 disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send message'}</button>
                </fieldset>
                {!ready && <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">The message form requires JavaScript. You can also contact me on LinkedIn.</p>}
                <p role="status" aria-live="polite" className="mt-3 text-sm text-gray-700 dark:text-gray-200">{status === 'sending' ? 'Sending your message…' : status === 'success' ? 'Your message has been submitted. Thank you for getting in touch.' : ''}</p>
                {status === 'error' && <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-300">{error}</p>}
            </form>
            <p id="contact-privacy" className="mt-4 text-sm text-gray-600 dark:text-gray-300 max-w-2xl">When you submit this form, your name, email, subject and message are sent through EmailJS and the connected email provider so I can respond to your enquiry. EmailJS also receives connection information for delivery and abuse prevention. Please do not send passwords, identity documents or other sensitive records. No automatic reply is sent. Read the <a href="https://www.emailjs.com/legal/privacy-policy/" className="underline underline-offset-4">EmailJS privacy policy</a>.</p>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">This static site is hosted on GitHub Pages, which receives connection information when serving pages. Fonts and images are served locally; there is no analytics. Your theme preference is stored in your browser. LinkedIn handles messages under its own privacy policy and may require an account. External links open services governed by their own privacy policies.</p>
        </section>
    )
}
