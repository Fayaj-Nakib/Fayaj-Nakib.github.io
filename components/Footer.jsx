import Link from 'next/link'

export default function Footer({ year }) {
    const linkClass = 'inline-flex min-h-11 items-center hover:text-brand-primary dark:hover:text-brand-accent'
    return (
        <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
            <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-gray-600 dark:text-gray-300">
                <p>&copy; {year} Fayaj Nakib</p>
                <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
                    <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
                    <a href="https://github.com/Fayaj-Nakib" className={linkClass}>GitHub</a>
                    <a href="https://www.linkedin.com/in/fayajnakib/" className={linkClass}>LinkedIn</a>
                </nav>
            </div>
        </footer>
    )
}
