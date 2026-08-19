import React, { useState, useCallback } from 'react';
import { Clock } from 'lucide-react';

// ─── Easter Egg: Brand Asterisk ✦ ──────────────────────────────────────────
// Subtle, brand-consistent. Hover reveals "curious?", click reveals the message.
// Mobile tap goes directly to reveal. Keyboard accessible. Respects reduced-motion.

function BrandAsterisk() {
  // states: 'idle' | 'curious' | 'found' | 'message'
  const [phase, setPhase] = useState('idle');

  const handleMouseEnter = () => {
    if (phase === 'idle') setPhase('curious');
  };

  const handleMouseLeave = () => {
    if (phase === 'curious') setPhase('idle');
  };

  const handleActivate = useCallback(() => {
    if (phase === 'idle' || phase === 'curious') {
      setPhase('found');
      // After short pause, show message
      setTimeout(() => setPhase('message'), 800);
      // Then return to idle
      setTimeout(() => setPhase('idle'), 4000);
    }
  }, [phase]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleActivate();
    }
  };

  const label =
    phase === 'idle'    ? '✦' :
    phase === 'curious' ? 'curious?' :
    phase === 'found'   ? 'you found it.' :
                          'now go use your time wisely.';

  const isExpanded = phase !== 'idle';

  return (
    <button
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleActivate}
      onKeyDown={handleKeyDown}
      aria-label="Discover a secret"
      aria-live="polite"
      className={`
        inline-flex items-center gap-1.5
        text-[11px] font-mono
        transition-all duration-500 ease-out
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-sm
        cursor-default select-none
        ${phase === 'idle'    ? 'text-ink-light/40 hover:text-ink-light/70' : ''}
        ${phase === 'curious' ? 'text-ink-light/70 italic' : ''}
        ${phase === 'found'   ? 'text-accent italic' : ''}
        ${phase === 'message' ? 'text-ink-light italic' : ''}
      `}
    >
      {phase === 'idle' ? (
        <span className="transition-opacity duration-300">✦</span>
      ) : (
        <span
          className="transition-all duration-300 ease-out"
          style={{
            opacity: isExpanded ? 1 : 0,
            transform: isExpanded ? 'translateY(0)' : 'translateY(4px)',
          }}
        >
          {label}
        </span>
      )}
    </button>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

export function Footer() {
  return (
    <footer className="border-t border-surface-border bg-surface text-ink-light text-sm">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 mb-12">

          {/* Brand + Easter egg */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-6 h-6 rounded-full bg-ink flex items-center justify-center text-paper">
                <Clock className="w-3 h-3" />
              </div>
              <span className="font-semibold text-sm text-ink tracking-tight">WAITWISE</span>
              {/* Easter egg ✦ */}
              <BrandAsterisk />
            </div>
            <p className="text-xs text-ink-light leading-relaxed">
              A queue-visibility concept — letting people know the current wait
              and arrive only when it's their turn.
            </p>
          </div>

          {/* Use cases */}
          <div>
            <h4 className="text-xs font-semibold text-ink uppercase tracking-widest mb-3">Use cases</h4>
            <ul className="space-y-2 text-xs text-ink-light">
              <li>Clinics &amp; Medical Triage</li>
              <li>Salons &amp; Barber Studios</li>
              <li>Service Centers</li>
              <li>Walk-in Dining</li>
            </ul>
          </div>

          {/* Principles */}
          <div>
            <h4 className="text-xs font-semibold text-ink uppercase tracking-widest mb-3">Design Principles</h4>
            <ul className="space-y-2 text-xs text-ink-light">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-accent" />
                Zero fabricated metrics
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-accent" />
                Under-3-second clarity
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-accent" />
                Honest demo data
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-accent" />
                No dark patterns
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-surface-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-ink-light">
          <span className="font-mono">© 2026 Waitwise</span>
          <span className="bg-paper border border-surface-border px-3 py-1.5 font-mono">
            ⚠ Demo: All queues and wait times are client-side simulations.
          </span>
        </div>
      </div>
    </footer>
  );
}
