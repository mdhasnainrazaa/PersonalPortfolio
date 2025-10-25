import React from 'react';
import { EDUCATION } from '../data/content';

export default function Education() {
  return (
    <div className="container">
      <h2 className="section-title">Education</h2>
      <div className="education-grid">
        {EDUCATION.map((edu, index) => (
          <div key={index} className="education-card">
            <h3>{edu.degree}</h3>
            <p className="institution">{edu.institution}</p>
            <p className="location">{edu.location}</p>
            <div className="education-details">
              <span>{edu.period}</span>
              <span>{edu.score}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}