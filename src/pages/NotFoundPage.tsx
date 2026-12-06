import React from 'react';
import { ArrowRight, Home, Compass, Terminal } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = () => {
  return (
    <section className="bg-[#050B14] py-24 lg:py-32 bg-arch-grid-dark border-b border-[#1E293B]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#071426] border border-[#1E293B] text-xs font-mono-tech text-[#06B6D4]">
          <Terminal className="w-3.5 h-3.5" />
          <span>HTTP 404 // ROUTE NOT FOUND IN SYSTEM TOPOLOGY</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-display font-bold text-white">
          404 — Page Not Found
        </h1>

        <p className="text-base text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
          The page or technical resource you requested could not be located. Use the quick navigation links below to return to RAM TECH’s core enterprise sections.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <a href={'/'}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-display font-semibold cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </a>

          <a href={'/services'}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#071426] hover:bg-[#0B1B32] border border-[#1E293B] text-white text-sm font-display font-semibold cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#06B6D4]" />
            <span>Explore Services</span>
          </a>

          <a href={'/products'}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#071426] hover:bg-[#0B1B32] border border-[#1E293B] text-white text-sm font-display font-semibold cursor-pointer"
          >
            <span>SaaS Products</span>
            <ArrowRight className="w-4 h-4 text-[#06B6D4]" />
          </a>
        </div>
      </div>
    </section>
  );
};
