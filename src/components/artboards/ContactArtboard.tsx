import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import {
  DaisySticker,
  DoodleHeartSticker,
  HeadphonesSticker,
  PaperPlaneSticker,
  SparkleSticker,
  StarburstSticker,
} from '../Stickers';

export const ContactArtboard: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="contact-artboard">
      <PaperPlaneSticker
        style={{ top: 58, right: 110, transform: 'rotate(8deg)' }}
        color="#145858"
      />
      <DaisySticker style={{ top: 68, left: 96, transform: 'rotate(-12deg)' }} size={60} />
      <HeadphonesSticker style={{ bottom: 72, right: 92, transform: 'rotate(9deg)' }} />
      <DoodleHeartSticker style={{ top: 158, left: 164, transform: 'rotate(-10deg)' }} />
      <StarburstSticker
        style={{ bottom: -16, left: '50%', transform: 'translateX(-50%) rotate(-2deg)' }}
        label="LET'S COLLABORATE"
        bg="#eaf2f1"
        fg="#145858"
      />
      <SparkleSticker
        style={{ bottom: 88, left: 105, transform: 'rotate(-12deg)' }}
        color="#f6c445"
      />

      <span className="case-tag" style={{ color: '#145858', background: '#eaf2f1' }}>
        Contact
      </span>
      <h2 className="contact-heading">Let&apos;s build something together.</h2>
      <p className="contact-sub">
        Open to software engineering internships, full-stack collaborations, and interesting AI
        systems projects.
      </p>

      <div className="contact-cards-grid">
        <div className="contact-card">
          <a
            href={`mailto:${PROFILE.email}`}
            style={{
              textDecoration: 'none',
              color: 'inherit',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span className="contact-icon-wrap">
              <Mail size={20} />
            </span>
            <span className="contact-label">Email</span>
            <span className="contact-value">{PROFILE.email}</span>
          </a>
          <button
            type="button"
            className="copy-email-btn"
            onClick={handleCopy}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied!' : 'Copy email'}
          </button>
        </div>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <span className="contact-icon-wrap">
            <Linkedin size={20} />
          </span>
          <span className="contact-label">LinkedIn</span>
          <span className="contact-value">{PROFILE.linkedinHandle}</span>
        </a>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <span className="contact-icon-wrap">
            <Github size={20} />
          </span>
          <span className="contact-label">GitHub</span>
          <span className="contact-value">{PROFILE.githubHandle}</span>
        </a>
      </div>

      <div className="contact-footer">
        <MapPin size={14} color="#145858" />
        Based in {PROFILE.location}
      </div>
    </article>
  );
};
