import studies from '@/data/caseStudies.json'

export default function CaseStudies() {
    return (
        <div className="mt-10 space-y-4" aria-labelledby="case-studies-heading">
            <h3 id="case-studies-heading" className="text-xl font-bold text-gray-900 dark:text-white">Engineering case studies</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Implemented work, individual contributions and the limits of the available evidence. Open a project to read its write-up.</p>
            {studies.map(study => (
                <details key={study.id} id={`case-${study.id}`} className="group/case rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/70 p-5 sm:p-6">
                    <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden min-h-11 flex items-start justify-between gap-4 text-base font-semibold text-gray-900 dark:text-white">
                        <span>
                            {study.title}
                            <span className="block mt-2 text-sm font-normal text-gray-600 dark:text-gray-300">{study.status}</span>
                        </span>
                        <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-gray-500 dark:text-gray-400 transition-transform group-open/case:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </summary>
                    <dl className="mt-6 grid gap-5 md:grid-cols-2 text-sm leading-relaxed">
                        {[
                            ['Problem', 'problem'], ['My contribution', 'contribution'], ['Architecture', 'architecture'],
                            ['Decisions and trade-offs', 'decisions'], ['Testing and reliability', 'testing'],
                            ['Limits', 'limitations'], ['Lessons and next questions', 'lesson'],
                        ].map(([label, field]) => (
                            <div key={field}>
                                <dt className="font-semibold text-gray-900 dark:text-white">{label}</dt>
                                <dd className="mt-1 text-gray-600 dark:text-gray-300">{study[field]}</dd>
                            </div>
                        ))}
                    </dl>
                    {study.source && <a href={study.source} className="inline-flex items-center min-h-11 mt-4 text-sm font-semibold underline text-brand-primary dark:text-brand-accent">Explore the source repository</a>}
                </details>
            ))}
        </div>
    )
}
