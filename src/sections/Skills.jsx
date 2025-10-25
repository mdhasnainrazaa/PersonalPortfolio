import React from 'react';
import { SKILLS } from '../data/content';

const ICONS = {
  React: '⚛️',
  'TypeScript': 'TS',
  HTML5: '🟧',
  CSS3: '🟦',
  Tailwind: '🌬️',
  Vite: '⚡',
  'Node.js': '🟢',
  Express: '🟢',
  REST: '🔗',
  MongoDB: '🍃',
  PostgreSQL: '🐘',
  MySQL: '🟨',
  Git: '⌥',
  Jest: '🧪',
  Cypress: '🧪',
  Figma: '🎨',
  Firebase: '🔥',
  Vercel: '▲',
  Netlify: '🟩',
  Render: '🚀'
};

const order = ['Frontend', 'Backend', 'Database', 'Tools', 'Cloud'];

export default function Skills() {
  const categories = order.filter((k) => SKILLS[k]);
  return (
    <div className="section skills-section">
      <div className="container">
        <h2 className="h2">Skills</h2>
        <div className="skills-grid" style={{ marginTop: 12 }}>
          {categories.map((cat) => (
            <div key={cat} className="skill-card">
              <h3 className="h3" style={{ color: 'var(--text)' }}>{cat}</h3>
              <div className="skill-pills">
                {SKILLS[cat].map((s) => (
                  <span key={s} className="skill-pill">
                    <span className="skill-icon">{ICONS[s] || s[0]}</span>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
