import React from 'react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/content';

export default function Achievements() {
  return (
    <div className="section">
      <div className="container">
        <h2 className="h2">Achievements & Certifications</h2>
        <div className="grid grid-2" style={{ marginTop: 12 }}>
          {ACHIEVEMENTS.map((a, i) => (
            <div key={i} className="card" style={{ padding: 16 }}>
              <strong>{a.title}</strong>
              <p style={{ margin: 6, color: 'var(--muted)' }}>{a.org} • {a.year}</p>
              {a.link && (
                <a
                  className="badge"
                  href={a.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${a.org} link in a new tab`}
                >
                  Read on {a.org}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Certifications section disabled as requested */}
        {false && CERTIFICATIONS && CERTIFICATIONS.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <h2 className="h2">Certifications</h2>
            <div className="grid grid-2" style={{ marginTop: 12 }}>
              {CERTIFICATIONS.map((c, i) => (
                <div key={i} className="card" style={{ overflow: 'hidden' }}>
                  {c.image && (
                    <img
                      src={c.image}
                      alt={`${c.title} certificate`}
                      loading="lazy"
                      style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover' }}
                    />
                  )}
                  <div style={{ padding: 16 }}>
                    <strong>{c.title}</strong>
                    <p style={{ margin: 6, color: 'var(--muted)' }}>{c.issuer} • {c.year}</p>
                    {c.link && (
                      <a className="badge" href={c.link} target="_blank" rel="noreferrer">View Certificate</a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
