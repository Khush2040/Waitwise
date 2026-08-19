import React from 'react';
import { ArrowRight } from 'lucide-react';

export function FinalCTA({ onScrollToDemo }) {
  return (
    <section className="py-32 md:py-48 bg-paper border-t border-surface-border">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
        
        <h2 className="text-4xl md:text-7xl font-serif italic text-ink tracking-tight leading-tight max-w-4xl mb-8">
          Your time shouldn't belong to the queue.
        </h2>

        <p className="text-lg md:text-xl text-ink-light font-normal max-w-2xl mx-auto mb-16 leading-relaxed">
          Waitwise gives people visibility into what's ahead, so they can plan around the wait.
        </p>

        <button
          onClick={onScrollToDemo}
          className="group flex items-center gap-4 text-ink hover:text-accent transition-colors pb-2 border-b-2 border-ink hover:border-accent font-medium text-[15px]"
        >
          Explore Waitwise
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
        
      </div>
    </section>
  );
}

