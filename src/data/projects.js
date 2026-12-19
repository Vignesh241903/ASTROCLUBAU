export const PROJECTS = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  code: `AST-${String(i + 1).padStart(2, "0")}`,
  title: `Astro Project ${String(i + 1).padStart(2, "0")}`,
  category: i % 2 === 0 ? "Observation & Optics" : "Space Systems & Exhibit",
  image: `/images/projects/${i + 1}.jpeg`,
  summary:
    "Student-led space science and astrophotography work by Astroclub AU members. Edit metadata in src/data/projects.js.",
}));
