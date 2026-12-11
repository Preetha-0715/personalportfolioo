import { Moon, Pencil, Sun } from "lucide-react";

export default function Navbar({ name, initials, isDark, onToggleTheme, onOpenEditor }) {
  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF9F6]/85 backdrop-blur-md dark:border-stone-800/80 dark:bg-[#121110]/85">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-stone-900 dark:text-stone-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-900 font-mono-code text-xs font-medium text-stone-50 transition-transform group-hover:-rotate-3 dark:bg-orange-500 dark:text-stone-950">
            {initials}
          </span>
          <span>{name}</span>
        </a>

        <nav className="hidden items-center gap-7 sm:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-600 transition-colors hover:text-orange-700 dark:text-stone-400 dark:hover:text-orange-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 shadow-xs transition-colors hover:border-orange-300 hover:text-orange-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-orange-500/40 dark:hover:text-orange-400"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 shadow-xs transition-all hover:border-stone-300 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:bg-stone-800"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-stone-50 transition-colors hover:bg-orange-700 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-orange-400"
          >
            Hire Me
          </a>
        </div>
      </div>
    </header>
  );
}
