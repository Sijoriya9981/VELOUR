import useSmoothScroll from './hooks/useSmoothScroll';

import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Stories from './components/Stories';
import WhyChooseUs from './components/WhyChooseUs';
import Pricing from './components/Pricing';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Booking from './components/Booking';
import ContactForm from './components/ContactForm';
import MapSection from './components/MapSection';
import Instagram from './components/Instagram';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CallButton from './components/CallButton';
import BackToTop from './components/BackToTop';

export default function App() {
  useSmoothScroll();

  return (
    <>
      <Loader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Stories />
        <WhyChooseUs />
        <Pricing />
        <Reviews />
        <FAQ />
        <Booking />
        <ContactForm />
        <MapSection />
        <Instagram />
      </main>

      <Footer />
      <WhatsAppButton />
      <CallButton />
      <BackToTop />
    </>
  );
}
