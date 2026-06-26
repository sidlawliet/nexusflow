import React, { useState } from 'react';
import SVGIcon from '../components/UI/SVGIcon';
import ParticleCanvas from '../components/UI/ParticleCanvas';

const FAQS = [
  {
    q: 'What is the NexusFlow AI platform?',
    a: 'NexusFlow is a specialized infrastructure designed for building and deploying custom AI agents. We provide the neural logic pipelines and edge nodes required to run autonomous workflows at enterprise scale.'
  },
  {
    q: 'Does it require advanced programming knowledge?',
    a: 'No. NexusFlow features a visual node-based builder for visual workflow mapping, alongside a full development suite supporting custom Javascript/Python blocks for engineering teams.'
  },
  {
    q: 'How is the annual discount calculated?',
    a: 'When billing is toggled to annual, our pricing engine applies a flat 20% discount multiplier on top of the base plan rate. This calculation happens dynamically across USD, EUR, and INR.'
  },
  {
    q: 'Can we deploy workflows on our own VPC cloud?',
    a: 'Yes. Enterprise plan subscribers can host agent clusters and data pipelines locally on private instances (AWS, GCP, Azure) or private edge networks.'
  },
  {
    q: 'What data security measures are in place?',
    a: 'We encrypt all customer data payloads in transit and at rest, support role-based credentials (RBAC), and adhere to strict SOC2 and GDPR security guidelines.'
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(-1);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      onMouseMove={handleMouseMove}
      className="py-20 border-b border-mystic-mint/5 bg-primary-bg interactive-bg"
    >
      <ParticleCanvas
        particleColor="rgba(255, 153, 50, 0.35)"
        particleCount={60}
        speedFactor={0.9}
        waveAmplitude={22}
        waveFrequency={0.0018}
        interactionRadius={155}
        mouseForce={1.0}
      />
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-secondary-accent font-heading font-bold">
            Got Questions?
          </span>
          <h2 id="faq-title" className="text-3xl md:text-5xl font-extrabold mt-3 mb-4 tracking-tight">
            Common Inquiries
          </h2>
          <p className="text-light-surface/60 text-sm md:text-base">
            Everything you need to know about deploying, scaling, and securing workflows.
          </p>
        </div>

        {/* Semantic Accessible Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-xl bg-secondary-surface/20 transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-secondary-surface/40 border-primary-accent/40'
                    : 'border-mystic-mint/10 hover:border-mystic-mint/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 font-heading font-bold text-sm md:text-base text-left text-light-surface hover:text-primary-accent cursor-pointer focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <span className={`text-light-surface/40 transition-transform duration-300 ${
                    isOpen ? 'text-primary-accent rotate-180' : ''
                  }`}>
                    <SVGIcon name="chevron-down" className="w-5 h-5" />
                  </span>
                </button>
                
                {/* CSS Grid Animation */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-light-surface/70 leading-relaxed border-t border-mystic-mint/5">
                      {faq.a}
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
