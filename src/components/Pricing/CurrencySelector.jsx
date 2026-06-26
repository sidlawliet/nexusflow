import React from 'react';
import { usePricing, setPricing } from '../../hooks/usePricingStore';
import { PRICING_MATRIX } from '../../data/pricingMatrix';

export default function CurrencySelector() {
  const { currency } = usePricing();

  const handleCurrencyChange = (e) => {
    setPricing({ currency: e.target.value });
  };

  return (
    <div className="flex items-center space-x-2">
      <label htmlFor="currency-select" className="text-sm font-medium text-mystic-mint">
        Currency:
      </label>
      <select
        id="currency-select"
        value={currency}
        onChange={handleCurrencyChange}
        className="bg-secondary-surface text-light-surface border border-mystic-mint/30 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-primary-accent font-heading cursor-pointer transition-colors"
      >
        {Object.keys(PRICING_MATRIX).map((key) => (
          <option key={key} value={key}>
            {PRICING_MATRIX[key].label} ({PRICING_MATRIX[key].symbol})
          </option>
        ))}
      </select>
    </div>
  );
}
