import { useEffect } from 'react'
import TechCanvas from './components/TechCanvas'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Services from './components/Services'
import Process from './components/Process'
import Results from './components/Results'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import WhatsApp from './components/WhatsApp'
import './App.css'

function App() {
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('vis');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    // Observe all current .rv elements
    const observe = () => document.querySelectorAll('.rv:not(.vis)').forEach(el => io.observe(el));

    // Initial scan after React finishes painting
    requestAnimationFrame(() => { requestAnimationFrame(observe); });

    // Watch for new .rv elements added by React re-renders
    const mo = new MutationObserver(() => observe());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => { io.disconnect(); mo.disconnect(); };
  }, []);

  return (
    <>
      <TechCanvas />
      <Nav />
      <Hero />
      <Work />
      <Services />
      <Process />
      <Results />
      <Pricing />
      <Faq />
      <ContactForm />
      <Footer />
      <WhatsApp />
    </>
  )
}

export default App
