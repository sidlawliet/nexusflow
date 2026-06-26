export const PRICING_MATRIX = {
  USD: {
    symbol: '$',
    label: 'USD',
    tariff: 1.0,
    plans: {
      Starter: 29,
      Growth: 79,
      Enterprise: 249
    }
  },
  EUR: {
    symbol: '€',
    label: 'EUR',
    tariff: 1.05, // 5% regional VAT
    plans: {
      Starter: 27,
      Growth: 73,
      Enterprise: 230
    }
  },
  INR: {
    symbol: '₹',
    label: 'INR',
    tariff: 1.18, // 18% regional GST
    plans: {
      Starter: 2400,
      Growth: 6500,
      Enterprise: 19900
    }
  }
};

export const calculatePlanPrice = (planName, currency, billingCycle) => {
  const currencyData = PRICING_MATRIX[currency];
  if (!currencyData) return 0;
  
  const basePrice = currencyData.plans[planName] || 0;
  const discountMultiplier = billingCycle === 'annual' ? 0.8 : 1.0; // 20% discount
  const durationMultiplier = billingCycle === 'annual' ? 12 : 1; // 12 months for annual billing
  
  // Apply pricing calculation formula
  const finalPrice = basePrice * discountMultiplier * durationMultiplier * currencyData.tariff;
  
  return Math.round(finalPrice);
};
