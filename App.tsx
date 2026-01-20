import React from 'react';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { TheSolution } from './components/TheSolution';
import { ChapterPreview } from './components/ChapterPreview';
import { Testimonials } from './components/Testimonials';
import { AboutAuthor } from './components/AboutAuthor';
import { Footer } from './components/Footer';
import { StickyCTA } from './components/StickyCTA';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <main className="flex-grow">
        <Hero />
        <PainPoints />
        <TheSolution />
        <Testimonials />
        <ChapterPreview />
        <AboutAuthor />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}

export default App;