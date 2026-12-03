import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Splash from './components/Splash';
import Contact from './components/Contact';
import Certifications from './components/Certifications';
import Competitions from './components/Competitions';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageTransition from './components/PageTransition';

function App() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);

  // 1. Force scroll position to reset to top on initial page load / refresh
  useEffect(() => {
    // Prevent browser scroll restoration
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Reset scroll to top immediately
    window.scrollTo({ top: 0, left: 0 });

    // Fallback checks to ensure scroll resets to top as elements/layout load
    const handleScrollReset = () => {
      window.scrollTo({ top: 0, left: 0 });
    };

    const timer1 = setTimeout(handleScrollReset, 0);
    const timer2 = setTimeout(handleScrollReset, 50);
    const timer3 = setTimeout(handleScrollReset, 100);
    const timer4 = setTimeout(handleScrollReset, 250);
    const timer5 = setTimeout(handleScrollReset, 500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, []);

  // 2. Force scroll position to reset to top when Splash screen disappears
  useEffect(() => {
    if (!loading) {
      const resetScroll = () => {
        window.scrollTo({ top: 0, left: 0 });
      };

      resetScroll();

      // Additional scrolls to capture any sudden layout shifts after Splash ends
      const rAF = requestAnimationFrame(() => {
        resetScroll();
        const t1 = setTimeout(resetScroll, 50);
        const t2 = setTimeout(resetScroll, 150);
        const t3 = setTimeout(resetScroll, 300);
        return () => {
          clearTimeout(t1);
          clearTimeout(t2);
          clearTimeout(t3);
        };
      });

      return () => cancelAnimationFrame(rAF);
    }
  }, [loading]);

  useEffect(() => {
    // Show the splash screen for 2 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Highlight the section closest to viewport center with .active-node
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section')) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          el.classList.add('active-node');
        } else {
          el.classList.remove('active-node');
        }
      });
    }, { root: document.querySelector('main'), threshold: [0.5] });

    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      <AnimatePresence>
        {loading && <Splash />}
      </AnimatePresence>

      <motion.div
        className="app-shell"
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{
          margin: '2rem',
          backgroundColor: 'var(--white)',
          border: 'var(--border-width) solid var(--black)',
          boxShadow: 'var(--shadow-offset) var(--shadow-offset) 0px var(--shadow-color)',
          minHeight: 'calc(100vh - 4rem)',
          overflow: 'visible',
          position: 'relative'
        }}>
        {/* Decorative torn paper bottom edge - simplified version for now */}
        <div style={{
          position: 'absolute',
          bottom: '-10px',
          left: 0,
          right: 0,
          height: '20px',
          backgroundColor: '#d1d1d1',
          zIndex: -1
        }} />

        <Header isDark={isDark} toggleDark={() => setIsDark(!isDark)} />
        <PageTransition />
        <main id="slides">
          <div className="connector-line" />
          <section id="home-section" className="slide">
            <Hero />
          </section>
          <section id="journey-section" className="slide">
            <Journey />
          </section>
          <section id="projects-section" className="slide">
            <Projects />
          </section>
          <section id="skills-section" className="slide">
            <Skills />
          </section>
          <section id="certifications-section" className="slide">
            <Certifications />
          </section>
          <section id="competitions-section" className="slide">
            <Competitions />
          </section>
          <section id="contact-section" className="slide">
            <Contact />
          </section>
        </main>
      </motion.div>
      {/* Fairy removed */}
    </>
  );
}

export default App;
