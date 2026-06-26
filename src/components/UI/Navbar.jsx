import React, { useState } from 'react';
import SVGIcon from './SVGIcon';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Showcase', href: '#showcase' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-primary-bg/85 backdrop-blur-md border-b border-mystic-mint/5 py-4">
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between" aria-label="Main Navigation">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-2 font-heading font-extrabold text-lg md:text-xl text-light-surface">
          <span className="text-primary-accent">⚡</span>
          <span>NexusFlow <span className="text-primary-accent font-normal text-xs uppercase tracking-widest ml-1 font-mono">AI</span></span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-xs md:text-sm font-medium text-light-surface/75 hover:text-primary-accent transition-colors font-heading"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#pricing"
            className="bg-primary-accent text-primary-bg px-4 py-2 rounded font-heading font-semibold text-xs md:text-sm hover:bg-secondary-accent transition-all cursor-pointer"
          >
            Start Free
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="block md:hidden text-light-surface hover:text-primary-accent cursor-pointer"
        >
          <SVGIcon name={mobileMenuOpen ? 'x-mark' : 'chevron-down'} className="w-6 h-6" />
        </button>
      </nav>

      {/* Mobile Links Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-primary-bg border-b border-mystic-mint/10 py-6 px-6 z-40 transition-all duration-300">
          <ul className="space-y-4 mb-6">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-medium text-light-surface hover:text-primary-accent transition-colors font-heading"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center bg-primary-accent text-primary-bg px-4 py-2.5 rounded font-heading font-semibold text-sm hover:bg-secondary-accent transition-all cursor-pointer"
          >
            Start Free
          </a>
        </div>
      )}
    </header>
  );
}
