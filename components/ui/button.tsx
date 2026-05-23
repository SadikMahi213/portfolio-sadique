import { cn } from '../../lib/utils';
import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export function Button({ className, variant = 'primary', children, ...props }: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold transition-all duration-300 border border-transparent shadow-lg shadow-sky-500/20',
        variant === 'primary' && 'bg-sky-500 text-slate-950 hover:bg-sky-400',
        variant === 'secondary' && 'bg-white/10 text-slate-100 hover:bg-white/15',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
