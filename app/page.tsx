import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DeviceMockup from './components/DeviceMockup'
import Features from './components/Features'
import Benefits from './components/Benefits'
import CTA from './components/CTA'
import Footer from './components/Footer'
import ScrollObserver from './components/Scrollobserver'

export default function Home() {
  return (
    <>
      <ScrollObserver />
      <Navbar />
      <main>
        <Hero />
        <DeviceMockup />
        <Features />
        <Benefits />
        <CTA />
      </main>
      <Footer />
    </>
  )
}