import type { ReactNode } from 'react';
import { hidePlaceholders } from '@/lib/content';

/** A clearly marked gap for the team to fill. Hidden unless SHOW_PLACEHOLDERS=1. */
export function Placeholder({ children, className = '' }: { children: ReactNode; className?: string }) {
  if (hidePlaceholders) return null;
  return <span className={`placeholder ${className}`} data-placeholder>{children}</span>;
}
