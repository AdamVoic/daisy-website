import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { Lightbox } from './components/Lightbox';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ProcessSection } from './components/ProcessSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceModal } from './components/ServiceModal';
import { ServicesSection } from './components/ServicesSection';
import { GALLERY_ITEMS, type ServiceItem } from './data/business';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [preselectedService, setPreselectedService] = useState('');

  const handleBookFromModal = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    setSelectedService(null);
    const target = document.getElementById('registracija');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#292B28]">
      <Header />

      <main>
        <HeroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <AboutSection />
        <ProcessSection />
        <GallerySection onOpenLightbox={setLightboxIndex} />
        <BookingSection preselectedService={preselectedService} />
        <ReviewsSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
      <MobileStickyBar />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={handleBookFromModal}
      />

      <Lightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
