import Link from 'next/link'

export default function NotFound() {
    return <main className="max-w-2xl mx-auto px-6 py-24 text-gray-900 dark:text-white">
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="mt-4">This page or download is unavailable.</p>
        <Link href="/" className="inline-flex min-h-11 items-center mt-6 underline text-brand-primary dark:text-brand-accent">Return to the portfolio</Link>
    </main>
}
