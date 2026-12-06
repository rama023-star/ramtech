import { CheckCircle2, ChevronDown, Network, ShieldCheck, Wifi, Cable, Server, Wrench } from 'lucide-react';
import type { ServiceItem } from '../data/servicesData';
import { servicesData } from '../data/servicesData';
import { serviceImage } from '../config/imagery';
import { ImageBackdrop, CardImage } from '../components/ui/EditorialImage';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { MarketingAction } from '../components/ui/MarketingAction';

interface NetworkingServicePageProps {
  service: ServiceItem;
  onNavigate: (path: string) => void;
}

const container = 'max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8';
const eyebrow = 'text-sm font-semibold uppercase tracking-[0.14em] text-[#06B6D4]';
const title = 'text-3xl sm:text-4xl font-display font-bold leading-tight';
const problems = ['Wi-Fi that drops out or does not reach every room', 'Slow connections that interrupt your team’s work', 'Unlabelled cables and equipment that are difficult to maintain', 'Branches or remote staff that need secure access to office systems'];
const benefits = ['Coverage planned around your space and the people using it', 'Organized cabling and clearly labelled equipment', 'Separate access for staff, visitors, and sensitive systems', 'A tested setup with network diagrams and handover guidance'];
const deliverables = [
  { name: 'Office & campus Wi-Fi', icon: Wifi, description: 'Wireless coverage planned around your layout, devices, and how people move through the space.' },
  { name: 'Cabling & network installation', icon: Cable, description: 'Neatly installed copper or fibre cabling, racks, patch panels, switches, and routers.' },
  { name: 'Secure branch connections', icon: Network, description: 'Connect offices and authorized remote staff to shared systems through encrypted VPN connections.' },
  { name: 'Network protection', icon: ShieldCheck, description: 'Separate staff, guest, server, and CCTV traffic to help control access to your systems.' },
  { name: 'Servers & internet backup', icon: Server, description: 'Set up local servers and a backup internet connection where your agreed design requires them.' },
  { name: 'Troubleshooting & maintenance', icon: Wrench, description: 'Find connection problems, check equipment health, and plan ongoing care for your network.' },
];
const projectSteps = [
  { name: 'Understand your space', description: 'We review your site, users, devices, existing connections, and the problems you need to solve.' },
  { name: 'Plan & quote', description: 'We propose a network design, equipment list, installation scope, and quotation for your review.' },
  { name: 'Install & configure', description: 'We install the agreed equipment, organize and label cables, and configure access and connectivity.' },
  { name: 'Test & hand over', description: 'We check coverage and connections, test the agreed backup setup, and provide documentation and guidance.' },
];

export function NetworkingServicePage({ service, onNavigate }: NetworkingServicePageProps) {
  const quotePath = `/contact?tab=quote&service=${encodeURIComponent(service.title)}`;
  const consultationPath = `/contact?tab=consultation&service=${encodeURIComponent(service.title)}`;
  const related = servicesData.filter((item) => item.isPublished && service.relatedServiceSlugs.includes(item.slug));

  return (
    <div>
      <Breadcrumbs items={[{ name: 'Services', path: '/services' }, { name: service.title, path: `/services/${service.slug}` }]} onNavigate={onNavigate} />
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B]">
        <ImageBackdrop image={serviceImage(service.slug)} />
        <div className={`${container} py-16 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center`}>
          <div className="lg:col-span-7 space-y-6">
            <p className={eyebrow}>IT Infrastructure &amp; Networking</p>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-bold leading-[1.1]">Keep your team connected.</h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#CBD5E1]">Reliable Wi-Fi, organized cabling, and secure connections for your workplace. We design, install, and maintain networks for offices, schools, hospitals, warehouses, and branches.</p>
            <div className="flex flex-col sm:flex-row gap-3"><MarketingAction to={quotePath} onNavigate={onNavigate}>Request a Quote</MarketingAction><MarketingAction to={consultationPath} onNavigate={onNavigate} secondary>Discuss Your Network</MarketingAction></div>
            <p className="text-sm text-[#94A3B8]">A new installation, an upgrade, or help with an existing network.</p>
          </div>
          <aside className="lg:col-span-5 bg-[#071426]/95 border border-white/15 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-display font-semibold">Tell us about your setup</h2>
            <p className="mt-3 text-base text-[#94A3B8] leading-relaxed">A few details help us understand the work before recommending equipment or a solution.</p>
            <ul className="space-y-4 my-6 text-base text-[#CBD5E1]">
              {['Your location and type of premises', 'How many people, devices, or branches need access', 'What is not working well today', 'Your preferred timeline and budget range'].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-[#06B6D4] shrink-0 mt-0.5" aria-hidden="true" />{item}</li>)}
            </ul>
            <p className="text-sm text-[#94A3B8] border-t border-[#334155] pt-5">No technical specification yet? Start with the problem you want to solve.</p>
          </aside>
        </div>
      </section>

      <section className="bg-[#F8FAFC] text-[#0F172A] py-16 lg:py-20">
        <div className={`${container} grid md:grid-cols-2 gap-8 lg:gap-16`}>
          <div className="space-y-6"><h2 className={title}>Does this sound familiar?</h2><ul className="space-y-4 text-base text-[#475569]">{problems.map((problem) => <li key={problem} className="border-l-2 border-[#CBD5E1] pl-4 leading-relaxed">{problem}</li>)}</ul></div>
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-6"><h2 className="text-2xl font-display font-bold">What a better setup looks like</h2><ul className="space-y-4 text-base text-[#334155]">{benefits.map((benefit) => <li key={benefit} className="flex gap-3 leading-relaxed"><CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-1" aria-hidden="true" />{benefit}</li>)}</ul></div>
        </div>
      </section>

      <section className="bg-[#071426] py-16 lg:py-20 border-y border-[#1E293B]">
        <div className={`${container} space-y-9`}>
          <div className="max-w-2xl space-y-3"><p className={eyebrow}>What we deliver</p><h2 className={title}>A network that fits your workplace.</h2><p className="text-base text-[#94A3B8] leading-relaxed">Choose help with a specific problem or discuss a complete installation. The final equipment and services depend on your site and agreed scope.</p></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{deliverables.map((item) => <article key={item.name} className="bg-[#050B14] rounded-2xl border border-[#1E293B] p-6 space-y-4"><item.icon className="w-6 h-6 text-[#06B6D4]" aria-hidden="true" /><h3 className="font-display text-xl font-semibold">{item.name}</h3><p className="text-base text-[#94A3B8] leading-relaxed">{item.description}</p></article>)}</div>
        </div>
      </section>

      <section className="bg-[#050B14] py-16 lg:py-20 border-b border-[#1E293B]">
        <div className={`${container} space-y-9`}>
          <div className="space-y-3 max-w-2xl"><p className={eyebrow}>How we work</p><h2 className={title}>From site review to a tested handover.</h2></div>
          <ol className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">{projectSteps.map((step) => <li key={step.name} className="border-t-2 border-[#2563EB] pt-5"><h3 className="text-xl font-display font-semibold">{step.name}</h3><p className="mt-3 text-base text-[#94A3B8] leading-relaxed">{step.description}</p></li>)}</ol>
          <p className="text-base text-[#94A3B8]">We agree on installation timing with you, including how to manage disruption to an existing workplace.</p>
        </div>
      </section>

      <section className="bg-[#071426] py-16 lg:py-20 border-b border-[#1E293B]">
        <div className={`${container} grid lg:grid-cols-12 gap-10`}>
          <div className="lg:col-span-5 space-y-4"><p className={eyebrow}>For your IT team</p><h2 className={title}>Need the technical details?</h2><p className="text-base text-[#94A3B8] leading-relaxed">Review the full service capabilities and technologies below. We select the combination that matches your requirements.</p></div>
          <div className="lg:col-span-7 space-y-4">
            <details className="marketing-details rounded-xl border border-[#334155] bg-[#050B14]"><summary className="p-5 text-base font-semibold cursor-pointer flex items-center justify-between gap-4">Full Networking Capabilities<ChevronDown className="w-5 h-5 text-[#06B6D4] shrink-0" aria-hidden="true" /></summary><div className="p-5 pt-0 grid sm:grid-cols-2 gap-5">{service.capabilities.map((capability) => <div key={capability.name} className="pt-4 border-t border-[#1E293B]"><h3 className="text-base font-semibold">{capability.name}</h3><p className="mt-2 text-base text-[#94A3B8] leading-relaxed">{capability.description}</p></div>)}</div></details>
            <details className="marketing-details rounded-xl border border-[#334155] bg-[#050B14]"><summary className="p-5 text-base font-semibold cursor-pointer flex items-center justify-between gap-4">Technologies &amp; Standards<ChevronDown className="w-5 h-5 text-[#06B6D4] shrink-0" aria-hidden="true" /></summary><ul className="px-5 pb-5 space-y-3 text-base text-[#CBD5E1]">{service.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></details>
          </div>
        </div>
      </section>

      <section className="bg-[#050B14] py-16 lg:py-20 border-b border-[#1E293B]">
        <div className={`${container} grid lg:grid-cols-12 gap-10`}>
          <div className="lg:col-span-5 space-y-4"><p className={eyebrow}>Helpful answers</p><h2 className={title}>Planning a network upgrade?</h2></div>
          <div className="lg:col-span-7 space-y-3">{[
            { question: 'Can you improve our existing network?', answer: 'Yes. We can review your current setup, identify connection problems, reorganize cabling and equipment, and recommend changes. We agree on the work and installation timing before making changes.' },
            { question: 'Can you set up backup internet?', answer: 'Yes. Where suitable, we can configure a router to use a second internet connection when the primary connection fails. The design, equipment, provider connections, and failover testing form part of the agreed scope.' },
            { question: 'Do we need to know which equipment to buy?', answer: 'No. Tell us about your premises, users, devices, and current problems. We can recommend equipment and provide an itemized proposal after reviewing your requirements.' },
          ].map((faq) => <details key={faq.question} className="marketing-details rounded-xl border border-[#1E293B] bg-[#071426]"><summary className="p-5 text-base font-semibold cursor-pointer flex items-center justify-between gap-4">{faq.question}<ChevronDown className="w-5 h-5 text-[#06B6D4] shrink-0" aria-hidden="true" /></summary><p className="px-5 pb-5 text-base text-[#CBD5E1] leading-relaxed">{faq.answer}</p></details>)}</div>
        </div>
      </section>

      <section className="bg-[#071426] py-16 lg:py-20">
        <div className={`${container} space-y-10`}>
          <div className="rounded-2xl p-6 sm:p-10 border border-[#2563EB]/40 bg-[#050B14] flex flex-col lg:flex-row gap-8 justify-between lg:items-center"><div className="max-w-2xl space-y-3"><h2 className={title}>Let’s plan a better connection.</h2><p className="text-base text-[#94A3B8] leading-relaxed">Share your site, current challenges, and timeline. We will discuss the next steps needed to prepare a suitable proposal.</p></div><div className="flex flex-col gap-3 shrink-0"><MarketingAction to={quotePath} onNavigate={onNavigate}>Request a Quote</MarketingAction><MarketingAction to={consultationPath} onNavigate={onNavigate} secondary>Discuss Your Network</MarketingAction></div></div>
          <div className="space-y-6"><h2 className="text-2xl font-display font-bold">Related services</h2><div className="grid md:grid-cols-3 gap-6">{related.map((item) => <a key={item.slug} href={`/services/${item.slug}`} className="group overflow-hidden rounded-2xl bg-[#050B14] border border-[#1E293B] hover:border-[#06B6D4] transition-colors"><CardImage image={serviceImage(item.slug)} className="card-image--flush" /><h3 className="p-5 font-display text-lg font-semibold">{item.title}</h3></a>)}</div></div>
        </div>
      </section>
    </div>
  );
}
