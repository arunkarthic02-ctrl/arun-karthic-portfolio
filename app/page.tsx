import { About, Skills } from '@/components/portfolio/about-skills'
import { Community, Contact, Footer } from '@/components/portfolio/community-contact'
import { Credentials } from '@/components/portfolio/credentials'
import { Hero } from '@/components/portfolio/hero'
import { IntroOverlay } from '@/components/portfolio/intro-overlay'
import { Projects } from '@/components/portfolio/projects'
import { SiteNav } from '@/components/portfolio/site-nav'

export default function Page() {
  return (
    <>
      <IntroOverlay />
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Credentials />
        <Community />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
