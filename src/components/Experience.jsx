import React, { useState } from 'react';
import { Briefcase, MapPin, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

const ExperienceCard = ({ job, isLast }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative">
      {!isLast && (
        <div className="absolute left-6 top-16 bottom-0 hidden w-0.5 bg-sky-400/30 md:block"></div>
      )}

      <div className="relative rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#0f2232] to-[#102b40] p-6 shadow-lg shadow-slate-950/20 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-sky-950/30 md:ml-16">
        <div className="absolute -left-16 top-6 hidden h-12 w-12 items-center justify-center rounded-full bg-sky-500 shadow-lg shadow-sky-950/40 md:flex">
          <Briefcase className="text-white" size={22} />
        </div>

        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className="mb-1 text-xl font-bold text-white">
              {job.title}
            </h3>
            <p className="mb-3 text-lg font-semibold text-sky-300">
              {job.company}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-sky-300" />
                <span>{job.period}</span>
              </div>
              {job.location && (
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-sky-300" />
                  <span>{job.location}</span>
                </div>
              )}
              {job.workType && (
                <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-200">
                  {job.workType}
                </span>
              )}
            </div>
          </div>
        </div>

        {job.description && (
          <p className="mb-4 leading-relaxed text-slate-300">
            {job.description}
          </p>
        )}

        {job.responsibilities && job.responsibilities.length > 0 && (
          <div className="mb-4 border-t border-slate-700/70 pt-4">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mb-2 flex items-center gap-2 font-semibold text-slate-100 transition-colors hover:text-sky-300"
            >
              <span>Key Responsibilities</span>
              {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            
            {isExpanded && (
              <ul className="space-y-2 ml-4">
                {job.responsibilities.map((responsibility, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-300">
                    <span className="mt-1 text-sky-400">•</span>
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {job.achievements && job.achievements.length > 0 && (
          <div className="mb-4 border-t border-slate-700/70 pt-4">
            <h4 className="mb-3 flex items-center gap-2 font-semibold text-slate-100">
              <span className="text-amber-300">🏆</span>
              Key Achievements
            </h4>
            <ul className="space-y-2">
              {job.achievements.map((achievement, index) => (
                <li key={index} className="flex items-start gap-3 pl-2 text-slate-300">
                  <span className="mt-1 flex-shrink-0 font-bold text-sky-300">✓</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {job.technologies && job.technologies.length > 0 && (
          <div className="border-t border-slate-700/70 pt-4">
            <h4 className="mb-2 text-sm font-semibold text-slate-100">
              Technologies Used:
            </h4>
            <div className="flex flex-wrap gap-2">
              {job.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="rounded-full border border-slate-700/70 bg-slate-900/50 px-3 py-1 text-xs font-medium text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Experience = ({ data }) => {
  const { experience } = data;

  return (
    <section id="experience" className="bg-[#0b1d2a] py-24 md:py-28">
      <div className="max-w-none px-6 md:px-12 xl:px-16">
        <div className="mb-12 text-center">
          <h2 className="mb-5 text-3xl font-bold text-white md:text-4xl">Experience</h2>
          <div className="mx-auto mb-5 h-2 w-28 bg-sky-500"></div>
          <p className="mx-auto max-w-3xl text-lg text-slate-200 md:text-xl">
            My professional experience and growth in software engineering
          </p>
        </div>

        <div className="mx-auto max-w-5xl space-y-6">
          {experience.map((job, index) => (
            <ExperienceCard
              key={job.id}
              job={job}
              isLast={index === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;