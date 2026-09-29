"use client";

import { useState } from "react";

const projects = [
  {
    number: "01", title: "YouthCan", tag: "NGO landing page · HTML, CSS, JavaScript",
    description: "A responsive landing page for a youth-focused NGO, with an animated hero, testimonial carousel, and team showcase.",
    detail: "Brainster Academy project",
  },
  {
    number: "02", title: "Safeblink", tag: "Informational portal · Next.js, React, REST API",
    description: "An educational content portal with categorized cards, authentication, form validation, modal content, and accessible interactions.",
    detail: "Brainster Academy project",
  },
  {
    number: "03", title: "Enable Good", tag: "ESG platform · Next.js, TypeScript, Bootstrap",
    description: "A partnership platform with multi-step onboarding, dashboards, search and filtering for organization matching, and a JSON Server backend simulation.",
    detail: "Brainster Academy project",
  },
];

export default function ProjectSlider() {
  const [active, setActive] = useState(0);
  const move = (direction: number) => setActive((current) => (current + direction + projects.length) % projects.length);
  const project = projects[active];

  return (
    <div className="slider" aria-label="Project carousel">
      <div className="slider-card" key={project.number} aria-live="polite">
        <div className="slider-visual" aria-hidden="true">
          <span className="slider-code">&lt;{project.number}/&gt;</span>
          <span className="slider-grid" />
        </div>
        <div className="slider-content">
          <span className="project-label">{project.tag}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <span className="slider-placeholder">{project.detail}</span>
        </div>
      </div>
      <div className="slider-controls">
        <div className="slider-dots" aria-label="Choose a project">
          {projects.map((item, index) => (
            <button key={item.number} type="button" className={index === active ? "slider-dot active" : "slider-dot"} onClick={() => setActive(index)} aria-label={`Show project ${index + 1}: ${item.title}`} aria-current={index === active ? "true" : undefined} />
          ))}
        </div>
        <div className="slider-arrows">
          <button type="button" onClick={() => move(-1)} aria-label="Previous project">←</button>
          <span>{String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => move(1)} aria-label="Next project">→</button>
        </div>
      </div>
    </div>
  );
}
