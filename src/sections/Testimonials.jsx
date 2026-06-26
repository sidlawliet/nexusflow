import React, { useState } from 'react';
import SVGIcon from '../components/UI/SVGIcon';
import ParticleCanvas from '../components/UI/ParticleCanvas';

const CASE_STUDIES = [
  {
    id: 'cigna',
    company: 'Cigna Smart Health Systems',
    description: 'Revolutionizing patient care through predictive analytics and seamless AI-driven diagnostic integration tools.',
    videoUrl: '/tech data flow loop.mp4',
    logo: 'Cigna Systems',
    metric: '99.8% Diagnostic Accuracy'
  },
  {
    id: 'aetna',
    company: 'Aetna Health Data Ecosystem',
    description: "We automated Aetna's member data management using secure AI to provide personalized care and clinical insights.",
    videoUrl: '/abstract space loop.mp4',
    logo: 'Aetna Health',
    metric: '12ms Query Resolution'
  },
  {
    id: 'anthem',
    company: 'Anthem Neural Care Network',
    description: "We deployed a custom LLM to automate Anthem's provider relations, reducing ticket latency by eighty-five percent.",
    videoUrl: '/futuristic optic fiber loop.mp4',
    logo: 'Anthem Care',
    metric: '85% Latency Reduction'
  }
];

export default function Testimonials() {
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
      id="testimonials"
      aria-labelledby="case-studies-title"
      onMouseMove={handleMouseMove}
      className="py-20 border-b border-mystic-mint/5 bg-primary-bg dotted-grid interactive-bg"
    >
      <ParticleCanvas
        particleColor="rgba(17, 76, 90, 0.7)"
        particleCount={65}
        speedFactor={1.1}
        waveAmplitude={28}
        waveFrequency={0.0025}
        interactionRadius={170}
        mouseForce={1.1}
      />
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-secondary-accent font-heading font-bold">
            Case Studies
          </span>
          <h2 id="case-studies-title" className="text-3xl md:text-5xl font-extrabold mt-3 mb-4 tracking-tight">
            Proven Neural Solutions
          </h2>
          <p className="text-light-surface/60 max-w-xl mx-auto text-sm md:text-base">
            We partner with industry leaders to deploy bespoke AI agents that solve complex operational hurdles and drive measurable growth.
          </p>
        </div>

        {/* 1. Desktop Tab/Split Layout */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch min-h-[380px]">
          
          {/* Left Side: Video Preview Container */}
          <div className="col-span-5 relative bg-primary-bg border border-mystic-mint/15 rounded-2xl overflow-hidden p-8 flex flex-col justify-between shadow-2xl">
            {/* Background Looping Video */}
            <video
              key={CASE_STUDIES[activeIndex].id}
              src={CASE_STUDIES[activeIndex].videoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-screen pointer-events-none z-0"
            />
            
            {/* Content overlay */}
            <div className="relative z-10 flex flex-col justify-between h-full">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-secondary-accent bg-secondary-accent/10 border border-secondary-accent/20 px-2 py-0.5 rounded self-start">
                Live Environment
              </span>
              
              <div className="space-y-4 mt-20">
                <div className="text-3xl font-heading font-extrabold text-light-surface tracking-tight">
                  {CASE_STUDIES[activeIndex].logo}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-mystic-mint/10">
                  <span className="text-xs text-light-surface/40 font-mono">Performance Metric</span>
                  <span className="text-xs font-mono font-bold text-primary-accent">
                    {CASE_STUDIES[activeIndex].metric}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Vignette Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none z-5" />
          </div>

          {/* Right Side: Interactive List Controls */}
          <div className="col-span-7 flex flex-col justify-center space-y-4">
            {CASE_STUDIES.map((study, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left p-6 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'border-primary-accent bg-secondary-surface'
                      : 'border-mystic-mint/10 bg-secondary-surface/30 hover:border-mystic-mint/20'
                  }`}
                >
                  <div className="space-y-2 max-w-[85%]">
                    <span className="text-[10px] font-mono text-light-surface/40 uppercase tracking-widest">
                      // {2026}
                    </span>
                    <h3 className={`text-lg font-bold font-heading transition-colors ${isActive ? 'text-primary-accent' : 'text-light-surface'}`}>
                      {study.company}
                    </h3>
                    <p className={`text-xs leading-relaxed transition-colors ${isActive ? 'text-light-surface/85' : 'text-light-surface/50'}`}>
                      {study.description}
                    </p>
                  </div>
                  
                  <SVGIcon
                    name="chevron-right"
                    className={`w-5 h-5 transition-all duration-300 ${
                      isActive ? 'translate-x-1.5 text-primary-accent' : 'text-light-surface/30'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Mobile Responsive Accordion view */}
        <div className="block lg:hidden space-y-4">
          {CASE_STUDIES.map((study, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={study.id}
                className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-primary-accent bg-secondary-surface'
                    : 'border-mystic-mint/10 bg-secondary-surface/30'
                }`}
              >
                {/* Header Toggle */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-heading font-bold cursor-pointer"
                >
                  <span className={`text-sm transition-colors ${isOpen ? 'text-primary-accent' : 'text-light-surface'}`}>
                    {study.company}
                  </span>
                  <SVGIcon
                    name="chevron-down"
                    className={`w-4 h-4 text-mystic-mint/60 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-primary-accent' : ''
                    }`}
                  />
                </button>

                {/* Panel Body */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-1 space-y-4 border-t border-mystic-mint/5">
                      <p className="text-xs md:text-sm text-light-surface/75 leading-relaxed">
                        {study.description}
                      </p>
                      
                      {/* Integrated Looping Video Box for Mobile */}
                      <div className="relative w-full h-44 rounded-lg overflow-hidden bg-primary-bg flex flex-col justify-end p-4 border border-mystic-mint/10">
                        <video
                          src={study.videoUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-screen pointer-events-none z-0"
                        />
                        <div className="relative z-10 flex items-center justify-between pt-3 border-t border-mystic-mint/10 w-full">
                          <span className="text-[10px] text-light-surface/40 font-mono">Performance Metric</span>
                          <span className="text-[10px] font-mono font-bold text-primary-accent">
                            {study.metric}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
