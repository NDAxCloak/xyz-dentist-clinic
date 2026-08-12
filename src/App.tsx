import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { VisitStepsSection } from './components/VisitStepsSection';
import { SmileGallerySection } from './components/SmileGallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyPatientsStaySection } from './components/WhyPatientsStaySection';
import { FaqSection } from './components/FaqSection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedVisitType, setSelectedVisitType] = useState<string | undefined>(undefined);

  const handleOpenBooking = (visitType?: string) => {
    setSelectedVisitType(visitType);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1D2B39] font-sans antialiased flex flex-col selection:bg-[#E0A83E] selection:text-[#1D2B39]">
      {/* 1 & 2. Announcement Bar & Navigation Bar */}
      <Navbar onOpenBookingModal={handleOpenBooking} />

      <main className="flex-grow">
        {/* 3. Hero Section */}
        <HeroSection onOpenBookingModal={handleOpenBooking} />

        {/* 4. Services Grid (6 Cards) */}
        <ServicesSection onOpenBookingModal={handleOpenBooking} />

        {/* 5. About the Dentist Section (Dark Navy Background) */}
        <AboutSection onOpenBookingModal={handleOpenBooking} />

        {/* 6. Your Visit Step-by-Step (3 Ticket Cards) */}
        <VisitStepsSection onOpenBookingModal={handleOpenBooking} />

        {/* 7. Before / After Smile Gallery Grid (4 Interactive Cases) */}
        <SmileGallerySection onOpenBookingModal={handleOpenBooking} />

        {/* 8. Testimonials (3 Cards) */}
        <TestimonialsSection />

        {/* 9. Why Patients Stay (4 Differentiators) */}
        <WhyPatientsStaySection />

        {/* 10. FAQ Accordion + Insurance Checker */}
        <FaqSection onOpenBookingModal={handleOpenBooking} />

        {/* 11. Final Call-to-Action Band (Amber Gold Background) */}
        <CtaBanner onOpenBookingModal={handleOpenBooking} />
      </main>

      {/* 12. Footer */}
      <Footer onOpenBookingModal={handleOpenBooking} />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        initialVisitType={selectedVisitType}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}
