import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NextGen QE & SDET Learning Platform",
    short_name: "NextGen QE",
    description:
      "Mobile-first learning roadmap, 218-concept Revision Hub, Interview Q&A Bank, and Admin CMS for Software QA, JS/TS, Playwright, APIs, k6, Accessibility, Docker, AWS, and AI-Driven QE.",
    start_url: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#4F46E5",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
