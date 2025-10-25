import React from 'react';
import { EXPERIENCE } from '../data/content';

export default function Experience() {
  if (!Array.isArray(EXPERIENCE) || EXPERIENCE.length === 0) return null;
  return (
    <div className="section">
      <div className="container">
        <h2 className="h2">Experience</h2>
        <div className="grid grid-2" style={{ marginTop: 12 }}>
          {EXPERIENCE.map((e, i) => (
            <div key={i} className="card" style={{ padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '1.1rem' }}>{e.role} • {e.company}</strong>
                <span className="badge">{e.period}{e.location ? ` • ${e.location}` : ''}</span>
              </div>
              {Array.isArray(e.highlights) && e.highlights.length > 0 && (
                <ul style={{ marginTop: 10, color: 'var(--muted)', paddingLeft: 18 }}>
                  {e.highlights.map((h, idx) => (
                    <li key={idx} style={{ marginBottom: 6 }}>{h}</li>
                  ))}
                </ul>
              )}
              {Array.isArray(e.links) && e.links.length > 0 && (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
                  {e.links.map((l, idx) => (
                    <a key={idx} className="badge" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
