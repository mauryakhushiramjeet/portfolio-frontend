import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Skills, Services, Projects, Experience, Contact, Footer } from './components/Sections'

export default function Portfolio() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <>
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent" />
      <Navbar />
      <main>
        <Hero /><About /><Skills /><Services /><Projects /><Experience /><Contact />
      </main>
      <Footer />
    </>
  )
}
