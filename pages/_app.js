import '../styles/globals.css'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import site from '@/data/site.json'
export default function App({ Component, pageProps }) {
  const { pathname } = useRouter()
  const home = pathname === '/'
  const privacy = pathname === '/privacy'
  useEffect(() => {
    document.documentElement.classList.add('portfolio-enhanced')
    return () => document.documentElement.classList.remove('portfolio-enhanced')
  }, [])
  const person = {
    '@context': 'https://schema.org', '@type': 'Person', '@id': site.url + '#person',
    name: site.name, jobTitle: 'Software Engineer', description: site.description,
    url: site.url, image: site.image,
    sameAs: ['https://github.com/Fayaj-Nakib', 'https://www.linkedin.com/in/fayajnakib/'],
    alumniOf: { '@type': 'EducationalOrganization', name: 'University of Asia Pacific' },
    knowsAbout: ['Laravel', 'PostgreSQL', 'REST APIs', 'React', 'Next.js'],
  }
  return (
    <>
      <Head>
        <title>{home ? site.title : privacy ? 'Privacy Policy | ' + site.name : 'Page not found | ' + site.name}</title>
        <meta name="description" content={home ? site.description : privacy ? 'How this portfolio handles contact messages, hosting information and browser preferences.' : 'This page is unavailable. Return to the portfolio homepage.'} />
        <meta name="theme-color" content="#064E3B" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {home ? <>
          <link rel="canonical" href={site.url} />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={site.url} />
          <meta property="og:title" content={site.title} />
          <meta property="og:description" content={site.description} />
          <meta property="og:image" content={site.image} />
          <meta property="og:image:alt" content={site.name} />
          <meta name="twitter:card" content="summary" />
          <meta name="twitter:title" content={site.title} />
          <meta name="twitter:description" content={site.description} />
          <meta name="twitter:image" content={site.image} />
          <meta name="twitter:image:alt" content={site.name} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: site.title, url: site.url, inLanguage: 'en', publisher: { '@id': site.url + '#person' } }) }} />
        </> : privacy ? <link rel="canonical" href={site.url + 'privacy'} /> : <meta name="robots" content="noindex, follow" />}
      </Head>
      <MotionConfig reducedMotion="user"><Component {...pageProps} /></MotionConfig>
    </>
  )
}
