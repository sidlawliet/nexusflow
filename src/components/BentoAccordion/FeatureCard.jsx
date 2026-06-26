import React from 'react';
import SVGIcon from '../UI/SVGIcon';

export default function FeatureCard({ feature, isActive, onMouseEnter, onClick }) {
  const index = feature.id;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const renderVisualPreview = () => {
    switch (index) {
      case 0: // Intelligent Automation
        return (
          <div className="h-32 w-full bg-primary-bg/50 border border-mystic-mint/10 rounded-lg p-4 relative overflow-hidden flex items-center justify-around">
            <div className="flex items-center space-x-2 bg-secondary-surface p-2 rounded border border-mystic-mint/10">
              <SVGIcon name="arrow-path" className="w-4 h-4 text-primary-accent" />
              <span className="text-[10px] font-mono">Trigger</span>
            </div>
            <div className="w-16 h-[2px] bg-mystic-mint/20 relative">
              <div className="absolute top-0 left-0 h-full w-4 bg-primary-accent rounded animate-pulse" style={{ animationDuration: '2s' }} />
            </div>
            <div className="flex items-center space-x-2 bg-secondary-surface p-2 rounded border border-primary-accent/30">
              <SVGIcon name="cog-8-tooth" className="w-4 h-4 text-secondary-accent animate-spin" style={{ animationDuration: '10s' }} />
              <span className="text-[10px] font-mono">Action</span>
            </div>
          </div>
        );
      case 1: // Predictive Analytics
        return (
          <div className="h-28 w-full bg-primary-bg/50 border border-mystic-mint/10 rounded-lg p-3 relative overflow-hidden flex items-end">
            <svg className="w-full h-full absolute inset-0" viewBox="0 0 150 100" preserveAspectRatio="none">
              <path d="M0 80 Q 30 50 60 70 T 120 20 T 150 10" fill="none" stroke="var(--color-primary-accent)" strokeWidth="2" />
              <path d="M0 80 Q 30 50 60 70 T 120 20 T 150 10 L 150 100 L 0 100 Z" fill="url(#chart-glow)" opacity="0.1" />
              <defs>
                <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary-accent)" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute top-2 right-2 text-[9px] font-mono text-secondary-accent font-bold">
              +42% MoM
            </div>
          </div>
        );
      case 2: // Workflow Orchestration
        return (
          <div className="h-28 w-full bg-primary-bg/50 border border-mystic-mint/10 rounded-lg p-3 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-accent" />
              <span className="text-[9px] font-mono text-light-surface/40">Canvas pipeline v2</span>
            </div>
            <div className="bg-secondary-surface/80 border border-mystic-mint/15 rounded p-2 text-[9px] font-mono space-y-1">
              <div className="text-primary-accent">const runNode = async () =&gt; &#123;</div>
              <div className="pl-2 text-light-surface/60">await agent.trigger("SQL_SYNC");</div>
              <div className="text-primary-accent">&#125;;</div>
            </div>
          </div>
        );
      case 3: // Real-Time Monitoring
        return (
          <div className="h-28 w-full bg-primary-bg/50 border border-mystic-mint/10 rounded-lg p-3 relative overflow-hidden font-mono text-[9px] flex flex-col justify-start space-y-1 text-light-surface/40">
            <div className="text-secondary-accent font-bold">[14:52:10] OK GET /api/v1/inference</div>
            <div className="text-primary-accent">[14:52:11] LLM latency: 12ms</div>
            <div className="text-light-surface/60">[14:52:11] Syncing databases...</div>
            <div className="text-light-surface/30">[14:52:12] Listening on edge-node-4</div>
          </div>
        );
      case 4: // Secure Infrastructure
        return (
          <div className="h-28 w-full bg-primary-bg/50 border border-mystic-mint/10 rounded-lg relative overflow-hidden flex flex-col justify-center items-center p-3">
            <img src="/isometric tech wirefram.jpg" alt="" role="presentation" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay pointer-events-none" />
            <div className="relative z-10 flex flex-col items-center space-y-2">
              <div className="flex items-center space-x-2 bg-secondary-surface/80 px-3 py-1.5 rounded border border-primary-accent/20 backdrop-blur-sm">
                <SVGIcon name="link-solid" className="w-4 h-4 text-primary-accent animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-light-surface">SSL/TLS 1.3 Verified</span>
              </div>
              <span className="text-[8px] font-mono text-light-surface/40 uppercase tracking-widest">AES-256 GCM active</span>
            </div>
          </div>
        );
      case 5: // Multi-Source Integration
        return (
          <div className="h-32 w-full bg-primary-bg/50 border border-mystic-mint/10 rounded-lg p-4 relative overflow-hidden flex items-center justify-around">
            <div className="grid grid-cols-2 gap-2 text-center text-[9px] font-mono">
              <div className="bg-secondary-surface px-1.5 py-0.5 rounded border border-mystic-mint/5">AWS S3</div>
              <div className="bg-secondary-surface px-1.5 py-0.5 rounded border border-mystic-mint/5">PostgreSQL</div>
              <div className="bg-secondary-surface px-1.5 py-0.5 rounded border border-mystic-mint/5">Slack API</div>
              <div className="bg-secondary-surface px-1.5 py-0.5 rounded border border-mystic-mint/5">Google Dr.</div>
            </div>
            <div className="text-primary-accent animate-pulse">⚡</div>
            <div className="bg-secondary-surface p-2.5 rounded-lg border border-primary-accent/20 text-center font-heading text-[10px] font-bold">
              Vector Store
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const isWide = index === 0 || index === 5;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className={`relative p-6 rounded-xl border transition-all duration-200 cursor-pointer overflow-hidden spotlight-card flex flex-col justify-between h-full ${
        isActive
          ? 'bg-secondary-surface border-primary-accent shadow-lg shadow-primary-accent/5'
          : 'bg-secondary-surface/40 border-mystic-mint/10 hover:border-mystic-mint/30'
      }`}
    >
      {isWide ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center w-full text-left">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className={`p-2.5 rounded-lg transition-colors ${
                isActive ? 'bg-primary-accent text-primary-bg' : 'bg-secondary-surface text-mystic-mint'
              }`}>
                <SVGIcon name={feature.icon} className="w-5 h-5" title={feature.title} />
              </div>
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-mystic-mint/10 text-mystic-mint/80 font-heading">
                {feature.badge}
              </span>
            </div>
            <h3 className={`text-xl font-bold mb-2 transition-colors ${isActive ? 'text-primary-accent' : 'text-light-surface'}`}>
              {feature.title}
            </h3>
            <p className="text-light-surface/70 text-sm leading-relaxed">
              {feature.description}
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-mystic-mint/5">
              <span className="text-xs text-light-surface/40">Performance Target</span>
              <span className="text-xs font-mono font-bold text-secondary-accent">{feature.metric}</span>
            </div>
          </div>
          <div className="w-full">
            {renderVisualPreview()}
          </div>
        </div>
      ) : (
        <div className="space-y-4 flex flex-col h-full justify-between text-left">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className={`p-2.5 rounded-lg transition-colors ${
                isActive ? 'bg-primary-accent text-primary-bg' : 'bg-secondary-surface text-mystic-mint'
              }`}>
                <SVGIcon name={feature.icon} className="w-5 h-5" title={feature.title} />
              </div>
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-mystic-mint/10 text-mystic-mint/80 font-heading">
                {feature.badge}
              </span>
            </div>
            
            {renderVisualPreview()}
            
            <h3 className={`text-lg font-bold transition-colors ${isActive ? 'text-primary-accent' : 'text-light-surface'}`}>
              {feature.title}
            </h3>
            <p className="text-light-surface/70 text-xs md:text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-mystic-mint/5 mt-4">
            <span className="text-[10px] text-light-surface/40">Performance Target</span>
            <span className="text-[10px] font-mono font-bold text-secondary-accent">{feature.metric}</span>
          </div>
        </div>
      )}
    </div>
  );
}
