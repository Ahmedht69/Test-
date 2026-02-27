export interface Identity {
  firstName: string;
  lastName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  bullets: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface Skill {
  id: string;
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
}

export interface Language {
  id: string;
  name: string;
  proficiency: "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "Native";
}

export type TemplateId = "minimalist" | "creative" | "executive";

export type FormSection =
  | "identity"
  | "experience"
  | "education"
  | "skills"
  | "languages";

export interface CVData {
  identity: Identity;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  template: TemplateId;
}
