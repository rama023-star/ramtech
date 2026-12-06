import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { productsData, type ProductStatus } from '../data/productsData';
import type { SiteConfigType } from '../config/siteConfig';
import { imagery } from '../config/imagery';
import { productScreenshot } from '../data/providedPreviews';
import { productPresentation, productStatusDescriptions, productDemoLabel } from '../data/productPresentation';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop } from '../components/ui/EditorialImage';
import { ScreenshotPreview } from '../components/ui/ScreenshotPreview';
import { MarketingAction } from '../components/ui/MarketingAction';
import { ProductCardPreview } from '../components/sections/ProductCardPreview';
import { ProductDashboardWireframe, getStatusBadgeStyle, resolveProductLaunchUrl } from '../components/sections/ProductDashboardWireframe';

interface ProductsOverviewPageProps {
  onNavigate: (path: string) => void;
  siteConfig: SiteConfigType;
}

const container = 'max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8';
const statuses: ProductStatus[] = ['Available', 'Beta', 'In Development', 'Coming Soon'];

export const ProductsOverviewPage = ({ onNavigate, siteConfig }: ProductsOverviewPageProps) => {
  const [selectedStatus, setSelectedStatus] = useState<'All Products' | ProductStatus>('All Products');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewSlug, setPreviewSlug] = useState('ram-inventory');
  const previewProduct = productsData.find((product) => product.slug === previewSlug) ?? productsData[0];
  const screenshot = productScreenshot(previewProduct.slug);
  const query = searchQuery.trim().toLowerCase();
  const filteredProducts = productsData.filter((product) => {
    const presentation = productPresentation[product.slug];
    return (selectedStatus === 'All Products' || product.status === selectedStatus) && (!query || [
      product.name, product.description, product.tagline, ...product.targetAudience,
      presentation?.audience ?? '', presentation?.description ?? '',
    ].some((value) => value.toLowerCase().includes(query)));
  });
  const resetFilters = () => { setSelectedStatus('All Products'); setSearchQuery(''); };

  return (
    <div>
      <Breadcrumbs items={[{ name: 'Products', path: '/products' }]} onNavigate={onNavigate} />
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B]">
        <ImageBackdrop image={imagery.digital} className="image-backdrop--digital" />
        <div className={`${container} py-16 lg:py-20 space-y-6`}>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">RAM TECH software</p>
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-bold leading-[1.1] max-w-3xl">Business software for the way you work.</h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">From sales and stock to schools, property, and fuel stations, explore systems built around everyday tasks. See who each product serves and discuss the right fit for your organization.</p>
          <div className="flex flex-col sm:flex-row gap-3"><MarketingAction to="/contact?tab=demo" onNavigate={onNavigate}>Book a Demo</MarketingAction><MarketingAction to="/contact?tab=consultation" onNavigate={onNavigate} secondary>Help Me Choose</MarketingAction></div>
        </div>
      </section>

      <section className="bg-[#071426] border-b border-[#1E293B] py-14 lg:py-16" aria-labelledby="product-preview-heading">
        <div className={`${container} space-y-7`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">Take a closer look</p><h2 id="product-preview-heading" className="text-3xl font-display font-bold">Explore a product preview.</h2><p className="text-base text-[#94A3B8] leading-relaxed">Choose a product to see its interface preview, including the Thunders HC website for RAM Sports. Figures shown are illustrative preview data.</p></div>
            <div className="w-full md:max-w-xs"><label htmlFor="product-preview-select" className="block text-sm font-semibold text-[#CBD5E1] mb-2">Choose a product to preview</label><div className="relative"><select id="product-preview-select" value={previewProduct.slug} onChange={(event) => setPreviewSlug(event.target.value)} className="w-full appearance-none rounded-xl bg-[#050B14] border border-[#334155] px-4 py-3 pr-11 text-base text-white">{productsData.map((product) => <option key={product.slug} value={product.slug}>{product.name}</option>)}</select><ChevronDown className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-[#06B6D4] pointer-events-none" aria-hidden="true" /></div></div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4"><h3 className="text-xl font-display font-semibold">{previewProduct.name}{screenshot?.id === 'petro-fuel' ? ' · Petro dashboard' : screenshot?.id === 'thunders-hc' ? ' · Thunders HC website' : ''}</h3><span className={`px-3 py-1.5 text-sm rounded-lg border ${getStatusBadgeStyle(previewProduct.status)}`}>{previewProduct.status}</span></div>
          {screenshot ? <ScreenshotPreview preview={screenshot} priority /> : (
            <div className="space-y-4"><p className="text-sm text-[#94A3B8]">Interface concept · Demonstration data</p><ProductDashboardWireframe product={previewProduct} siteConfig={siteConfig} onNavigate={onNavigate} showActions={false} /></div>
          )}
          <div className="flex flex-wrap gap-3"><MarketingAction to={`/products/${previewProduct.slug}`} onNavigate={onNavigate} secondary>Explore {previewProduct.name}</MarketingAction><MarketingAction to={`/contact?tab=demo&product=${encodeURIComponent(previewProduct.name)}`} onNavigate={onNavigate}>{productDemoLabel(previewProduct.status)}</MarketingAction></div>
        </div>
      </section>

      <section className="bg-[#050B14] py-16 lg:py-20" aria-labelledby="product-catalog-heading">
        <div className={`${container} space-y-8`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6"><div className="space-y-3 max-w-2xl"><h2 id="product-catalog-heading" className="text-3xl sm:text-4xl font-display font-bold">Find a system for your work.</h2><p className="text-base text-[#94A3B8] leading-relaxed">Browse by availability or search for the task you want to manage.</p></div><div className="w-full md:max-w-sm"><label htmlFor="product-search" className="block text-sm text-[#CBD5E1] font-semibold mb-2">Search products</label><div className="relative"><Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none" aria-hidden="true" /><input id="product-search" type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Try stock, school, sales, or property" className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#334155] bg-[#071426] text-base text-white placeholder-[#94A3B8]" /></div></div></div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter products by availability">{(['All Products', ...statuses] as const).map((status) => <button type="button" key={status} aria-pressed={selectedStatus === status} aria-controls="product-results" onClick={() => setSelectedStatus(status)} className={`px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-colors ${selectedStatus === status ? 'bg-[#2563EB] border-[#3B82F6] text-white' : 'bg-[#071426] border-[#334155] text-[#CBD5E1] hover:border-[#06B6D4]'}`}>{status}<span className="ml-2 opacity-75">({status === 'All Products' ? productsData.length : productsData.filter((product) => product.status === status).length})</span></button>)}</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">{statuses.map((status) => <div key={status} className="border-l-2 border-[#334155] pl-3 space-y-1"><p className="font-semibold text-[#E2E8F0]">{status}</p><p className="text-[#94A3B8] leading-relaxed">{productStatusDescriptions[status]}</p></div>)}</div>
          <div className="flex flex-wrap justify-between items-center gap-3"><p role="status" aria-live="polite" className="text-sm text-[#94A3B8]">{filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}{query ? ` matching “${searchQuery.trim()}”` : ''}.</p>{(query || selectedStatus !== 'All Products') && <button type="button" onClick={resetFilters} className="py-2 text-sm text-[#38BDF8] underline underline-offset-4 hover:text-white cursor-pointer">Clear Filters</button>}</div>
          <div id="product-results" className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const presentation = productPresentation[product.slug];
              const launchUrl = resolveProductLaunchUrl(product, siteConfig);
              return (
                <article key={product.slug} className="rounded-2xl border border-[#1E293B] bg-[#071426] p-6 flex flex-col gap-5" aria-labelledby={`product-${product.slug}`}>
                  <ProductCardPreview product={product} />
                  <div className="flex flex-wrap items-center justify-between gap-3"><h3 id={`product-${product.slug}`} className="text-2xl font-display font-bold"><a href={`/products/${product.slug}`} className="hover:text-[#38BDF8]">{product.name}</a></h3><span className={`text-sm rounded-lg border px-2.5 py-1 ${getStatusBadgeStyle(product.status)}`}>{product.status}</span></div>
                  <p className="text-sm font-semibold text-[#38BDF8]">For {presentation?.audience.toLowerCase() ?? product.targetAudience[0]}</p>
                  <p className="text-base text-[#CBD5E1] leading-relaxed">{presentation?.description ?? product.description}</p>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{productStatusDescriptions[product.status]}</p>
                  <div className="mt-auto border-t border-[#334155] pt-5 flex flex-wrap gap-3 items-center justify-between"><a href={`/products/${product.slug}`} aria-label={`Explore ${product.name}`} className="text-sm font-semibold text-[#38BDF8] hover:text-white hover:underline underline-offset-4 py-2">Explore Product</a><MarketingAction to={`/contact?tab=demo&product=${encodeURIComponent(product.name)}`} onNavigate={onNavigate}>{productDemoLabel(product.status)}</MarketingAction></div>
                  {launchUrl && <a href={launchUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-emerald-300 hover:underline">Launch Application</a>}
                </article>
              );
            })}
          </div>
          {filteredProducts.length === 0 && <div className="rounded-2xl border border-[#334155] bg-[#071426] p-8 text-center space-y-5"><h3 className="text-2xl font-display font-bold">No products match this search.</h3><p className="text-base text-[#94A3B8]">Try another term or clear the filters to browse all products.</p><button type="button" onClick={resetFilters} className="px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-semibold cursor-pointer">Show All Products</button></div>}
        </div>
      </section>

      <section className="bg-[#F8FAFC] text-[#0F172A] py-16 lg:py-20"><div className={`${container} grid lg:grid-cols-12 gap-8 items-center`}><div className="lg:col-span-8 space-y-4"><h2 className="text-3xl font-display font-bold">Not sure which product fits?</h2><p className="text-base text-[#475569] max-w-2xl leading-relaxed">Tell us about your team, current process, and the work you want to improve. We can discuss a suitable product, configuration, or custom solution.</p></div><div className="lg:col-span-4 flex lg:justify-end"><MarketingAction to="/contact?tab=consultation" onNavigate={onNavigate}>Discuss Your Requirements</MarketingAction></div></div></section>
    </div>
  );
};
