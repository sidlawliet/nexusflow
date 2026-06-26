import React from 'react';
import CurrencySelector from '../components/Pricing/CurrencySelector';
import BillingToggle from '../components/Pricing/BillingToggle';
import PriceDisplay from '../components/Pricing/PriceDisplay';
import ParticleCanvas from '../components/UI/ParticleCanvas';

const PLANS = [
  {
    name: 'Starter',
    description: 'Perfect for exploring autonomous agent loops and building basic pipelines.',
    features: [
      '3 Active agent loops',
      '10,000 executions / mo',
      'Basic analytics dashboard',
      'Standard email support',
      'Multi-source integrations'
    ],
    cta: 'Start Free Trial',
    popular: false
  },
  {
    name: 'Growth',
    description: 'Designed for growing enterprises to automate workflows at scale.',
    features: [
      '15 Active agent loops',
      '100,000 executions / mo',
      'Advanced monitoring (12ms)',
      'Priority slack support',
      'Multi-source integrations',
      'Predictive analytics modules'
    ],
    cta: 'Upgrade to Growth',
    popular: true
  },
  {
    name: 'Enterprise',
    description: 'Custom model weights, dedicated nodes, and unlimited pipelines.',
    features: [
      'Unlimited agent loops',
      'Unlimited executions',
      'Model tuning panels',
      'SoC2 secure infrastructure',
      '24/7 Dedicated architect',
      'Custom SLA uptime'
    ],
    cta: 'Contact Enterprise',
    popular: false
  }
];

export default function Pricing() {
  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleSectionMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      onMouseMove={handleSectionMouseMove}
      className="py-20 border-b border-mystic-mint/5 relative bg-primary-bg interactive-bg"
    >
      <ParticleCanvas
        particleColor="rgba(255, 200, 1, 0.45)"
        particleCount={70}
        speedFactor={1.1}
        waveAmplitude={25}
        waveFrequency={0.002}
        interactionRadius={160}
        mouseForce={1.1}
      />
      <div className="max-w-6xl mx-auto px-6">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-secondary-accent font-heading font-bold">
              Pricing Strategy
            </span>
            <h2 id="pricing-title" className="text-3xl md:text-5xl font-extrabold mt-3 tracking-tight">
              Flexible Tiers. Technical Precision.
            </h2>
          </div>
          
          {/* Controls - Currency Selector and Billing Cycle */}
          <div className="flex flex-wrap gap-4 items-center">
            <CurrencySelector />
            <BillingToggle />
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              onMouseMove={handleCardMouseMove}
              className={`relative p-8 rounded-xl border flex flex-col h-full transition-all duration-300 spotlight-card overflow-hidden ${
                plan.popular
                  ? 'bg-secondary-surface border-primary-accent shadow-xl shadow-primary-accent/5'
                  : 'bg-secondary-surface/40 border-mystic-mint/10'
              }`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-8 -translate-y-1/2 bg-primary-accent text-primary-bg text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full font-heading z-20">
                  Most Popular
                </span>
              )}
              
              <h3 className="text-2xl font-bold mb-2 font-heading">{plan.name}</h3>
              <p className="text-light-surface/60 text-xs md:text-sm mb-6 min-h-[48px] relative z-10">
                {plan.description}
              </p>
              
              {/* Dynamic Price Display */}
              <div className="mb-6 pb-6 border-b border-mystic-mint/10">
                <PriceDisplay plan={plan.name} />
              </div>

              {/* Feature List */}
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-xs md:text-sm text-light-surface/80">
                    <span className="text-primary-accent mr-2.5 font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                type="button"
                className={`w-full py-3 rounded-lg font-heading font-semibold text-xs md:text-sm cursor-pointer transition-all ${
                  plan.popular
                    ? 'bg-primary-accent text-primary-bg hover:bg-secondary-accent'
                    : 'bg-mystic-mint/10 text-light-surface hover:bg-mystic-mint/20 border border-mystic-mint/20'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
