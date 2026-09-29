"use client";

import { useState } from "react";

const projects = [
  { number: "01", title: "Project spotlight", description: "Add a project you are proud of, what it does, the tools you used, and a link to its code.", tag: "Featured project" },
  { number: "02", title: "Another build", description: "A place for a class assignment, personal experiment, or useful tool you have made.", tag: "Learning by doing" },
  { number: "03", title: "Something in progress", description: "Show what you are learning or building next. Work in progress belongs in a portfolio too.", tag: "Coming soon" },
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
          <span className="project-label">{project.tag} / {project.number}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <span className="slider-placeholder">Project details and link coming soon ↗</span>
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
