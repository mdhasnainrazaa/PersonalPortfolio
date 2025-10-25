import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#achievements', label: 'Achievements' }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="header-bar">
        <a href="#home" className="header-brand">B</a>
        <nav aria-label="Primary navigation" className="nav-links">
          {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ThemeToggle />
          <a className="cta-orange" href="#contact">Contact Us</a>
          <button className="hamburger badge" aria-label="Menu" onClick={() => setOpen((s) => !s)}>☰</button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu container" onClick={() => setOpen(false)}>
          {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href="#contact" className="badge">Contact Us</a>
        </div>
      )}
    </header>
  );
}
