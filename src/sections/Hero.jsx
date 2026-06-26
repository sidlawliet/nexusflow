import React from 'react';
import SVGIcon from '../components/UI/SVGIcon';
import ParticleCanvas from '../components/UI/ParticleCanvas';

export default function Hero() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative py-20 lg:py-32 overflow-hidden border-b border-mystic-mint/5 bg-primary-bg interactive-bg"
    >
      <ParticleCanvas
        particleColor="rgba(255, 200, 1, 0.45)"
        particleCount={75}
        speedFactor={1.2}
        waveAmplitude={30}
        waveFrequency={0.003}
        interactionRadius={180}
        mouseForce={1.2}
      />
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Text Block */}
        <div className="lg:col-span-7 text-left space-y-6">
          <span
            style={{ animationDelay: '200ms' }}
            className="inline-flex items-center space-x-2 bg-secondary-surface/60 border border-mystic-mint/15 px-3 py-1 rounded-full text-xs font-mono text-primary-accent animate-fade-in-up"
          >
            <span className="w-2 h-2 rounded-full bg-secondary-accent animate-pulse" />
            <span>NexusFlow Agentic Pipelines Active</span>
          </span>
          
          <h1
            id="hero-title"
            style={{ animationDelay: '400ms' }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight leading-none text-light-surface animate-fade-in-up"
          >
            Automate Data.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-accent to-secondary-accent">
              Accelerate Decisions.
            </span>
          </h1>
          
          <p
            style={{ animationDelay: '600ms' }}
            className="text-light-surface/70 text-base md:text-xl leading-relaxed max-w-xl animate-fade-in-up"
          >
            Transform raw business data into autonomous workflows powered by enterprise-grade AI intelligence. Eliminate latency across ops.
          </p>
          
          <div
            style={{ animationDelay: '800ms' }}
            className="flex flex-wrap gap-4 pt-2 animate-fade-in-up"
          >
            <a
              href="#pricing"
              className="bg-primary-accent text-primary-bg px-6 py-3 rounded-lg font-heading font-semibold text-sm md:text-base hover:bg-secondary-accent transition-all cursor-pointer shadow-lg shadow-primary-accent/5 hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Free
            </a>
            <a
              href="#pricing"
              className="bg-secondary-surface text-light-surface border border-mystic-mint/10 hover:border-mystic-mint/30 px-6 py-3 rounded-lg font-heading font-semibold text-sm md:text-base transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              Book Demo
            </a>
          </div>
        </div>

        {/* CSS/SVG Workflow Animation Visual */}
        <div className="lg:col-span-5 relative flex justify-center items-center animate-fade-in-up" style={{ animationDelay: '500ms' }}>
          <div className="w-full max-w-[400px] h-[320px] bg-secondary-surface/20 border border-mystic-mint/10 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-around">
            {/* Background Wave Loop */}
            <video
              src="/abstract wave loop.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-screen pointer-events-none z-0"
            />

            {/* Top Node */}
            <div className="flex justify-between items-center z-10">
              <div className="flex items-center space-x-3 bg-secondary-surface border border-mystic-mint/10 p-3 rounded-xl">
                <div className="p-1.5 rounded bg-primary-accent text-primary-bg">
                  <SVGIcon name="arrow-path" className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-light-surface/40 uppercase">Source</div>
                  <div className="text-xs font-bold font-heading text-light-surface">Database.sql</div>
                </div>
              </div>

              <div className="text-right text-[10px] font-mono text-secondary-accent bg-secondary-accent/10 px-2 py-0.5 rounded border border-secondary-accent/20">
                Syncing
              </div>
            </div>

            {/* Middle Connecting Channel (Animated SVGs) */}
            <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Connecting lines */}
                <path d="M75 100 V160 H320 V220" stroke="var(--color-mystic-mint)" strokeWidth="1.5" strokeOpacity="0.1" />
                <path d="M75 100 V160 H320 V220" stroke="var(--color-primary-accent)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="6 200" strokeDashoffset="0" className="animate-dash" style={{ animation: 'dash 3s linear infinite' }} />
                {/* Pulse node moving along the line */}
                <circle className="animate-pulse-node-hero fill-primary-accent" r="4.5" />
              </svg>
            </div>

            {/* Middle Filter Node */}
            <div className="flex justify-center items-center z-10 my-4">
              <div className="flex items-center space-x-3 bg-primary-bg border border-primary-accent/30 p-3 rounded-xl shadow-lg shadow-primary-accent/5">
                <div className="p-1.5 rounded bg-secondary-accent text-light-surface">
                  <SVGIcon name="cog-8-tooth" className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                <div>
                  <div className="text-[9px] font-mono text-primary-accent uppercase tracking-widest">Pipeline</div>
                  <div className="text-xs font-bold font-heading text-light-surface">Neural Weights</div>
                </div>
              </div>
            </div>

            {/* Bottom Node */}
            <div className="flex justify-between items-center z-10">
              <div className="flex items-center space-x-3 bg-secondary-surface border border-mystic-mint/10 p-3 rounded-xl">
                <div className="p-1.5 rounded bg-mystic-mint/10 text-mystic-mint">
                  <SVGIcon name="cube-16-solid" className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-light-surface/40 uppercase">Output</div>
                  <div className="text-xs font-bold font-heading text-light-surface">Agent_Output.json</div>
                </div>
              </div>

              <div className="text-right text-[10px] font-mono text-primary-accent bg-primary-accent/10 px-2 py-0.5 rounded border border-primary-accent/20">
                12ms latency
              </div>
            </div>
            
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary-accent/5 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>
      </div>
      
      {/* Background Accent Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
    </section>
  );
}
