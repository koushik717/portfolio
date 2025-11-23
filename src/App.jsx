import React from 'react';
import Layout from './components/Layout/Layout';
import AnimatedBackground from './components/AnimatedBackground/AnimatedBackground';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Services from './components/Services/Services';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Contact from './components/Contact/Contact';

function App() {
  return (
    <>
      <AnimatedBackground />
      <Layout>
        <Hero />
        <About />
        <Services />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </Layout>
    </>
  );
}

export default App;
