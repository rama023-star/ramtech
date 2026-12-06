import type { ReactNode } from 'react';

interface MarketingActionProps {
  to: string;
  onNavigate: (path: string) => void;
  children: ReactNode;
  secondary?: boolean;
}

export function MarketingAction({ to, onNavigate, children, secondary = false }: MarketingActionProps) {
  return (
    <a href={to} onClick={(event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onNavigate(to);
    }} className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-display font-semibold transition-colors ${secondary
      ? 'border border-[#334155] bg-[#071426]/85 text-white hover:border-[#06B6D4] hover:bg-[#0B1B32]'
      : 'border border-[#3B82F6]/50 bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/15 hover:bg-[#1D4ED8]'}`}>
      {children}
    </a>
  );
}
