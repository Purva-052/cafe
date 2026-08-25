import { useState } from 'react';
import './index.css';

// UI
import { Preloader } from './components/ui/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { ReservationModal } from './components/ui/ReservationModal';
import { ProductDetailModal } from './components/ui/ProductDetailModal';

// Navigation
import { Navbar } from './components/navigation/Navbar';

// Sections — "The Hour" journey
import { Hero } from './components/sections/Hero';
import { Arrival } from './components/sections/Arrival';
import { Menu } from './components/sections/Menu';
import { LightTable } from './components/sections/LightTable';
import { Ritual } from './components/sections/Ritual';
import { Origin } from './components/sections/Origin';
import { Heritage } from './components/sections/Heritage';
import { Showcase } from './components/sections/Showcase';
import { PhotoJournal } from './components/sections/PhotoJournal';
import { Visit } from './components/sections/Visit';
import { Footer } from './components/sections/Footer';

// Hooks
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useAudioEngine } from './hooks/useAudioEngine';
import { useScrollAnimations } from './hooks/useScrollAnimations';

import type { MenuItem } from './data/menuData';


function App() {
  // Smooth scroll via Lenis
  useSmoothScroll();

  // Scroll reveal animations via GSAP ScrollTrigger
  useScrollAnimations();

  // Ambient audio engine
  const { isPlaying, toggleSound } = useAudioEngine();

  // Modal state
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);

  return (
    <>
      {/* Loading screen */}
      <Preloader />

      {/* Desktop cursor */}
      <CustomCursor />

      {/* Global navigation */}
      <Navbar
        onOpenReservation={() => setIsReservationOpen(true)}
        isPlaying={isPlaying}
        onToggleSound={toggleSound}
      />

      {/* ── THE HOUR — Page Journey ── */}
      <main id="main-content">

        {/* [PRE-DAWN] 4:47 AM Mountain Awakening */}
        <Hero onOpenReservation={() => setIsReservationOpen(true)} />

        {/* [FIRST LIGHT] The Café — Arrival & Sanctuary */}
        <Arrival />

        {/* [MORNING] The Menu */}
        <Menu
          onSelectItem={setSelectedMenuItem}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* [MIDDAY] The Craft — Four moments of precision */}
        <Ritual />

        {/* [THE WOW MOMENT] The Light Table — "Only the red ones." */}
        <LightTable />

        {/* [AFTERNOON] The Origins — Jazan mountain terraces */}
        <Origin />

        {/* [GOLDEN HOUR] The Heritage — Saudi Qahwa (LIGHT SECTION) */}
        <Heritage />

        {/* [DUSK] The Reserve — Retail products */}
        <Showcase />

        {/* [EVENING] The Journal — Stories from the highlands */}
        <PhotoJournal />

        {/* [NIGHT] Find Us — Sanctuaries & reservations */}
        <Visit onOpenReservation={() => setIsReservationOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {selectedMenuItem && (
        <ProductDetailModal
          item={selectedMenuItem}
          onClose={() => setSelectedMenuItem(null)}
          onOpenReservation={() => {
            setSelectedMenuItem(null);
            setIsReservationOpen(true);
          }}
        />
      )}
    </>
  );
}

export default App;
