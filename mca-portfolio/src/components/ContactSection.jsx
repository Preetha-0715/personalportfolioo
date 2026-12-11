import { Check, Copy, Mail, Palette, Send } from "lucide-react";
import { useState } from "react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export default function ContactSection({ personal }) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Hi ${personal.name.split(" ")[0]},\n\n${formState.message}\n\nBest,\n${formState.name}\n(${formState.email})`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="scroll-mt-20 pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10 dark:border-stone-800 dark:bg-[#1C1A18]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Left column */}
            <div className="flex flex-col justify-between md:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-orange-700 dark:text-orange-400">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Let&apos;s Connect</span>
                </div>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
                  Looking for a thoughtful{" "}
                  <span className="font-serif-accent font-normal italic text-orange-700 dark:text-orange-400">
                    fresher
                  </span>{" "}
                  on your frontend team?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  I&apos;m wrapping up my MCA final semester and excited to join teams building
                  human-centered web products. Say hello — I reply quickly!
                </p>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2 font-mono-code text-xs text-stone-700 transition-colors hover:border-orange-300 dark:border-stone-800 dark:bg-[#121110] dark:text-stone-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Copied {personal.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-stone-500" />
                      <span>{personal.email}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 text-stone-600 transition-colors hover:border-stone-300 hover:text-stone-900 dark:border-stone-800 dark:text-stone-400 dark:hover:text-stone-100"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 text-stone-600 transition-colors hover:border-stone-300 hover:text-stone-900 dark:border-stone-800 dark:text-stone-400 dark:hover:text-stone-100"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={personal.socials.dribbble}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Dribbble"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 text-stone-600 transition-colors hover:border-stone-300 hover:text-stone-900 dark:border-stone-800 dark:text-stone-400 dark:hover:text-stone-100"
                >
                  <Palette className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right column: Simple approachable form */}
            <form onSubmit={handleSubmit} className="space-y-4 md:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Priya Nair"
                    className="mt-1.5 w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-900 outline-none transition-colors focus:border-orange-500 dark:border-stone-800 dark:bg-[#121110] dark:text-stone-100 dark:focus:border-orange-400"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="priya@company.com"
                    className="mt-1.5 w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-900 outline-none transition-colors focus:border-orange-500 dark:border-stone-800 dark:bg-[#121110] dark:text-stone-100 dark:focus:border-orange-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Hi Aarav, we'd love to chat about a Frontend / UI-UX fresher role..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-900 outline-none transition-colors focus:border-orange-500 dark:border-stone-800 dark:bg-[#121110] dark:text-stone-100 dark:focus:border-orange-400"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-stone-50 transition-colors hover:bg-orange-700 dark:bg-orange-500 dark:text-stone-950 dark:hover:bg-orange-400"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
                {submitted && (
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    Opening your email client...
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
