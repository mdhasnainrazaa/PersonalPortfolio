import React from 'react';
import Button from '../components/Button';
import { PROFILE } from '../data/content';
import avatar from '../assets/profile.jpg';
import { IconLinkedIn, IconGitHub, IconMail, IconWhatsApp, IconInstagram } from '../components/Icons';

export default function Hero() {
  return (
    <div className="section hero-section">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Welcome to my world ✨</p>
          <h1 className="hero-title">
            Hi, I’m {PROFILE.name}
            <br />
            <span className="hero-accent">{PROFILE.role}</span>
          </h1>
          <p style={{ color: '#9fb3c8', maxWidth: 680 }}>
            Passionate developer focused on crafting scalable, responsive applications with clean architecture
            and delightful user experiences.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="pill">My Projects</a>
            <a href={PROFILE.resume} className="pill secondary" target="_blank" rel="noreferrer">Download CV</a>
          </div>
          <div className="socials">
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
        <div>
          <div className="hero-frame">
            <img src={avatar} alt={`${PROFILE.name} portrait`} className="hero-photo" loading="eager" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}
