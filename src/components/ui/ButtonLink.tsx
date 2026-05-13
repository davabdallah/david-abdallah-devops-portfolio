import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../utils/cn';

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: ReactNode;
  showExternalIcon?: boolean;
  download?: boolean;
  className?: string;
  ariaLabel?: string;
};

const variantClassNames = {
  primary:
    'border-cyan-glow/40 bg-cyan-glow text-night shadow-glow hover:bg-white hover:border-white',
  secondary:
    'border-slate-700 bg-white/[0.04] text-slate-100 hover:border-emerald-glow/50 hover:bg-emerald-glow/10',
  ghost: 'border-transparent bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.06]'
};

export function ButtonLink({
  href,
  children,
  variant = 'secondary',
  icon,
  showExternalIcon = true,
  download,
  className,
  ariaLabel
}: ButtonLinkProps) {
  const isExternal = href.startsWith('http');

  return (
    <a
      href={href}
      download={download}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      aria-label={ariaLabel}
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition duration-300',
        variantClassNames[variant],
        className
      )}
    >
      {icon}
      <span>{children}</span>
      {isExternal && showExternalIcon && (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </a>
  );
}
