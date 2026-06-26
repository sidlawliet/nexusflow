import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer role="contentinfo" className="bg-primary-bg pt-20 pb-10 border-t border-mystic-mint/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Top Grid: Newsletter + Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-mystic-mint/5">
          
          {/* Newsletter / Brand info */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-heading font-extrabold text-lg text-light-surface flex items-center space-x-2">
              <span className="text-primary-accent">⚡</span>
              <span>NexusFlow AI</span>
            </h3>
            
            <p className="text-light-surface/60 text-xs md:text-sm leading-relaxed max-w-sm">
              Weekly insights on automation, AI workflows, and real builds. No fluff, just what works.
            </p>

            {subscribed ? (
              <div className="text-xs text-primary-accent font-heading font-bold bg-primary-accent/10 border border-primary-accent/20 p-3 rounded-lg max-w-sm">
                ✓ Check your inbox! Successfully subscribed to NexusFlow insights.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex max-w-sm border border-mystic-mint/15 rounded-lg overflow-hidden focus-within:border-primary-accent transition-colors">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="jane@framer.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-secondary-surface/40 flex-grow px-4 py-2.5 text-xs md:text-sm text-light-surface placeholder-light-surface/30 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-primary-accent text-primary-bg px-4 py-2.5 font-heading font-bold text-xs md:text-sm hover:bg-secondary-accent cursor-pointer transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-heading font-extrabold text-xs uppercase tracking-widest text-light-surface/40">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-xs md:text-sm text-light-surface/70 hover:text-primary-accent transition-colors">Home</a></li>
                <li><a href="#features" className="text-xs md:text-sm text-light-surface/70 hover:text-primary-accent transition-colors">Features</a></li>
                <li><a href="#pricing" className="text-xs md:text-sm text-light-surface/70 hover:text-primary-accent transition-colors">Pricing</a></li>
                <li><a href="#showcase" className="text-xs md:text-sm text-light-surface/70 hover:text-primary-accent transition-colors">Showcase</a></li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h4 className="font-heading font-extrabold text-xs uppercase tracking-widest text-light-surface/40">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-xs md:text-sm text-light-surface/70 hover:text-primary-accent transition-colors">About Us</a></li>
                <li><a href="#testimonials" className="text-xs md:text-sm text-light-surface/70 hover:text-primary-accent transition-colors">Case Studies</a></li>
                <li><a href="#faq" className="text-xs md:text-sm text-light-surface/70 hover:text-primary-accent transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Policies */}
            <div className="space-y-4 col-span-2 md:col-span-1">
              <h4 className="font-heading font-extrabold text-xs uppercase tracking-widest text-light-surface/40">Policies</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-xs md:text-sm text-light-surface/70 hover:text-primary-accent transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-xs md:text-sm text-light-surface/70 hover:text-primary-accent transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-xs md:text-sm text-light-surface/70 hover:text-primary-accent transition-colors">Security Audit</a></li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Giant Brand Signature */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] md:text-xs text-light-surface/40 font-heading">
            &copy; 2026 NexusFlow AI. All rights reserved. Built with technical trust.
          </p>

          {/* Social icons */}
          <div className="flex space-x-6">
            {['X', 'LinkedIn', 'Github', 'Instagram'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-light-surface/40 hover:text-primary-accent transition-colors font-heading font-bold"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Large branding signature at footer bottom */}
        <div className="text-center mt-12 select-none pointer-events-none opacity-5">
          <span className="font-heading font-extrabold text-7xl md:text-9xl uppercase tracking-tighter text-light-surface">
            nexusflow
          </span>
        </div>

      </div>
    </footer>
  );
}
