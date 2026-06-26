import React from 'react';
import { usePricing, setPricing } from '../../hooks/usePricingStore';

export default function BillingToggle() {
  const { billing } = usePricing();

  const handleToggle = (cycle) => {
    setPricing({ billing: cycle });
  };

  return (
    <div className="relative flex items-center bg-secondary-surface p-1 rounded-lg border border-mystic-mint/10 overflow-hidden">
      {/* Sliding background backplate */}
      <div
        className={`absolute top-1 bottom-1 rounded-md bg-primary-accent transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          billing === 'monthly'
            ? 'left-1 w-[72px]'
            : 'left-[80px] w-[104px]'
        }`}
      />

      <button
        type="button"
        id="billing-monthly-btn"
        onClick={() => handleToggle('monthly')}
        className={`relative z-10 w-[72px] py-1.5 text-center text-xs font-semibold font-heading transition-colors duration-300 cursor-pointer ${
          billing === 'monthly'
            ? 'text-primary-bg'
            : 'text-light-surface/60 hover:text-light-surface'
        }`}
      >
        Monthly
      </button>

      <button
        type="button"
        id="billing-annual-btn"
        onClick={() => handleToggle('annual')}
        className={`relative z-10 w-[104px] py-1.5 justify-center text-xs font-semibold font-heading transition-colors duration-300 cursor-pointer flex items-center space-x-1.5 ${
          billing === 'annual'
            ? 'text-primary-bg'
            : 'text-light-surface/60 hover:text-light-surface'
        }`}
      >
        <span>Annual</span>
        <span
          className={`transition-colors duration-300 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold ${
            billing === 'annual'
              ? 'bg-primary-bg/10 text-primary-bg'
              : 'bg-secondary-accent/20 text-secondary-accent'
          }`}
        >
          -20%
        </span>
      </button>
    </div>
  );
}
