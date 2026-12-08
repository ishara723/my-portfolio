import React from 'react';
import { Linkedin, Github, Download, MapPin, Globe } from 'lucide-react';

const Hero = ({ data }) => {
  const { personal } = data;

  const normalizeExternalUrl = (value) => {
    if (!value) {
      return undefined;
    }

    return value.startsWith('http://') || value.startsWith('https://')
      ? value
      : `https://${value}`;
  };

  const scrollToAboutImage = () => {
    const aboutImage = document.getElementById('about-profile-image');

    if (aboutImage) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      aboutImage.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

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
      className="relative flex min-h-screen w-full items-center justify-center bg-[#0b1d2a] pt-20 text-white"
    >
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative mx-6 w-full max-w-[2000px] py-20">
        <div className="grid items-center justify-items-center gap-3 md:grid-cols-2 md:gap-4">
          <div className="text-center">
            <div className="mb-6 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-base font-medium md:text-lg">
                Available for opportunities
              </span>
            </div>

            <h1 className="mb-6 text-3xl font-bold leading-tight md:text-6xl lg:text-7xl">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                {personal.name}
              </span>
            </h1>

            <h2 className="mb-8 text-2xl font-light text-blue-100 md:text-4xl">
              {personal.title}
            </h2>

            <div className="mb-7 flex flex-wrap items-center justify-center gap-4 text-base text-blue-100 md:text-xl">
              <div className="flex items-center gap-2">
                <MapPin size={22} />
                <span>{personal.location}</span>
              </div>

              {personal.website && (
                <div className="flex items-center gap-2">
                  <Globe size={22} />
                  <a
                    href={`https://${personal.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {personal.website}
                  </a>
                </div>
              )}
            </div>

            <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
              {contactButtons.map((button) => {
                const Icon = button.icon;
                return (
                  <a
                    key={button.label}
                    href={button.href}
                    target={button.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      button.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    aria-label={button.label}
                    className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg ${button.color}`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                );
              })}
              <a
                href={`${process.env.PUBLIC_URL}/documents/ISHARA%20HEWAWITHARANA%20-%20CV.pdf`}
                download="ISHARA HEWAWITHARANA - CV.pdf"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-blue-600 shadow-lg hover:bg-blue-50"
              >
                <Download size={18} aria-hidden="true" />
                Resume
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={scrollToAboutImage}
              className="h-64 w-64 cursor-pointer overflow-hidden rounded-full border-8 border-white/20 shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-300 md:h-[520px] md:w-[520px]"
              aria-label="View profile image in About section"
            >
              <img
                src={personal.profileImage}
                alt={personal.name}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.target.src =
                    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgeG1sbnM6aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMzIwIiBmaWxsPSI5NGEzYjgiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1zaXplPSI4MCIgZmlsbD0iI2ZmZiIgZm9udC1mYW1pbHk9IkFyaWFsIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5ZTjwvdGV4dD48L3N2Zz4=';
                }}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              document.getElementById('about')?.scrollIntoView({ behavior: 'auto' })
            }
            className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer rounded-full focus:outline-none focus:ring-2 focus:ring-white/70 focus:ring-offset-4 focus:ring-offset-[#0b1d2a]"
            aria-label="Scroll to About section"
            title="Scroll to About section"
          >
            <div className="flex h-12 w-7 items-start justify-center rounded-full border-2 border-white/30 p-2">
              <div className="h-4 w-1.5 rounded-full bg-white/50" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
