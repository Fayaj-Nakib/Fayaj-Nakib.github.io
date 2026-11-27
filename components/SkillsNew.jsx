import skills from '@/data/skills.json'

const icons = {
    code: 'm8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18',
    server: 'M4 4h16v6H4zM4 14h16v6H4zM7 7h.01M7 17h.01',
    layout: 'M3 4h18v16H3zM3 9h18M9 9v11',
    database: 'M20 6c0 2-4 3-8 3S4 8 4 6s4-3 8-3 8 1 8 3ZM4 6v12c0 2 4 3 8 3s8-1 8-3V6M4 12c0 2 4 3 8 3s8-1 8-3',
    terminal: 'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',
    check: 'M9 5h11M9 12h11M9 19h11m-17-14 1 1 2-2m-3 8 1 1 2-2m-3 8 1 1 2-2',
}

export default function SkillsNew() {
    return (
        <section id="skills" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
            <div className="mb-12">
                <span className="section-label">04 / Skills</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Technical Skills<span className="text-brand-accent">.</span></h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {skills.map(category => (
                    <div key={category.title} className="p-5 bg-white dark:bg-gray-800/70 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <div className="flex items-center gap-3 mb-5">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0 text-brand-primary dark:text-brand-accent"><path d={icons[category.icon]} /></svg>
                            <h3 className="font-semibold text-gray-900 dark:text-white">{category.title}</h3>
                        </div>
                        <ul className="flex flex-wrap gap-2">
                            {category.skills.map(skill => <li key={skill.name} className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-700 dark:text-gray-200">{skill.name}{skill.note && <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5">{skill.note}</span>}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    )
}
