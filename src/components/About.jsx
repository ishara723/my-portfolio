import React, { useState } from 'react';
import { Check } from 'lucide-react';

const About = ({ data }) => {
  const { about, personal } = data;
  const [isExpanded, setIsExpanded] = useState(false);
  const summaryParagraphs = Array.isArray(about.summary)
    ? about.summary
    : [
        about.summary ||
          'I’m an undergraduate Computer Science student with a strong interest in software development and problem-solving. I enjoy building full-stack applications using Java, Spring Boot, React, and databases, and I’m passionate about writing clean, efficient, and maintainable code.',
      ];

  return (
    <section id="about" className="bg-[#0b1d2a] py-24 md:py-28">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="mb-12 border-b border-white/10 pb-7 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            About <span className="text-sky-400">Me</span>
          </h2>
        </div>

        <div className="grid gap-7 lg:grid-cols-[0.78fr_1.22fr] xl:grid-cols-[29rem_minmax(0,1fr)]">
          <aside className="overflow-hidden rounded-3xl border border-sky-400/20 bg-[#0f2232] p-5 shadow-xl shadow-slate-950/20 sm:p-6">
            <div
              id="about-profile-image"
              className="aspect-square overflow-hidden rounded-2xl border border-sky-400/20"
            >
              <img
                src={personal.profileImage}
                alt={personal.name}
                className="h-full w-full object-cover object-[center_25%]"
                onError={(e) => {
                  e.target.src =
                    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgeG1sbnM6aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMzIwIiBmaWxsPSIjMTkzMDQyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iODAiIGZpbGw9IiNhZWNmZmYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+PzwvdGV4dD48L3N2Zz4=';
                }}
              />
            </div>
            <div className="mt-4 border-t border-white/10 pt-5">
              <h3 className="text-2xl font-bold text-white">{personal.name}</h3>
              <p className="mt-2 text-base leading-relaxed text-sky-200">
                {personal.title || 'Frontend Developer'}
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center rounded-lg border border-sky-400/40 px-4 py-2 text-sm font-medium text-sky-200 hover:bg-sky-400/10"
              >
                Contact Me
              </a>
            </div>
          </aside>

          <div className="rounded-3xl border border-sky-400/20 bg-[#0f2232] p-6 shadow-xl shadow-slate-950/20 sm:p-8 lg:p-10">
            <h3 className="text-xl font-semibold text-white sm:text-2xl">
              Professional Summary
            </h3>

            <div className="mt-6 space-y-4 text-base leading-7 text-slate-300 md:text-lg md:leading-8">
              {summaryParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {isExpanded && (
              <div className="mt-8 border-t border-white/10 pt-7">
                {about.highlights && about.highlights.length > 0 && (
                  <div>
                    <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">
                      Areas of Expertise
                    </h4>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {about.highlights.map((highlight, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 rounded-xl border border-white/5 bg-slate-950/20 p-3 text-sm leading-6 text-slate-200"
                        >
                          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-400/10 text-sky-300">
                            <Check size={13} aria-hidden="true" />
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {about.interests && about.interests.length > 0 && (
                  <div className="mt-7">
                    <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">
                      Interests
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {about.interests.map((interest, index) => (
                        <span
                          key={index}
                          className="rounded-full border border-sky-400/20 bg-sky-400/5 px-4 py-2 text-sm text-slate-200"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              className="mt-8 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-300"
            >
              {isExpanded ? 'Show Less' : 'Read More'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
