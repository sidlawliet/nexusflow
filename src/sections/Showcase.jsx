import React from 'react';
import SVGIcon from '../components/UI/SVGIcon';

const STEPS = [
  {
    num: '01',
    title: 'Connect',
    description: 'Ingest unstructured logs, SQL databases, and SaaS APIs into unified pipelines in one click.',
    icon: 'link'
  },
  {
    num: '02',
    title: 'Analyze',
    description: 'Evaluate agent loops, track prompt execution latencies, and optimize model weights in real-time.',
    icon: 'search'
  },
  {
    num: '03',
    title: 'Automate',
    description: 'Deploy production-grade autonomous agents on secure, edge infrastructure with SLA guarantees.',
    icon: 'cog-8-tooth'
  }
];

export default function Showcase() {
  return (
    <section id="showcase" aria-labelledby="showcase-title" className="py-20 border-b border-mystic-mint/5 relative bg-primary-bg overflow-hidden dotted-grid">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-secondary-accent font-heading font-bold">
            Interactive Pipelines
          </span>
          <h2 id="showcase-title" className="text-3xl md:text-5xl font-extrabold mt-3 mb-4 tracking-tight">
            How NexusFlow Builds Workflows
          </h2>
          <p className="text-light-surface/60 max-w-xl mx-auto text-sm md:text-base">
            Transition from raw integration data to autonomous systems in three streamlined stages.
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-start">
          
          {/* SVG Connecting Line (Visible on Desktop/MD viewports only) */}
          <div className="hidden md:block absolute top-[50px] left-[15%] right-[15%] h-0.5 pointer-events-none z-0">
            <svg className="w-full h-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M 0 0 H 1000"
                stroke="var(--color-mystic-mint)"
                strokeOpacity="0.1"
                strokeWidth="2"
              />
              <path
                d="M 0 0 H 1000"
                stroke="var(--color-primary-accent)"
                strokeWidth="2"
                strokeDasharray="8 60"
                strokeDashoffset="0"
                className="animate-dash"
                style={{ animation: 'dash 5s linear infinite' }}
              />
              {/* Pulse node moving along the line */}
              <circle className="animate-pulse-node-showcase fill-primary-accent" r="4.5" />
            </svg>
          </div>

          {/* Individual Steps */}
          {STEPS.map((step, index) => (
            <div key={step.num} className="relative z-10 flex flex-col items-center text-center group">
              
              {/* Step Circle */}
              <div className="relative w-20 h-20 rounded-full bg-secondary-surface border border-mystic-mint/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:border-primary-accent group-hover:shadow-lg group-hover:shadow-primary-accent/5">
                <span className="absolute -top-1 -right-1 text-[10px] font-mono font-bold text-secondary-accent bg-secondary-accent/10 border border-secondary-accent/20 px-1.5 py-0.5 rounded-full">
                  {step.num}
                </span>
                <SVGIcon name={step.icon} className="w-8 h-8 text-light-surface/80 group-hover:text-primary-accent transition-colors" />
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-bold mb-3 font-heading text-light-surface group-hover:text-primary-accent transition-colors">
                {step.title}
              </h3>
              <p className="text-light-surface/65 text-xs md:text-sm leading-relaxed max-w-[280px]">
                {step.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
