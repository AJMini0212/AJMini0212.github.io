"use client";

import { useState } from "react";
import { skills } from "@/lib/content";

export function SkillTabs() {
  const [index, setIndex] = useState(0);
  const skill = skills[index];
  const label = String(index + 1).padStart(2, "0");
  const total = String(skills.length).padStart(2, "0");

  return (
    <div className="skill-board">
      <div className="skill-tabs" role="tablist" aria-label="기술">
        {skills.map((item, i) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <article className="skill-panel">
        <p className="meta">{label} / {total}</p>
        <h3>{skill.name}</h3>
        <p>{skill.summary}</p>
        <ul>
          {skill.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </article>
    </div>
  );
}
