import Link from 'next/link'
import Footer from '@/components/Footer'
import ThemeToggle from '@/components/ThemeToggle'

export default function Privacy({ buildYear }) {
    const linkClass = 'underline underline-offset-4 text-brand-primary dark:text-brand-accent'
    return (
        <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] text-gray-700 dark:text-gray-300">
            <a href="#privacy-content" className="skip-link">Skip to content</a>
            <header className="max-w-3xl mx-auto px-6 py-6 flex items-center justify-between gap-4">
                <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-brand-primary dark:text-brand-accent">← Portfolio</Link>
                <ThemeToggle />
            </header>
            <main id="privacy-content" className="max-w-3xl mx-auto px-6 pt-8 pb-16 leading-relaxed">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Privacy Policy</h1>
                <p className="mt-4">This page explains how information is handled when you visit Fayaj Nakib’s portfolio or send a message.</p>
                <section className="mt-8 space-y-3" aria-labelledby="hosting-heading">
                    <h2 id="hosting-heading" className="text-xl font-semibold text-gray-900 dark:text-white">Visiting the website</h2>
                    <p>GitHub Pages hosts this static website. GitHub receives connection and request information, such as your IP address, browser information and pages requested, to deliver and protect its service. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" className={linkClass}>GitHub Privacy Statement</a>.</p>
                    <p>Fonts and images are served with the site. The portfolio does not use analytics or advertising trackers.</p>
                </section>
                <section className="mt-8 space-y-3" aria-labelledby="messages-heading">
                    <h2 id="messages-heading" className="text-xl font-semibold text-gray-900 dark:text-white">Contact messages</h2>
                    <p>When you submit the contact form, your name, email address, subject and message are sent through EmailJS to the connected email provider and my inbox. I use these details to read and respond to your enquiry. The form does not send automatic replies.</p>
                    <p>EmailJS processes request information for delivery and abuse prevention, and may retain request history and metadata according to its settings and policies. Its processing facilities are in the United States. Read the <a href="https://www.emailjs.com/legal/privacy-policy/" className={linkClass}>EmailJS Privacy Policy</a>.</p>
                    <p>Messages and replies may remain in the email service’s mailbox, history or backups under that service’s settings. There is no single automatic deletion period configured by this website. Please do not submit passwords, identity documents or other sensitive records.</p>
                </section>
                <section className="mt-8 space-y-3" aria-labelledby="storage-heading">
                    <h2 id="storage-heading" className="text-xl font-semibold text-gray-900 dark:text-white">Browser storage</h2>
                    <p>Your light or dark theme choice is saved in your browser’s local storage. You can remove it by clearing this site’s browser data. The form does not save your message in local storage; its submission cooldown lasts only in the current page session.</p>
                </section>
                <section className="mt-8 space-y-3" aria-labelledby="links-heading">
                    <h2 id="links-heading" className="text-xl font-semibold text-gray-900 dark:text-white">External links</h2>
                    <p>GitHub, LinkedIn, project demos and certificate verification links lead to other services. Those services receive your connection information when you visit them and handle information under their own policies. LinkedIn messaging may require an account.</p>
                </section>
                <section className="mt-8 space-y-3" aria-labelledby="questions-heading">
                    <h2 id="questions-heading" className="text-xl font-semibold text-gray-900 dark:text-white">Questions about your information</h2>
                    <p>To ask about a message you sent or request its correction or deletion, use the <Link href="/#contact" className={linkClass}>contact form</Link> or <a href="https://www.linkedin.com/in/fayajnakib/" className={linkClass}>LinkedIn</a>. Avoid including sensitive documents in your request.</p>
                </section>
            </main>
            <Footer year={buildYear} />
        </div>
    )
}

export function getStaticProps() {
    return { props: { buildYear: new Date().getUTCFullYear() } }
}
