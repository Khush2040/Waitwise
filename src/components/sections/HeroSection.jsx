import React from 'react';
import { ArrowRight } from 'lucide-react';

// CHECK state hero visual — communicates "How long would I wait if I went there now?"
function CheckStateVisual() {
  return (
    <div className="relative w-full max-w-[340px] rotate-[-2deg] hover:rotate-0 transition-transform duration-500 ease-out">
      {/* Structural shadow */}
      <div className="absolute inset-0 bg-ink/5 translate-x-3 translate-y-4 blur-sm pointer-events-none" />

      <div className="relative bg-surface border border-surface-border shadow-structural overflow-hidden">
        {/* Perforated top edge */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-status-orange/40" />

        {/* Header */}
        <div className="flex justify-between items-start border-b border-surface-border px-6 pt-6 pb-4">
          <div>
            <h3 className="font-serif italic text-ink-light text-sm">Waitwise</h3>
            <p className="font-sans font-semibold text-ink text-base tracking-tight mt-0.5">
              Apex Health Clinic
            </p>
            <p className="text-[11px] text-ink-light/60 font-mono mt-0.5">
              Downtown Health Plaza
            </p>
          </div>
          <span className="text-[11px] text-ink-light font-mono bg-paper px-2 py-1 border border-surface-border shrink-0">
            Sample Data
          </span>
        </div>

        {/* Current wait — primary data */}
        <div className="px-6 py-8 flex flex-col items-center bg-paper border-b border-surface-border text-center">
          <span className="text-[10px] font-medium uppercase tracking-widest text-ink-light mb-3">
            Current Wait
          </span>
          <div className="text-7xl font-mono tracking-tighter text-ink font-light leading-none">
            ~18
          </div>
          <span className="text-sm text-ink-light mt-2 font-mono">minutes</span>
        </div>

        {/* People + status */}
        <div className="px-6 py-3.5 border-b border-surface-border flex justify-between items-center">
          <span className="text-sm text-ink-light">4 people waiting</span>
          <span className="text-[10px] font-bold px-2 py-1 uppercase tracking-widest border text-status-orange border-status-orange/30 bg-status-orange/5">
            Moderate
          </span>
        </div>

        {/* Ghost Join CTA */}
        <div className="px-6 py-4">
          <div className="w-full py-2.5 bg-ink text-paper text-sm font-medium flex items-center justify-center gap-2 cursor-default select-none">
            Join queue
            <ArrowRight className="w-4 h-4" />
          </div>
          <p className="text-center text-[10px] text-ink-light/50 mt-2.5 font-mono">
            Interactive demo · Sample data
          </p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ onScrollToDemo }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-paper">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">

          {/* Left: Editorial headline */}
          <div className="w-full lg:w-3/5">
            <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-medium text-ink tracking-tight leading-[1.05] lg:pr-12">
              Know your wait <br />
              <span className="text-ink-light italic font-serif">before you leave.</span>
            </h1>

            <p className="mt-8 text-lg md:text-xl text-ink-light font-normal max-w-lg leading-relaxed">
              Check the wait, join if you need to, and arrive when it's your turn.
            </p>

            <div className="mt-12">
              <button
                onClick={onScrollToDemo}
                className="group flex items-center gap-4 text-ink hover:text-accent transition-colors pb-2 border-b-2 border-ink hover:border-accent font-medium text-[15px]"
              >
                See how it works
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right: CHECK state visual */}
          <div className="w-full lg:w-2/5 flex justify-center lg:justify-end lg:pr-12">
            <CheckStateVisual />
          </div>

        </div>
      </div>
    </section>
  );
}
