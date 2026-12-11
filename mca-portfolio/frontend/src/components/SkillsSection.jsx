import { Cpu } from "lucide-react";

export default function SkillsSection({ skills }) {
  return (
    <section id="skills" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-orange-700 dark:text-orange-400">
          <Cpu className="h-3.5 w-3.5" />
          <span>Toolkit &amp; Craft</span>
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">
          Skills &amp; Technologies
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-[#1C1A18]"
            >
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                {group.category}
              </h3>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                {group.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-stone-200/80 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-stone-800 dark:border-stone-800 dark:bg-[#121110] dark:text-stone-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
