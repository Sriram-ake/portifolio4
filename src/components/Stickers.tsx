import React from 'react';

export const CurvedArrowBlue: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    width="56"
    height="38"
    viewBox="0 0 56 38"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M6 6C12 22 24 28 45 27M45 27L37 19M45 27L36 34"
      stroke="#3083ff"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkleSticker: React.FC<{ style?: React.CSSProperties; color?: string }> = ({
  style,
  color = '#f5b700',
}) => (
  <svg
    className="sticker"
    style={style}
    width="42"
    height="42"
    viewBox="0 0 42 42"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M21 3L24.5 16.5L38 20L24.5 23.5L21 37L17.5 23.5L4 20L17.5 16.5L21 3Z"
      fill={color}
      stroke="#ffffff"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const CornerBadgeSticker: React.FC<{
  style?: React.CSSProperties;
  kind: 'code' | 'rpg' | 'spark';
}> = ({ style, kind }) => {
  if (kind === 'code') {
    return (
      <svg
        className="sticker"
        style={style}
        width="56"
        height="56"
        viewBox="0 0 54 54"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="5"
          y="5"
          width="44"
          height="44"
          rx="12"
          fill="#ffffff"
          stroke="#1a1a1a"
          strokeWidth="2.2"
        />
        <path
          d="M21 20L14 27L21 34M33 20L40 27L33 34M29 17L25 37"
          stroke="#145858"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === 'rpg') {
    return (
      <svg
        className="sticker"
        style={style}
        width="56"
        height="56"
        viewBox="0 0 54 54"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="5"
          y="5"
          width="44"
          height="44"
          rx="12"
          fill="#f4f0ff"
          stroke="#5b3df5"
          strokeWidth="2.2"
        />
        <path
          d="M27 12L31 23H42L33 29.5L36.5 40L27 33.5L17.5 40L21 29.5L12 23H23L27 12Z"
          fill="#5b3df5"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      className="sticker"
      style={style}
      width="56"
      height="56"
      viewBox="0 0 54 54"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="27" cy="27" r="22" fill="#e8f4ff" stroke="#0e6ba8" strokeWidth="2.2" />
      <path
        d="M17 27C17 21.5 21.5 17 27 17C32.5 17 37 21.5 37 27"
        stroke="#0e6ba8"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="27" cy="28" r="4.5" fill="#0e6ba8" />
      <path d="M27 32.5V39" stroke="#0e6ba8" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
};

export const PaperPlaneSticker: React.FC<{ style?: React.CSSProperties; color?: string }> = ({
  style,
  color = '#7c5cff',
}) => (
  <svg
    className="sticker"
    style={style}
    width="56"
    height="56"
    viewBox="0 0 56 56"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M48 8L8 25L24 31L30 47L48 8Z"
      fill={color}
      stroke="#ffffff"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    <path d="M48 8L24 31" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PixelBotSticker: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg
    className="sticker"
    style={style}
    width="52"
    height="46"
    viewBox="0 0 48 44"
    fill="none"
    aria-hidden="true"
  >
    <rect x="6" y="10" width="36" height="24" rx="5" fill="#f07136" stroke="#fff" strokeWidth="2.5" />
    <rect x="14" y="17" width="6" height="6" rx="1.5" fill="#fff" />
    <rect x="28" y="17" width="6" height="6" rx="1.5" fill="#fff" />
    <rect x="22" y="4" width="4" height="6" rx="1" fill="#f07136" />
    <rect x="12" y="34" width="6" height="5" rx="1.5" fill="#f07136" />
    <rect x="30" y="34" width="6" height="5" rx="1.5" fill="#f07136" />
  </svg>
);

/* --- Pinterest-style die-cut scrapbook stickers --- */

export const DaisySticker: React.FC<{ style?: React.CSSProperties; size?: number }> = ({
  style,
  size = 64,
}) => (
  <svg
    className="sticker"
    style={style}
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="32" cy="17" r="10" fill="#ffd94a" stroke="#fff" strokeWidth="3" />
    <circle cx="46" cy="25" r="10" fill="#ffd94a" stroke="#fff" strokeWidth="3" />
    <circle cx="43" cy="42" r="10" fill="#ffd94a" stroke="#fff" strokeWidth="3" />
    <circle cx="25" cy="45" r="10" fill="#ffd94a" stroke="#fff" strokeWidth="3" />
    <circle cx="17" cy="29" r="10" fill="#ffd94a" stroke="#fff" strokeWidth="3" />
    <circle cx="32" cy="32" r="11" fill="#7c4a21" stroke="#fff" strokeWidth="2.5" />
    <circle cx="28" cy="29" r="1.8" fill="#ffd94a" />
    <circle cx="36" cy="34" r="1.5" fill="#ffd94a" />
  </svg>
);

export const CoffeeCupSticker: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg
    className="sticker"
    style={style}
    width="66"
    height="66"
    viewBox="0 0 66 66"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="11"
      y="14"
      width="44"
      height="44"
      rx="14"
      fill="#fff8eb"
      stroke="#ffffff"
      strokeWidth="4"
    />
    <path d="M25 18C25 14 28 14 28 10" stroke="#c89f74" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M35 18C35 14 38 14 38 10" stroke="#c89f74" strokeWidth="2.2" strokeLinecap="round" />
    <path
      d="M19 25H43V38C43 44.6 37.6 50 31 50C24.4 50 19 44.6 19 38V25Z"
      fill="#145858"
      stroke="#103d3d"
      strokeWidth="1.5"
    />
    <path d="M43 29H46.5C49.5 29 51 31 51 34C51 37 49 39 46.5 39H43" stroke="#145858" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M23 32H39" stroke="#f5f4f0" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    <circle cx="27" cy="40" r="1.8" fill="#ffd94a" />
    <circle cx="35" cy="40" r="1.8" fill="#ffd94a" />
  </svg>
);

export const TerminalPillSticker: React.FC<{ style?: React.CSSProperties; text?: string }> = ({
  style,
  text = '>_ ship it',
}) => (
  <div className="sticker sticker-pill-dark" style={style}>
    {text}
  </div>
);

export const StarburstSticker: React.FC<{
  style?: React.CSSProperties;
  label?: string;
  bg?: string;
  fg?: string;
}> = ({ style, label = 'OPEN TO WORK', bg = '#ffe066', fg = '#3d2b1f' }) => (
  <div
    className="sticker sticker-badge"
    style={{
      background: bg,
      color: fg,
      ...style,
    }}
  >
    ★ {label}
  </div>
);

export const WashiTape: React.FC<{
  style?: React.CSSProperties;
  color?: string;
}> = ({ style, color = 'rgba(244, 211, 134, 0.72)' }) => (
  <div
    className="sticker washi-tape"
    style={{
      background: `repeating-linear-gradient(45deg, ${color}, ${color} 6px, rgba(255,255,255,0.45) 6px, rgba(255,255,255,0.45) 12px)`,
      ...style,
    }}
    aria-hidden="true"
  />
);

export const DoodleHeartSticker: React.FC<{ style?: React.CSSProperties; color?: string }> = ({
  style,
  color = '#ff6b8b',
}) => (
  <svg
    className="sticker"
    style={style}
    width="44"
    height="44"
    viewBox="0 0 44 44"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M22 36C22 36 7 26.8 7 16.5C7 11.8 10.6 8 15 8C18.1 8 20.6 9.8 22 12.2C23.4 9.8 25.9 8 29 8C33.4 8 37 11.8 37 16.5C37 26.8 22 36 22 36Z"
      fill={color}
      stroke="#ffffff"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

export const BoltSticker: React.FC<{ style?: React.CSSProperties; color?: string }> = ({
  style,
  color = '#f59f00',
}) => (
  <svg
    className="sticker"
    style={style}
    width="42"
    height="48"
    viewBox="0 0 42 48"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M25 4L8 27H20L17 44L34 21H22L25 4Z"
      fill={color}
      stroke="#ffffff"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

export const RocketSticker: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg
    className="sticker"
    style={style}
    width="56"
    height="56"
    viewBox="0 0 56 56"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="28" cy="28" r="23" fill="#fff0e8" stroke="#ffffff" strokeWidth="3.5" />
    <path
      d="M36 14C36 14 29 14.5 23 20.5L17 26.5L23.5 33L29.5 39L35.5 33C41.5 27 42 20 42 20C42 16 39 14 36 14Z"
      fill="#e8590c"
      stroke="#1a1a1a"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="24" r="3.2" fill="#fff" stroke="#1a1a1a" strokeWidth="1.2" />
    <path d="M17 33L13 42L22 38" fill="#ffd43b" stroke="#1a1a1a" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const HeadphonesSticker: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg
    className="sticker"
    style={style}
    width="56"
    height="56"
    viewBox="0 0 56 56"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="28" cy="28" r="23" fill="#eef4ff" stroke="#ffffff" strokeWidth="3.5" />
    <path d="M16 30V26C16 19.4 21.4 14 28 14C34.6 14 40 19.4 40 26V30" stroke="#145858" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="13" y="28" width="8" height="13" rx="4" fill="#3083ff" stroke="#fff" strokeWidth="1.5" />
    <rect x="35" y="28" width="8" height="13" rx="4" fill="#3083ff" stroke="#fff" strokeWidth="1.5" />
  </svg>
);

export const FigmaCursorTag: React.FC<{ style?: React.CSSProperties; name?: string }> = ({
  style,
  name = 'Sri Ram',
}) => (
  <div className="sticker figma-cursor-tag" style={style} aria-hidden="true">
    <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
      <path d="M1 1L14 8L7.8 9.8L6 16L1 1Z" fill="#145858" stroke="#fff" strokeWidth="1.4" />
    </svg>
    <span className="figma-cursor-name">{name}</span>
  </div>
);
