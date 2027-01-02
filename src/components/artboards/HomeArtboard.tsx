import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ArtboardId, PROFILE } from '../../data/portfolio';
import {
  BoltSticker,
  CoffeeCupSticker,
  CurvedArrowBlue,
  DaisySticker,
  FigmaCursorTag,
  PaperPlaneSticker,
  PixelBotSticker,
  SparkleSticker,
  StarburstSticker,
  TerminalPillSticker,
  WashiTape,
} from '../Stickers';

interface HomeArtboardProps {
  onNavigate: (id: ArtboardId) => void;
}

export const HomeArtboard: React.FC<HomeArtboardProps> = ({ onNavigate }) => {
  const [photoZoom, setPhotoZoom] = useState(1);

  return (
    <div className="home-artboard">
      <SparkleSticker style={{ top: -18, left: 32, transform: 'rotate(-14deg)' }} color="#f6c445" />
      <BoltSticker style={{ top: -20, left: 488, transform: 'rotate(12deg)' }} />
      <CoffeeCupSticker style={{ bottom: -22, left: 42, transform: 'rotate(-8deg)' }} />
      <TerminalPillSticker
        style={{ bottom: -16, left: 460, transform: 'rotate(-3deg)' }}
        text=">_ full-stack + AI"
      />
      <PaperPlaneSticker
        style={{ top: 18, right: 246, transform: 'rotate(-8deg)' }}
        color="#7b61ff"
      />
      <PixelBotSticker style={{ bottom: -18, right: 64, transform: 'rotate(5deg)' }} />
      <FigmaCursorTag style={{ top: 22, right: 26 }} name="Sri Ram · building" />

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
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="btn-secondary"
          >
            <Download size={15} />
            Resume
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <Linkedin size={15} />
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <Github size={15} />
            GitHub
          </a>
        </div>
      </div>

      <div className="home-visual">
        <DaisySticker
          style={{ top: -28, right: -6, transform: 'rotate(14deg)', zIndex: 9 }}
          size={68}
        />
        <StarburstSticker
          style={{ bottom: -12, left: -12, transform: 'rotate(-7deg)', zIndex: 9 }}
          label="OPEN TO INTERN"
          bg="#ffe066"
          fg="#3d2b1f"
        />
        <div className="polaroid-card">
          <WashiTape
            style={{ top: -14, left: '50%', transform: 'translateX(-50%) rotate(-4deg)', width: 96 }}
          />
          <div className="polaroid-art polaroid-photo-wrap">
            <img
              src="/profile.jpg?v=6"
              alt={PROFILE.fullName}
              className="polaroid-photo"
              style={{ transform: `scale(${photoZoom})` }}
            />
            <div className="photo-zoom-controls" aria-label="Photo zoom controls">
              <button
                type="button"
                className="photo-zoom-btn"
                onClick={() => setPhotoZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out photo"
                title="Zoom out photo"
              >
                <ZoomOut size={13} />
              </button>
              <button
                type="button"
                className="photo-zoom-btn"
                onClick={() => setPhotoZoom((z) => Math.min(1.9, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in photo"
                title="Zoom in photo"
              >
                <ZoomIn size={13} />
              </button>
            </div>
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
