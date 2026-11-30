/*
 * From Uiverse.io by emmanuelh-dev - https://uiverse.io/emmanuelh-dev/nervous-starfish-19
 * MIT License, Copyright (c) emmanuelh-dev, emmanuelh-dev (Emmanuel Hernandez), emmanuelh-dev (Emmanuel Hernandez)
 */

import type { ReactNode } from 'react';

interface SkillDetailCardProps {
  name: string;
  category: string;
  role: string;
  description: string;
  skillCount: number;
  icon: ReactNode;
}

export default function SkillDetailCard({
  name,
  category,
  role,
  description,
  skillCount,
  icon,
}: SkillDetailCardProps) {
  return (
    <div className="skills-detail-card bg-white w-48 h-64 rounded-lg" role="group" aria-label="Selected skill details">
      <div className="skills-detail-card-controls flex p-2 gap-1" aria-hidden="true">
        <div>
          <span className="bg-blue-500 inline-block center w-3 h-3 rounded-full" />
        </div>
        <div className="circle">
          <span className="bg-purple-500 inline-block center w-3 h-3 rounded-full" />
        </div>
        <div className="circle">
          <span className="bg-pink-500 box inline-block center w-3 h-3 rounded-full" />
        </div>
      </div>

      <div className="card__content">
        <div className="skill-detail-main">
          <div className="skill-detail-icon">{icon}</div>

          <div className="skill-detail-copy">
            <div className="skill-detail-heading">
              <h3 className="skill-detail-name">{name}</h3>
              <span className="skill-detail-category">{category}</span>
            </div>
            <p className="skill-detail-description">
              <strong>{role}</strong> — {description}
            </p>
          </div>
        </div>

        <div className="skill-detail-count">{skillCount} Skills</div>
      </div>
    </div>
  );
}
