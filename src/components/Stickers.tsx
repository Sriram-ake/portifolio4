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
      strokeWidth="2"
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
        width="54"
        height="54"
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
          strokeWidth="2"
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
        width="54"
        height="54"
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
          strokeWidth="2"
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
      width="54"
      height="54"
      viewBox="0 0 54 54"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="27" cy="27" r="22" fill="#e8f4ff" stroke="#0e6ba8" strokeWidth="2" />
      <path
        d="M17 27C17 21.5 21.5 17 27 17C32.5 17 37 21.5 37 27"
        stroke="#0e6ba8"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="27" cy="28" r="4.5" fill="#0e6ba8" />
      <path
        d="M27 32.5V39"
        stroke="#0e6ba8"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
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
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path d="M48 8L24 31" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PixelBotSticker: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg
    className="sticker"
    style={style}
    width="48"
    height="44"
    viewBox="0 0 48 44"
    fill="none"
    aria-hidden="true"
  >
    <rect x="6" y="10" width="36" height="24" rx="5" fill="#f07136" stroke="#fff" strokeWidth="2" />
    <rect x="14" y="17" width="6" height="6" rx="1.5" fill="#fff" />
    <rect x="28" y="17" width="6" height="6" rx="1.5" fill="#fff" />
    <rect x="22" y="4" width="4" height="6" rx="1" fill="#f07136" />
    <rect x="12" y="34" width="6" height="5" rx="1.5" fill="#f07136" />
    <rect x="30" y="34" width="6" height="5" rx="1.5" fill="#f07136" />
  </svg>
);
