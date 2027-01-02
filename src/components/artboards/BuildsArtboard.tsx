import React, { useState } from 'react';
import { ExternalLink, Github, Play, Sparkles } from 'lucide-react';
import { EXPERIMENTS, PROFILE } from '../../data/portfolio';
import {
  BoltSticker,
  DaisySticker,
  RocketSticker,
  SparkleSticker,
  TerminalPillSticker,
} from '../Stickers';

const MINI_QUESTIONS = [
  {
    q: 'Which layer in VISION AI OS isolates Windows/Linux/macOS calls?',
    opts: ['vision/platform.py', 'routes/auth.py', 'main.tsx'],
    ans: 0,
  },
  {
    q: 'What database profile runs by default in Developer Command Center?',
    opts: ['Redis', 'File-based H2', 'SQLite'],
    ans: 1,
  },
  {
    q: 'What does Masteria reward XP for?',
    opts: ['Time spent', 'Daily logins', 'Mastery gained'],
    ans: 2,
  },
];

interface BuildsArtboardProps {
  onOpenPodHelpDemo: () => void;
}

export const BuildsArtboard: React.FC<BuildsArtboardProps> = ({ onOpenPodHelpDemo }) => {
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const current = MINI_QUESTIONS[qIdx];

  return (
    <article className="builds-artboard">
      <SparkleSticker
        style={{ top: -18, left: 48, transform: 'rotate(-10deg)' }}
        color="#e07a2c"
      />
      <DaisySticker style={{ top: -22, right: 56, transform: 'rotate(10deg)' }} size={58} />
      <RocketSticker style={{ bottom: -22, left: 44, transform: 'rotate(-12deg)' }} />
      <BoltSticker style={{ bottom: 88, right: -18, transform: 'rotate(14deg)' }} />
      <TerminalPillSticker
        style={{ top: -15, right: 152, transform: 'rotate(-2.5deg)' }}
        text="6 active repos"
      />

      <div className="builds-header">
        <div>
          <span
            className="case-tag"
            style={{ color: '#145858', background: '#eaf2f1', marginBottom: 12 }}
          >
            Builds &amp; Experiments
          </span>
          <h2 className="builds-title">Labs, AI Experiments &amp; GitHub Builds</h2>
          <p className="builds-sub">
            Smaller prototypes, reinforcement-learning labs, on-device AI apps, and full-stack
            sandbox projects — all shipped openly on GitHub.
          </p>
        </div>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
        >
          <Github size={15} />
          All Repos
        </a>
      </div>

      <div className="builds-grid">
        {EXPERIMENTS.map((item) => {
          const isDemoCard = item.demoKey === 'podhelp';
          if (isDemoCard) {
            return (
              <div
                key={item.id}
                className="build-card is-demo-card"
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="build-cat" style={{ color: item.accent }}>
                      {item.highlight ?? item.category}
                    </span>
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="build-repo-mini"
                      aria-label={`Open ${item.title} on GitHub`}
                    >
                      Repo <ExternalLink size={12} />
                    </a>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <div className="build-card-footer">
                  <div className="build-tags">
                    {item.stack.map((t) => (
                      <span key={t} className="build-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="build-demo-btn"
                    onClick={onOpenPodHelpDemo}
                  >
                    <Play size={12} fill="currentColor" />
                    Try Live Demo
                  </button>
                </div>
              </div>
            );
          }
          return (
            <a
              key={item.id}
              href={item.repoUrl}
              target="_blank"
              rel="noreferrer"
              className={`build-card ${item.highlight ? 'is-featured' : ''}`}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="build-cat" style={{ color: item.accent }}>
                    {item.highlight ?? item.category}
                  </span>
                  <ExternalLink size={13} color="#96938b" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
              <div className="build-tags">
                {item.stack.map((t) => (
                  <span key={t} className="build-tag">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          );
        })}
      </div>

      {/* Tiny Interactive Quiz Demo inspired by QuizMaster Pro */}
      <div className="interactive-demo-strip">
        <div>
          <div className="demo-strip-title">
            <Sparkles size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Quick Repo Check ({qIdx + 1}/{MINI_QUESTIONS.length})
          </div>
          <p className="demo-strip-desc">{current.q}</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {current.opts.map((opt, idx) => {
            const isCorrect = picked !== null && idx === current.ans;
            const isWrong = picked === idx && idx !== current.ans;
            return (
              <button
                key={opt}
                type="button"
                className="demo-quiz-btn"
                style={{
                  background: isCorrect
                    ? '#16a34a'
                    : isWrong
                    ? '#dc2626'
                    : undefined,
                  borderColor: isCorrect || isWrong ? 'transparent' : undefined,
                }}
                onClick={() => setPicked(idx)}
              >
                {opt}
              </button>
            );
          })}
          {picked !== null && (
            <button
              type="button"
              className="demo-quiz-btn"
              style={{ background: '#fff', color: '#102a2a', fontWeight: 600 }}
              onClick={() => {
                setPicked(null);
                setQIdx((prev) => (prev + 1) % MINI_QUESTIONS.length);
              }}
            >
              Next →
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
