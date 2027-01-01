import React from 'react';
import { ExternalLink, Terminal, ShieldCheck, Cpu, Sparkles } from 'lucide-react';
import { CaseStudy } from '../../data/portfolio';
import {
  CornerBadgeSticker,
  HeadphonesSticker,
  RocketSticker,
  SparkleSticker,
  StarburstSticker,
  WashiTape,
} from '../Stickers';

interface CaseStudyArtboardProps {
  study: CaseStudy;
}

const StudyMockup: React.FC<{ study: CaseStudy }> = ({ study }) => {
  if (study.id === 'work-dcc') {
    return (
      <div className="case-hero-frame" style={{ background: 'linear-gradient(135deg, #145858, #0b2e2e)' }}>
        <div className="mock-window">
          <div className="mock-topbar">
            <span className="mock-dot" style={{ background: '#ff5f57' }} />
            <span className="mock-dot" style={{ background: '#febc2e' }} />
            <span className="mock-dot" style={{ background: '#28c840' }} />
            <span className="mock-url">localhost:5173 / command-center</span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '180px 1fr',
              minHeight: 205,
              background: '#f9fafb',
            }}
          >
            <div style={{ background: '#111c1c', color: '#cde0de', padding: 14, fontSize: 11 }}>
              <div style={{ fontWeight: 700, color: '#fff', marginBottom: 12, fontSize: 12 }}>
                ⌘ Command Center
              </div>
              {['Overview', 'DSA Tracker', 'Roadmap', 'GitHub Stats', 'Job Pipeline', 'Resume'].map(
                (item, i) => (
                  <div
                    key={item}
                    style={{
                      padding: '5px 8px',
                      borderRadius: 6,
                      marginBottom: 3,
                      background: i === 0 ? 'rgba(20, 88, 88, 0.7)' : 'transparent',
                      color: i === 0 ? '#fff' : '#9bb6b3',
                    }}
                  >
                    {item}
                  </div>
                )
              )}
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 12 }}>
                {[
                  { k: 'DSA Solved', v: '184', c: '#145858' },
                  { k: 'Active Projects', v: '6', c: '#0e6ba8' },
                  { k: 'DB Profile', v: 'H2 / MySQL', c: '#5b3df5' },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    style={{
                      background: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      padding: '10px 12px',
                    }}
                  >
                    <div style={{ fontSize: 10, color: '#6b7280' }}>{stat.k}</div>
                    <div style={{ fontSize: 17, fontWeight: 700, color: stat.c, marginTop: 2 }}>
                      {stat.v}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  background: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: 8,
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: '#111827' }}>
                    Spring Boot 3.3.5 + JWT Auth
                  </div>
                  <div style={{ fontSize: 10, color: '#6b7280', marginTop: 2 }}>
                    Real on-disk persistence · Recharts analytics · React 18 + Vite
                  </div>
                </div>
                <ShieldCheck size={20} color="#145858" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (study.id === 'work-masteria') {
    return (
      <div
        className="case-hero-frame"
        style={{ background: 'linear-gradient(135deg, #4e35e8 0%, #24196b 100%)' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 230px',
            gap: 24,
            alignItems: 'center',
            minHeight: 225,
          }}
        >
          <div style={{ color: '#fff' }}>
            <span
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                background: 'rgba(255,255,255,0.16)',
                padding: '4px 10px',
                borderRadius: 999,
                marginBottom: 12,
              }}
            >
              Android · Kotlin 2.4 · Ktor 3.6
            </span>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 700, marginBottom: 8 }}>
              Learn. Quest. Level Up.
            </div>
            <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.84)', lineHeight: 1.55, maxWidth: 480 }}>
              Adaptive diagnostics pinpoint weak topics, build bite-sized quests, award XP for
              mastery gained, and unlock skill-map regions through boss battles.
            </div>
          </div>
          <div
            style={{
              background: '#ffffff',
              borderRadius: 24,
              padding: 14,
              boxShadow: '0 22px 44px rgba(10, 5, 45, 0.4)',
              border: '4px solid #151033',
            }}
          >
            <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#5b3df5', fontWeight: 600 }}>
              ⚔ REGION 02 · QUEST
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#1a1a1a', marginTop: 4 }}>
              Graphs &amp; Shortest Path
            </div>
            <div
              style={{
                height: 7,
                background: '#eeeaff',
                borderRadius: 999,
                margin: '10px 0 12px',
                overflow: 'hidden',
              }}
            >
              <div style={{ width: '74%', height: '100%', background: '#5b3df5', borderRadius: 999 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: '#555' }}>
              <span>Mastery XP</span>
              <strong style={{ color: '#5b3df5' }}>740 / 1000</strong>
            </div>
            <div
              style={{
                marginTop: 12,
                background: '#5b3df5',
                color: '#fff',
                fontSize: 11,
                fontWeight: 600,
                textAlign: 'center',
                padding: '7px 10px',
                borderRadius: 10,
              }}
            >
              Enter Boss Battle
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="case-hero-frame"
      style={{ background: 'linear-gradient(135deg, #0b2642 0%, #0e6ba8 100%)' }}
    >
      <div className="mock-window">
        <div className="mock-topbar" style={{ background: '#0e1726', borderColor: '#1f2d45' }}>
          <span className="mock-dot" style={{ background: '#ff5f57' }} />
          <span className="mock-dot" style={{ background: '#febc2e' }} />
          <span className="mock-dot" style={{ background: '#28c840' }} />
          <span
            className="mock-url"
            style={{ background: '#172338', borderColor: '#253552', color: '#9cc2f5' }}
          >
            localhost:8000 / vision-ai-os
          </span>
        </div>
        <div
          style={{
            background: '#09111f',
            color: '#e5eefb',
            padding: 20,
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: 18,
            minHeight: 195,
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.7 }}>
            <div style={{ color: '#60a5fa', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Terminal size={13} /> &gt; &quot;Hey VISION, check system status &amp; open workspace&quot;
            </div>
            <div style={{ color: '#93c5fd', marginTop: 8 }}>
              [platform.py] OS detected → cross-platform dispatcher active
            </div>
            <div style={{ color: '#6ee7b7', marginTop: 4 }}>
              ✓ tool_call: system.metrics() · files.open_workspace()
            </div>
            <div style={{ color: '#cbd5e1', marginTop: 4 }}>
              [TTS] Ready across Voice, Wake-Word, WebSocket UI &amp; CLI.
            </div>
          </div>
          <div
            style={{
              background: '#111d33',
              border: '1px solid #1e3252',
              borderRadius: 10,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#60a5fa', fontSize: 11 }}>
              <Sparkles size={13} /> VISION Runtime
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
              159 Tools
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10.5, color: '#94a3b8' }}>
              <Cpu size={12} /> Windows · Linux · macOS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CaseStudyArtboard: React.FC<CaseStudyArtboardProps> = ({ study }) => {
  return (
    <article className="case-artboard">
      <CornerBadgeSticker
        kind={study.sticker}
        style={{ top: -18, right: 36, transform: 'rotate(8deg)' }}
      />
      <WashiTape
        style={{ top: -12, left: 48, transform: 'rotate(-3deg)', width: 108 }}
        color={
          study.id === 'work-dcc'
            ? 'rgba(130, 200, 194, 0.7)'
            : study.id === 'work-masteria'
            ? 'rgba(190, 175, 255, 0.72)'
            : 'rgba(147, 197, 253, 0.72)'
        }
      />
      {study.id === 'work-dcc' && (
        <RocketSticker style={{ bottom: -20, left: 34, transform: 'rotate(-10deg)' }} />
      )}
      {study.id === 'work-masteria' && (
        <StarburstSticker
          style={{ bottom: -16, right: 44, transform: 'rotate(5deg)' }}
          label="PLAYABLE RPG"
          bg="#efeaff"
          fg="#4c2fd6"
        />
      )}
      {study.id === 'work-jarvis' && (
        <HeadphonesSticker style={{ bottom: -20, left: 40, transform: 'rotate(-8deg)' }} />
      )}
      <SparkleSticker
        style={{ bottom: 26, right: -16, transform: 'rotate(16deg)' }}
        color={study.accentColor}
      />

      <div className="case-kicker-row">
        <span
          className="case-tag"
          style={{ color: study.accentColor, background: `${study.accentColor}14` }}
        >
          {study.number} · {study.tag}
        </span>
        <a
          href={study.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="case-repo-link"
        >
          {study.repoName}
          <ExternalLink size={13} />
        </a>
      </div>

      <h2 className="case-title">{study.title}</h2>

      <StudyMockup study={study} />

      <p className="case-lead">{study.lead}</p>

      <div className="case-metrics-grid">
        {study.metrics.map((m) => (
          <div key={m.label} className="case-metric-card">
            <div className="case-metric-value" style={{ color: study.accentColor }}>
              {m.value}
            </div>
            <div className="case-metric-label">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="case-sections-grid">
        {study.sections.map((sec) => (
          <section key={sec.heading} className="case-section">
            <h3>{sec.heading}</h3>
            <p>{sec.body}</p>
            {sec.bullets && (
              <ul>
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <div className="stack-row">
        {study.techStack.map((tech) => (
          <span key={tech} className="stack-chip">
            {tech}
          </span>
        ))}
      </div>

      <div className="case-takeaway" style={{ borderLeftColor: study.accentColor }}>
        {study.takeaway}
      </div>
    </article>
  );
};
