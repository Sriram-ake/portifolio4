import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ARTBOARD_GAP,
  ARTBOARD_WIDTH,
  ARTBOARDS,
  ArtboardId,
  CASE_STUDIES,
  DEFAULT_ZOOM,
  MAX_ZOOM,
  MIN_ZOOM,
  PROFILE,
} from './data/portfolio';
import { FloatingChrome } from './components/FloatingChrome';
import { CanvasMinimap } from './components/CanvasMinimap';
import { CommandPalette } from './components/CommandPalette';
import { PodHelpDemoModal } from './components/PodHelpDemoModal';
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

const STICKY_WIDTH = 152;
const MOBILE_BREAKPOINT = 768;

const isMobileViewport = () =>
  typeof window !== 'undefined' && window.innerWidth <= MOBILE_BREAKPOINT;

const getFitZoom = (): number => {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const widthFit = (vw - 88) / ARTBOARD_WIDTH;
  const heightFit = (vh - 172) / 790;
  return Number(
    Math.min(DEFAULT_ZOOM, Math.max(MIN_ZOOM, Math.min(widthFit, heightFit))).toFixed(3)
  );
};

const getCenteredCamera = (id: ArtboardId, zoom?: number): Camera => {
  const board = ARTBOARDS.find((a) => a.id === id) ?? ARTBOARDS[0];
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const fitZoom = zoom ?? getFitZoom();
  const boardCenterX = board.x + ARTBOARD_WIDTH / 2;
  const topY = Math.max(76, (vh - 760 * fitZoom) / 2 - 12);
  return {
    x: vw / 2 - boardCenterX * fitZoom,
    y: topY - board.y * fitZoom,
    zoom: fitZoom,
  };
};

const stickyLeftAfter = (index: number) =>
  ARTBOARDS[index].x + ARTBOARD_WIDTH + (ARTBOARD_GAP - STICKY_WIDTH) / 2;

export function App() {
  const [isMobile, setIsMobile] = useState<boolean>(isMobileViewport);
  const [activeId, setActiveId] = useState<ArtboardId>(() => {
    const hash = window.location.hash.replace('#', '') as ArtboardId;
    return ARTBOARDS.some((a) => a.id === hash) ? hash : 'home';
  });
  const [camera, setCamera] = useState<Camera>(() => getCenteredCamera('home'));
  const [isPanning, setIsPanning] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [podhelpOpen, setPodhelpOpen] = useState(false);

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
    if (isMobileViewport()) {
      window.setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 60);
    } else {
      setCamera(getCenteredCamera(target, getFitZoom()));
    }
  }, []);

  // Track responsive breakpoint & refit desktop view cleanly on resize
  useEffect(() => {
    const handleResize = () => {
      const mobile = isMobileViewport();
      setIsMobile(mobile);
      if (!mobile) {
        setCamera(getCenteredCamera(activeId, getFitZoom()));
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeId]);

  // Track active section while scrolling on mobile
  useEffect(() => {
    if (!isMobile) return;
    const sections = ARTBOARDS.map((b) => document.getElementById(b.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id as ArtboardId);
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isMobile]);

  const stopAnimation = () => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  };

  const animateToCamera = useCallback((target: Camera, duration = 500) => {
    stopAnimation();
    const start = { ...cameraRef.current };
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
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
      if (isMobileViewport()) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      animateToCamera(getCenteredCamera(id, cameraRef.current.zoom));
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

  // Pointer drag pan (desktop canvas only)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const target = e.target as HTMLElement;
    if (
      target.closest(
        'a, button, input, textarea, .work-popover, .interactive-demo-strip, .contact-composer, .photo-zoom-controls'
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

  // Wheel pan & Ctrl+wheel zoom (desktop canvas only)
  useEffect(() => {
    if (isMobile) return;
    const el = viewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (paletteOpen || podhelpOpen) return;
      e.preventDefault();
      stopAnimation();
      const prev = cameraRef.current;

      if (e.ctrlKey || e.metaKey) {
        const factor = e.deltaY > 0 ? 0.92 : 1.08;
        const nextZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, prev.zoom * factor));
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
  }, [isMobile, paletteOpen, podhelpOpen, updateNearestArtboard]);

  const handleZoomChange = useCallback(
    (nextZoom: number) => {
      const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoom));
      const prev = cameraRef.current;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const worldX = (cx - prev.x) / prev.zoom;
      const worldY = (cy - prev.y) / prev.zoom;
      animateToCamera(
        {
          zoom: clamped,
          x: cx - worldX * clamped,
          y: cy - worldY * clamped,
        },
        240
      );
    },
    [animateToCamera]
  );

  const handleResetView = useCallback(() => {
    animateToCamera(getCenteredCamera(activeId, getFitZoom()), 420);
  }, [activeId, animateToCamera]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }
      if (paletteOpen || podhelpOpen) return;
      if ((e.target as HTMLElement)?.closest('input, textarea')) return;

      if (!isMobile) {
        if (e.key === '+' || e.key === '=') {
          e.preventDefault();
          handleZoomChange(Number((cameraRef.current.zoom + 0.1).toFixed(2)));
          return;
        }
        if (e.key === '-' || e.key === '_') {
          e.preventDefault();
          handleZoomChange(Number((cameraRef.current.zoom - 0.1).toFixed(2)));
          return;
        }
        if (e.key === '0') {
          e.preventDefault();
          handleResetView();
          return;
        }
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
  }, [activeId, isMobile, navigateTo, paletteOpen, podhelpOpen, handleZoomChange, handleResetView]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  };

  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${activeId}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Portfolio link copied!');
    } catch {
      showToast('Copy the URL from your address bar');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
    } catch {
      showToast(PROFILE.email);
    }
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
        return <BuildsArtboard onOpenPodHelpDemo={() => setPodhelpOpen(true)} />;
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

      {!isMobile && (
        <CanvasMinimap
          activeId={activeId}
          cameraX={camera.x}
          cameraY={camera.y}
          zoom={camera.zoom}
          onNavigate={navigateTo}
        />
      )}

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigateTo}
        onResetView={handleResetView}
        onCopyEmail={handleCopyEmail}
        onOpenPodHelpDemo={() => setPodhelpOpen(true)}
      />

      <PodHelpDemoModal isOpen={podhelpOpen} onClose={() => setPodhelpOpen(false)} />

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

      {isMobile ? (
        <main className="mobile-scroll-view" aria-label="Portfolio sections">
          {ARTBOARDS.map((board) => (
            <section key={board.id} id={board.id} className="mobile-artboard-slot">
              <div className="artboard-label">{board.label}</div>
              <div className="artboard-card mobile-artboard-card">
                {renderArtboardContent(board.id)}
              </div>
            </section>
          ))}
        </main>
      ) : (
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

            {/* Sticky notes centered cleanly in the gaps between artboards */}
            <div
              className="canvas-sticky-note"
              style={{ left: stickyLeftAfter(0), top: 90 }}
            >
              <span className="sticky-pin" />
              <div className="sticky-title">Quick tip!</div>
              <p className="sticky-text">
                Press <strong>Ctrl + K</strong> to jump to any project, download my resume, or open
                PodHelp Live Demo.
              </p>
            </div>

            <div
              className="canvas-sticky-note sticky-mint"
              style={{ left: stickyLeftAfter(4), top: 120, transform: 'rotate(3deg)' }}
            >
              <span className="sticky-pin" style={{ background: '#145858' }} />
              <div className="sticky-title">Currently</div>
              <p className="sticky-text">
                Exploring Java Spring Boot microservices, Kotlin Compose &amp; tool-calling AI
                agents.
              </p>
            </div>

            <div
              className="canvas-sticky-note sticky-pink"
              style={{ left: stickyLeftAfter(5), top: 440, transform: 'rotate(-2.5deg)' }}
            >
              <span className="sticky-pin" style={{ background: '#e64980' }} />
              <div className="sticky-title">Say hi!</div>
              <p className="sticky-text">
                Open for software internships, cool collaborations &amp; coffee chats.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
