// src/components/Hero.jsx

import React, { useEffect, useState } from 'react';
import { Linkedin, Github, Download, MapPin, Globe, X } from 'lucide-react';

const Hero = ({ data }) => {
  const { personal } = data;
  const [isImageOpen, setIsImageOpen] = useState(false);

  const normalizeExternalUrl = (value) => {
    if (!value) {
      return undefined;
    }

    return value.startsWith('http://') || value.startsWith('https://')
      ? value
      : `https://${value}`;
  };

  useEffect(() => {
    if (!isImageOpen) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsImageOpen(false);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isImageOpen]);

  const contactButtons = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: normalizeExternalUrl(personal.linkedin),
      color: 'bg-white text-blue-600 hover:bg-blue-50',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: normalizeExternalUrl(personal.github),
      color: 'bg-white text-blue-600 hover:bg-blue-50',
    },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center bg-[#0b1d2a] text-white pt-20"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative w-full max-w-[2000px] mx-6 py-20">
        <div className="grid md:grid-cols-2 gap-3 md:gap-4 items-center justify-items-center">

          {/* Left Column */}
          <div className="text-center">
            {/* Availability Badge */}
            <div className="mb-6 flex justify-center">
              <span className="inline-block px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-base md:text-lg font-medium">
                Available for opportunities
              </span>
            </div>

            {/* Name */}
                    <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                {personal.name}
              </span>
            </h1>

            {/* Title */}
            <h2 className="text-2xl md:text-4xl mb-8 text-blue-100 font-light">
              {personal.title}
            </h2>

            {/* Location & Website */}
            <div className="flex flex-wrap items-center gap-4 mb-7 text-blue-100 text-base md:text-xl justify-center">
              <div className="flex items-center gap-2">
                <MapPin size={22} />
                <span>{personal.location}</span>
              </div>

              {personal.website && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-2">
                    <Globe size={22} />
                    <a
                      href={`https://${personal.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {personal.website}
                    </a>
                  </div>
                </>
              )}
            </div>

            {/* Contact Buttons */}
            <div className="flex flex-wrap gap-2.5 mb-6 justify-center">
              {contactButtons.map((button, index) => {
                const Icon = button.icon;
                return (
                  <a
                    key={index}
                    href={button.href}
                    target={button.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      button.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg transition-all transform hover:scale-105 ${button.color} shadow-lg`}
                  >
                    <Icon size={18} />
                    <span className="text-sm md:text-base font-medium">
                      {button.label}
                    </span>
                  </a>
                );
              })}
            </div> 

            {/* Download Resume */}
            <div className="flex justify-center">
              <a
                href={`${process.env.PUBLIC_URL}/documents/ISHARA%20HEWAWITHARANA%20-%20CV.pdf`}
                download="ISHARA HEWAWITHARANA - CV.pdf"
                        className="inline-flex items-center gap-2.5 bg-white text-blue-600 px-4 md:px-6 py-2 text-sm md:text-lg rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 font-semibold shadow-xl"
              >
                <Download size={20} />
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full blur-2xl opacity-30 animate-pulse" />
              <button
                type="button"
                onClick={() => setIsImageOpen(true)}
                className="relative w-64 h-64 md:w-[520px] md:h-[520px] rounded-full overflow-hidden border-8 border-white/20 shadow-2xl cursor-zoom-in"
                aria-label="Open profile image"
              >
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src =
                      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgZmlsbD0iIzk0YTNiOCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjgwIiBmaWxsPSIjZmZmIiBmb250LWZhbWlseT0iQXJpYWwiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPllOPC90ZXh0Pjwvc3ZnPg==';
                  }}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer rounded-full focus:outline-none focus:ring-2 focus:ring-white/70 focus:ring-offset-4 focus:ring-offset-[#0b1d2a]"
          aria-label="Scroll to About section"
          title="Scroll to About section"
        >
          <div className="w-7 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-4 bg-white/50 rounded-full" />
          </div>
        </button>
      </div>

      {isImageOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsImageOpen(false)}
        >
          <button
            type="button"
            className="absolute top-5 right-5 md:top-7 md:right-7 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            onClick={() => setIsImageOpen(false)}
            aria-label="Close image preview"
          >
            <X size={24} />
          </button>

          <div
            className="max-w-[92vw] max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={personal.profileImage}
              alt={`${personal.name} full size`}
              className="max-w-full max-h-[92vh] object-contain rounded-2xl border border-white/20 shadow-2xl"
              onError={(e) => {
                e.target.src =
                  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgZmlsbD0iIzk0YTNiOCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjgwIiBmaWxsPSIjZmZmIiBmb250LWZhbWlseT0iQXJpYWwiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPllOPC90ZXh0Pjwvc3ZnPg==';
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;