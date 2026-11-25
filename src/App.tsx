import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { OrderTrackingProvider } from './context/OrderTrackingContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SpecialSignatures } from './components/SpecialSignatures';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReservationSection } from './components/ReservationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { FloatingActions } from './components/FloatingActions';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <CartProvider>
          <OrderTrackingProvider>
            <div className="min-h-screen bg-charcoal-950 text-cream-100 flex flex-col font-sans selection:bg-gold-500 selection:text-charcoal-950 pb-12 sm:pb-0 transition-colors duration-300">
              <Navbar />
              
              <main className="flex-grow">
                <Hero />
                <AboutSection />
                <SpecialSignatures />
                <MenuSection />
                <GallerySection />
                <ReviewsSection />
                <ReservationSection />
                <ContactSection />
              </main>

              <Footer />
              <CartDrawer />
              <OrderTrackingModal />
              <FloatingActions />
            </div>
          </OrderTrackingProvider>
        </CartProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
