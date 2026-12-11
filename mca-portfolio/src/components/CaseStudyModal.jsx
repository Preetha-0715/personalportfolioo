import {
  CheckCircle2,
  ExternalLink,
  Layers,
  SlidersHorizontal,
  X,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { GitHubIcon } from "./SocialIcons";

export default function CaseStudyModal({ project, onClose }) {
  const [compareView, setCompareView] = useState("split"); // "before" | "split" | "after"

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!project) return null;

  const { caseStudy } = project;
  const { beforeAfter } = caseStudy;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-stone-200 bg-[#FAF9F6] p-6 shadow-2xl sm:p-8 dark:border-stone-800 dark:bg-[#181614]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-orange-700 dark:text-orange-400">
              <span>{project.role}</span>
              <span>&middot;</span>
              <span>{project.duration}</span>
            </div>
            <h3
              id="case-study-title"
              className="mt-1.5 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-600 transition-colors hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-stone-200/70 px-2.5 py-1 font-mono-code text-xs text-stone-700 dark:bg-stone-800 dark:text-stone-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Interactive Before / After UX Comparison */}
        <div className="mt-7 rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#121110]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100">
              <SlidersHorizontal className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              <span>Before / After UX Comparison</span>
            </div>

            <div
              className="inline-flex rounded-xl border border-stone-200 bg-stone-100 p-1 text-xs font-medium dark:border-stone-800 dark:bg-stone-900"
              role="tablist"
              aria-label="Comparison view"
            >
              {[
                { id: "before", label: "Before" },
                { id: "split", label: "Side-by-Side" },
                { id: "after", label: "After" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={compareView === tab.id}
                  onClick={() => setCompareView(tab.id)}
                  className={`rounded-lg px-3 py-1 transition-colors ${
                    compareView === tab.id
                      ? "bg-white text-stone-900 shadow-xs dark:bg-stone-800 dark:text-stone-100"
                      : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`mt-4 grid gap-3 ${
              compareView === "split" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {compareView !== "after" && (
              <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-4 dark:border-rose-900/40 dark:bg-rose-950/20">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                  <XCircle className="h-3.5 w-3.5" />
                  {beforeAfter.beforeTitle}
                </span>
                <ul className="mt-3 space-y-2 text-xs text-stone-700 sm:text-sm dark:text-stone-300">
                  {beforeAfter.beforePoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {compareView !== "before" && (
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {beforeAfter.afterTitle}
                </span>
                <ul className="mt-3 space-y-2 text-xs text-stone-800 sm:text-sm dark:text-stone-200">
                  {beforeAfter.afterPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Problem, Decisions, Outcome */}
        <div className="mt-6 space-y-5 text-sm leading-relaxed">
          <div>
            <h4 className="flex items-center gap-2 font-semibold text-stone-900 dark:text-stone-100">
              <Layers className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              <span>The UX Problem</span>
            </h4>
            <p className="mt-1.5 text-stone-600 dark:text-stone-400">{caseStudy.problem}</p>
          </div>

          <div>
            <h4 className="font-semibold text-stone-900 dark:text-stone-100">
              Key Design &amp; Engineering Decisions
            </h4>
            <ul className="mt-2 space-y-2 text-stone-600 dark:text-stone-400">
              {caseStudy.decisions.map((decision, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-600 dark:bg-orange-400" />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Outcome &amp; Impact
            </p>
            <p className="mt-1 text-sm font-medium text-emerald-950 dark:text-emerald-100">
              {caseStudy.outcome}
            </p>
          </div>
        </div>

        {/* Footer links */}
        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-stone-200 pt-5 dark:border-stone-800">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Source Code</span>
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-stone-50 transition-colors hover:bg-orange-700 dark:bg-orange-500 dark:text-stone-950 dark:hover:bg-orange-400"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
