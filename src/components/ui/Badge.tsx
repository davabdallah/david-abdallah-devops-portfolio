import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

type BadgeProps = {
  children: ReactNode;
  tone?: 'cyan' | 'emerald' | 'amber' | 'slate';
  className?: string;
};

const toneClassNames = {
  cyan: 'border-cyan-glow/30 bg-cyan-glow/10 text-cyan-glow',
  emerald: 'border-emerald-glow/30 bg-emerald-glow/10 text-emerald-glow',
  amber: 'border-amber-signal/30 bg-amber-signal/10 text-amber-signal',
  slate: 'border-slate-700 bg-white/[0.04] text-slate-300'
};

export function Badge({ children, tone = 'slate', className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center rounded-md border px-3 py-1 text-xs font-semibold', toneClassNames[tone], className)}>
      {children}
    </span>
  );
}
