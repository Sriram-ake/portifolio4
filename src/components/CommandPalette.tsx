import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  Headphones,
  Linkedin,
  RotateCcw,
  Search,
  Terminal,
} from 'lucide-react';
import {
  ARTBOARDS,
  ArtboardId,
  CASE_STUDIES,
  EXPERIMENTS,
  PROFILE,
} from '../data/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (id: ArtboardId) => void;
  onResetView: () => void;
  onCopyEmail: () => void;
  onOpenPodHelpDemo: () => void;
}

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  keywords: string;
  kind: 'nav' | 'repo' | 'action';
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onResetView,
  onCopyEmail,
  onOpenPodHelpDemo,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = ARTBOARDS.map((b, i) => ({
      id: `nav-${b.id}`,
      group: 'Artboards',
      label: b.shortTitle,
      hint: `0${i + 1} · ${b.label}`,
      keywords: `${b.shortTitle} ${b.label} jump go artboard`,
      kind: 'nav',
      action: () => {
        onNavigate(b.id);
        onClose();
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Resume (PDF)',
        hint: PROFILE.resumeFileName,
        keywords: 'resume cv pdf download hire',
        kind: 'action',
        action: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumeUrl;
          link.download = PROFILE.resumeFileName;
          link.click();
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: PROFILE.linkedinHandle,
        keywords: 'linkedin profile social connect network',
        kind: 'action',
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-podhelp-demo',
        group: 'Quick Actions',
        label: 'Launch PodHelp Live Demo',
        hint: 'Interactive Chrome ext demo',
        keywords: 'podhelp live demo chrome extension podcast captions',
        kind: 'action',
        action: () => {
          onOpenPodHelpDemo();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        keywords: 'email mail contact copy gmail',
        kind: 'action',
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-reset',
        group: 'Quick Actions',
        label: 'Fit Canvas to Screen',
        hint: 'Auto zoom',
        keywords: 'zoom reset fit center view canvas',
        kind: 'action',
        action: () => {
          onResetView();
          onClose();
        },
      },
    ];

    const repoItems: PaletteItem[] = [
      ...CASE_STUDIES.map((cs) => ({
        id: `repo-${cs.id}`,
        group: 'GitHub Repositories',
        label: cs.title,
        hint: cs.repoName,
        keywords: `${cs.title} ${cs.techStack.join(' ')} github repo`,
        kind: 'repo' as const,
        action: () => {
          window.open(cs.githubUrl, '_blank', 'noreferrer');
          onClose();
        },
      })),
      ...EXPERIMENTS.map((ex) => ({
        id: `repo-${ex.id}`,
        group: 'GitHub Repositories',
        label: ex.title,
        hint: ex.category,
        keywords: `${ex.title} ${ex.stack.join(' ')} github experiment`,
        kind: 'repo' as const,
        action: () => {
          window.open(ex.repoUrl, '_blank', 'noreferrer');
          onClose();
        },
      })),
    ];

    return [...navItems, ...actionItems, ...repoItems];
  }, [onNavigate, onResetView, onCopyEmail, onOpenPodHelpDemo, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
        >
          <motion.div
            className="palette-modal"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
          >
            <div className="palette-input-row">
              <Search size={16} color="#6e6c66" />
              <input
                ref={inputRef}
                type="text"
                className="palette-input"
                placeholder="Jump to artboard, project, or action..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <kbd className="palette-kbd">ESC</kbd>
            </div>

            <div className="palette-list">
              {filtered.length === 0 ? (
                <div className="palette-empty">
                  <Terminal size={18} />
                  <span>No matching artboards or repos for &quot;{query}&quot;</span>
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`palette-item ${active ? 'is-selected' : ''}`}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.action}
                    >
                      <span className="palette-item-left">
                        {item.kind === 'nav' && <ArrowRight size={13} />}
                        {item.kind === 'repo' && <ExternalLink size={13} />}
                        {item.id === 'act-resume' && <Download size={13} />}
                        {item.id === 'act-linkedin' && <Linkedin size={13} />}
                        {item.id === 'act-podhelp-demo' && <Headphones size={13} />}
                        {item.id === 'act-email' && <Copy size={13} />}
                        {item.id === 'act-reset' && <RotateCcw size={13} />}
                        <span className="palette-item-label">{item.label}</span>
                      </span>
                      <span className="palette-item-hint">{item.hint}</span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="palette-footer">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span>Ctrl+K toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
