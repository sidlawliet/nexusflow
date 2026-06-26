import { useEffect, useState } from 'react';

let pricingState = {
  currency: 'USD',
  billing: 'monthly'
};

const subscribers = new Set();

export const pricingStore = {
  subscribe(callback) {
    subscribers.add(callback);
    return () => {
      subscribers.delete(callback);
    };
  },
  set(updates) {
    pricingState = { ...pricingState, ...updates };
    subscribers.forEach((callback) => callback(pricingState));
  },
  get() {
    return pricingState;
  }
};

export const usePricing = () => {
  const [state, setState] = useState(pricingState);

  useEffect(() => {
    const unsubscribe = pricingStore.subscribe((newState) => {
      setState(newState);
    });
    return unsubscribe;
  }, []);

  return state;
};

export const setPricing = (updates) => {
  pricingStore.set(updates);
};
