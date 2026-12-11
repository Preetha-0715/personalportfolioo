import { Check, Download, RotateCcw, Save, X } from "lucide-react";
import { useState } from "react";

export default function PortfolioEditorWithSave({ data, onChange, onReset, onClose }) {
  const [activeTab, setActiveTab] = useState("personal");
  const [draft, setDraft] = useState(data);
  const [saved, setSaved] = useState(false);

  const markDirty = (nextDraft) => {
    setDraft(nextDraft);
    setSaved(false);
  };

  const updatePersonal = (field, value) => {
    markDirty({ ...draft, personal: { ...draft.personal, [field]: value } });
  };

  const updateSocial = (field, value) => {
    markDirty({
      ...draft,
      personal: {
        ...draft.personal,
        socials: { ...draft.personal.socials, [field]: value },
      },
    });
  };

  const updateAbout = (field, value) => {
    markDirty({ ...draft, about: { ...draft.about, [field]: value } });
  };

  const updateHighlight = (index, field, value) => {
    const highlights = draft.about.highlights.map((h, i) =>
      i === index ? { ...h, [field]: value } : h
    );
    updateAbout("highlights", highlights);
  };

  const updateEducation = (index, field, value) => {
    const education = draft.education.map((edu, i) =>
      i === index ? { ...edu, [field]: value } : edu
    );
    markDirty({ ...draft, education });
  };

  const updateCertification = (index, field, value) => {
    const certifications = draft.certifications.map((cert, i) =>
      i === index ? { ...cert, [field]: value } : cert
    );
    markDirty({ ...draft, certifications });
  };

  const updateSkillGroup = (index, field, value) => {
    const skills = draft.skills.map((group, i) =>
      i === index ? { ...group, [field]: value } : group
    );
    markDirty({ ...draft, skills });
  };

  const updateProject = (index, field, value) => {
    const projects = draft.projects.map((p, i) => (i === index ? { ...p, [field]: value } : p));
    markDirty({ ...draft, projects });
  };

  const updateProjectCaseStudy = (index, field, value) => {
    const projects = draft.projects.map((p, i) =>
      i === index ? { ...p, caseStudy: { ...p.caseStudy, [field]: value } } : p
    );
    markDirty({ ...draft, projects });
  };

  const handleSave = () => {
    onChange(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    onReset();
    setDraft(data);
    setSaved(false);
  };

  const handleDownloadData = () => {
    const content = `export const portfolioData = ${JSON.stringify(draft, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio.js";
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: "personal", label: "Personal" },
    { id: "about", label: "About" },
    { id: "education", label: "Education & Certs" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
  ];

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
              Edit any section and click Save Changes to apply.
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
        <div className="flex flex-wrap gap-1 border-b border-stone-200 px-5 py-2.5 text-xs font-medium dark:border-stone-800">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-2.5 py-1.5 transition-colors ${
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
                value={draft.personal.name}
                onChange={(v) => updatePersonal("name", v)}
              />
              <Field
                label="Initials (Badge)"
                value={draft.personal.initials}
                onChange={(v) => updatePersonal("initials", v)}
              />
              <Field
                label="Target Role"
                value={draft.personal.role}
                onChange={(v) => updatePersonal("role", v)}
              />
              <Field
                label="Availability Badge"
                value={draft.personal.availability}
                onChange={(v) => updatePersonal("availability", v)}
              />
              <TextAreaField
                label="Hero Tagline"
                value={draft.personal.tagline}
                onChange={(v) => updatePersonal("tagline", v)}
              />
              <Field
                label="Location"
                value={draft.personal.location}
                onChange={(v) => updatePersonal("location", v)}
              />
              <Field
                label="Email"
                value={draft.personal.email}
                onChange={(v) => updatePersonal("email", v)}
              />
              <Field
                label="Resume Link / PDF Path"
                value={draft.personal.resumeUrl}
                onChange={(v) => updatePersonal("resumeUrl", v)}
              />
              <Field
                label="GitHub URL"
                value={draft.personal.socials.github}
                onChange={(v) => updateSocial("github", v)}
              />
              <Field
                label="LinkedIn URL"
                value={draft.personal.socials.linkedin}
                onChange={(v) => updateSocial("linkedin", v)}
              />
              <Field
                label="Dribbble URL"
                value={draft.personal.socials.dribbble}
                onChange={(v) => updateSocial("dribbble", v)}
              />
            </>
          )}

          {activeTab === "about" && (
            <>
              <TextAreaField
                label="About Headline"
                value={draft.about.headline}
                onChange={(v) => updateAbout("headline", v)}
              />
              {draft.about.bio.map((para, idx) => (
                <TextAreaField
                  key={idx}
                  label={`Bio Paragraph ${idx + 1}`}
                  rows={3}
                  value={para}
                  onChange={(v) => {
                    const nextBio = draft.about.bio.map((p, i) => (i === idx ? v : p));
                    updateAbout("bio", nextBio);
                  }}
                />
              ))}
              <div className="space-y-3 pt-2">
                <p className="font-semibold text-stone-900 dark:text-stone-100">
                  Quick-Scan Highlights
                </p>
                {draft.about.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-2 gap-2 rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900"
                  >
                    <Field
                      label="Label"
                      value={item.label}
                      onChange={(v) => updateHighlight(idx, "label", v)}
                    />
                    <Field
                      label="Value"
                      value={item.value}
                      onChange={(v) => updateHighlight(idx, "value", v)}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === "education" && (
            <div className="space-y-5">
              <div className="space-y-4">
                <p className="font-semibold text-stone-900 dark:text-stone-100">Education</p>
                {draft.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="space-y-2.5 rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900"
                  >
                    <Field
                      label="Degree"
                      value={edu.degree}
                      onChange={(v) => updateEducation(idx, "degree", v)}
                    />
                    <Field
                      label="Institution"
                      value={edu.institution}
                      onChange={(v) => updateEducation(idx, "institution", v)}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <Field
                        label="Period"
                        value={edu.period}
                        onChange={(v) => updateEducation(idx, "period", v)}
                      />
                      <Field
                        label="Score / CGPA"
                        value={edu.score}
                        onChange={(v) => updateEducation(idx, "score", v)}
                      />
                    </div>
                    <Field
                      label="Coursework (comma-separated)"
                      value={edu.coursework.join(", ")}
                      onChange={(v) =>
                        updateEducation(
                          idx,
                          "coursework",
                          v
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean)
                        )
                      }
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <p className="font-semibold text-stone-900 dark:text-stone-100">Certifications</p>
                {draft.certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="space-y-2.5 rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900"
                  >
                    <Field
                      label="Certificate Title"
                      value={cert.title}
                      onChange={(v) => updateCertification(idx, "title", v)}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <Field
                        label="Issuer"
                        value={cert.issuer}
                        onChange={(v) => updateCertification(idx, "issuer", v)}
                      />
                      <Field
                        label="Year"
                        value={cert.year}
                        onChange={(v) => updateCertification(idx, "year", v)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-4">
              {draft.skills.map((group, idx) => (
                <div
                  key={idx}
                  className="space-y-2.5 rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900"
                >
                  <Field
                    label="Category"
                    value={group.category}
                    onChange={(v) => updateSkillGroup(idx, "category", v)}
                  />
                  <Field
                    label="Description"
                    value={group.description}
                    onChange={(v) => updateSkillGroup(idx, "description", v)}
                  />
                  <TextAreaField
                    label="Skills (comma-separated)"
                    rows={3}
                    value={group.items.join(", ")}
                    onChange={(v) =>
                      updateSkillGroup(
                        idx,
                        "items",
                        v
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean)
                      )
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-5">
              {draft.projects.map((proj, idx) => (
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
                  <div className="grid grid-cols-2 gap-2">
                    <Field
                      label="Role"
                      value={proj.role}
                      onChange={(v) => updateProject(idx, "role", v)}
                    />
                    <Field
                      label="Duration"
                      value={proj.duration}
                      onChange={(v) => updateProject(idx, "duration", v)}
                    />
                  </div>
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
                  <TextAreaField
                    label="UX Problem"
                    value={proj.caseStudy.problem}
                    onChange={(v) => updateProjectCaseStudy(idx, "problem", v)}
                  />
                  <TextAreaField
                    label="Outcome & Impact"
                    value={proj.caseStudy.outcome}
                    onChange={(v) => updateProjectCaseStudy(idx, "outcome", v)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 px-5 py-3.5 dark:border-stone-800">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-stone-50 hover:bg-orange-700 dark:bg-orange-500 dark:text-stone-950 dark:hover:bg-orange-400"
            >
              {saved ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-stone-950" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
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
