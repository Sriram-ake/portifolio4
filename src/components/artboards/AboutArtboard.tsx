import React from 'react';
import { Cloud, Cpu, Download, Linkedin, Server, Sparkles } from 'lucide-react';
import { INTERESTS, JOURNEY_STAMPS, PROFILE } from '../../data/portfolio';
import {
  CoffeeCupSticker,
  DoodleHeartSticker,
  SparkleSticker,
  WashiTape,
} from '../Stickers';

const renderIcon = (name: string, color: string) => {
  switch (name) {
    case 'server':
      return <Server size={18} color={color} />;
    case 'cpu':
      return <Cpu size={18} color={color} />;
    case 'sparkles':
      return <Sparkles size={18} color={color} />;
    default:
      return <Cloud size={18} color={color} />;
  }
};

export const AboutArtboard: React.FC = () => {
  return (
    <article className="about-artboard">
      <DoodleHeartSticker style={{ top: -18, right: 48, transform: 'rotate(10deg)' }} />
      <CoffeeCupSticker style={{ bottom: -22, right: 46, transform: 'rotate(6deg)' }} />
      <SparkleSticker
        style={{ bottom: 64, left: -18, transform: 'rotate(-14deg)' }}
        color="#145858"
      />
      <div className="about-top">
        <div>
          <span
            className="case-tag"
            style={{ color: '#145858', background: '#eaf2f1', marginBottom: 14 }}
          >
            About Me
          </span>
          <h2 className="about-title">Hi, I&apos;m {PROFILE.firstName}</h2>
          <p className="about-bio">
            I&apos;m a 3rd-year B.Tech Information Technology student at{' '}
            <strong>{PROFILE.college}</strong> (Class of {PROFILE.graduation}), building full-stack
            web apps, Android products, and intelligent AI tools from {PROFILE.location}.
          </p>
          <p className="about-bio">
            I care deeply about clean backend architecture, practical DSA problem solving, and
            shipping software that persists real data rather than mock demos. Whether it&apos;s a
            Spring Boot workspace, a Kotlin learning RPG, or a cross-platform AI OS, I like
            taking ideas all the way from concept to working repository.
          </p>
          <div className="about-actions">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn-primary about-action-btn"
            >
              <Download size={14} />
              Download Resume
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary about-action-btn"
            >
              <Linkedin size={14} />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Passport Card */}
        <figure className="passport-card" style={{ margin: 0 }}>
          <WashiTape
            style={{ top: -12, left: '50%', transform: 'translateX(-50%) rotate(2deg)', width: 102 }}
            color="rgba(182, 212, 206, 0.78)"
          />
          <div className="passport-header">
            <span>Developer Passport</span>
            <span>IND · {PROFILE.graduation}</span>
          </div>
          <div className="passport-body">
            <div className="passport-photo">
              <img
                src="/profile.jpg?v=6"
                alt={PROFILE.fullName}
                className="passport-photo-img"
              />
            </div>
            <div className="passport-fields">
              <div className="passport-field">
                <label>Full Name</label>
                <span>{PROFILE.fullName}</span>
              </div>
              <div className="passport-field">
                <label>Role</label>
                <span>Full-Stack &amp; AI</span>
              </div>
              <div className="passport-field">
                <label>Based In</label>
                <span>Andhra Pradesh, IN</span>
              </div>
              <div className="passport-field">
                <label>Languages</label>
                <span>{PROFILE.languages}</span>
              </div>
            </div>
          </div>
          <div className="passport-mrz">
            SRIRAM&lt;AKE&lt;&lt;FULLSTACK&lt;AI&lt;BUILDER&lt;&lt;&lt;&lt;
            <br />
            IT&lt;BTECH&lt;&lt;2028&lt;&lt;JAVA&lt;SPRING&lt;KOTLIN&lt;&lt;
          </div>
        </figure>
      </div>

      <div className="section-mini-label">My Journey — Education, Internship &amp; Certifications</div>
      <div className="stamps-row">
        {JOURNEY_STAMPS.map((st) => (
          <div
            key={st.id}
            className={`stamp ${st.shape}`}
            style={{ color: st.color, transform: `rotate(${st.tilt}deg)` }}
            title={st.org}
          >
            <span className="stamp-top">{st.top}</span>
            <span className="stamp-center">{st.center}</span>
            <span className="stamp-bottom">{st.bottom}</span>
          </div>
        ))}
      </div>

      <div className="section-mini-label">What I Spend Time On</div>
      <div className="interests-grid">
        {INTERESTS.map((item) => (
          <div
            key={item.title}
            className="interest-card"
            style={{ background: item.tone }}
          >
            {renderIcon(item.icon, item.accent)}
            <h4>{item.title}</h4>
            <p>{item.note}</p>
          </div>
        ))}
      </div>
    </article>
  );
};
