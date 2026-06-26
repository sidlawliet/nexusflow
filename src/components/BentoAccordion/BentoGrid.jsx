import React from 'react';
import FeatureCard from './FeatureCard';

export default function BentoGrid({ features, activeIndex, setActiveIndex }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, index) => {
        // Create an organic bento grid feeling by expanding specific items
        const isWide = index === 0 || index === 5;
        
        return (
          <div
            key={feature.id}
            className={`${
              isWide ? 'md:col-span-2' : 'md:col-span-1'
            } transition-all duration-300`}
          >
            <FeatureCard
              feature={feature}
              isActive={activeIndex === index}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
            />
          </div>
        );
      })}
    </div>
  );
}
