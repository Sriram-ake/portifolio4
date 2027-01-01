import React, { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import {
  DaisySticker,
  DoodleHeartSticker,
  HeadphonesSticker,
  PaperPlaneSticker,
  SparkleSticker,
  StarburstSticker,
} from '../Stickers';

const TOPICS = ['Internship', 'Full-Stack Project', 'AI Collaboration', 'Just saying hi'];

export const ContactArtboard: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [note, setNote] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSendMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${topic}`);
    const body = encodeURIComponent(
      note.trim() || `Hi ${PROFILE.firstName},\n\nI saw your portfolio and wanted to connect about ${topic.toLowerCase()}.`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <article className="contact-artboard">
      <PaperPlaneSticker
        style={{ top: 52, right: 102, transform: 'rotate(8deg)' }}
        color="#145858"
      />
      <DaisySticker style={{ top: 62, left: 88, transform: 'rotate(-12deg)' }} size={58} />
      <HeadphonesSticker style={{ bottom: 64, right: 78, transform: 'rotate(9deg)' }} />
      <DoodleHeartSticker style={{ top: 152, left: 156, transform: 'rotate(-10deg)' }} />
      <StarburstSticker
        style={{ bottom: -16, left: '50%', transform: 'translateX(-50%) rotate(-2deg)' }}
        label="LET'S COLLABORATE"
        bg="#eaf2f1"
        fg="#145858"
      />
      <SparkleSticker
        style={{ bottom: 82, left: 96, transform: 'rotate(-12deg)' }}
        color="#f6c445"
      />

      <div className="availability-pill">
        <span className="availability-dot" />
        Available for internships &amp; collaborations
      </div>

      <h2 className="contact-heading">Let&apos;s build something together.</h2>
      <p className="contact-sub">
        Reach out directly via email, LinkedIn, or GitHub — or draft a quick note below.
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
          <button type="button" className="copy-email-btn" onClick={handleCopy}>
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
          <span className="contact-card-sub">Connect &amp; message</span>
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
          <span className="contact-card-sub">Explore all repos</span>
        </a>
      </div>

      {/* Quick Message Composer (opens pre-filled email client) */}
      <form className="contact-composer" onSubmit={handleSendMail}>
        <div className="composer-topics">
          {TOPICS.map((item) => (
            <button
              key={item}
              type="button"
              className={`topic-pill ${topic === item ? 'is-active' : ''}`}
              onClick={() => setTopic(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="composer-row">
          <input
            type="text"
            className="composer-input"
            placeholder={`Write a quick note about "${topic}"...`}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <button type="submit" className="btn-primary composer-send-btn">
            <Send size={14} />
            Open in Email
          </button>
        </div>
      </form>

      <div className="contact-meta-strip">
        <span className="contact-footer">
          <MapPin size={14} color="#145858" />
          {PROFILE.location}
        </span>
        <span className="contact-footer">
          <Clock size={14} color="#145858" />
          IST (UTC+5:30) · Replies within 24h
        </span>
        <span className="contact-footer">
          <Globe size={14} color="#145858" />
          Open to Remote &amp; India
        </span>
      </div>
    </article>
  );
};
