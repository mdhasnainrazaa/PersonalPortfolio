import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/content';

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const t = TESTIMONIALS[idx];

  return (
    <div className="section">
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 className="h2">Testimonials</h2>
        <div className="card" style={{ padding: 24, marginTop: 12 }}>
          <p style={{ fontSize: '1.1rem' }}>&quot;{t.quote}&quot;</p>
          <p className="h3" style={{ marginTop: 8 }}>{t.author} • {t.role}</p>
          <div style={{ marginTop: 12, display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button className="badge" onClick={prev} aria-label="Previous">←</button>
            <button className="badge" onClick={next} aria-label="Next">→</button>
          </div>
        </div>
      </div>
    </div>
  );
}
