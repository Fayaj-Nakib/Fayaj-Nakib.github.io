import experienceData from '@/data/experience.json'
import dynamic from 'next/dynamic'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import BackToTop from '../components/BackToTop'

// Lazy load below-fold components
const About            = dynamic(() => import('../components/About'),            { ssr: true })
const Experience       = dynamic(() => import('../components/Experience'),       { ssr: true })
const Projects         = dynamic(() => import('../components/Projects'),         { ssr: true })
const SkillsNew        = dynamic(() => import('../components/SkillsNew'),        { ssr: true })
const Education        = dynamic(() => import('../components/Education'),        { ssr: true })
const Certifications   = dynamic(() => import('../components/Certifications'),   { ssr: true })
const Contact          = dynamic(() => import('../components/Contact'),          { ssr: true })
const CallToAction     = dynamic(() => import('../components/CallToAction'),     { ssr: true })

export default function Home({ yearsExperience, buildYear }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] transition-colors duration-300">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Nav />

      <main id="main-content">
        {/* Hero */}
        <Hero yearsExperience={yearsExperience} />

        {/* Alt bg: About */}
        <div className="bg-[#F1F5F9] dark:bg-[#0B1120]/60">
          <About />
        </div>

        {/* Experience */}
        <Experience />

        {/* Alt bg: Projects */}
        <div className="bg-[#F1F5F9] dark:bg-[#0B1120]/60">
          <Projects />
        </div>

        {/* Alt bg: Skills */}
        <div className="bg-[#F1F5F9] dark:bg-[#0B1120]/60">
          <SkillsNew />
        </div>

        {/* Education */}
        <Education />

        {/* Alt bg: Certifications + Awards */}
        <div className="bg-[#F1F5F9] dark:bg-[#0B1120]/60">
          <Certifications />
        </div>

        {/* Contact */}
        <Contact />

        {/* Call To Action */}
        <CallToAction />
      </main>

      <BackToTop />

      <Footer year={buildYear} />
    </div>
  )
}

// Compute once at build time; serialized props keep hydration deterministic.
export function getStaticProps() {
  const now = new Date()
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthNumber = (value) => {
    const [month, year] = value.trim().split(' ')
    return Number(year) * 12 + months.indexOf(month)
  }
  const current = now.getUTCFullYear() * 12 + now.getUTCMonth()
  const workedMonths = new Set()
  for (const job of experienceData) {
    const [start, end] = job.period.split(' - ')
    const last = end === 'Present' ? current : monthNumber(end) + 1
    for (let month = monthNumber(start); month < last; month++) workedMonths.add(month)
  }
  return { props: { yearsExperience: Math.floor(workedMonths.size / 12), buildYear: now.getUTCFullYear() } }
}
