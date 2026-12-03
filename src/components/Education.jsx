import React from 'react';
import {
  GraduationCap,
  MapPin,
  Calendar,
  BookOpen,
  Users
} from 'lucide-react';

/* ------------------ Education Card ------------------ */
const EducationCard = ({ edu }) => {
  return (
    <div className="h-full rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#0f2232] to-[#102b40] p-6 shadow-lg shadow-slate-950/20 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-sky-950/30">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-400/10 ring-1 ring-sky-400/25">
          <GraduationCap className="text-sky-300" size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-300">
            {edu.degree}
          </p>
          <h3 className="mt-1 text-xl font-bold leading-snug text-white">
            {edu.field}
          </h3>
          <p className="mt-1 text-base text-slate-300">{edu.institution}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-xl bg-slate-950/30 px-4 py-3 text-sm text-slate-300">
          <MapPin size={18} className="shrink-0 text-sky-300" />
          <span>{edu.location}</span>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-slate-950/30 px-4 py-3 text-sm text-slate-300">
          <Calendar size={18} className="shrink-0 text-sky-300" />
          <span>{edu.period}</span>
        </div>
      </div>

      {(edu.status || edu.result) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {edu.status && (
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-sm font-medium text-emerald-200">
              {edu.status}
            </span>
          )}
          {edu.result && (
            <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-sm font-medium text-amber-200">
              Result: {edu.result}
            </span>
          )}
        </div>
      )}

      {edu.relevantCoursework?.length > 0 && (
        <div className="mt-5 border-t border-slate-700/70 pt-5">
          <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-100">
            <BookOpen size={17} className="text-sky-300" />
            Relevant Coursework
          </h4>
          <div className="flex flex-wrap gap-2">
            {edu.relevantCoursework.map((course, index) => (
              <span
                key={index}
                className="rounded-lg border border-slate-700/70 bg-slate-900/50 px-3 py-1.5 text-xs text-slate-300"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      )}

      {edu.activities?.length > 0 && (
        <div className="mt-5 border-t border-slate-700/70 pt-5">
          <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-100">
            <Users size={17} className="text-sky-300" />
            Activities & Learning
          </h4>
          <ul className="space-y-2">
            {edu.activities.map((activity, index) => (
              <li key={index} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                <span>{activity}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      </div>
  );
};

/* ------------------ Main Component ------------------ */
const Education = () => {
  const education = [
    {
      id: 2,
      degree: "Bachelor of Science (Hons)",
      field: "Computer Science",
      institution: "Sri Lanka Institute of Information Technology (SLIIT)",
      location: "Malabe, Sri Lanka",
      period: "2024 – 2027",
      relevantCoursework: [
        "Platform Based Development",
        "Object-Oriented Programming",
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Software Engineering Principles",
        "Operating Systems",
        "Distributed Systems",
        "Web Application Development"
      ],
      activities: [
        "Academic Projects using Java, Spring Boot, and React",
        "Group-based software development assignments",
        "Continued learning through online courses and tutorials",
        "Labs and practical sessions to apply theoretical knowledge",
        "Competitive programming contests and hackathons"
      ],
      status: "Undergraduate – Ongoing"
    },
    {
      id: 1,
      degree: "G.C.E. Advanced Level",
      field: "Mathematics Stream",
      institution: "Taxila Central College",
      location: "Horana, Sri Lanka",
      period: "2020 – 2022",
      result: "CCC passes",
      relevantCoursework: [
        "Combined Mathematics",
        "Physics",
        "Chemistry"
      ],
      activities: [
        "Completed Advanced Level studies in the Mathematics stream",
        "Focused on analytical problem-solving and scientific reasoning",
        "Built a strong foundation for higher studies in technology and engineering"
      ],
      status: "A/L Completed"
    }
  ]; 

  return (
    <section id="education" className="py-24 md:py-28 bg-[#0b1d2a]">
      <div className="max-w-none px-6 md:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Education
          </h2>
          <div className="w-28 h-2 bg-sky-500 mx-auto mb-5"></div>
          <p className="text-slate-200 max-w-5xl mx-auto text-lg md:text-xl">
            My academic background and ongoing learning journey in computer science
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((edu) => (
            <EducationCard key={edu.id} edu={edu} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;