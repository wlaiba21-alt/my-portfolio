import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Skills from './components/sections/Skills.jsx';
import Education from './components/sections/Education.jsx';
import Resume from './components/sections/Resume.jsx';
import Projects from './components/sections/Projects.jsx';
import Experience from './components/sections/Experience.jsx';
import Services from './components/sections/Services.jsx';
import Achievements from './components/sections/Achievements.jsx';
import WhyHireMe from './components/sections/WhyHireMe.jsx';
import Contact from './components/sections/Contact.jsx';
import ScrollToTop from './components/ui/ScrollToTop.jsx';
import CustomCursor from './components/ui/CustomCursor.jsx';
import Loader from './components/ui/Loader.jsx';

function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <CustomCursor />
      <motion.div 
        className="progress-bar"
        style={{ scaleX: scrollYProgress }} 
      />
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Resume />
        <Skills />
        <Education />
        <Projects />
        <Experience />
        <Services />
        <Achievements />
        <WhyHireMe />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;
