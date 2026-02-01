import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './App.css';

import { Header } from './components/Header';
import { Hero } from './components/sections/Hero';
import { Countdown } from './components/sections/Countdown';
import { Couple } from './components/sections/Couple';
import { EventDetails } from './components/sections/EventDetails';
import { LocationMap } from './components/LocationMap';
import { Gallery } from './components/sections/Gallery';
import { RSVP } from './components/sections/RSVP';
import { Footer } from './components/Footer';
import { AudioPlayer } from './components/AudioPlayer';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <div className="bg-light overflow-x-hidden">
      <Header />
      <main className="pt-16">
        <Hero />
        <Countdown />
        <Couple />
        <EventDetails />
        <LocationMap />
        <Gallery />
        <RSVP />
      </main>
      <Footer />
      <AudioPlayer />
    </div>
  );
}

export default App;
