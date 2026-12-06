import { useState } from 'react';
import { CheckCircle2, ChevronDown, Network, ShieldCheck, Users, Wrench } from 'lucide-react';
import type { SiteConfigType } from '../config/siteConfig';
import { imagery, industryImage, topicImage } from '../config/imagery';
import { servicesData } from '../data/servicesData';
import { productsData } from '../data/productsData';
import { industriesData } from '../data/industriesData';
import { portfolioData } from '../data/portfolioData';
import { homeServiceGroups, featuredHomeProducts, homeProjectSteps, homeFAQs } from '../data/homepageContent';
import { CardImage, ImageBackdrop } from '../components/ui/EditorialImage';
import { MarketingAction } from '../components/ui/MarketingAction';
import { ProductCardPreview } from '../components/sections/ProductCardPreview';
import { getStatusBadgeStyle } from '../components/sections/ProductDashboardWireframe';

interface HomePageProps {
  onNavigate: (path: string) => void;
  siteConfig: SiteConfigType;
}

const container = 'max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8';
const eyebrow = 'text-sm font-semibold uppercase tracking-[0.14em] text-[#06B6D4]';
const sectionTitle = 'text-3xl sm:text-4xl font-display font-bold leading-tight';
const textLink = 'inline-flex text-base font-semibold text-[#38BDF8] hover:text-white hover:underline underline-offset-4';

export const HomePage = ({ onNavigate, siteConfig }: HomePageProps) => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const featuredProducts = featuredHomeProducts.flatMap((feature) => {
    const product = productsData.find((item) => item.slug === feature.slug);
    return product ? [{ ...feature, product }] : [];
  });
  const featuredIndustries = industriesData.filter((industry) =>
    ['education', 'real-estate', 'retail-wholesale', 'healthcare'].includes(industry.slug)
  );

  return (
    <div className="w-full">
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B]">
        <ImageBackdrop image={imagery.digital} className="image-backdrop--digital" />
        <div className={`${container} py-16 lg:py-24`}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-7">
              <p className={eyebrow}>Built in Uganda. Ready for your next step.</p>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-bold leading-[1.1] tracking-tight">
                Software, Business Systems &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#06B6D4]">IT Solutions</span>{' '}
                for Your Organization.
              </h1>
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
                We build software, simplify everyday business tasks, and install the networks and security systems your team needs to work well.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <MarketingAction to="/contact?tab=quote" onNavigate={onNavigate}>Request a Quote</MarketingAction>
                <MarketingAction to="/services" onNavigate={onNavigate} secondary>Explore Services</MarketingAction>
              </div>
              <p className="text-sm text-[#94A3B8]">Serving businesses and institutions in Uganda, across Africa, and internationally.</p>
            </div>
            <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#071426]/90 p-6 sm:p-8 backdrop-blur-sm">
              <h2 className="text-xl font-display font-semibold">What would you like to improve?</h2>
              <div className="mt-5 divide-y divide-[#334155]/70">
                {[
                  { title: 'Manage your business better', description: 'Sales, stock, school fees, property & more', icon: Users, path: '/products' },
                  { title: 'Connect and protect your workplace', description: 'Networking, Wi-Fi, CCTV & security', icon: Network, path: '/services/it-infrastructure-networking' },
                  { title: 'Build something for your business', description: 'Custom software, apps & websites', icon: Wrench, path: '/services/software-engineering-development' },
                ].map((item) => (
                  <a key={item.title} href={item.path} className="group flex gap-4 py-5 items-center hover:text-[#38BDF8] transition-colors">
                    <item.icon className="h-5 w-5 shrink-0 text-[#06B6D4]" aria-hidden="true" />
                    <span><span className="block text-base font-semibold">{item.title}</span><span className="mt-1 block text-sm leading-relaxed text-[#94A3B8]">{item.description}</span></span>
                  </a>
                ))}
              </div>
              <a href="/contact" className="inline-flex mt-3 text-sm text-[#38BDF8] hover:text-white hover:underline">Not sure where to start? Contact Us</a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#071426] py-16 lg:py-20 border-b border-[#1E293B]">
        <div className={`${container} space-y-9`}>
          <div className="max-w-2xl space-y-3">
            <p className={eyebrow}>How we can help</p>
            <h2 className={sectionTitle}>The right technology for the job.</h2>
            <p className="text-[#94A3B8] leading-relaxed">Start with what your organization needs. Explore our services in four straightforward groups.</p>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {homeServiceGroups.map((group) => (
              <article key={group.title} className="group rounded-2xl bg-[#050B14] border border-[#1E293B] overflow-hidden">
                <CardImage image={group.image} className="card-image--flush" />
                <div className="p-6 space-y-4">
                  <h3 className="font-display text-xl font-semibold">{group.title}</h3>
                  <p className="text-base text-[#94A3B8] leading-relaxed">{group.description}</p>
                  <ul className="space-y-3 pt-4 border-t border-[#1E293B]">
                    {group.services.filter(([slug]) => servicesData.some((service) => service.slug === slug && service.isPublished)).map(([slug, label]) => (
                      <li key={slug}><a href={`/services/${slug}`} className="text-sm text-[#CBD5E1] hover:text-[#38BDF8] hover:underline underline-offset-4">{label}</a></li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <a href="/services" className={textLink}>View All Services</a>
        </div>
      </section>

      <section className="bg-[#F8FAFC] text-[#0F172A] py-16 lg:py-20">
        <div className={`${container} grid lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.14em] text-[#2563EB] font-semibold">Why RAM TECH</p>
            <h2 className={sectionTitle}>One partner for software, infrastructure &amp; support.</h2>
            <p className="text-[#475569] leading-relaxed">Your website, business software, network, and security systems should work together. We help you plan and deliver the right combination, with a clear scope and practical guidance along the way.</p>
            <ul className="space-y-3 text-base text-[#334155]">
              {['Solutions shaped around your day-to-day work', 'An agreed scope, quotation, and delivery plan', 'Testing, handover documentation, and training', 'Support and maintenance options after launch'].map((benefit) => (
                <li key={benefit} className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-[#2563EB] mt-0.5" aria-hidden="true" />{benefit}</li>
              ))}
            </ul>
            <a href="/about" className="inline-flex text-base text-[#2563EB] font-semibold hover:underline">Get to Know RAM TECH</a>
          </div>
          <div className="space-y-4">
            <CardImage image={imagery.team} className="card-image--wide" />
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-5 flex gap-3">
              <ShieldCheck className="w-6 h-6 text-[#2563EB] shrink-0" aria-hidden="true" />
              <div><h3 className="font-semibold">Practical technology. Clear communication.</h3><p className="text-base text-[#475569] mt-1 leading-relaxed">We explain the options so you can make an informed decision about your investment.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="bg-[#050B14] py-16 lg:py-20 border-y border-[#1E293B]">
        <div className={`${container} space-y-9`}>
          <div className="max-w-2xl space-y-3"><p className={eyebrow}>RAM TECH software</p><h2 className={sectionTitle}>Less paperwork. A clearer view of your business.</h2><p className="text-[#94A3B8] leading-relaxed">Explore a few of our business systems, then book a demo to discuss how they could fit your work.</p></div>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {featuredProducts.map(({ product, audience, description }) => (
              <article key={product.slug} className="rounded-2xl border border-[#1E293B] bg-[#071426] p-5 flex flex-col gap-4">
                <ProductCardPreview product={product} />
                <div className="flex flex-wrap justify-between items-center gap-2"><h3 className="text-xl font-display font-semibold">{product.name}</h3><span className={`text-sm px-2 py-1 rounded border ${getStatusBadgeStyle(product.status)}`}>{product.status}</span></div>
                <p className="text-sm text-[#38BDF8] font-semibold">{audience}</p>
                <p className="text-base text-[#94A3B8] leading-relaxed flex-1">{description}</p>
                <a href={`/products/${product.slug}`} className={`${textLink} text-sm`}>Explore {product.name}</a>
                <MarketingAction to={`/contact?tab=demo&product=${encodeURIComponent(product.name)}`} onNavigate={onNavigate}>Book a Demo</MarketingAction>
              </article>
            ))}
          </div>
          <p className="text-sm text-[#94A3B8]">Previews show demonstration data. Availability and setup requirements are listed on each product page.</p>
          <a href="/products" className={textLink}>Explore All {productsData.length} Products</a>
        </div>
      </section>

      <section className="bg-[#071426] py-16 lg:py-20 border-b border-[#1E293B]">
        <div className={`${container} space-y-9`}>
          <div className="space-y-3 max-w-2xl"><p className={eyebrow}>Built around your work</p><h2 className={sectionTitle}>Different organizations. Specific needs.</h2><p className="text-[#94A3B8] leading-relaxed">See how software, connectivity, and security can come together for your sector.</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredIndustries.map((industry) => (
              <a key={industry.slug} href="/industries" className="group rounded-2xl overflow-hidden border border-[#1E293B] bg-[#050B14] hover:border-[#06B6D4] transition-colors">
                <CardImage image={industryImage(industry.slug)} className="card-image--flush" />
                <h3 className="p-5 font-display font-semibold text-lg">{industry.name}</h3>
              </a>
            ))}
          </div>
          <a href="/industries" className={textLink}>View All Industries</a>
          <div className="pt-8 border-t border-[#334155] grid md:grid-cols-2 gap-6 items-center">
            <div className="space-y-3"><h3 className="text-2xl font-display font-semibold">See how a solution could work.</h3><p className="text-base text-[#94A3B8] leading-relaxed">Our portfolio includes internal builds, demonstrations, and reference designs. Each example is labelled so you know what you are looking at.</p><a href="/portfolio" className={textLink}>Explore Project Examples</a></div>
            {portfolioData[0] && (
              <a href={`/portfolio/${portfolioData[0].slug}`} className="group rounded-xl border border-[#334155] bg-[#050B14] p-5 flex flex-col sm:flex-row gap-5 hover:border-[#06B6D4] transition-colors">
                <div className="sm:w-40 shrink-0"><CardImage image={topicImage(portfolioData[0].category)} className="card-image--compact" /></div>
                <div className="space-y-3"><span className="text-xs uppercase text-[#38BDF8] tracking-wider">{portfolioData[0].projectTypeClassification}</span><h4 className="font-display font-semibold text-lg">{portfolioData[0].title}</h4><span className="text-sm text-[#94A3B8]">View Example</span></div>
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] text-[#0F172A] py-16 lg:py-20">
        <div className={`${container} space-y-9`}>
          <div className="space-y-3 max-w-2xl"><p className="text-sm uppercase tracking-[0.14em] text-[#2563EB] font-semibold">Working together</p><h2 className={sectionTitle}>A clear path from idea to implementation.</h2></div>
          <ol className="grid md:grid-cols-3 gap-6">
            {homeProjectSteps.map((step) => <li key={step.title} className="p-6 bg-white border border-[#E2E8F0] rounded-2xl"><CheckCircle2 className="h-6 w-6 text-[#2563EB]" aria-hidden="true" /><h3 className="mt-5 font-display text-xl font-semibold">{step.title}</h3><p className="mt-3 text-base text-[#475569] leading-relaxed">{step.description}</p></li>)}
          </ol>
          <p className="text-base text-[#475569]">Need ongoing help? We can discuss support and maintenance as part of your project.</p>
        </div>
      </section>

      {siteConfig.testimonials.length > 0 && (
        <section className="bg-[#071426] py-16 border-b border-[#1E293B]"><div className={`${container} space-y-8`}><h2 className={sectionTitle}>What our clients say</h2><div className="grid md:grid-cols-2 gap-6">{siteConfig.testimonials.map((testimonial) => <blockquote key={testimonial.id} className="rounded-2xl border border-[#334155] p-6"><p className="text-[#CBD5E1] leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p><footer className="mt-4 text-sm text-[#38BDF8]">{testimonial.author} — {testimonial.role}, {testimonial.organization}</footer></blockquote>)}</div></div></section>
      )}

      <section id="faqs" className="bg-[#050B14] py-16 lg:py-20 border-b border-[#1E293B]">
        <div className={`${container} grid lg:grid-cols-12 gap-10`}>
          <div className="lg:col-span-5 space-y-4"><p className={eyebrow}>A few helpful answers</p><h2 className={sectionTitle}>Before we get started.</h2><p className="text-[#94A3B8] leading-relaxed">Have a question about your project? Tell us what you are planning.</p><MarketingAction to="/contact" onNavigate={onNavigate} secondary>Contact Us</MarketingAction></div>
          <div className="lg:col-span-7 space-y-3">
            {homeFAQs.map((faq, index) => <div key={faq.question} className="rounded-xl border border-[#1E293B] bg-[#071426] overflow-hidden"><h3><button type="button" className="w-full p-5 flex justify-between gap-4 text-left text-base font-display font-semibold cursor-pointer hover:bg-[#0B1B32]" aria-expanded={openFAQ === index} aria-controls={`home-faq-${index}`} onClick={() => setOpenFAQ(openFAQ === index ? null : index)}>{faq.question}<ChevronDown className={`h-4 w-4 text-[#06B6D4] shrink-0 mt-1 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} aria-hidden="true" /></button></h3><div id={`home-faq-${index}`} hidden={openFAQ !== index} className="px-5 pb-5 text-base leading-relaxed text-[#CBD5E1]">{faq.answer}</div></div>)}
          </div>
        </div>
      </section>

      <section className="image-hero bg-[#071426] py-16 lg:py-20">
        <ImageBackdrop image={imagery.workspace} priority={false} />
        <div className={`${container} space-y-5`}><p className={eyebrow}>Let’s talk about your next step</p><h2 className={`${sectionTitle} max-w-2xl`}>What would make your organization work better?</h2><p className="text-[#CBD5E1] max-w-xl leading-relaxed">Tell us what you need, what is getting in the way, and when you would like to get started.</p><div className="flex flex-col sm:flex-row gap-3"><MarketingAction to="/contact?tab=quote" onNavigate={onNavigate}>Request a Quote</MarketingAction><MarketingAction to="/contact" onNavigate={onNavigate} secondary>Contact Us</MarketingAction></div></div>
      </section>
    </div>
  );
};
