import React from 'react';
import { PROJECTS } from '../data/content';
import { IconLinkedIn, IconGitHub } from '../components/Icons';
import { IconGlobe } from '../components/Icons';

export default function Projects() {
  const parseBullets = (desc) => {
    if (!desc) return [];
    return desc
      .split(/\n+/)
      .map((l) => l.trim())
      .filter((l) => l.startsWith('-'))
      .map((l) => l.replace(/^-[\s]*/, ''))
      .slice(0, 3);
  };
  return (
    <div className="section projects-section">
      <div className="container">
        <div className="projects-header">
          <h2 className="h2">My Projects</h2>
        </div>

        <div className="grid grid-3" style={{ marginTop: 18 }}>
          {PROJECTS.map((p) => (
            <div className="project-card" key={p.id}>
              <div className="project-inner">
                <div className="project-media-frame">
                  {p.video ? (
                    <video
                      src={p.video}
                      controls
                      playsInline
                      muted
                      preload="metadata"
                      poster={p.image}
                      className="project-media"
                      controlsList="nodownload noplaybackrate"
                      disablePictureInPicture
                      onContextMenu={(e) => e.preventDefault()}
                    />
                  ) : (
                    <img src={p.image} alt={`${p.title} preview`} className="project-media" loading="lazy" />
                  )}
                </div>
                <div className="project-content">
                  <div className="project-title-row">
                    <strong className="project-title">{p.title}</strong>
                    {p.type && <span className="type-pill">{p.type}</span>}
                  </div>
                  {parseBullets(p.description).length > 0 ? (
                    <ul className="project-features">
                      {parseBullets(p.description).map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="project-desc">{p.description}</p>
                  )}
                  <div className="project-actions actions-circles">
                    {p.live && p.live !== '#' && (
                      <div className="action-item">
                        <a className="action-circle live" href={p.live} target="_blank" rel="noreferrer" aria-label="Live Site">
                          <IconGlobe />
                        </a>
                        <span className="action-label">Live Site</span>
                      </div>
                    )}
                    {p.repo && p.repo !== 'Company issue' && (
                      <div className="action-item">
                        <a className="action-circle github" href={p.repo} target="_blank" rel="noreferrer" aria-label="GitHub Code">
                          <IconGitHub />
                        </a>
                        <span className="action-label">Github Code</span>
                      </div>
                    )}
                    {p.linkedin && p.linkedin !== '#' && (
                      <div className="action-item">
                        <a className="action-circle linkedin" href={p.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn Post">
                          <IconLinkedIn />
                        </a>
                        <span className="action-label">Linkedin Post</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
