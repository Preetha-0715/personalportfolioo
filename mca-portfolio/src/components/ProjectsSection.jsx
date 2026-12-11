import { ArrowUpRight, ExternalLink, FolderGit2, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import CaseStudyModal from "./CaseStudyModal";
import { GitHubIcon } from "./SocialIcons";

export default function ProjectsSection({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-orange-700 dark:text-orange-400">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>Selected Work</span>
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">
              Projects &amp; UX Case Studies
            </h2>
          </div>
          <p className="max-w-md text-sm text-stone-600 dark:text-stone-400">
            Click any project to open its interactive{" "}
            <span className="font-semibold text-stone-900 dark:text-stone-200">
              Before / After UX comparison
            </span>{" "}
            and design rationale.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-orange-300 hover:shadow-md dark:border-stone-800 dark:bg-[#1C1A18] dark:hover:border-orange-500/40"
            >
              {/* Soft gradient header accent */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${project.accent}`}
              />

              <div className="relative">
                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                  <span>{project.duration}</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="rounded-lg p-1.5 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:hover:bg-stone-800 dark:hover:text-stone-100"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} Live Demo`}
                      className="rounded-lg p-1.5 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:hover:bg-stone-800 dark:hover:text-stone-100"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-stone-900 dark:text-stone-50">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {project.shortDesc}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-stone-100 px-2.5 py-1 font-mono-code text-[11px] text-stone-700 dark:bg-stone-800/80 dark:text-stone-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative mt-6 inline-flex w-full items-center justify-between rounded-2xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-xs font-semibold text-stone-800 transition-colors group-hover:border-orange-300 group-hover:bg-orange-50 group-hover:text-orange-900 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:group-hover:border-orange-500/40 dark:group-hover:bg-orange-950/30 dark:group-hover:text-orange-300"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>View UX Case Study</span>
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
