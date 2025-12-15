import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesStrip from './components/FeaturesStrip';
import Packages from './components/Packages';
import Gallery from './components/Gallery';
import Activities from './components/Activities';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import FloatingWhatsapp from './components/FloatingWhatsapp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800 relative">
      <Navbar />
      <main>
        <Hero />
        <FeaturesStrip />
        <Packages />
        <Activities />
        <Gallery />
        <Testimonials />
        <div id="booking-section" className="bg-brand-lightBg pb-20 scroll-mt-24">
            <Location />
            <BookingForm />
        </div>
      </main>
      <Footer />
      <FloatingWhatsapp />
    </div>
  );
};

export default App;