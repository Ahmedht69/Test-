import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuid } from "uuid";
import type {
  CVData,
  Identity,
  Experience,
  Education,
  Skill,
  Language,
  TemplateId,
  FormSection,
} from "./types";

const defaultCV: CVData = {
  identity: {
    firstName: "",
    lastName: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    summary: "",
  },
  experiences: [],
  education: [],
  skills: [],
  languages: [],
  template: "minimalist",
};

interface CVStore {
  cv: CVData;
  activeSection: FormSection;
  updateIdentity: (data: Partial<Identity>) => void;
  addExperience: () => void;
  updateExperience: (id: string, data: Partial<Experience>) => void;
  updateExperienceBullet: (id: string, index: number, value: string) => void;
  addExperienceBullet: (id: string) => void;
  removeExperienceBullet: (id: string, index: number) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, data: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, data: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  addLanguage: () => void;
  updateLanguage: (id: string, data: Partial<Language>) => void;
  removeLanguage: (id: string) => void;
  setTemplate: (id: TemplateId) => void;
  setActiveSection: (section: FormSection) => void;
  resetCV: () => void;
}

export const useCVStore = create<CVStore>()(
  persist(
    (set) => ({
      cv: defaultCV,
      activeSection: "identity",

      updateIdentity: (data) =>
        set((s) => ({
          cv: { ...s.cv, identity: { ...s.cv.identity, ...data } },
        })),

      addExperience: () =>
        set((s) => ({
          cv: {
            ...s.cv,
            experiences: [
              ...s.cv.experiences,
              {
                id: uuid(),
                company: "",
                role: "",
                startDate: "",
                endDate: "",
                location: "",
                bullets: [""],
              },
            ],
          },
        })),

      updateExperience: (id, data) =>
        set((s) => ({
          cv: {
            ...s.cv,
            experiences: s.cv.experiences.map((e) =>
              e.id === id ? { ...e, ...data } : e
            ),
          },
        })),

      updateExperienceBullet: (id, index, value) =>
        set((s) => ({
          cv: {
            ...s.cv,
            experiences: s.cv.experiences.map((e) => {
              if (e.id !== id) return e;
              const bullets = [...e.bullets];
              bullets[index] = value;
              return { ...e, bullets };
            }),
          },
        })),

      addExperienceBullet: (id) =>
        set((s) => ({
          cv: {
            ...s.cv,
            experiences: s.cv.experiences.map((e) =>
              e.id === id ? { ...e, bullets: [...e.bullets, ""] } : e
            ),
          },
        })),

      removeExperienceBullet: (id, index) =>
        set((s) => ({
          cv: {
            ...s.cv,
            experiences: s.cv.experiences.map((e) => {
              if (e.id !== id) return e;
              const bullets = e.bullets.filter((_, i) => i !== index);
              return { ...e, bullets: bullets.length ? bullets : [""] };
            }),
          },
        })),

      removeExperience: (id) =>
        set((s) => ({
          cv: {
            ...s.cv,
            experiences: s.cv.experiences.filter((e) => e.id !== id),
          },
        })),

      addEducation: () =>
        set((s) => ({
          cv: {
            ...s.cv,
            education: [
              ...s.cv.education,
              {
                id: uuid(),
                institution: "",
                degree: "",
                field: "",
                startDate: "",
                endDate: "",
                gpa: "",
              },
            ],
          },
        })),

      updateEducation: (id, data) =>
        set((s) => ({
          cv: {
            ...s.cv,
            education: s.cv.education.map((e) =>
              e.id === id ? { ...e, ...data } : e
            ),
          },
        })),

      removeEducation: (id) =>
        set((s) => ({
          cv: {
            ...s.cv,
            education: s.cv.education.filter((e) => e.id !== id),
          },
        })),

      addSkill: () =>
        set((s) => ({
          cv: {
            ...s.cv,
            skills: [
              ...s.cv.skills,
              { id: uuid(), name: "", level: 3 },
            ],
          },
        })),

      updateSkill: (id, data) =>
        set((s) => ({
          cv: {
            ...s.cv,
            skills: s.cv.skills.map((sk) =>
              sk.id === id ? { ...sk, ...data } : sk
            ),
          },
        })),

      removeSkill: (id) =>
        set((s) => ({
          cv: { ...s.cv, skills: s.cv.skills.filter((sk) => sk.id !== id) },
        })),

      addLanguage: () =>
        set((s) => ({
          cv: {
            ...s.cv,
            languages: [
              ...s.cv.languages,
              { id: uuid(), name: "", proficiency: "B2" },
            ],
          },
        })),

      updateLanguage: (id, data) =>
        set((s) => ({
          cv: {
            ...s.cv,
            languages: s.cv.languages.map((l) =>
              l.id === id ? { ...l, ...data } : l
            ),
          },
        })),

      removeLanguage: (id) =>
        set((s) => ({
          cv: {
            ...s.cv,
            languages: s.cv.languages.filter((l) => l.id !== id),
          },
        })),

      setTemplate: (id) =>
        set((s) => ({ cv: { ...s.cv, template: id } })),

      setActiveSection: (section) => set({ activeSection: section }),

      resetCV: () => set({ cv: defaultCV, activeSection: "identity" }),
    }),
    { name: "cv-generator-store" }
  )
);
