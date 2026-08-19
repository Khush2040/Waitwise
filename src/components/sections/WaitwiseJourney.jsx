import React from 'react';

export function WaitwiseJourney() {
  const steps = [
    {
      number: '01',
      title: 'CHECK',
      description: 'See the current wait before you leave.',
    },
    {
      number: '02',
      title: 'JOIN',
      description: 'Take your place if there\'s a queue.',
    },
    {
      number: '03',
      title: 'TRACK',
      description: 'Watch your position update in real time.',
    },
    {
      number: '04',
      title: 'ARRIVE',
      description: 'Know exactly when to head over.',
    },
  ];

  return (
    <section id="journey" className="py-24 md:py-32 bg-surface border-t border-surface-border">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        <div className="mb-20">
          <h2 className="text-3xl md:text-5xl font-medium text-ink tracking-tight">
            How Waitwise Works
          </h2>
          <p className="text-ink-light mt-3 max-w-xl text-base leading-relaxed">
            Not every venue has a queue. Waitwise tells you what's happening
            so you can decide before you leave.
          </p>
        </div>

        {/* Desktop: Horizontal progression */}
        <div className="hidden md:block relative">
          {/* Continuous Line */}
          <div className="absolute top-[9px] left-0 right-0 h-[2px] bg-surface-border" />

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="w-5 h-5 rounded-full bg-paper border-2 border-ink flex items-center justify-center mb-6">
                  {idx === 0 && <div className="w-2 h-2 rounded-full bg-accent" />}
                </div>
                <h3 className="text-sm font-mono font-medium text-ink tracking-widest mb-2">
                  {step.number} {step.title}
                </h3>
                <p className="text-base text-ink-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: Vertical timeline */}
        <div className="md:hidden flex flex-col relative">
          <div className="absolute top-0 bottom-0 left-[9px] w-[2px] bg-surface-border" />

          {steps.map((step, idx) => (
            <div key={idx} className="flex gap-6 relative z-10 mb-12 last:mb-0">
              <div className="w-5 h-5 shrink-0 rounded-full bg-paper border-2 border-ink flex items-center justify-center mt-1">
                {idx === 0 && <div className="w-2 h-2 rounded-full bg-accent" />}
              </div>
              <div>
                <h3 className="text-sm font-mono font-medium text-ink tracking-widest mb-1">
                  {step.number} {step.title}
                </h3>
                <p className="text-base text-ink-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
