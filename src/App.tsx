import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ARTBOARD_WIDTH,
  ARTBOARDS,
  ArtboardId,
  CASE_STUDIES,
  PROFILE,
} from './data/portfolio';
import { FloatingChrome } from './components/FloatingChrome';
import { CanvasMinimap } from './components/CanvasMinimap';
import { CommandPalette } from './components/CommandPalette';
import { HomeArtboard } from './components/artboards/HomeArtboard';
import { CaseStudyArtboard } from './components/artboards/CaseStudyArtboard';
import { BuildsArtboard } from './components/artboards/BuildsArtboard';
import { AboutArtboard } from './components/artboards/AboutArtboard';
import { ContactArtboard } from './components/artboards/ContactArtboard';

interface Camera {
  x: number;
  y: number;
  zoom: number;
}

const DEFAULT_ZOOM = 0.82;

const getCenteredCamera = (id: ArtboardId, zoom = DEFAULT_ZOOM): Camera => {
  const board = ARTBOARDS.find((a) => a.id === id) ?? ARTBOARDS[0];
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const boardCenterX = board.x + ARTBOARD_WIDTH / 2;
  const boardTopY = board.y;
  const fitZoom = vw < 1180 ? Math.max(0.32, (vw - 32) / ARTBOARD_WIDTH) : zoom;
  return {
    x: vw / 2 - boardCenterX * fitZoom,
    y: Math.max(66, (vh - 760 * fitZoom) / 2 - 14) - boardTopY * fitZoom,
    zoom: fitZoom,
  };
};

export function App() {
  const [activeId, setActiveId] = useState<ArtboardId>(() => {
    const hash = window.location.hash.replace('#', '') as ArtboardId;
    return ARTBOARDS.some((a) => a.id === hash) ? hash : 'home';
  });
  const [camera, setCamera] = useState<Camera>(() => getCenteredCamera('home'));
  const [isPanning, setIsPanning] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const panStartRef = useRef<{ x: number; y: number; camX: number; camY: number } | null>(null);
  const animRef = useRef<number | null>(null);
  const cameraRef = useRef<Camera>(camera);
  cameraRef.current = camera;

  // Initial alignment respecting hash
  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as ArtboardId;
    const target = ARTBOARDS.some((a) => a.id === hash) ? hash : 'home';
    setActiveId(target);
    setCamera(getCenteredCamera(target));
  }, []);

  const stopAnimation = () => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  };

  const animateToCamera = useCallback((target: Camera, duration = 520) => {
    stopAnimation();
    const start = { ...cameraRef.current };
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // easeOutCubic
      const ease = 1 - Math.pow(1 - t, 3);
      setCamera({
        x: start.x + (target.x - start.x) * ease,
        y: start.y + (target.y - start.y) * ease,
        zoom: start.zoom + (target.zoom - start.zoom) * ease,
      });
      if (t < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        animRef.current = null;
      }
    };
    animRef.current = requestAnimationFrame(step);
  }, []);

  const navigateTo = useCallback(
    (id: ArtboardId) => {
      setActiveId(id);
      window.history.replaceState(null, '', `#${id}`);
      const nextZoom =
        window.innerWidth < 1180
          ? Math.max(0.32, (window.innerWidth - 32) / ARTBOARD_WIDTH)
          : cameraRef.current.zoom;
      animateToCamera(getCenteredCamera(id, nextZoom));
    },
    [animateToCamera]
  );

  // Detect nearest artboard during manual panning
  const updateNearestArtboard = useCallback((cam: Camera) => {
    const vw = window.innerWidth;
    const centerWorldX = (vw / 2 - cam.x) / cam.zoom;
    let closest = ARTBOARDS[0];
    let minDist = Infinity;
    for (const board of ARTBOARDS) {
      const dist = Math.abs(board.x + ARTBOARD_WIDTH / 2 - centerWorldX);
      if (dist < minDist) {
        minDist = dist;
        closest = board;
      }
    }
    setActiveId(closest.id);
  }, []);

  // Pointer drag pan
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest(
        'a, button, input, textarea, .work-popover, .interactive-demo-strip, .contact-composer'
      )
    ) {
      return;
    }
    stopAnimation();
    setIsPanning(true);
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      camX: cameraRef.current.x,
      camY: cameraRef.current.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!panStartRef.current) return;
    const dx = e.clientX - panStartRef.current.x;
    const dy = e.clientY - panStartRef.current.y;
    const nextCam = {
      ...cameraRef.current,
      x: panStartRef.current.camX + dx,
      y: panStartRef.current.camY + dy,
    };
    setCamera(nextCam);
    updateNearestArtboard(nextCam);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!panStartRef.current) return;
    panStartRef.current = null;
    setIsPanning(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Wheel pan & Ctrl+wheel zoom
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      stopAnimation();
      const prev = cameraRef.current;

      if (e.ctrlKey || e.metaKey) {
        const factor = e.deltaY > 0 ? 0.92 : 1.08;
        const nextZoom = Math.min(1.4, Math.max(0.32, prev.zoom * factor));
        const worldX = (e.clientX - prev.x) / prev.zoom;
        const worldY = (e.clientY - prev.y) / prev.zoom;
        const nextCam = {
          zoom: nextZoom,
          x: e.clientX - worldX * nextZoom,
          y: e.clientY - worldY * nextZoom,
        };
        setCamera(nextCam);
        updateNearestArtboard(nextCam);
      } else {
        const nextCam = {
          ...prev,
          x: prev.x - e.deltaX,
          y: prev.y - e.deltaY,
        };
        setCamera(nextCam);
        updateNearestArtboard(nextCam);
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [updateNearestArtboard]);

  // Keyboard navigation (Left / Right arrows + Ctrl+K palette + + / - / 0 zoom)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }
      if (paletteOpen) return;
      if ((e.target as HTMLElement)?.closest('input, textarea')) return;

      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleZoomChange(Math.min(1.5, Number((cameraRef.current.zoom + 0.1).toFixed(2))));
        return;
      }
      if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        handleZoomChange(Math.max(0.35, Number((cameraRef.current.zoom - 0.1).toFixed(2))));
        return;
      }
      if (e.key === '0') {
        e.preventDefault();
        handleResetView();
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = ARTBOARDS.findIndex((a) => a.id === activeId);
        const nextIdx =
          e.key === 'ArrowRight'
            ? Math.min(ARTBOARDS.length - 1, idx + 1)
            : Math.max(0, idx - 1);
        if (nextIdx !== idx) {
          navigateTo(ARTBOARDS[nextIdx].id);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeId, navigateTo, paletteOpen]);

  const handleZoomChange = (nextZoom: number) => {
    const prev = cameraRef.current;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const worldX = (cx - prev.x) / prev.zoom;
    const worldY = (cy - prev.y) / prev.zoom;
    animateToCamera(
      {
        zoom: nextZoom,
        x: cx - worldX * nextZoom,
        y: cy - worldY * nextZoom,
      },
      240
    );
  };

  const handleResetView = () => {
    animateToCamera(getCenteredCamera(activeId, DEFAULT_ZOOM), 420);
  };

  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${activeId}`;
    try {
      await navigator.clipboard.writeText(url);
      setToast('Portfolio link copied!');
    } catch {
      setToast('Copy the URL from your address bar');
    }
    window.setTimeout(() => setToast(null), 2200);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setToast(`Copied ${PROFILE.email}`);
    } catch {
      setToast(PROFILE.email);
    }
    window.setTimeout(() => setToast(null), 2200);
  };

  const renderArtboardContent = (id: ArtboardId) => {
    switch (id) {
      case 'home':
        return <HomeArtboard onNavigate={navigateTo} />;
      case 'work-dcc':
        return <CaseStudyArtboard study={CASE_STUDIES[0]} />;
      case 'work-masteria':
        return <CaseStudyArtboard study={CASE_STUDIES[1]} />;
      case 'work-jarvis':
        return <CaseStudyArtboard study={CASE_STUDIES[2]} />;
      case 'builds':
        return <BuildsArtboard />;
      case 'about':
        return <AboutArtboard />;
      case 'contact':
        return <ContactArtboard />;
    }
  };

  return (
    <>
      <FloatingChrome
        activeId={activeId}
        zoom={camera.zoom}
        onNavigate={navigateTo}
        onZoomChange={handleZoomChange}
        onResetView={handleResetView}
        onShare={handleShare}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <CanvasMinimap
        activeId={activeId}
        cameraX={camera.x}
        cameraY={camera.y}
        zoom={camera.zoom}
        onNavigate={navigateTo}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigateTo}
        onResetView={handleResetView}
        onCopyEmail={handleCopyEmail}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div
        ref={viewportRef}
        className={`canvas-viewport ${isPanning ? 'is-panning' : ''}`}
        style={{
          backgroundPosition: `${camera.x}px ${camera.y}px`,
          backgroundSize: `${26 * camera.zoom}px ${26 * camera.zoom}px`,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="canvas-world"
          style={{
            transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.zoom})`,
          }}
        >
          {ARTBOARDS.map((board) => (
            <section
              key={board.id}
              id={board.id}
              className="artboard-slot"
              style={{ left: board.x, top: board.y }}
            >
              <div className="artboard-label">{board.label}</div>
              <div className="artboard-card">{renderArtboardContent(board.id)}</div>
            </section>
          ))}

          {/* Figma-style sticky note between Home and Work 1 */}
          <div className="canvas-sticky-note" style={{ left: 1096, top: 64 }}>
            <span className="sticky-pin" />
            <div className="sticky-title">Quick tip!</div>
            <p className="sticky-text">
              Press <strong>Ctrl + K</strong> to jump to any project, copy my email, or open a
              GitHub repo instantly.
            </p>
          </div>

          {/* Mint sticky note near Builds & About */}
          <div
            className="canvas-sticky-note sticky-mint"
            style={{ left: 5930, top: 110, transform: 'rotate(4deg)' }}
          >
            <span className="sticky-pin" style={{ background: '#145858' }} />
            <div className="sticky-title">Currently</div>
            <p className="sticky-text">
              Exploring Java Spring Boot microservices, Kotlin Compose &amp; tool-calling AI agents.
            </p>
          </div>

          {/* Soft pink sticky note near Contact */}
          <div
            className="canvas-sticky-note sticky-pink"
            style={{ left: 7130, top: 520, transform: 'rotate(-3deg)' }}
          >
            <span className="sticky-pin" style={{ background: '#e64980' }} />
            <div className="sticky-title">Say hi!</div>
            <p className="sticky-text">
              Open for software internships, cool collaborations &amp; coffee chats.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
