import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { StarBackground } from '../components/ui/StarBackground'
import { Navbar } from '../components/layout/Navbar'
import { HeroSection } from '../components/sections/HeroSection'
import { AboutMe } from '../components/sections/AboutMe'
import { SkillsSection } from '../components/sections/SkillsSection'
import { Projects } from '../components/sections/Projects'
import { Education } from '../components/sections/Education'

import { ContactMe } from '../components/sections/ContactMe'
import { Footer } from '../components/layout/Footer'
import { ScrollToTop } from '../components/ui/ScrollToTop'
import AppShell from '../components/layout/AppShell'

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>
      <div className='min-h-screen text-foreground overflow-x-hidden'>
        {/* Background Effects */}
        <StarBackground />

        {/* Floating Wrapper (Morphs on Theme Change) */}
        <AppShell>
          {/* Navbar */}
          <Navbar />
          {/* Main Content */}
          <main>
            <HeroSection />
            <AboutMe />
            <SkillsSection />
            <Projects />
            <Education />
            <ContactMe />
          </main>

          {/* Footer */}
          <Footer />
        </AppShell>

        <ScrollToTop />
      </div>
    </>
  )
}

export default Home