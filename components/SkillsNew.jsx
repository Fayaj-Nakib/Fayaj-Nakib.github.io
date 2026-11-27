import skills from '@/data/skills.json'
export default function SkillsNew() {
    return (
        <section id="skills" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
            <div className="mb-12">
                <span className="section-label">04 / Skills</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Engineering practice<span className="text-brand-accent">.</span></h2>
                <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl">Professional experience, project-based learning and future interests are different kinds of evidence.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
                {skills.map(category => (
                    <div key={category.title} className="p-5 bg-white dark:bg-gray-800/70 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">{category.title}</h3>
                        <ul className="grid min-[360px]:grid-cols-2 gap-2">
                            {category.skills.map(skill => <li key={skill} className="px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-700/50 text-sm text-gray-700 dark:text-gray-200">{skill}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    )
}
