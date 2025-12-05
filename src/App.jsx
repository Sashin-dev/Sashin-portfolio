import { useState } from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import SmoothScroll from './components/SmoothScroll';
import PageLoader from './components/PageLoader';
import StructuredData from './components/StructuredData';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import './index.css';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      <StructuredData />
      <PageLoader onComplete={() => setIsLoaded(true)} />
      
      {isLoaded && (
        <SmoothScroll>
          <CustomCursor />
          <div className="noise-overlay" />
          <ScrollProgress />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Contact />
          </main>
          <Footer />
        </SmoothScroll>
      )}
    </>
  );
}

export default App;
