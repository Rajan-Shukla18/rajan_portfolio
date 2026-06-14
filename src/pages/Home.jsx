import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { ThemeToggle } from '../components/ThemeToggle'
import { StarBackground } from '../components/StarBackground'
import { Navbar } from '../components/Navbar'
import { HeroSection } from '../components/HeroSection'
import { AboutMe } from '../components/AboutMe'
import { SkillsSection } from '../components/SkillsSection'
import { Projects } from '../components/Projects'
import { Currently } from '../components/Currently'
import { Education } from '../components/Education'

import { ContactMe } from '../components/ContactMe'
import { Footer } from '../components/Footer'
import { ScrollToTop } from '../components/ScrollToTop'


const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className='min-h-screen bg-background text-foreground overflow-x-hidden'>
      {/* Theme Toggle */}
      <ThemeToggle />
      {/* Background Effects */}
      <StarBackground />
      {/* Navbar */}
      <Navbar />
      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutMe />
        <SkillsSection />
        <Projects />
        <Currently />
        <Education />

        <ContactMe />
      </main>

      {/* Footer */}
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default Home