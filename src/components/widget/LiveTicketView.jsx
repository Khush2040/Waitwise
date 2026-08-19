import React, { useEffect, useState } from 'react';
import { RefreshCw, ArrowRight, CheckCircle2 } from 'lucide-react';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parseTicketNum(ticketStr) {
  if (!ticketStr) return 1;
  const match = String(ticketStr).match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 1;
}

// Smooth number swap animation
function AnimatedNumber({ value }) {
  return (
    <span key={value} className="inline-block animate-number-change">
      {value}
    </span>
  );
}

// Queue position strip: shows the last few tickets and YOU
function QueueStrip({ currentServing, userTicket, peopleAhead }) {
  const userNum = parseTicketNum(userTicket);
  const prefix = String(userTicket).replace(/\d+$/, '');
  const startNum = Math.max(userNum - peopleAhead, parseTicketNum(currentServing));
  const items = [];
  for (let n = startNum; n <= userNum; n++) {
    items.push({ label: `${prefix}${n}`, isUser: n === userNum });
  }
  const visible = items.slice(-5);

  return (
    <div className="flex items-center justify-center gap-1.5 overflow-hidden py-2" aria-label="Queue position visualization">
      {visible.map((item, idx) => (
        <React.Fragment key={item.label}>
          <div className="flex flex-col items-center gap-1 min-w-0">
            <div className={`text-[10px] font-mono tracking-tight truncate transition-colors duration-500 ${
              item.isUser ? 'text-accent font-bold text-[11px]' : 'text-ink-light/50'
            }`}>{item.label}</div>
            <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
              item.isUser ? 'bg-accent' : 'bg-ink/20'
            }`} />
            {item.isUser && (
              <div className="text-[9px] text-accent font-bold uppercase tracking-widest">YOU</div>
            )}
          </div>
          {idx < visible.length - 1 && (
            <div className="w-3 h-px bg-surface-border flex-shrink-0 mb-2" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// Subtle "updated" timestamp
function UpdatedAt() {
  const [label, setLabel] = useState('Updated just now');
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes().toString().padStart(2, '0');
      const ampm = h >= 12 ? 'PM' : 'AM';
      const hour = h % 12 || 12;
      setLabel(`Updated ${hour}:${m} ${ampm}`);
    }, 60000);
    return () => clearInterval(timer);
  }, []);
  return <span className="text-[10px] text-ink-light font-mono">{label}</span>;
}

// ─── State Labels ─────────────────────────────────────────────────────────────

const STATE_LABELS = {
  none:     { badge: 'No Wait',      color: 'text-status-green border-status-green/30 bg-status-green/10' },
  short:    { badge: 'Short Wait',   color: 'text-accent border-accent/30 bg-accent/5' },
  moderate: { badge: 'Moderate Wait',color: 'text-status-orange border-status-orange/30 bg-status-orange/10' },
  busy:     { badge: 'Busy',         color: 'text-red-500 border-red-400/30 bg-red-400/5' },
};

// ─── Main Component ───────────────────────────────────────────────────────────

export function LiveTicketView({
  venue,
  userJoined,
  onToggleJoin,
  onAdvance,
  onReset,
  isAutoSimulating,
  onToggleAuto,
  lastEventMessage,
  showControls = true,
  compact = false
}) {
  const isNoWait      = venue.venueState === 'none';
  const isLastInLine  = venue.peopleAhead === 1;
  const isUrgent      = venue.peopleAhead > 0 && venue.peopleAhead <= 2;
  const isArriveState = !isNoWait && userJoined && venue.peopleAhead === 0;
  const progressPercent = isNoWait
    ? 100
    : Math.min(100, Math.max(0, 100 - (venue.peopleAhead * 15)));

  const stateInfo = STATE_LABELS[venue.venueState] || STATE_LABELS.moderate;

  return (
    <div className="relative w-full max-w-sm mx-auto" role="region" aria-label="Waitwise Queue Pass">
      {/* Structural shadow */}
      <div className="absolute inset-0 bg-ink/5 translate-x-3 translate-y-4 rounded-sm blur-sm pointer-events-none" />

      {/* Main ticket card */}
      <div className="relative bg-paper border border-surface-border shadow-structural flex flex-col">

        {/* Top accent bar */}
        <div className={`absolute top-0 left-0 right-0 h-[3px] ${isNoWait || isArriveState ? 'bg-status-green/60' : isUrgent ? 'bg-status-orange/60' : 'bg-accent/20'}`} />

        {/* ── HEADER ── */}
        <div className="p-5 border-b border-surface-border flex justify-between items-center bg-surface">
          <div>
            <span className="text-[10px] font-medium uppercase tracking-widest text-ink-light">
              {venue.category}
            </span>
            <p className="text-sm font-medium text-ink mt-0.5 leading-tight">{venue.name}</p>
          </div>
          <span className={`text-[10px] font-bold px-2 py-1 uppercase tracking-widest border ${stateInfo.color}`}>
            {stateInfo.badge}
          </span>
        </div>

        {/* ── BEFORE JOINING ── */}
        {!userJoined && (
          <>
            {isNoWait ? (
              /* No-wait state — clean, intentional empty state */
              <div className="px-6 py-10 flex flex-col items-center text-center bg-paper">
                <div className="w-10 h-10 rounded-full bg-status-green/10 border border-status-green/20 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-5 h-5 text-status-green" />
                </div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-ink-light mb-2">
                  No Queue Right Now
                </p>
                <p className="text-xl font-medium text-ink mb-1">You're good to go.</p>
                <p className="text-[11px] text-ink-light leading-relaxed max-w-[200px]">
                  No queue at the moment. Walk in when you're ready.
                </p>
                <div className="mt-6 w-full border-t border-surface-border pt-4">
                  <p className="text-[10px] text-ink-light/60 font-mono">
                    {venue.operatingHours}
                  </p>
                </div>
              </div>
            ) : (
              /* Queue exists — show wait info and Join button */
              <div className="bg-paper border-t border-surface-border">
                {/* Wait summary */}
                <div className="grid grid-cols-2 divide-x divide-surface-border border-b border-surface-border">
                  <div className="p-5 flex flex-col items-center justify-center text-center">
                    <span className="text-[10px] font-medium uppercase tracking-widest text-ink-light mb-2">
                      Est. Wait
                    </span>
                    <span className={`text-3xl font-mono font-light transition-colors duration-500 ${
                      isUrgent ? 'text-status-orange' : 'text-ink'
                    }`}>
                      ~<AnimatedNumber value={venue.estimatedWaitMinutes} />
                    </span>
                    <span className="text-[10px] text-ink-light mt-1">minutes</span>
                  </div>
                  <div className="p-5 flex flex-col items-center justify-center text-center">
                    <span className="text-[10px] font-medium uppercase tracking-widest text-ink-light mb-2">
                      Ahead of You
                    </span>
                    <span className="text-3xl font-mono font-light text-ink">
                      <AnimatedNumber value={venue.peopleAhead} />
                    </span>
                    <span className="text-[10px] text-ink-light mt-1">
                      {venue.peopleAhead === 1 ? 'person' : 'people'}
                    </span>
                  </div>
                </div>

                {/* Join CTA */}
                <div className="p-5">
                  <button
                    onClick={onToggleJoin}
                    className="w-full py-3 bg-ink text-paper text-sm font-medium hover:bg-ink/80 transition-colors tracking-wide"
                  >
                    Join queue (demo)
                  </button>
                  <p className="text-center text-[10px] text-ink-light/60 mt-2 font-mono">
                    Interactive demo · Sample data
                  </p>
                </div>
              </div>
            )}
          </>
        )}

        {/* ── AFTER JOINING ── */}
        {userJoined && (
          <div className={`transition-colors duration-700 ${
            isArriveState ? 'bg-status-green/5' : isUrgent ? 'bg-status-orange/5' : 'bg-paper'
          }`}>

            {/* Pass header */}
            <div className="px-6 pt-5 pb-2 flex justify-between items-center border-b border-surface-border/50">
              <span className="text-xs font-semibold text-ink uppercase tracking-widest">Your Pass</span>
              <span className={`text-[10px] font-bold px-2 py-1 uppercase tracking-widest border transition-all duration-500 ${
                isArriveState
                  ? 'text-status-green border-status-green/30 bg-status-green/10'
                  : isUrgent
                  ? 'text-status-orange border-status-orange/30 bg-status-orange/10'
                  : 'text-accent border-accent/30 bg-accent/5'
              }`}>
                {isArriveState ? 'ARRIVE' : isUrgent ? 'HEAD OVER' : 'WAITING'}
              </span>
            </div>

            {isArriveState ? (
              /* ARRIVE state — user's turn */
              <div className="px-6 py-8 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-status-green/10 border border-status-green/20 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-5 h-5 text-status-green" />
                </div>
                <p className="text-3xl font-mono font-light text-ink mb-1 tracking-tight">
                  {venue.userTicket}
                </p>
                <p className="text-lg font-medium text-status-green mb-1">You're up.</p>
                <p className="text-[12px] text-ink-light">Head over now — it's your turn.</p>
              </div>
            ) : isNoWait ? (
              /* No queue — walk in */
              <div className="px-6 py-8 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-status-green/10 border border-status-green/20 flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-5 h-5 text-status-green" />
                </div>
                <p className="text-xl font-medium text-ink mb-1">You're good to go.</p>
                <p className="text-[11px] text-ink-light">No queue at the moment.</p>
              </div>
            ) : (
              /* Active queue tracking */
              <div className="px-6 py-6">
                {/* Ticket number */}
                <div className="flex flex-col items-center justify-center py-2 mb-4">
                  <div className="text-6xl font-mono tracking-tighter text-ink font-light leading-none mb-2">
                    <AnimatedNumber value={venue.userTicket} />
                  </div>
                  <div className="text-sm text-ink-light font-medium">
                    {isLastInLine ? (
                      <span className="text-status-orange font-semibold">
                        1 person ahead — head over soon
                      </span>
                    ) : (
                      <span>
                        <strong className="text-ink text-lg">
                          <AnimatedNumber value={venue.peopleAhead} />
                        </strong>{' '}
                        {venue.peopleAhead === 1 ? 'person' : 'people'} ahead of you
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-ink-light/60 mt-1 italic">
                    {isLastInLine
                      ? "Time to head over — you're nearly up."
                      : 'You have time. No need to rush yet.'}
                  </p>
                </div>

                {/* Est wait */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-surface border border-surface-border p-3 text-center">
                    <span className="text-[10px] font-medium uppercase tracking-widest text-ink-light block mb-1">Est. Wait</span>
                    <span className={`text-xl font-mono font-light ${isUrgent ? 'text-status-orange' : 'text-ink'}`}>
                      ~<AnimatedNumber value={venue.estimatedWaitMinutes} />
                      <span className="text-xs font-sans text-ink-light ml-1">min</span>
                    </span>
                  </div>
                  <div className="bg-surface border border-surface-border p-3 text-center">
                    <span className="text-[10px] font-medium uppercase tracking-widest text-ink-light block mb-1">Serving Now</span>
                    <span className="text-xl font-mono font-light text-ink">{venue.currentServing}</span>
                  </div>
                </div>

                {/* Queue strip */}
                <div className="border border-surface-border bg-surface/60 px-3 py-2 mb-4">
                  <QueueStrip
                    currentServing={venue.currentServing}
                    userTicket={venue.userTicket}
                    peopleAhead={venue.peopleAhead}
                  />
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex justify-between text-[11px] uppercase tracking-wider mb-2 font-medium">
                    <span className="text-ink">Progress</span>
                    <span className="text-ink-light font-mono">{progressPercent}%</span>
                  </div>
                  <div className="h-[2px] bg-surface-border w-full">
                    <div
                      className={`h-full transition-all duration-700 ease-out ${
                        isUrgent ? 'bg-status-orange' : 'bg-ink'
                      }`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── CONTROLS (demo only) ── */}
        {showControls && (
          <>
            <div className="border-t border-dashed border-surface-border mx-6" />
            <div className="p-4 bg-surface flex items-center justify-between gap-4">
              <button
                onClick={onAdvance}
                disabled={isNoWait && !userJoined}
                aria-label="Move the queue forward"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-accent text-paper text-sm font-medium hover:bg-accent/80 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Move queue
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex gap-2">
                <button
                  onClick={onToggleAuto}
                  className={`w-10 h-10 flex items-center justify-center border transition-colors ${
                    isAutoSimulating
                      ? 'border-accent text-accent bg-accent/5'
                      : 'border-surface-border text-ink-light hover:text-ink'
                  }`}
                  title={isAutoSimulating ? 'Auto mode on' : 'Manual mode'}
                  aria-label={isAutoSimulating ? 'Switch to manual mode' : 'Switch to auto mode'}
                >
                  <span className="text-[10px] font-bold font-mono">
                    {isAutoSimulating ? 'A' : 'M'}
                  </span>
                </button>
                <button
                  onClick={onReset}
                  className="w-10 h-10 flex items-center justify-center border border-surface-border text-ink-light hover:text-ink transition-colors"
                  title="Reset queue"
                  aria-label="Reset queue to start"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* Bottom identifier */}
        <div className="px-6 py-2 border-t border-surface-border/40 flex justify-between items-center">
          <span className="text-[9px] font-mono text-ink-light/40 uppercase tracking-widest">
            Interactive demo · Sample data
          </span>
          <UpdatedAt />
        </div>

      </div>
    </div>
  );
}
