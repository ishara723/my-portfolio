// src/components/Header.jsx

import React, { useState } from 'react';
import { Menu, PhoneCall, X } from 'lucide-react';

const Header = ({ activeSection, setActiveSection, sections }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 bg-[#0b1d2a] py-4 shadow-md">
      <div className="mx-auto max-w-[2200px] px-6">
        <div className="flex items-center justify-between">
          {/* Logo/Name */}
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="text-2xl font-bold text-white"
          >
            Ishara Hewawitharana
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden space-x-8 md:flex">
            {sections.map((section) => (
              <button
                type="button"
                key={section.id}
                onClick={() => handleNavClick(section.id)}
                aria-label={section.id === 'contact' ? section.label : undefined}
                title={section.id === 'contact' ? section.label : undefined}
                className={`text-lg font-medium ${
                  activeSection === section.id
                    ? 'border-b-2 border-blue-300 text-blue-200'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {section.id === 'contact' ? (
                  <PhoneCall size={20} aria-hidden="true" />
                ) : (
                  section.label
                )}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-white md:hidden"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mt-4 rounded-lg bg-[#102638] pb-4 shadow-lg md:hidden">
            <nav className="flex flex-col space-y-2 p-4">
              {sections.map((section) => (
                <button
                  type="button"
                  key={section.id}
                  onClick={() => handleNavClick(section.id)}
                  className={`rounded px-4 py-2 text-left ${
                    activeSection === section.id
                      ? 'bg-white/10 font-medium text-blue-200'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;