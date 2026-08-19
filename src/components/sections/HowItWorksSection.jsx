import React from 'react';

export function HowItWorksSection() {
  return (
    <section className="py-24 md:py-40 bg-paper">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
        <h2 className="text-4xl md:text-6xl font-serif italic text-ink-light tracking-tight max-w-2xl mb-4">
          Waiting isn't the problem.
        </h2>
        <h3 className="text-5xl md:text-8xl font-medium text-ink tracking-tighter">
          Uncertainty is.
        </h3>

        <div className="mt-24 md:mt-32 w-full max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-0 md:gap-4 relative">

            {/* The Old Way */}
            <div className="flex-1 flex flex-col items-center w-full pb-10 md:pb-0">
              <span className="text-xs font-mono tracking-widest text-ink-light uppercase mb-6">
                Without Waitwise
              </span>
              <div className="flex items-center gap-2 text-ink/40 font-mono text-sm tracking-wider flex-wrap justify-center">
                <span>ARRIVE</span> <span className="opacity-50">→</span>
                <span>WAIT</span> <span className="opacity-50">→</span>
                <span className="text-ink">GUESS</span> <span className="opacity-50">→</span>
                <span className="text-ink">CHECK AGAIN</span>
              </div>
            </div>

            {/* Mobile separator — visible only on mobile */}
            <div className="md:hidden w-full border-t border-surface-border mb-10" />

            {/* Desktop divider */}
            <div className="hidden md:block w-px h-16 bg-surface-border mx-4" />

            {/* The New Way */}
            <div className="flex-1 flex flex-col items-center w-full">
              <span className="text-xs font-mono tracking-widest text-accent uppercase mb-6">
                With Waitwise
              </span>
              <div className="flex items-center gap-3 text-ink font-mono text-sm tracking-wider font-medium flex-wrap justify-center">
                <span>CHECK</span> <span className="text-accent">→</span>
                <span>JOIN</span> <span className="text-accent">→</span>
                <span>TRACK</span> <span className="text-accent">→</span>
                <span>ARRIVE</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
