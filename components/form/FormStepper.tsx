"use client";

import { useCVStore } from "@/lib/store";
import type { FormSection } from "@/lib/types";
import IdentitySection from "./IdentitySection";
import ExperienceSection from "./ExperienceSection";
import EducationSection from "./EducationSection";
import SkillsSection from "./SkillsSection";
import LanguagesSection from "./LanguagesSection";
import {
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  Globe,
} from "lucide-react";

const SECTIONS: { id: FormSection; label: string; icon: React.ReactNode }[] = [
  { id: "identity", label: "Identité", icon: <User size={16} /> },
  { id: "experience", label: "Expériences", icon: <Briefcase size={16} /> },
  { id: "education", label: "Formation", icon: <GraduationCap size={16} /> },
  { id: "skills", label: "Compétences", icon: <Wrench size={16} /> },
  { id: "languages", label: "Langues", icon: <Globe size={16} /> },
];

export default function FormStepper() {
  const { activeSection, setActiveSection } = useCVStore();

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeSection);

  return (
    <div className="flex flex-col h-full">
      {/* Tab navigation */}
      <nav className="flex border-b border-slate-200 bg-slate-50 overflow-x-auto shrink-0">
        {SECTIONS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
              activeSection === s.id
                ? "border-blue-600 text-blue-600 bg-white"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            {s.icon}
            {s.label}
          </button>
        ))}
      </nav>

      {/* Section content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeSection === "identity" && <IdentitySection />}
        {activeSection === "experience" && <ExperienceSection />}
        {activeSection === "education" && <EducationSection />}
        {activeSection === "skills" && <SkillsSection />}
        {activeSection === "languages" && <LanguagesSection />}
      </div>

      {/* Prev / Next navigation */}
      <div className="border-t border-slate-200 px-6 py-3 flex justify-between shrink-0 bg-white">
        <button
          onClick={() =>
            setActiveSection(SECTIONS[Math.max(0, activeIndex - 1)].id)
          }
          disabled={activeIndex === 0}
          className="text-sm font-medium text-slate-500 hover:text-slate-800 disabled:opacity-30 transition-colors"
        >
          ← Précédent
        </button>
        <button
          onClick={() =>
            setActiveSection(
              SECTIONS[Math.min(SECTIONS.length - 1, activeIndex + 1)].id
            )
          }
          disabled={activeIndex === SECTIONS.length - 1}
          className="text-sm font-medium text-blue-600 hover:text-blue-800 disabled:opacity-30 transition-colors"
        >
          Suivant →
        </button>
      </div>
    </div>
  );
}
