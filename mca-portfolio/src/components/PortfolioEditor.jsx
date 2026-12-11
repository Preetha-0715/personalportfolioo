import { Download, RotateCcw, X } from "lucide-react";
import { useState } from "react";

export default function PortfolioEditor({ data, onChange, onReset, onClose }) {
  const [activeTab, setActiveTab] = useState("personal");

  const updatePersonal = (field, value) => {
    onChange({
      ...data,
      personal: { ...data.personal, [field]: value },
    });
  };

  const updateSocial = (field, value) => {
    onChange({
      ...data,
      personal: {
        ...data.personal,
        socials: { ...data.personal.socials, [field]: value },
      },
    });
  };

  const updateAbout = (field, value) => {
    onChange({
      ...data,
      about: { ...data.about, [field]: value },
    });
  };

  const updateProject = (index, field, value) => {
    const updated = data.projects.map((p, i) => (i === index ? { ...p, [field]: value } : p));
    onChange({ ...data, projects: updated });
  };

  const handleDownloadData = () => {
    const content = `export const portfolioData = ${JSON.stringify(data, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio.js";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Editor"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-stone-200 bg-[#FAF9F6] shadow-2xl dark:border-stone-800 dark:bg-[#181614]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4 dark:border-stone-800">
          <div>
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
              Edit Portfolio Content
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Changes preview live &amp; auto-save in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-stone-200 px-5 py-2.5 text-xs font-medium dark:border-stone-800">
          {[
            { id: "personal", label: "Personal & Links" },
            { id: "about", label: "About" },
            { id: "projects", label: "Projects" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                activeTab === tab.id
                  ? "bg-stone-900 text-stone-50 dark:bg-orange-500 dark:text-stone-950"
                  : "text-stone-600 hover:bg-stone-200/60 dark:text-stone-400 dark:hover:bg-stone-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Form Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5 text-xs">
          {activeTab === "personal" && (
            <>
              <Field
                label="Full Name"
                value={data.personal.name}
                onChange={(v) => updatePersonal("name", v)}
              />
              <Field
                label="Initials (Badge)"
                value={data.personal.initials}
                onChange={(v) => updatePersonal("initials", v)}
              />
              <Field
                label="Target Role"
                value={data.personal.role}
                onChange={(v) => updatePersonal("role", v)}
              />
              <Field
                label="Availability Badge"
                value={data.personal.availability}
                onChange={(v) => updatePersonal("availability", v)}
              />
              <TextAreaField
                label="Hero Tagline"
                value={data.personal.tagline}
                onChange={(v) => updatePersonal("tagline", v)}
              />
              <Field
                label="Location"
                value={data.personal.location}
                onChange={(v) => updatePersonal("location", v)}
              />
              <Field
                label="Email"
                value={data.personal.email}
                onChange={(v) => updatePersonal("email", v)}
              />
              <Field
                label="Resume Link / PDF Path"
                value={data.personal.resumeUrl}
                onChange={(v) => updatePersonal("resumeUrl", v)}
              />
              <Field
                label="GitHub URL"
                value={data.personal.socials.github}
                onChange={(v) => updateSocial("github", v)}
              />
              <Field
                label="LinkedIn URL"
                value={data.personal.socials.linkedin}
                onChange={(v) => updateSocial("linkedin", v)}
              />
            </>
          )}

          {activeTab === "about" && (
            <>
              <TextAreaField
                label="About Headline"
                value={data.about.headline}
                onChange={(v) => updateAbout("headline", v)}
              />
              {data.about.bio.map((para, idx) => (
                <TextAreaField
                  key={idx}
                  label={`Bio Paragraph ${idx + 1}`}
                  rows={3}
                  value={para}
                  onChange={(v) => {
                    const nextBio = data.about.bio.map((p, i) => (i === idx ? v : p));
                    updateAbout("bio", nextBio);
                  }}
                />
              ))}
            </>
          )}

          {activeTab === "projects" && (
            <div className="space-y-5">
              {data.projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900"
                >
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    Project {idx + 1}
                  </p>
                  <Field
                    label="Title"
                    value={proj.title}
                    onChange={(v) => updateProject(idx, "title", v)}
                  />
                  <TextAreaField
                    label="Short Description"
                    value={proj.shortDesc}
                    onChange={(v) => updateProject(idx, "shortDesc", v)}
                  />
                  <Field
                    label="Live Demo URL"
                    value={proj.liveUrl}
                    onChange={(v) => updateProject(idx, "liveUrl", v)}
                  />
                  <Field
                    label="GitHub URL"
                    value={proj.githubUrl}
                    onChange={(v) => updateProject(idx, "githubUrl", v)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-stone-200 px-5 py-3.5 dark:border-stone-800">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadData}
            className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-stone-50 hover:bg-orange-700 dark:bg-orange-500 dark:text-stone-950 dark:hover:bg-orange-400"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download portfolio.js</span>
          </button>
        </div>
      </aside>
    </div>
  );
}

function Field({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="font-medium text-stone-700 dark:text-stone-300">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-stone-900 outline-none focus:border-orange-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100"
      />
    </label>
  );
}

function TextAreaField({ label, value, onChange, rows = 2 }) {
  return (
    <label className="block">
      <span className="font-medium text-stone-700 dark:text-stone-300">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full resize-none rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-stone-900 outline-none focus:border-orange-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100"
      />
    </label>
  );
}
