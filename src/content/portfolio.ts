// ─────────────────────────────────────────────────────────────
// Edit this file to update everything shown on the portfolio.
// Set `placeholder: false` once an entry is real.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Dylan Davies",
  headline: "Exploring technology. Building what's next.",
  intro:
    "I'm a student with a growing interest in technology, artificial intelligence, cybersecurity and software development. This portfolio documents what I'm learning, building and achieving along the way.",
  school: "Bishops Diocesan College",
  grade: "Grade 11",
  location: "Cape Town, South Africa",
  about: [
    "I'm a Grade 11 student at Bishops Diocesan College in Cape Town, South Africa, with a curiosity for how technology works — and how it can be built better.",
    "I'm using this space to document my learning in a structured, honest way: the courses I complete, the projects I build and the skills I develop over time.",
  ],
  interests: ["Artificial intelligence", "Cybersecurity", "Software development & programming", "Technology & innovation"],
};

export const contact = {
  email: "dylanmatthewdavies@gmail.com",
  github: "https://github.com/builtbydylandavies",
  linkedin: "https://www.linkedin.com/in/dylan-davies-274650454/",
};

export type Certification = {
  name: string; issuer: string; date: string; description: string;
  certificateUrl?: string; verifyUrl?: string; placeholder?: boolean;
};
export const certifications: Certification[] = [
  { name: "Certification name", issuer: "Issuing organisation", date: "Completion date", description: "A short description of what this certification covers.", placeholder: true },
  { name: "Certification name", issuer: "Issuing organisation", date: "Completion date", description: "A short description of what this certification covers.", placeholder: true },
  { name: "Certification name", issuer: "Issuing organisation", date: "Completion date", description: "A short description of what this certification covers.", placeholder: true },
];

export type Project = {
  slug: string; name: string; summary: string; details: string; tech: string[];
  status: "Planned" | "In progress" | "Completed"; image?: string; github?: string; demo?: string; placeholder?: boolean;
};
export const projects: Project[] = [
  { slug: "project-01", name: "Project 01", summary: "Project description to be added.", details: "Describe the problem, your approach, what you learned and what's next.", tech: ["Technology"], status: "Planned", placeholder: true },
  { slug: "project-02", name: "Project 02", summary: "Project description to be added.", details: "Describe the problem, your approach, what you learned and what's next.", tech: ["Technology"], status: "Planned", placeholder: true },
];

// Add skills as plain names — no proficiency levels.
export const skills: { category: string; items: string[] }[] = [
  { category: "Programming & software development", items: [] },
  { category: "Artificial intelligence", items: [] },
  { category: "Cybersecurity", items: [] },
  { category: "Other technical skills", items: [] },
];

export const achievements: { title: string; type: string; year: string; description: string; placeholder?: boolean }[] = [
  { title: "Achievement title", type: "Academic", year: "Year", description: "Details to be added.", placeholder: true },
  { title: "Achievement title", type: "Competition", year: "Year", description: "Details to be added.", placeholder: true },
  { title: "Achievement title", type: "Award", year: "Year", description: "Details to be added.", placeholder: true },
];
