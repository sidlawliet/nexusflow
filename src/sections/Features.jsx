import React, { useState } from 'react';
import { FEATURES_DATA } from '../data/featuresData';
import BentoGrid from '../components/BentoAccordion/BentoGrid';
import AccordionView from '../components/BentoAccordion/AccordionView';
import ParticleCanvas from '../components/UI/ParticleCanvas';

export default function Features() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section
      id="features"
      aria-labelledby="features-title"
      onMouseMove={handleMouseMove}
      className="py-20 border-b border-mystic-mint/5 relative dotted-grid bg-primary-bg interactive-bg"
    >
      <ParticleCanvas
        particleColor="rgba(255, 153, 50, 0.35)"
        particleCount={70}
        speedFactor={1.0}
        waveAmplitude={25}
        waveFrequency={0.002}
        interactionRadius={160}
        mouseForce={1.0}
      />
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-secondary-accent font-heading font-bold">
            Product Features
          </span>
          <h2 id="features-title" className="text-3xl md:text-5xl font-extrabold mt-3 mb-4 tracking-tight">
            Engineered for Autonomy
          </h2>
          <p className="text-light-surface/60 max-w-2xl mx-auto text-sm md:text-base">
            Go beyond simple chat interfaces. NexusFlow provides the underlying infrastructure to build, test, and scale enterprise-grade agents.
          </p>
        </div>

        {/* 
          Context Lock Sync:
          We render both BentoGrid and AccordionView in the React tree, controlling visibility via CSS display.
          This ensures that both layouts share the exact same state (activeIndex) and that browser resizing
          preserves the active index context instantaneously without mounting/unmounting overhead.
        */}
        <div className="hidden lg:block">
          <BentoGrid
            features={FEATURES_DATA}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        </div>

        <div className="block lg:hidden">
          <AccordionView
            features={FEATURES_DATA}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        </div>
      </div>
    </section>
  );
}
