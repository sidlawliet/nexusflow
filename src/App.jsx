import React from 'react';
import Navbar from './components/UI/Navbar';
import Hero from './sections/Hero';
import TrustedBy from './sections/TrustedBy';
import Features from './sections/Features';
import Pricing from './sections/Pricing';
import Showcase from './sections/Showcase';
import Testimonials from './sections/Testimonials';
import FAQSection from './sections/FAQSection';
import CTASection from './sections/CTASection';
import Footer from './sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-primary-bg text-light-surface antialiased selection:bg-primary-accent selection:text-primary-bg relative">
      {/* Code-Style Initial Loader */}
      <div className="fixed inset-0 bg-[#172B36] z-[9999] flex flex-col items-center justify-center font-mono text-xs select-none pointer-events-none animate-loader-dismiss">
        <div className="flex flex-col space-y-2 text-[#FFC801]">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#FFC801] animate-ping" />
            <span>NEXUSFLOW_INIT :: [neural_core_loading]</span>
          </div>
          <div className="text-[#D9E8E2]/40">Latency: 12ms | Edge Node: active</div>
        </div>
      </div>

      {/* Background Noise Overlay */}
      <div className="noise-overlay" />

      {/* Background Vertical Grid Lines */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-6xl px-6 pointer-events-none flex justify-between z-0">
        <div className="w-[1px] h-full bg-[#D9E8E2]/5" />
        <div className="w-[1px] h-full bg-[#D9E8E2]/5 hidden md:block" />
        <div className="w-[1px] h-full bg-[#D9E8E2]/5 hidden md:block" />
        <div className="w-[1px] h-full bg-[#D9E8E2]/5" />
      </div>
      
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <Pricing />
        <Showcase />
        <Testimonials />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
