import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  Headphones,
  Play,
  Pause,
  Search,
  Volume2,
  X,
} from 'lucide-react';

interface PodHelpTerm {
  word: string;
  score: number;
  level: 'elite' | 'heavy' | 'broad';
  pos: string;
  simple: string;
  example: string;
}

const TERMS: PodHelpTerm[] = [
  {
    word: 'epistemology',
    score: 94,
    level: 'elite',
    pos: 'noun',
    simple: 'The study of how we know what is true, and what counts as real proof.',
    example: '"Every AI debate eventually turns into an argument about epistemology."',
  },
  {
    word: 'idiosyncratic',
    score: 91,
    level: 'elite',
    pos: 'adjective',
    simple: 'Unusual or unique to one specific person or system.',
    example: '"Each founder had an idiosyncratic way of structuring teams."',
  },
  {
    word: 'amortization',
    score: 86,
    level: 'heavy',
    pos: 'noun',
    simple: 'Spreading the cost of a loan or big expense evenly over time.',
    example: '"Once you factor in amortization, the yearly profit looks much steadier."',
  },
  {
    word: 'EBITDA',
    score: 84,
    level: 'heavy',
    pos: 'acronym',
    simple: 'A company’s core operating profit before taxes, interest, and wear-and-tear costs.',
    example: '"Investors asked about EBITDA before looking at net revenue."',
  },
  {
    word: 'fiduciary',
    score: 82,
    level: 'heavy',
    pos: 'noun / adj',
    simple: 'Someone legally required to act in your best interest, not theirs.',
    example: '"A true advisor has a fiduciary duty to their clients."',
  },
  {
    word: 'paradigm shift',
    score: 78,
    level: 'heavy',
    pos: 'phrase',
    simple: 'A huge change in the basic way people think about or do something.',
    example: '"Tool-calling agents created a paradigm shift in developer workflows."',
  },
  {
    word: 'dichotomy',
    score: 76,
    level: 'heavy',
    pos: 'noun',
    simple: 'A sharp split between two completely opposite ideas or groups.',
    example: '"The dichotomy between speed and reliability is often exaggerated."',
  },
  {
    word: 'ubiquitous',
    score: 64,
    level: 'broad',
    pos: 'adjective',
    simple: 'Found everywhere; so common you notice it all the time.',
    example: '"Smartphones made instant GPS navigation ubiquitous."',
  },
];

const TRANSCRIPT_LINES = [
  {
    time: '12:04',
    speaker: 'Host',
    text: 'Every AI debate eventually turns into an argument about epistemology when models sound confident.',
    term: 'epistemology',
  },
  {
    time: '12:18',
    speaker: 'Guest',
    text: 'Right — and for startups, investors look at EBITDA and amortization before calling it a paradigm shift.',
    term: 'EBITDA',
  },
  {
    time: '12:31',
    speaker: 'Host',
    text: 'That creates a false dichotomy between moving fast and keeping a fiduciary mindset for users.',
    term: 'dichotomy',
  },
  {
    time: '12:46',
    speaker: 'Guest',
    text: 'Even with ubiquitous APIs, every great team keeps an idiosyncratic engineering culture.',
    term: 'idiosyncratic',
  },
];

type FilterMode = 'heavy' | 'elite' | 'broad';

interface PodHelpDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PodHelpDemoModal: React.FC<PodHelpDemoModalProps> = ({ isOpen, onClose }) => {
  const [filter, setFilter] = useState<FilterMode>('heavy');
  const [playing, setPlaying] = useState(true);
  const [lineIdx, setLineIdx] = useState(0);
  const [selectedWord, setSelectedWord] = useState<string>('epistemology');
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState<string[]>(['epistemology']);

  // Advance simulated live captions when playing
  useEffect(() => {
    if (!isOpen || !playing) return;
    const id = window.setInterval(() => {
      setLineIdx((prev) => {
        const next = (prev + 1) % TRANSCRIPT_LINES.length;
        return next;
      });
    }, 3600);
    return () => window.clearInterval(id);
  }, [isOpen, playing]);

  // Escape key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const minScore = filter === 'elite' ? 88 : filter === 'heavy' ? 75 : 55;

  const visibleTerms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TERMS.filter((t) => {
      const matchesFilter = q ? true : t.score >= minScore;
      const matchesQuery =
        !q ||
        t.word.toLowerCase().includes(q) ||
        t.simple.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [minScore, search]);

  const activeTerm = useMemo(() => {
    return TERMS.find((t) => t.word === selectedWord) ?? visibleTerms[0] ?? TERMS[0];
  }, [selectedWord, visibleTerms]);

  const currentLine = TRANSCRIPT_LINES[lineIdx];

  const handlePronounce = (word: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(word);
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    }
  };

  const handleCopy = async (term: PodHelpTerm) => {
    try {
      await navigator.clipboard.writeText(`${term.word} — ${term.simple}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const toggleSave = (word: string) => {
    setSaved((prev) => (prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word]));
  };

  const highlightTranscript = (text: string) => {
    const words = text.split(/(\s+)/);
    return words.map((part, idx) => {
      const clean = part.replace(/[^a-zA-Z]/g, '').toLowerCase();
      const match = TERMS.find(
        (t) => t.word.toLowerCase() === clean && t.score >= minScore
      );
      if (match) {
        return (
          <button
            key={idx}
            type="button"
            className={`podhelp-inline-term ${activeTerm.word === match.word ? 'is-active' : ''}`}
            onClick={() => setSelectedWord(match.word)}
          >
            {part}
          </button>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="palette-backdrop podhelp-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="podhelp-modal"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="PodHelp Live Demo"
          >
            {/* Header */}
            <div className="podhelp-header">
              <div className="podhelp-brand">
                <span className="podhelp-dot" />
                <div>
                  <div className="podhelp-title">
                    PodHelp <span className="podhelp-badge">LIVE DEMO · v3.1</span>
                  </div>
                  <div className="podhelp-sub">
                    Interactive simulation of the Chrome extension (CC + Complexity Scorer)
                  </div>
                </div>
              </div>
              <div className="podhelp-header-actions">
                <a
                  href="https://github.com/Sriram-ake/podhelp"
                  target="_blank"
                  rel="noreferrer"
                  className="podhelp-repo-btn"
                >
                  GitHub <ExternalLink size={12} />
                </a>
                <button
                  type="button"
                  className="podhelp-close-btn"
                  onClick={onClose}
                  aria-label="Close PodHelp demo"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Body Grid */}
            <div className="podhelp-body">
              {/* Left: Simulated Podcast / YouTube Player */}
              <div className="podhelp-player-pane">
                <div className="podhelp-player-top">
                  <span className="podhelp-live-chip">
                    <Headphones size={12} /> YouTube / Podcast CC Feed
                  </span>
                  <button
                    type="button"
                    className="podhelp-play-btn"
                    onClick={() => setPlaying((p) => !p)}
                  >
                    {playing ? <Pause size={12} /> : <Play size={12} />}
                    {playing ? 'Pause CC' : 'Resume CC'}
                  </button>
                </div>

                <div className="podhelp-caption-box">
                  <div className="podhelp-caption-meta">
                    <span>{currentLine.speaker}</span>
                    <span>{currentLine.time}</span>
                  </div>
                  <p className="podhelp-caption-text">
                    {highlightTranscript(currentLine.text)}
                  </p>
                  <div className="podhelp-caption-hint">
                    Click any highlighted word above or pick from the detected terms below.
                  </div>
                </div>

                <div className="podhelp-controls-row">
                  <span className="podhelp-label">Complexity filter:</span>
                  <div className="podhelp-filter-group">
                    {(
                      [
                        ['heavy', 'Heavy Only (75+)'],
                        ['elite', 'Elite (88+)'],
                        ['broad', 'Broad (55+)'],
                      ] as [FilterMode, string][]
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        className={`podhelp-filter-btn ${filter === key ? 'is-active' : ''}`}
                        onClick={() => setFilter(key)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="podhelp-search-wrap">
                  <Search size={13} color="#8e9bb0" />
                  <input
                    type="text"
                    className="podhelp-search-input"
                    placeholder="Search a heavy word (e.g. EBITDA, ubiquitous)..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="podhelp-term-chips">
                  {visibleTerms.map((t) => (
                    <button
                      key={t.word}
                      type="button"
                      className={`podhelp-term-chip ${activeTerm.word === t.word ? 'is-active' : ''}`}
                      onClick={() => setSelectedWord(t.word)}
                    >
                      <span>{t.word}</span>
                      <span className="podhelp-score">{t.score}</span>
                    </button>
                  ))}
                  {visibleTerms.length === 0 && (
                    <span className="podhelp-empty">No terms match &quot;{search}&quot;</span>
                  )}
                </div>
              </div>

              {/* Right: Obsidian Glass Floating Definition Card */}
              <div className="podhelp-card-pane">
                <div className="podhelp-glass-card">
                  <div className="podhelp-card-top">
                    <span className="podhelp-card-tag">SIMPLE ENGLISH</span>
                    <span className="podhelp-card-score">Score {activeTerm.score}/100</span>
                  </div>
                  <div className="podhelp-card-word">{activeTerm.word}</div>
                  <div className="podhelp-card-pos">{activeTerm.pos}</div>
                  <p className="podhelp-card-def">{activeTerm.simple}</p>
                  <p className="podhelp-card-example">{activeTerm.example}</p>

                  <div className="podhelp-card-actions">
                    <button
                      type="button"
                      className="podhelp-action-btn"
                      onClick={() => handlePronounce(activeTerm.word)}
                    >
                      <Volume2 size={13} /> Listen
                    </button>
                    <button
                      type="button"
                      className="podhelp-action-btn"
                      onClick={() => handleCopy(activeTerm)}
                    >
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                    <button
                      type="button"
                      className={`podhelp-action-btn ${saved.includes(activeTerm.word) ? 'is-saved' : ''}`}
                      onClick={() => toggleSave(activeTerm.word)}
                    >
                      <Bookmark size={13} />
                      {saved.includes(activeTerm.word) ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>

                <div className="podhelp-saved-bar">
                  <span>Saved dictionary ({saved.length}):</span>
                  <span className="podhelp-saved-list">
                    {saved.length ? saved.join(', ') : 'None yet'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
