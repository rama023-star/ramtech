import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { productsData } from '../data/productsData';
import { SiteConfigType } from '../config/siteConfig';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop } from '../components/ui/EditorialImage';
import { imagery } from '../config/imagery';
import { productScreenshot } from '../data/providedPreviews';
import { productPresentation, productStatusDescriptions, productDemoLabel } from '../data/productPresentation';
import { ScreenshotPreview } from '../components/ui/ScreenshotPreview';
import {
  ProductDashboardWireframe,
  getStatusBadgeStyle,
  resolveProductLaunchUrl,
} from '../components/sections/ProductDashboardWireframe';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  siteConfig: SiteConfigType;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  slug,
  onNavigate,
  siteConfig,
}) => {
  const product = productsData.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="max-w-[1380px] mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-display font-bold text-white">
          Product Not Found
        </h1>
        <a href={'/products'}
          className="px-5 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm cursor-pointer"
        >
          Return to Products Marketplace
        </a>
      </div>
    );
  }

  const launchUrl = resolveProductLaunchUrl(product, siteConfig);
  const screenshot = productScreenshot(product.slug);
  const presentation = productPresentation[product.slug];
  const otherProducts = productsData
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[
          { name: 'Products', path: '/products' },
          { name: product.name, path: `/products/${product.slug}` },
        ]}
        onNavigate={onNavigate}
      />

      {/* Product Hero */}
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B] py-16 lg:py-20">
        <ImageBackdrop image={imagery.digital} className="image-backdrop--digital" />
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <a href={'/products'}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#94A3B8] hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>ALL 12 RAM TECH SOFTWARE PRODUCTS</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-2.5 py-1 rounded bg-[#071426] border border-[#1E293B] text-xs font-mono-tech text-[#06B6D4]">
                  {product.code}
                </span>
                <span
                  className={`px-3 py-1 rounded border text-xs font-mono-tech uppercase font-semibold ${getStatusBadgeStyle(
                    product.status
                  )}`}
                >
                  Status: {product.status}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-[#071426] border border-[#2563EB]/40 text-[#06B6D4]">
                  <DynamicIcon name={product.iconName} className="w-8 h-8" />
                </div>
                <div>
                  <h1 className="text-3xl sm:text-5xl font-display font-bold text-white">
                    {product.name}
                  </h1>
                  <p className="text-sm sm:text-base text-[#06B6D4] font-medium mt-1">
                    {product.tagline}
                  </p>
                </div>
              </div>

              <p className="text-base text-[#CBD5E1] leading-relaxed">
                {presentation?.description ?? product.description}
              </p>

              <div className="p-4 rounded-xl bg-[#071426] border border-[#1E293B] text-xs font-mono-tech text-[#CBD5E1]">
                <span className="text-[#06B6D4]">Availability: </span>
                {productStatusDescriptions[product.status]}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a href={`/contact?tab=demo&product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-display font-semibold cursor-pointer transition-colors"
                >
                  <span>{productDemoLabel(product.status)}</span>
                  <ArrowRight className="w-4 h-4 text-[#06B6D4]" />
                </a>

                <a href={`/contact?tab=quote&service=${encodeURIComponent(
                        `${product.name} Deployment Inquiry`
                      )}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#071426] hover:bg-[#0B1B32] border border-[#1E293B] hover:border-[#06B6D4] text-white text-sm font-display font-semibold cursor-pointer transition-colors"
                >
                  <span>Product Inquiry / Pricing</span>
                </a>

                {launchUrl && (
                  <a
                    href={launchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-display font-semibold transition-colors"
                  >
                    <span>Launch Application</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Right 5 Cols: Target Audience & Benefits */}
            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-2xl bg-[#071426] border border-[#1E293B] space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-[#06B6D4]">
                  <Users className="w-4 h-4" />
                  <span>DESIGNED FOR TARGET AUDIENCES</span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {product.targetAudience.map((aud) => (
                    <div
                      key={aud}
                      className="p-3 rounded-lg bg-[#050B14] border border-[#1E293B] text-xs font-medium text-white flex items-center gap-2.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
                      <span>{aud}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#071426] border border-[#1E293B] space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>CORE BUSINESS BENEFITS</span>
                </div>
                <ul className="space-y-2.5">
                  {product.businessBenefits.map((ben) => (
                    <li
                      key={ben}
                      className="text-xs text-[#E2E8F0] flex items-start gap-2.5 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="bg-[#071426] border-b border-[#1E293B] py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <span className="text-xs font-mono-tech uppercase text-[#06B6D4]">
              SOFTWARE INTERFACE & DASHBOARD PREVIEW
            </span>
            <h2 className="text-2xl font-display font-bold text-white mt-1">
              {product.name} Preview
            </h2>
          </div>

          {screenshot ? <ScreenshotPreview preview={screenshot} /> : <div className="space-y-4">
          <p className="text-sm text-[#94A3B8]">Interface concept · Demonstration data</p>
          <ProductDashboardWireframe
            product={product}
            siteConfig={siteConfig}
            onNavigate={onNavigate}
            showActions={false}
          />
          </div>}
        </div>
      </section>

      {/* Complete Features Breakdown */}
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] py-16 lg:py-20 bg-arch-grid-light">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono-tech uppercase text-[#2563EB] font-semibold">
              MODULE SPECIFICATION
            </span>
            <h2 className="text-3xl font-display font-bold text-[#0F172A]">
              Features & Capabilities in {product.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {product.features.map((feat, idx) => (
              <div
                key={feat}
                className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-mono-tech text-[#2563EB]">
                  <span>FEATURE 0{idx + 1}</span>
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />
                </div>
                <p className="text-sm font-medium text-[#0F172A] leading-relaxed">
                  {feat}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Products in the Ecosystem */}
      <section className="bg-[#050B14] py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl font-display font-bold text-white">
            Explore Other RAM TECH Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherProducts.map((other) => (
              <a href={`/products/${other.slug}`}
                key={other.id}
                className="p-5 rounded-xl bg-[#071426] border border-[#1E293B] hover:border-[#06B6D4] text-left transition-all cursor-pointer space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-display font-bold text-white">
                    {other.name}
                  </span>
                  <span className="text-[10px] font-mono-tech text-[#06B6D4]">
                    {other.status}
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8] line-clamp-2">{other.tagline}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
