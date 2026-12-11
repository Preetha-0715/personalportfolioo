import { ArrowDownRight, Check, Copy, FileText, MapPin } from "lucide-react";
import { useState } from "react";

export default function Hero({ personal }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-20">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-orange-200/40 via-amber-100/30 to-transparent blur-3xl dark:from-orange-500/10 dark:via-amber-500/5"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
          </span>
          <span>{personal.availability}</span>
        </div>

        {/* Main headline */}
        <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl dark:text-stone-50">
          Hi, I&apos;m {personal.name.split(" ")[0]} — crafting interfaces that feel{" "}
          <span className="font-serif-accent font-normal italic text-orange-700 dark:text-orange-400">
            effortless
          </span>
          .
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
          {personal.tagline}
        </p>

        <div className="mt-4 flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
          <MapPin className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          <span>{personal.location}</span>
        </div>

        {/* Action buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-2xl bg-stone-900 px-5 py-3 text-sm font-semibold text-stone-50 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-orange-700 dark:bg-orange-500 dark:text-stone-950 dark:hover:bg-orange-400"
          >
            <span>Explore UX Case Studies</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-2xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-stone-800 shadow-xs transition-all hover:border-stone-300 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-stone-700 dark:hover:bg-stone-800"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Email Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-stone-500 dark:text-stone-400" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href={personal.resumeUrl}
            className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-stone-800/60"
          >
            <FileText className="h-4 w-4" />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
