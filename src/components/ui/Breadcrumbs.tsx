import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { BreadcrumbEntry } from '../../utils/seoManager';

interface BreadcrumbsProps {
  items: BreadcrumbEntry[];
  onNavigate: (path: string) => void;
  theme?: 'dark' | 'light';
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  theme = 'dark',
}) => {
  const isDark = theme === 'dark';

  return (
    <nav
      aria-label="Breadcrumb"
      className={`py-3 px-4 sm:px-6 lg:px-8 border-b text-xs font-mono-tech ${
        isDark
          ? 'bg-[#050B14]/90 border-[#1E293B] text-[#94A3B8]'
          : 'bg-[#F1F5F9] border-[#E2E8F0] text-[#475569]'
      }`}
    >
      <div className="max-w-[1380px] mx-auto flex items-center flex-wrap gap-1.5">
        <a href={'/'}
          className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
            isDark ? 'hover:text-white' : 'hover:text-[#0F172A]'
          }`}
        >
          <Home className="w-3.5 h-3.5 text-[#06B6D4]" />
          <span>HOME</span>
        </a>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={item.path + idx}>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              {isLast ? (
                <span
                  aria-current="page"
                  className={`font-medium truncate max-w-[260px] sm:max-w-md ${
                    isDark ? 'text-[#06B6D4]' : 'text-[#2563EB]'
                  }`}
                >
                  {item.name.toUpperCase()}
                </span>
              ) : (
                <a href={item.path}
                  className={`transition-colors cursor-pointer ${
                    isDark ? 'hover:text-white' : 'hover:text-[#0F172A]'
                  }`}
                >
                  {item.name.toUpperCase()}
                </a>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
