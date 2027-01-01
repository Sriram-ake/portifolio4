import React from 'react';
import { ArrowRight, Github, GraduationCap, MapPin } from 'lucide-react';
import { ArtboardId, PROFILE } from '../../data/portfolio';
import {
  CurvedArrowBlue,
  PaperPlaneSticker,
  PixelBotSticker,
  SparkleSticker,
} from '../Stickers';

interface HomeArtboardProps {
  onNavigate: (id: ArtboardId) => void;
}

export const HomeArtboard: React.FC<HomeArtboardProps> = ({ onNavigate }) => {
  return (
    <div className="home-artboard">
      <SparkleSticker style={{ top: -18, left: 32, transform: 'rotate(-14deg)' }} color="#f6c445" />
      <PaperPlaneSticker
        style={{ bottom: 52, left: 495, transform: 'rotate(-6deg)' }}
        color="#7b61ff"
      />
      <PixelBotSticker style={{ bottom: -18, right: 64, transform: 'rotate(5deg)' }} />

      <div>
        <div className="home-eyebrow">
          <span className="home-eyebrow-dot" />
          {PROFILE.role}
        </div>

        <h1 className="home-heading">
          I&apos;m not{' '}
          <span className="just-wrap">
            <span className="hand-just">just</span>
            <CurvedArrowBlue
              className="sticker"
            />
            a
          </span>{' '}
          Developer.
        </h1>

        <p className="home-subtitle">
          {PROFILE.tagline} Focused on full-stack Java &amp; React engineering,
          Android adaptive apps, and tool-calling AI systems.
        </p>

        <div className="home-meta-row">
          <span className="meta-pill">
            <GraduationCap size={14} color="#145858" />
            {PROFILE.education} · Class of {PROFILE.graduation}
          </span>
          <span className="meta-pill">
            <MapPin size={14} color="#145858" />
            {PROFILE.location}
          </span>
        </div>

        <div className="home-cta-row">
          <button
            type="button"
            className="btn-primary"
            onClick={() => onNavigate('work-dcc')}
          >
            Explore Case Studies
            <ArrowRight size={16} />
          </button>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <Github size={16} />
            GitHub
          </a>
        </div>
      </div>

      <div className="home-visual">
        <SparkleSticker
          style={{ top: -22, right: 16, transform: 'rotate(18deg)' }}
          color="#ff85a1"
        />
        <div className="polaroid-card">
          <div className="polaroid-art polaroid-photo-wrap">
            <img
              src="/profile.jpg"
              alt={PROFILE.fullName}
              className="polaroid-photo"
            />
          </div>
          <div className="polaroid-caption">
            <span className="polaroid-name">{PROFILE.fullName}</span>
            <span className="polaroid-year">B.TECH IT · 2028</span>
          </div>
        </div>
      </div>
    </div>
  );
};
