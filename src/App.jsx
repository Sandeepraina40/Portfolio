import React, { useState, useEffect } from 'react';
import { portfolioData as initialData } from './config/portfolioData';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { ProfileCustomizerModal } from './components/ProfileCustomizerModal';
import { Footer } from './components/Footer';

export function App() {
  const [data, setData] = useState(initialData);
  const [accentTheme, setAccentTheme] = useState('cyan');
  const [customizerOpen, setCustomizerOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme-accent', accentTheme);
  }, [accentTheme]);

  const handleUpdateProfile = (updatedProfile) => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...updatedProfile,
      },
    }));
  };

  return (
    <div className="portfolio-app" style={{ minHeight: '100vh', position: 'relative' }}>
      <BackgroundCanvas />
      <CustomCursor />

      <Navbar
        data={data}
        accentTheme={accentTheme}
        setAccentTheme={setAccentTheme}
        onOpenCustomizer={() => setCustomizerOpen(true)}
      />

      <main>
        <Hero data={data} onOpenCustomizer={() => setCustomizerOpen(true)} />
        <About data={data} />
        <Skills data={data} />
        <Projects data={data} />
        <Experience data={data} />
        <Testimonials data={data} />
        <Contact data={data} />
      </main>


      <ProfileCustomizerModal
        isOpen={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
        data={data}
        onSave={handleUpdateProfile}
      />
      <Footer data={data} />
    </div>
  );
}

export default App;
