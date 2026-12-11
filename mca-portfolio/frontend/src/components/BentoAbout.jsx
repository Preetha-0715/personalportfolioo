import { Award, GraduationCap, Sparkles } from "lucide-react";

export default function BentoAbout({ about, education, certifications }) {
  return (
    <section id="about" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-orange-700 dark:text-orange-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>About &amp; Background</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Main Bio Card */}
          <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-8 md:col-span-7 dark:border-stone-800 dark:bg-[#1C1A18]">
            <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
              {about.headline}
            </h2>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
              {about.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Quick-Scan Highlights Bento Grid */}
          <div className="grid grid-cols-2 gap-4 md:col-span-5">
            {about.highlights.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs transition-colors hover:border-orange-300 dark:border-stone-800 dark:bg-[#1C1A18] dark:hover:border-orange-500/40"
              >
                <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  {item.label}
                </span>
                <span className="mt-3 text-lg font-bold tracking-tight text-stone-900 sm:text-xl dark:text-stone-100">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Education Card */}
          <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-7 md:col-span-8 dark:border-stone-800 dark:bg-[#1C1A18]">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-stone-900 dark:text-stone-100">
              <GraduationCap className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              <span>Education</span>
            </div>
            <div className="mt-5 space-y-5">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="border-l-2 border-stone-200 pl-4 dark:border-stone-800"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-stone-900 dark:text-stone-100">
                      {edu.degree}
                    </h3>
                    <span className="font-mono-code text-xs text-orange-700 dark:text-orange-400">
                      {edu.score}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-400">
                    {edu.institution} &middot; {edu.period}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs text-stone-700 dark:bg-stone-800/80 dark:text-stone-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Card */}
          <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-7 md:col-span-4 dark:border-stone-800 dark:bg-[#1C1A18]">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-stone-900 dark:text-stone-100">
              <Award className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              <span>Certifications</span>
            </div>
            <ul className="mt-5 space-y-4">
              {certifications.map((cert) => (
                <li key={cert.title} className="space-y-1">
                  <p className="text-sm font-semibold leading-snug text-stone-900 dark:text-stone-100">
                    {cert.title}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {cert.issuer} &middot; {cert.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
