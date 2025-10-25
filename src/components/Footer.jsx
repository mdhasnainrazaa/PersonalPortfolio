import React from 'react';
import { PROFILE } from '../data/content';
import { IconLinkedIn, IconGitHub, IconMail, IconWhatsApp, IconInstagram } from './Icons';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="header-bar">
        <p style={{ margin: 0 }}>© {year} {PROFILE.name}. All rights reserved.</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a className="badge" href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><IconLinkedIn /></a>
          <a className="badge" href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><IconGitHub /></a>
          {PROFILE.instagram && (
            <a className="badge" href={PROFILE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><IconInstagram /></a>
          )}
          {PROFILE.whatsapp && (
            <a className="badge" href={PROFILE.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><IconWhatsApp /></a>
          )}
          <a className="badge" href={`mailto:${PROFILE.email}`} aria-label="Email"><IconMail /></a>
        </div>
      </div>
    </footer>
  );
}
