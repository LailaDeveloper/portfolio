import { useState } from 'react';
import Cursor from './components/layout/Cursor';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingBadge from './components/layout/FloatingBadge';
import SplashScreen from './components/layout/SplashScreen';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';
import './index.css';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <>
      {!splashDone && <SplashScreen onDone={() => setSplashDone(true)} />}
      <Cursor />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <FloatingBadge />
    </>
  );
}
