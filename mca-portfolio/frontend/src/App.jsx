import { useEffect, useState } from "react";
import BackendItemsPanel from "./components/BackendItemsPanel";
import BentoAbout from "./components/BentoAbout";
import ContactSection from "./components/ContactSection";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import PortfolioEditorWithSave from "./components/PortfolioEditorWithSave";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import { portfolioData as defaultData } from "./data/portfolio";
import { fetchPortfolio, savePortfolio } from "./api/portfolioApi";

const STORAGE_KEY = "mca-portfolio-custom-data";

export default function App() {
  const [data, setData] = useState(() => {
    if (typeof window === "undefined") return defaultData;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultData;
    } catch {
      return defaultData;
    }
  });

  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("portfolio-theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("portfolio-theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    let active = true;
    fetchPortfolio()
      .then((remote) => {
        if (active && remote) {
          setData(remote);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(remote));
        }
      })
      .catch(() => {
        // Backend offline; keep localStorage / defaultData
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDataChange = (nextData) => {
    setData(nextData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
    } catch {
      // Ignore storage quota errors
    }
    savePortfolio(nextData).catch(() => {
      // Backend offline; localStorage still saved
    });
  };

  const handleReset = () => {
    setData(defaultData);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="min-h-screen">
      <Navbar
        name={data.personal.name}
        initials={data.personal.initials}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenEditor={() => setIsEditorOpen(true)}
      />

      <main>
        <Hero personal={data.personal} />
        <BentoAbout
          about={data.about}
          education={data.education}
          certifications={data.certifications}
        />
        <ProjectsSection projects={data.projects} />
        <SkillsSection skills={data.skills} />
        <BackendItemsPanel />
        <ContactSection personal={data.personal} />
      </main>

      <footer className="border-t border-stone-200/80 py-6 text-center text-xs text-stone-500 dark:border-stone-800/80 dark:text-stone-400">
        <p>Designed &amp; built by {data.personal.name} &middot; MCA Final Year Portfolio</p>
      </footer>

      {isEditorOpen && (
        <PortfolioEditorWithSave
          data={data}
          onChange={handleDataChange}
          onReset={handleReset}
          onClose={() => setIsEditorOpen(false)}
        />
      )}
    </div>
  );
}
