import React from 'react';
import { PROFILE, SKILLS } from '../data/content';
import image from '../assets/Aboutimage.jpg';

export default function About() {
  const pills = [
    ...(SKILLS.Frontend || []).slice(0, 2),
    ...(SKILLS.Backend || []).slice(0, 2),
    ...(SKILLS.Database || []).slice(0, 2)
  ];

  return (
    <div className="section about-section">
      <div className="container about-grid">
        <div>
          <div className="blob-frame">
            <img src={image} alt={`${PROFILE.name} portrait`} className="blob-photo" loading="lazy" />
          </div>
        </div>
        <div>
          <h2 className="about-title">About me</h2>
          <p className="about-text">
            Welcome to my portfolio. I'm {PROFILE.name}, a passionate {PROFILE.role} based in {PROFILE.location}.
            I focus on building scalable, responsive web applications with clean architecture and great user
            experiences across devices.
          </p>
          <p className="about-text">
            My core skills span modern frontend ({(SKILLS.Frontend || []).join(', ')}), backend services
            ({(SKILLS.Backend || []).join(', ')}), and databases ({(SKILLS.Database || []).join(', ')}). I work
            end‑to‑end from UI to API, emphasizing performance, accessibility, and maintainability.
          </p>
          <div className="about-note">
            <span className="dot">★</span>
            <span>
              I’m deeply committed to continuous learning and delivering polished products—combining creativity with
              precision to craft meaningful digital experiences.
            </span>
          </div>

          <div className="about-skills">
            <h3 className="h3" style={{ color: 'var(--text)' }}>Skills</h3>
            <div className="about-skill-pills">
              {pills.map((s) => (
                <span key={s} className="about-pill">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
