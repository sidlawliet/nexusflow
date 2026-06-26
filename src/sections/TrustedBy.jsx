import React from 'react';

const PARTNERS = [
  'Vertex Labs',
  'FlowState AI',
  'Sentinel Ops',
  'Neural Sync',
  'Cigna Systems',
  'Anthem Care'
];

export default function TrustedBy() {
  return (
    <section aria-label="Trusted Partners" className="py-10 border-b border-mystic-mint/5 bg-secondary-surface/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-center text-[10px] uppercase tracking-widest text-light-surface/40 font-heading mb-6 font-semibold">
          Powering Operations Across Enterprise AI Pipelines
        </p>
        
        {/* Marquee viewport container with fading mask */}
        <div className="w-full overflow-hidden marquee-mask relative py-2">
          {/* Flex list with animation */}
          <div className="flex animate-marquee gap-16 md:gap-24 items-center">
            {/* First sequence of partners */}
            {PARTNERS.map((name, index) => (
              <span
                key={`p1-${index}`}
                className="text-sm md:text-base font-heading font-extrabold tracking-tight text-light-surface/35 hover:text-light-surface/60 transition-colors whitespace-nowrap cursor-default"
              >
                {name}
              </span>
            ))}
            {/* Duplicate sequence of partners to allow infinite scroll */}
            {PARTNERS.map((name, index) => (
              <span
                key={`p2-${index}`}
                className="text-sm md:text-base font-heading font-extrabold tracking-tight text-light-surface/35 hover:text-light-surface/60 transition-colors whitespace-nowrap cursor-default"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
