import React from 'react';

export function Card({
  children,
  className = '',
  hoverEffect = false,
  highlight = false,
  ...props
}) {
  const base = 'rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm';
  const hover = hoverEffect ? 'hover:border-slate-700 hover:bg-slate-900 transition-all duration-200' : '';
  const high = highlight ? 'border-indigo-500/40 shadow-glow-brand ring-1 ring-indigo-500/20' : '';

  return (
    <div className={`${base} ${hover} ${high} ${className}`} {...props}>
      {children}
    </div>
  );
}
