import React, { useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { PROFILE } from '../data/content';

export default function Contact() {
  const form = useRef();
  const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

  useEffect(() => {
    if (publicKey) {
      try {
        emailjs.init(publicKey);
      } catch (err) {
        console.error('EmailJS init failed', err);
      }
    } else {
      console.warn('VITE_EMAILJS_PUBLIC_KEY is not set');
    }
  }, [publicKey]);

  const sendEmail = (e) => {
    e.preventDefault();

    if (!publicKey) {
      alert('Email service is not configured. Missing REACT_APP_EMAILJS_PUBLIC_KEY.');
      return;
    }

    emailjs
      .sendForm(
        'service_vecl11s', // Service ID
        'template_9136v0o', // Template ID
        form.current,
        publicKey
      )
      .then(
        () => {
          alert('✅ Message sent successfully!');
          e.target.reset();
        },
        (error) => {
          alert('❌ Failed to send message. Try again.');
          console.error('EmailJS error', error);
        }
      );
  };

  return (
    <div className="section">
      <div className="container">
        <h2 className="h2">Contact</h2>
        <div className="grid grid-2" style={{ marginTop: 12 }}>
          <div className="card" style={{ padding: 16 }}>
            <h3 className="h3" style={{ color: 'var(--text)' }}>Get in touch</h3>
            <p style={{ color: 'var(--muted)' }}>I’m open to freelance, full-time roles, and collaborations.</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '12px 0' }}>
              <a className="badge" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="badge" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="badge" href={`mailto:${PROFILE.email}`}>Email</a>
              <a className="badge" href={PROFILE.resume} target="_blank" rel="noreferrer">Resume PDF</a>
            </div>
          </div>
          <div className="card" style={{ padding: 16 }}>
            <form ref={form} onSubmit={sendEmail} className="contact-form">
              <div className="form-row" style={{ marginBottom: 12 }}>
                <input
                  type="text"
                  name="from_name"
                  placeholder="Your name"
                  required
                />
                <input
                  type="email"
                  name="from_email"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <textarea
                name="message"
                rows="4"
                placeholder="How can I help?"
                required
              ></textarea>

              <div className="contact-actions">
                <button type="submit" className="btn-pill">Send Message</button>
                <a href="https://wa.me/918252584025" target="_blank" rel="noopener noreferrer" className="btn-pill">WhatsApp</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
