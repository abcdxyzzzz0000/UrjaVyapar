import { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyUrjaVyapar from './components/WhyUrjaVyapar';
import RealTimeInventory from './components/RealTimeInventory';
import PriceBenchmarking from './components/PriceBenchmarking';
import VoiceOrdering from './components/VoiceOrdering';
import SupplierCRM from './components/SupplierCRM';
import Compliance from './components/Compliance';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import VoiceButton from './components/VoiceButton';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Navbar scrolled={scrolled} />
        <Hero />
        <div>
          <WhyUrjaVyapar />
          <RealTimeInventory />
          <PriceBenchmarking />
          <VoiceOrdering />
          <SupplierCRM />
          <Compliance />
          <Testimonials />
          <CTA />
          <Footer />
        </div>
        <VoiceButton />
      </div>
    </LanguageProvider>
  );
}

export default App;
