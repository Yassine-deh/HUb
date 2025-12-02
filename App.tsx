import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Spaces } from './components/Spaces';
import { PodcastStudio } from './components/PodcastStudio';
import { Gallery } from './components/Gallery';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleOpenBooking = () => setIsBookingOpen(true);
  const handleCloseBooking = () => setIsBookingOpen(false);

  return (
    <div className="min-h-screen font-sans selection:bg-brand-terra/30 text-gray-900">
      <Header onBookNow={handleOpenBooking} />
      
      <main>
        <Hero onBookNow={handleOpenBooking} />
        <Features />
        <Spaces onBook={handleOpenBooking} />
        <PodcastStudio />
        <Gallery />
        <Pricing onBook={handleOpenBooking} />
        <Testimonials />
      </main>
      
      <Footer />
      
      <BookingModal isOpen={isBookingOpen} onClose={handleCloseBooking} />
    </div>
  );
}

export default App;