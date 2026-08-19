import React from 'react';
import { LiveTicketView } from '../widget/LiveTicketView';

// Wait-state label for each venue in the sidebar
const STATE_DISPLAY = {
  none:     { label: 'No wait',      dot: 'bg-status-green' },
  short:    { label: 'Short wait',   dot: 'bg-accent' },
  moderate: { label: 'Moderate wait',dot: 'bg-status-orange' },
  busy:     { label: 'Busy',         dot: 'bg-red-400' },
};

export function InteractiveDemo({ queueSim }) {
  const {
    venues,
    currentVenue,
    selectedVenueId,
    setSelectedVenueId,
    advanceQueue,
    resetQueue,
    isAutoSimulating,
    setIsAutoSimulating,
    userJoined,
    toggleUserJoined,
    lastEventMessage
  } = queueSim;

  // Determine which phase the user is in for contextual label
  const phase = !userJoined
    ? (currentVenue.venueState === 'none' ? 'available' : 'check')
    : 'track';

  const phaseLabel = {
    available: 'No wait — walk in now',
    check:     'Checking availability',
    track:     'Tracking your place',
  }[phase];

  return (
    <section id="live-demo" className="py-24 md:py-32 bg-paper relative">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-medium text-ink tracking-tight mb-4">
            Check availability. Join if there's a wait.
          </h2>
          <p className="text-lg text-ink-light max-w-2xl">
            Select a place to see the current wait — then decide whether to join
            the queue or walk straight in.
          </p>
        </div>

        {/* Interactive Workspace */}
        <div className="bg-surface border border-surface-border shadow-subtle flex flex-col lg:flex-row">

          {/* Left/Top: Venue Tabs */}
          <div className="w-full lg:w-1/3 border-b lg:border-b-0 lg:border-r border-surface-border bg-paper-dark/50 flex flex-col">
            <div className="px-6 py-5 border-b border-surface-border">
              <span className="text-xs font-sans font-semibold text-ink">Where are you going?</span>
              <p className="text-[11px] text-ink-light mt-0.5">
                Each venue shows a different sample state.
              </p>
            </div>

            <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible">
              {venues.map((venue) => {
                const stateDisplay = STATE_DISPLAY[venue.venueState] || STATE_DISPLAY.moderate;
                const isSelected = venue.id === selectedVenueId;
                return (
                  <button
                    key={venue.id}
                    onClick={() => setSelectedVenueId(venue.id)}
                    className={`flex-shrink-0 lg:w-full text-left px-6 py-4 border-b lg:border-b-0 lg:border-r-[3px] transition-colors ${
                      isSelected
                        ? 'bg-surface border-accent'
                        : 'border-transparent hover:bg-surface/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={`text-sm font-medium transition-colors leading-tight ${
                        isSelected ? 'text-ink' : 'text-ink-light'
                      }`}>
                        {venue.category}
                      </h4>
                      {/* State indicator */}
                      <span className="flex items-center gap-1.5 flex-shrink-0">
                        <span className={`w-1.5 h-1.5 rounded-full ${stateDisplay.dot}`} />
                        <span className="text-[10px] font-mono text-ink-light/70 hidden lg:inline">
                          {stateDisplay.label}
                        </span>
                      </span>
                    </div>
                    <p className="text-[11px] text-ink-light/60 mt-1 hidden lg:block leading-snug">
                      {venue.venueState === 'none'
                        ? 'Walk in — no queue right now'
                        : `~${venue.estimatedWaitMinutes} min · ${venue.peopleAhead} ${venue.peopleAhead === 1 ? 'person' : 'people'} waiting`
                      }
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Current phase label + event log */}
            <div className="mt-auto hidden lg:block p-6 border-t border-surface-border">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="text-[10px] font-mono text-ink uppercase tracking-widest">
                  {phaseLabel}
                </span>
              </div>
              <p className="text-[10px] text-ink-light/60 font-mono leading-relaxed">
                {lastEventMessage}
              </p>
            </div>
          </div>

          {/* Right/Bottom: The Product Widget */}
          <div className="w-full lg:w-2/3 bg-surface p-6 md:p-12 lg:p-20 flex items-center justify-center relative">
            <div className="absolute top-6 right-6 flex items-center gap-2 text-[10px] font-mono text-ink-light uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Live Demo
            </div>

            <div className="w-full max-w-md">
              <LiveTicketView
                venue={currentVenue}
                userJoined={userJoined}
                onToggleJoin={toggleUserJoined}
                onAdvance={advanceQueue}
                onReset={resetQueue}
                isAutoSimulating={isAutoSimulating}
                onToggleAuto={() => setIsAutoSimulating(!isAutoSimulating)}
                lastEventMessage={lastEventMessage}
                showControls={true}
                compact={false}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
