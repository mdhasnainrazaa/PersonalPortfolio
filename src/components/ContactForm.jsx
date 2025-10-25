import React, { useState } from 'react';
import { PROFILE } from '../data/content';
import { IconWhatsApp } from './Icons';

export default function ContactForm() {
  const [state, setState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const onChange = (e) => setState((s) => ({ ...s, [e.target.name]: e.target.value }));
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!state.name || !state.email || !state.message) {
      setStatus({ type: 'error', msg: 'Please fill all fields.' });
      return;
    }
    await new Promise((r) => setTimeout(r, 600));
    setStatus({ type: 'success', msg: 'Thanks! Your message was sent.' });
    setState({ name: '', email: '', message: '' });
  };

  return (
    <form onSubmit={onSubmit} aria-label="Contact form">
      <div className="form-row">
        <div>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={state.name} onChange={onChange} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={state.email} onChange={onChange} placeholder="you@example.com" />
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="5" value={state.message} onChange={onChange} placeholder="How can I help?" />
      </div>
      <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button className="btn" type="submit">Send Message</button>
        {PROFILE.whatsapp && (
          <a className="btn secondary" href={PROFILE.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
            <IconWhatsApp /> WhatsApp
          </a>
        )}
      </div>
      {status && (
        <p role="status" style={{ marginTop: 10, color: status.type === 'error' ? '#ef4444' : '#16a34a' }}>
          {status.msg}
        </p>
      )}
    </form>
  );
}
