import React from 'react';

export default function CTASection() {
  return (
    <section id="cta" aria-labelledby="cta-title" className="py-20 md:py-28 relative bg-gradient-to-b from-primary-bg to-secondary-surface/10 border-b border-mystic-mint/5 overflow-hidden dotted-grid">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-6">
        
        <span className="text-xs uppercase tracking-widest text-primary-accent font-heading font-bold bg-primary-accent/10 border border-primary-accent/20 px-3 py-1 rounded-full">
          Get Started
        </span>
        
        <h2 id="cta-title" className="text-3xl md:text-6xl font-extrabold tracking-tight text-light-surface leading-tight">
          Ready to Build<br />Smarter Systems?
        </h2>
        
        <p className="text-light-surface/70 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          Unlock autonomous data routing, vector indexing, and pipeline automation. Deploy your first agent in under five minutes.
        </p>

        <div className="pt-4">
          <a
            href="#pricing"
            className="inline-block bg-primary-accent text-primary-bg px-8 py-4 rounded-lg font-heading font-semibold text-sm md:text-base hover:bg-secondary-accent transition-all cursor-pointer shadow-xl shadow-primary-accent/10"
          >
            Start Automating Today
          </a>
        </div>
      </div>
      
      {/* Background radial ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-accent/18 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
