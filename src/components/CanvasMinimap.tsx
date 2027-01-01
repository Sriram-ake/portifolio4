import React from 'react';
import { ARTBOARD_GAP, ARTBOARD_WIDTH, ARTBOARDS, ArtboardId } from '../data/portfolio';

interface CanvasMinimapProps {
  activeId: ArtboardId;
  cameraX: number;
  cameraY: number;
  zoom: number;
  onNavigate: (id: ArtboardId) => void;
}

const TOTAL_WORLD_WIDTH =
  ARTBOARDS.length * ARTBOARD_WIDTH + (ARTBOARDS.length - 1) * ARTBOARD_GAP;
const MAP_WIDTH = 176;
const MAP_SCALE = MAP_WIDTH / TOTAL_WORLD_WIDTH;

export const CanvasMinimap: React.FC<CanvasMinimapProps> = ({
  activeId,
  cameraX,
  cameraY,
  zoom,
  onNavigate,
}) => {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;

  const viewWorldX = -cameraX / zoom;
  const viewWorldY = -cameraY / zoom;
  const viewWorldW = vw / zoom;
  const viewWorldH = vh / zoom;

  const indicatorLeft = Math.max(0, Math.min(MAP_WIDTH - 10, viewWorldX * MAP_SCALE));
  const indicatorWidth = Math.max(12, Math.min(MAP_WIDTH, viewWorldW * MAP_SCALE));
  const indicatorTop = Math.max(0, Math.min(26, 6 + viewWorldY * MAP_SCALE));
  const indicatorHeight = Math.max(10, Math.min(28, viewWorldH * MAP_SCALE));

  return (
    <div className="canvas-minimap" aria-label="Canvas overview minimap">
      <div className="minimap-header">
        <span>Canvas Map</span>
        <span className="minimap-count">
          {ARTBOARDS.findIndex((a) => a.id === activeId) + 1}/{ARTBOARDS.length}
        </span>
      </div>
      <div className="minimap-track" style={{ width: MAP_WIDTH }}>
        {ARTBOARDS.map((board) => {
          const isActive = board.id === activeId;
          return (
            <button
              key={board.id}
              type="button"
              className={`minimap-node ${isActive ? 'is-active' : ''}`}
              style={{
                left: board.x * MAP_SCALE,
                width: ARTBOARD_WIDTH * MAP_SCALE - 1,
              }}
              onClick={() => onNavigate(board.id)}
              title={`Jump to ${board.shortTitle}`}
              aria-label={`Jump to ${board.shortTitle}`}
            />
          );
        })}
        <div
          className="minimap-viewport"
          style={{
            left: indicatorLeft,
            top: indicatorTop,
            width: indicatorWidth,
            height: indicatorHeight,
          }}
        />
      </div>
    </div>
  );
};
