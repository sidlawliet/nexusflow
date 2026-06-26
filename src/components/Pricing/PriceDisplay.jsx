import React from 'react';
import { usePricing } from '../../hooks/usePricingStore';
import { calculatePlanPrice, PRICING_MATRIX } from '../../data/pricingMatrix';

export default function PriceDisplay({ plan }) {
  const { currency, billing } = usePricing();
  const price = calculatePlanPrice(plan, currency, billing);
  const symbol = PRICING_MATRIX[currency]?.symbol || '$';

  return (
    <div className="flex items-baseline font-heading">
      <span className="text-2xl md:text-3xl font-extrabold text-primary-accent mr-1">
        {symbol}
      </span>
      <span className="text-4xl md:text-5xl font-extrabold text-light-surface tracking-tight" id={`price-${plan.toLowerCase()}`}>
        {price.toLocaleString()}
      </span>
      <span className="text-light-surface/60 text-xs ml-2 font-body font-normal">
        /{billing === 'annual' ? 'yr' : 'mo'}
      </span>
    </div>
  );
}
