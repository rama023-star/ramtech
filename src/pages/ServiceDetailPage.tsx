import { CheckCircle2, ChevronDown } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { servicePageContent } from '../data/servicePageContent';
import { serviceDescriptions } from '../data/serviceDescriptions';
import { homeServiceGroups } from '../data/homepageContent';
import { serviceImage } from '../config/imagery';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { CardImage, ImageBackdrop } from '../components/ui/EditorialImage';
import { MarketingAction } from '../components/ui/MarketingAction';
import { NetworkingServicePage } from './NetworkingServicePage';

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

const container = 'max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8';
const sectionTitle = 'text-3xl sm:text-4xl font-display font-bold leading-tight';
const eyebrow = 'text-sm font-semibold uppercase tracking-[0.14em] text-[#06B6D4]';

export const ServiceDetailPage = ({ slug, onNavigate }: ServiceDetailPageProps) => {
  const service = servicesData.find((item) => item.isPublished && item.slug === slug);

  if (!service) {
    return (
      <div className={`${container} py-24 space-y-6 text-center`}>
        <h1 className="text-3xl font-display font-bold">Service not found.</h1>
        <p className="text-base text-[#94A3B8]">Browse our services to find another way we can help.</p>
        <MarketingAction to="/services" onNavigate={onNavigate}>View All Services</MarketingAction>
      </div>
    );
  }

  if (service.slug === 'it-infrastructure-networking') {
    return <NetworkingServicePage service={service} onNavigate={onNavigate} />;
  }

  const presentation = servicePageContent[service.slug];
  const label = homeServiceGroups.flatMap((group) => [...group.services])
    .find(([serviceSlug]) => serviceSlug === service.slug)?.[1] ?? service.title;
  const headline = presentation?.headline ?? service.title;
  const needs = presentation?.needs ?? service.businessChallenges;
  const benefits = presentation?.benefits ?? service.customerBenefits;
  const deliverables = presentation?.deliverables ?? service.capabilities.map((capability) => ({
    title: capability.name, description: capability.description,
  }));
  const process = presentation?.process ?? service.implementationApproach.map((step) => ({
    title: step.phase, description: step.detail,
  }));
  const preparation = presentation?.preparation ?? [
    'The problem you want to solve', 'Your current setup', 'Your requirements and budget range', 'Your preferred timeline',
  ];
  const quotePath = `/contact?tab=quote&service=${encodeURIComponent(service.title)}`;
  const consultationPath = `/contact?tab=consultation&service=${encodeURIComponent(service.title)}`;
  const related = servicesData.filter((item) => item.isPublished && service.relatedServiceSlugs.includes(item.slug));

  return (
    <div>
      <Breadcrumbs items={[{ name: 'Services', path: '/services' }, { name: label, path: `/services/${service.slug}` }]} onNavigate={onNavigate} />

      <section className="image-hero bg-[#050B14] border-b border-[#1E293B]">
        <ImageBackdrop image={serviceImage(service.slug)} />
        <div className={`${container} py-16 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center`}>
          <div className="lg:col-span-7 space-y-6">
            <p className={eyebrow}>{label}</p>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-bold leading-[1.1]">{headline}</h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#CBD5E1]">{serviceDescriptions[service.slug] ?? service.summary}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <MarketingAction to={quotePath} onNavigate={onNavigate}>Request a Quote</MarketingAction>
              <MarketingAction to={consultationPath} onNavigate={onNavigate} secondary>Discuss Your Project</MarketingAction>
            </div>
            {presentation?.note && <p className="text-sm text-[#CBD5E1] leading-relaxed">{presentation.note}</p>}
          </div>
          <aside className="lg:col-span-5 bg-[#071426]/95 border border-white/15 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-display font-semibold">A useful starting point</h2>
            <p className="mt-3 text-base text-[#94A3B8] leading-relaxed">You do not need a finished specification. Tell us about:</p>
            <ul className="space-y-4 my-6 text-base text-[#CBD5E1]">
              {preparation.map((item) => <li key={item} className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-[#06B6D4] shrink-0 mt-0.5" aria-hidden="true" />{item}</li>)}
            </ul>
            <p className="text-sm text-[#94A3B8] border-t border-[#334155] pt-5">We will discuss the options and agree on a suitable scope before work begins.</p>
          </aside>
        </div>
      </section>

      <section className="bg-[#F8FAFC] text-[#0F172A] py-16 lg:py-20">
        <div className={`${container} grid md:grid-cols-2 gap-8 lg:gap-16`}>
          <div className="space-y-6">
            <h2 className={sectionTitle}>Does this sound familiar?</h2>
            <ul className="space-y-4 text-base text-[#475569]">{needs.map((need) => <li key={need} className="border-l-2 border-[#CBD5E1] pl-4 leading-relaxed">{need}</li>)}</ul>
          </div>
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-6">
            <h2 className="text-2xl font-display font-bold">What a better setup can offer</h2>
            <ul className="space-y-4 text-base text-[#334155]">{benefits.map((benefit) => <li key={benefit} className="flex gap-3 leading-relaxed"><CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />{benefit}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="bg-[#071426] py-16 lg:py-20 border-y border-[#1E293B]">
        <div className={`${container} space-y-9`}>
          <div className="max-w-2xl space-y-3"><p className={eyebrow}>What we deliver</p><h2 className={sectionTitle}>Help focused on what you need.</h2><p className="text-base text-[#94A3B8] leading-relaxed">Start with a specific requirement or discuss a wider project. We agree on deliverables, costs, and responsibilities as part of your scope.</p></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverables.map((item) => <article key={item.title} className="bg-[#050B14] rounded-2xl border border-[#1E293B] p-6 space-y-4"><h3 className="font-display text-xl font-semibold">{item.title}</h3><p className="text-base text-[#94A3B8] leading-relaxed">{item.description}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#050B14] py-16 lg:py-20 border-b border-[#1E293B]">
        <div className={`${container} space-y-9`}>
          <div className="space-y-3 max-w-2xl"><p className={eyebrow}>How we work</p><h2 className={sectionTitle}>A clear process from discussion to delivery.</h2></div>
          <ol className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">{process.map((step) => <li key={step.title} className="border-t-2 border-[#2563EB] pt-5"><h3 className="text-xl font-display font-semibold">{step.title}</h3><p className="mt-3 text-base text-[#94A3B8] leading-relaxed">{step.description}</p></li>)}</ol>
        </div>
      </section>

      <section className="bg-[#071426] py-16 lg:py-20 border-b border-[#1E293B]">
        <div className={`${container} grid lg:grid-cols-12 gap-10`}>
          <div className="lg:col-span-5 space-y-4"><p className={eyebrow}>A closer look</p><h2 className={sectionTitle}>Need the full details?</h2><p className="text-base text-[#94A3B8] leading-relaxed">Review the complete capabilities, technologies, and delivery approach. The final combination depends on your agreed requirements.</p></div>
          <div className="lg:col-span-7 space-y-4">
            <details className="marketing-details rounded-xl border border-[#334155] bg-[#050B14]">
              <summary className="p-5 text-base font-semibold cursor-pointer flex items-center justify-between gap-4">Full Service Capabilities<ChevronDown className="w-5 h-5 text-[#06B6D4] shrink-0" aria-hidden="true" /></summary>
              <div className="p-5 pt-0 grid sm:grid-cols-2 gap-5">{service.capabilities.map((capability) => <div key={capability.name} className="pt-4 border-t border-[#1E293B]"><h3 className="text-base font-semibold">{capability.name}</h3><p className="mt-2 text-base text-[#94A3B8] leading-relaxed">{capability.description}</p></div>)}</div>
            </details>
            <details className="marketing-details rounded-xl border border-[#334155] bg-[#050B14]">
              <summary className="p-5 text-base font-semibold cursor-pointer flex items-center justify-between gap-4">Technologies &amp; Tools<ChevronDown className="w-5 h-5 text-[#06B6D4] shrink-0" aria-hidden="true" /></summary>
              <ul className="px-5 pb-5 space-y-3 text-base text-[#CBD5E1]">{service.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
            </details>
            <details className="marketing-details rounded-xl border border-[#334155] bg-[#050B14]">
              <summary className="p-5 text-base font-semibold cursor-pointer flex items-center justify-between gap-4">Detailed Delivery Approach<ChevronDown className="w-5 h-5 text-[#06B6D4] shrink-0" aria-hidden="true" /></summary>
              <ol className="px-5 pb-5 space-y-5">{service.implementationApproach.map((step) => <li key={step.phase}><h3 className="text-base font-semibold">{step.phase}</h3><p className="mt-2 text-base text-[#94A3B8] leading-relaxed">{step.detail}</p></li>)}</ol>
            </details>
          </div>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="bg-[#050B14] py-16 lg:py-20 border-b border-[#1E293B]">
          <div className={`${container} grid lg:grid-cols-12 gap-10`}>
            <div className="lg:col-span-5 space-y-4"><p className={eyebrow}>Helpful answers</p><h2 className={sectionTitle}>Questions before you get started?</h2><a href="/contact" className="inline-flex text-base font-semibold text-[#38BDF8] hover:text-white hover:underline">Contact Us</a></div>
            <div className="lg:col-span-7 space-y-3">{service.faqs.map((faq) => <details key={faq.question} className="marketing-details rounded-xl border border-[#1E293B] bg-[#071426]"><summary className="p-5 text-base font-semibold cursor-pointer flex items-center justify-between gap-4">{faq.question}<ChevronDown className="w-5 h-5 text-[#06B6D4] shrink-0" aria-hidden="true" /></summary><p className="px-5 pb-5 text-base text-[#CBD5E1] leading-relaxed">{faq.answer}</p></details>)}</div>
          </div>
        </section>
      )}

      <section className="bg-[#071426] py-16 lg:py-20">
        <div className={`${container} space-y-10`}>
          <div className="rounded-2xl p-6 sm:p-10 border border-[#2563EB]/40 bg-[#050B14] flex flex-col lg:flex-row gap-8 justify-between lg:items-center">
            <div className="max-w-2xl space-y-3"><h2 className={sectionTitle}>Let’s discuss what you need.</h2><p className="text-base text-[#94A3B8] leading-relaxed">Share your goals, current challenges, and preferred timeline. We will help define the next steps for a suitable proposal.</p></div>
            <div className="flex flex-col gap-3 shrink-0"><MarketingAction to={quotePath} onNavigate={onNavigate}>Request a Quote</MarketingAction><MarketingAction to={consultationPath} onNavigate={onNavigate} secondary>Discuss Your Project</MarketingAction></div>
          </div>
          {related.length > 0 && <div className="space-y-6"><h2 className="text-2xl font-display font-bold">Related services</h2><div className="grid md:grid-cols-3 gap-6">{related.map((item) => <a key={item.slug} href={`/services/${item.slug}`} className="group overflow-hidden rounded-2xl bg-[#050B14] border border-[#1E293B] hover:border-[#06B6D4] transition-colors"><CardImage image={serviceImage(item.slug)} className="card-image--flush" /><div className="p-5 space-y-3"><h3 className="font-display text-lg font-semibold">{item.title}</h3><p className="text-base text-[#94A3B8] leading-relaxed">{serviceDescriptions[item.slug] ?? item.summary}</p></div></a>)}</div></div>}
        </div>
      </section>
    </div>
  );
};
