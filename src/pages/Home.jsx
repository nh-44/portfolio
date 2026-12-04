import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import { motion } from 'framer-motion';

export default function Home({ settings, onOpenTerminal }) {
  // Extract focus items
  const focusItems = settings?.current_focus || [];

  return (
    <div>
      {/* Hero section */}
      <Hero settings={settings} onOpenTerminal={onOpenTerminal} />
      {/* About section */}
      <About settings={settings} />
      {/* Skills section */}
      <Skills settings={settings} />
    </div>
  );
}
