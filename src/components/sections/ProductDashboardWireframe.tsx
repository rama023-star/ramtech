import React from 'react';
import { ProductItem, ProductStatus } from '../../data/productsData';
import { DynamicIcon } from '../ui/DynamicIcon';
import {
  TrendingUp,
  ShieldCheck,
  Activity,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { SiteConfigType } from '../../config/siteConfig';

export const getStatusBadgeStyle = (status: ProductStatus) => {
  switch (status) {
    case 'Available':
      return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
    case 'Beta':
      return 'bg-[#06B6D4]/15 text-[#06B6D4] border-[#06B6D4]/40';
    case 'In Development':
      return 'bg-amber-500/15 text-amber-300 border-amber-500/40';
    case 'Coming Soon':
      return 'bg-slate-500/15 text-slate-300 border-slate-500/40';
  }
};

export const resolveProductLaunchUrl = (
  product: ProductItem,
  siteConfig: SiteConfigType
): string => {
  if (product.customLaunchUrl && product.customLaunchUrl.trim().length > 0) {
    return product.customLaunchUrl.trim();
  }
  if (product.subdomainKey) {
    const matched = siteConfig.domain.subdomains.find(
      (s) => s.key === product.subdomainKey
    );
    if (matched && matched.isLive && matched.url.trim().length > 0) {
      return matched.url.trim();
    }
  }
  return '';
};

interface ProductDashboardWireframeProps {
  product: ProductItem;
  siteConfig: SiteConfigType;
  onNavigate: (path: string) => void;
  showActions?: boolean;
}

export const ProductDashboardWireframe: React.FC<ProductDashboardWireframeProps> = ({
  product,
  siteConfig,
  showActions = true,
}) => {
  const launchUrl = resolveProductLaunchUrl(product, siteConfig);
  const preview = product.dashboardPreview;

  return (
    <div className="rounded-2xl bg-[#050B14] border border-[#06B6D4]/25 shadow-2xl shadow-[#06B6D4]/5 overflow-hidden">
      {/* Window Header */}
      <div className="px-4 sm:px-6 py-3.5 bg-[#071426] border-b border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4]" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs font-mono-tech text-white font-semibold tracking-wide">
            {preview.moduleTitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-[#050B14] border border-[#1E293B] text-[10px] font-mono-tech text-[#94A3B8]">
            {preview.systemVersion}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded border text-[10px] font-mono-tech uppercase font-semibold ${getStatusBadgeStyle(
              product.status
            )}`}
          >
            {product.status}
          </span>
        </div>
      </div>

      {/* Main UI Preview Body */}
      <div className="p-5 sm:p-6 space-y-5 bg-arch-grid-dark">
        {/* Top Product Identity Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1E293B]">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#2563EB]/20 border border-[#2563EB]/40 flex items-center justify-center text-[#06B6D4] shrink-0">
              <DynamicIcon name={product.iconName} className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-lg font-display font-bold text-white">
                  {product.name}
                </h4>
                <span className="text-[11px] font-mono-tech text-[#06B6D4]">
                  {product.code}
                </span>
              </div>
              <p className="text-xs text-[#94A3B8]">{product.tagline}</p>
            </div>
          </div>

          <div className="text-[11px] font-mono-tech text-[#CBD5E1] bg-[#071426] px-3 py-1.5 rounded-lg border border-[#1E293B]">
            {product.statusNote}
          </div>
        </div>

        {/* 3 KPI Telemetry Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {preview.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-4 rounded-xl bg-[#071426]/90 border border-[#1E293B] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>{metric.label}</span>
                {metric.trend === 'up' ? (
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                ) : metric.trend === 'secure' ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-[#06B6D4]" />
                ) : (
                  <Activity className="w-3.5 h-3.5 text-[#2563EB]" />
                )}
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-2">
                <span className="text-xl font-display font-bold text-white font-mono-tech">
                  {metric.value}
                </span>
                <span className="text-[11px] font-mono-tech text-[#06B6D4]">
                  {metric.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Simulated Live Ledger / Operational Data Table */}
        <div className="rounded-xl bg-[#071426]/90 border border-[#1E293B] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#050B14] border-b border-[#1E293B] flex items-center justify-between">
            <span className="text-[10px] font-mono-tech uppercase tracking-wider text-[#94A3B8]">
              SYSTEM LEDGER & OPERATIONAL TELEMETRY PREVIEW
            </span>
            <span className="text-[10px] font-mono-tech text-[#06B6D4]">
              INTERFACE WIREFRAME
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#1E293B] text-[10px] font-mono-tech uppercase text-[#64748B] bg-[#050B14]/50">
                  {preview.tableHeaders.map((header) => (
                    <th key={header} className="py-2.5 px-4 font-medium">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E293B]/60 font-mono-tech text-[11px]">
                {preview.tableRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="hover:bg-[#0B1B32]/50 transition-colors text-[#E2E8F0]"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-2.5 px-4 whitespace-nowrap ${
                          cIdx === 0
                            ? 'text-white font-semibold'
                            : cIdx === row.length - 1
                            ? 'text-[#06B6D4]'
                            : 'text-[#CBD5E1]'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Active Background Workers & Action Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            {preview.activeProcesses.map((proc) => (
              <span
                key={proc}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#071426] border border-[#1E293B] text-[11px] font-mono-tech text-[#CBD5E1]"
              >
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                {proc}
              </span>
            ))}
          </div>

          {showActions && (
            <div className="flex flex-wrap items-center gap-2.5">
              <a href={`/contact?tab=demo&product=${encodeURIComponent(product.name)}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <span>Request Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a href={`/products/${product.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#071426] hover:bg-[#0B1B32] border border-[#1E293B] hover:border-[#06B6D4] text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <span>Full Product Spec</span>
              </a>

              {/* Launch Application Button — Strictly only rendered when an actual URL is provided */}
              {launchUrl && (
                <a
                  href={launchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors"
                >
                  <span>Launch Application</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
