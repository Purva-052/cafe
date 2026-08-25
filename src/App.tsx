import { useState } from 'react';
import './index.css';

import { Gate } from './components/ui/Gate';
import { Reserve } from './components/ui/Reserve';
import { TopBar } from './components/navigation/TopBar';

import { Hero } from './components/sections/Hero';
import { Room } from './components/sections/Room';
import { Menu } from './components/sections/Menu';
import { Kitchen } from './components/sections/Kitchen';
import { Coffee } from './components/sections/Coffee';
import { Qahwa } from './components/sections/Qahwa';
import { Visit } from './components/sections/Visit';
import { Ending } from './components/sections/Ending';

import { useReady } from './hooks/useReady';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useSiteMotion } from './hooks/useSiteMotion';

/**
 * Hero → Room → Menu → Kitchen → Coffee → Qahwa → Visit → Ending.
 *
 * Loud and quiet alternate deliberately: the room fills the screen, the
 * menu is dense and practical, the kitchen moves sideways, the coffee
 * settles back into a reading rhythm, and qahwa turns the whole page to
 * paper for one section before the practical information at the end.
 */
export default function App() {
  const ready = useReady();
  const [booking, setBooking] = useState(false);
  const open = () => setBooking(true);

  useSmoothScroll();
  useSiteMotion(ready);

  return (
    <>
      <Gate ready={ready} />

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <TopBar onOpenReservation={open} />

      <main id="main">
        <Hero ready={ready} onOpenReservation={open} />
        <Room />
        <Menu onOpenReservation={open} />
        <Kitchen />
        <Coffee />
        <Qahwa />
        <Visit onOpenReservation={open} />
      </main>

      <Ending />

      <Reserve isOpen={booking} onClose={() => setBooking(false)} />
    </>
  );
}
