import React from 'react';
import SVGIcon from '../UI/SVGIcon';

export default function AccordionView({ features, activeIndex, setActiveIndex }) {
  const togglePanel = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <div className="space-y-3">
      {features.map((feature, index) => {
        const isOpen = activeIndex === index;

        return (
          <div
            key={feature.id}
            className={`border rounded-xl overflow-hidden transition-all duration-300 ${
              isOpen 
                ? 'border-primary-accent bg-secondary-surface' 
                : 'border-mystic-mint/10 bg-secondary-surface/40'
            }`}
          >
            {/* Header / Trigger */}
            <button
              type="button"
              id={`accordion-trigger-${index}`}
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${index}`}
              onClick={() => togglePanel(index)}
              className="w-full flex items-center justify-between p-4 text-left font-heading font-bold cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded transition-colors ${
                  isOpen ? 'bg-primary-accent text-primary-bg' : 'bg-secondary-surface text-mystic-mint'
                }`}>
                  <SVGIcon name={feature.icon} className="w-5 h-5" />
                </div>
                <span className={`text-sm transition-colors ${isOpen ? 'text-primary-accent' : 'text-light-surface'}`}>
                  {feature.title}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-mystic-mint/10 text-mystic-mint/70 font-mono">
                  {feature.badge}
                </span>
                <SVGIcon
                  name="chevron-down"
                  className={`w-4 h-4 text-mystic-mint/60 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-primary-accent' : ''
                  }`}
                />
              </div>
            </button>

            {/* Panel Body (CSS Grid Animation) */}
            <div
              id={`accordion-content-${index}`}
              role="region"
              aria-labelledby={`accordion-trigger-${index}`}
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-4 pt-1 text-xs md:text-sm text-light-surface/75 border-t border-mystic-mint/5 leading-relaxed space-y-3">
                  <p>{feature.description}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-mystic-mint/5">
                    <span className="text-[10px] text-light-surface/40">Performance Target</span>
                    <span className="text-[10px] font-mono font-bold text-secondary-accent">{feature.metric}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
