import type { ProductItem } from '../../data/productsData';
import { productScreenshot } from '../../data/providedPreviews';
import { ScreenshotPreview } from '../ui/ScreenshotPreview';

/** A compact rendering of the same demonstration data as the full product preview. */
export function ProductCardPreview({ product }: { product: ProductItem }) {
  const screenshot = productScreenshot(product.slug);
  if (screenshot) return <ScreenshotPreview preview={screenshot} compact />;
  const preview = product.dashboardPreview;
  return (
    <div className="product-card-preview" aria-label={`${product.name} interface concept`}>
      <div className="flex items-center justify-between gap-2 border-b border-[#1E293B] pb-2">
        <div className="flex gap-1" aria-hidden="true">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#64748B]" />
        </div>
        <span className="text-[9px] font-mono-tech text-[#94A3B8] uppercase">Interface concept</span>
      </div>
      <div className="grid grid-cols-2 gap-2 py-3">
        {preview.metrics.slice(0, 2).map((metric) => (
          <div key={metric.label} className="rounded-lg border border-[#1E293B] bg-[#071426]/90 p-2">
            <div className="text-[9px] text-[#94A3B8] truncate">{metric.label}</div>
            <div className="text-sm font-display font-bold text-[#E2E8F0] truncate">{metric.value}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 text-[8px] font-mono-tech text-[#06B6D4]">
        {preview.tableHeaders.slice(0, 3).map((header) => <span className="truncate" key={header}>{header}</span>)}
      </div>
      {preview.tableRows.slice(0, 2).map((row, index) => (
        <div key={index} className="grid grid-cols-3 gap-2 text-[9px] text-[#94A3B8] pt-2">
          {row.slice(0, 3).map((cell, cellIndex) => <span className="truncate" key={cellIndex}>{cell}</span>)}
        </div>
      ))}
    </div>
  );
}
