import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Home,
  FolderOpen,
  FlaskConical,
  User,
  Mail,
  Share2,
  Minus,
  Plus,
  Move,
  Search,
} from 'lucide-react';
import { ArtboardId, CASE_STUDIES, MAX_ZOOM, MIN_ZOOM, PROFILE } from '../data/portfolio';

interface FloatingChromeProps {
  activeId: ArtboardId;
  zoom: number;
  onNavigate: (id: ArtboardId) => void;
  onZoomChange: (nextZoom: number) => void;
  onResetView: () => void;
  onShare: () => void;
  onOpenPalette: () => void;
}

export const FloatingChrome: React.FC<FloatingChromeProps> = ({
  activeId,
  zoom,
  onNavigate,
  onZoomChange,
  onResetView,
  onShare,
  onOpenPalette,
}) => {
  const [workOpen, setWorkOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setWorkOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isWorkActive = activeId.startsWith('work-');

  return (
    <>
      {/* Top-Left Title Pill */}
      <button
        type="button"
        className="chrome-top-left"
        onClick={() => onNavigate('home')}
        title="Go to Home artboard"
      >
        <img
          src="/profile.jpg?v=6"
          alt={PROFILE.fullName}
          className="title-avatar title-avatar-img"
        />
        <span className="title-text">{PROFILE.fullName}&apos;s Portfolio</span>
      </button>

      {/* Top-Right Search + Avatar & Share */}
      <div className="chrome-top-right">
        <button
          type="button"
          className="palette-trigger"
          onClick={onOpenPalette}
          title="Open Command Palette (Ctrl+K)"
        >
          <Search size={13} />
          <span className="palette-trigger-text">Jump…</span>
          <kbd className="palette-trigger-kbd">⌘K</kbd>
        </button>
        <button type="button" className="share-btn" onClick={onShare}>
          <Share2 size={14} />
          Share
        </button>
      </div>

      {/* Bottom-Left subtle pan hint */}
      <div className="canvas-hint">
        <Move size={12} />
        Drag canvas · Scroll to pan · Ctrl+Scroll to zoom
      </div>

      {/* Bottom-Center Dock */}
      <div className="chrome-dock-wrap" ref={popoverRef}>
        <AnimatePresence>
          {workOpen && (
            <motion.div
              className="work-popover"
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              transition={{ duration: 0.16 }}
            >
              <div className="work-popover-header">Case Studies</div>
              {CASE_STUDIES.map((cs) => (
                <button
                  key={cs.id}
                  type="button"
                  className={`work-popover-item ${activeId === cs.id ? 'is-active' : ''}`}
                  onClick={() => {
                    onNavigate(cs.id);
                    setWorkOpen(false);
                  }}
                >
                  <span className="work-popover-num">{cs.number}</span>
                  <span>
                    <span className="work-popover-title">{cs.title.split(' — ')[0]}</span>
                    <span className="work-popover-sub">{cs.tag}</span>
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <nav className="chrome-dock" aria-label="Portfolio navigation">
          <button
            type="button"
            className={`dock-btn ${activeId === 'home' ? 'is-active' : ''}`}
            onClick={() => {
              setWorkOpen(false);
              onNavigate('home');
            }}
          >
            <Home size={17} />
            <span>Home</span>
          </button>

          <button
            type="button"
            className={`dock-btn ${isWorkActive || workOpen ? 'is-active' : ''}`}
            onClick={() => setWorkOpen((prev) => !prev)}
          >
            <FolderOpen size={17} />
            <span>Work</span>
          </button>

          <button
            type="button"
            className={`dock-btn ${activeId === 'builds' ? 'is-active' : ''}`}
            onClick={() => {
              setWorkOpen(false);
              onNavigate('builds');
            }}
          >
            <FlaskConical size={17} />
            <span>Builds</span>
          </button>

          <button
            type="button"
            className={`dock-btn ${activeId === 'about' ? 'is-active' : ''}`}
            onClick={() => {
              setWorkOpen(false);
              onNavigate('about');
            }}
          >
            <User size={17} />
            <span>About</span>
          </button>

          <button
            type="button"
            className={`dock-btn ${activeId === 'contact' ? 'is-active' : ''}`}
            onClick={() => {
              setWorkOpen(false);
              onNavigate('contact');
            }}
          >
            <Mail size={17} />
            <span>Contact</span>
          </button>
        </nav>
      </div>

      {/* Bottom-Right Zoom Pill */}
      <div className="chrome-zoom" aria-label="Zoom controls">
        <button
          type="button"
          className="zoom-icon-btn"
          onClick={() => onZoomChange(Math.max(MIN_ZOOM, Number((zoom - 0.1).toFixed(2))))}
          aria-label="Zoom out"
        >
          <Minus size={13} />
        </button>
        <button
          type="button"
          className="zoom-value zoom-value-btn"
          onClick={onResetView}
          title="Click to fit canvas to screen"
        >
          {Math.round(zoom * 100)}%
        </button>
        <button
          type="button"
          className="zoom-icon-btn"
          onClick={() => onZoomChange(Math.min(MAX_ZOOM, Number((zoom + 0.1).toFixed(2))))}
          aria-label="Zoom in"
        >
          <Plus size={13} />
        </button>
        <span className="zoom-divider" />
        <button type="button" className="zoom-reset-btn" onClick={onResetView}>
          Fit
        </button>
      </div>
    </>
  );
};
