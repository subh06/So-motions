import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Reel from '@/components/Reel'
import Work from '@/components/Work'
import About from '@/components/About'
import Services from '@/components/Services'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Cursor from '@/components/Cursor'

export default function Home() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Reel />
        <Work />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
