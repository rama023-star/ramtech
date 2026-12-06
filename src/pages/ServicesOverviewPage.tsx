import { useState } from 'react';
import { Search, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { homeServiceGroups } from '../data/homepageContent';
import { serviceDescriptions } from '../data/serviceDescriptions';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { MarketingAction } from '../components/ui/MarketingAction';
import { ImageBackdrop, CardImage } from '../components/ui/EditorialImage';
import { imagery, serviceImage } from '../config/imagery';

interface ServicesOverviewPageProps {
  onNavigate: (path: string) => void;
}

const container = 'max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8';
const allGroups = 'All Services';

export const ServicesOverviewPage = ({ onNavigate }: ServicesOverviewPageProps) => {
  const [selectedGroup, setSelectedGroup] = useState<string>(allGroups);
  const [searchQuery, setSearchQuery] = useState('');
  const query = searchQuery.trim().toLowerCase();

  // The homepage and directory share the same grouping and customer-facing names.
  // A service's original title is retained when passing it to the quotation form.
  const groups = homeServiceGroups.map((group) => ({
    ...group,
    items: group.services.flatMap(([slug, label]) => {
      const service = servicesData.find((item) => item.isPublished && item.slug === slug);
      return service ? [{ service, label, description: serviceDescriptions[slug] ?? service.summary }] : [];
    }),
  }));

  const visibleGroups = groups
    .filter((group) => selectedGroup === allGroups || group.title === selectedGroup)
    .map((group) => ({
      ...group,
      items: group.items.filter(({ service, label, description }) => !query || [
        label, description, service.title, service.summary, service.introduction,
        ...service.capabilities.flatMap((capability) => [capability.name, capability.description]),
        ...service.technologies,
      ].some((text) => text.toLowerCase().includes(query))),
    }))
    .filter((group) => group.items.length > 0);

  const resultCount = visibleGroups.reduce((total, group) => total + group.items.length, 0);
  const totalServices = groups.reduce((total, group) => total + group.items.length, 0);
  const resetFilters = () => { setSearchQuery(''); setSelectedGroup(allGroups); };

  return (
    <div className="w-full">
      <Breadcrumbs items={[{ name: 'Services', path: '/services' }]} onNavigate={onNavigate} />

      <section className="image-hero bg-[#050B14] border-b border-[#1E293B]">
        <ImageBackdrop image={imagery.infrastructure} />
        <div className={`${container} py-16 lg:py-20 space-y-6`}>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">How we can help</p>
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-bold text-white max-w-3xl leading-[1.1]">Technology that helps your organization work better.</h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">Build something new, simplify everyday tasks, or improve the systems you already use. Find the right starting point across software, business systems, infrastructure, and IT support.</p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2"><MarketingAction to="/contact?tab=quote" onNavigate={onNavigate}>Request a Quote</MarketingAction><MarketingAction to="/contact" onNavigate={onNavigate} secondary>Help Me Choose</MarketingAction></div>
        </div>
      </section>

      <section className="bg-[#071426] py-12 lg:py-16 border-b border-[#1E293B]" aria-labelledby="browse-services-heading">
        <div className={`${container} space-y-6`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2"><h2 id="browse-services-heading" className="text-2xl sm:text-3xl font-display font-bold">Find the service you need.</h2><p className="text-base text-[#94A3B8]">Choose a group or search by the problem you want to solve.</p></div>
            <div className="w-full md:max-w-sm">
              <label htmlFor="service-search" className="block text-sm font-medium text-[#CBD5E1] mb-2">Search services</label>
              <div className="relative"><Search className="w-5 h-5 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" /><input id="service-search" type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Try Wi-Fi, websites, stock, or CCTV" className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#050B14] border border-[#334155] text-white placeholder-[#94A3B8] text-base focus:border-[#06B6D4]" /></div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter services by group">
            {[{ title: allGroups, count: totalServices }, ...groups.map((group) => ({ title: group.title, count: group.items.length }))].map((group) => (
              <button key={group.title} type="button" aria-pressed={selectedGroup === group.title} aria-controls="service-results" onClick={() => setSelectedGroup(group.title)} className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer border ${selectedGroup === group.title ? 'bg-[#2563EB] text-white border-[#3B82F6]' : 'bg-[#050B14] text-[#CBD5E1] border-[#334155] hover:border-[#06B6D4] hover:text-white'}`}>
                {group.title}<span className="ml-2 opacity-75">({group.count})</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <p role="status" aria-live="polite" aria-atomic="true" className="text-[#94A3B8]">{resultCount} {resultCount === 1 ? 'service' : 'services'}{selectedGroup === allGroups ? ' across all groups' : ` in ${selectedGroup}`}{query ? ` matching “${searchQuery.trim()}”` : ''}.</p>
            {(query || selectedGroup !== allGroups) && <button type="button" onClick={resetFilters} className="text-[#38BDF8] hover:text-white underline underline-offset-4 cursor-pointer py-2">Clear Filters</button>}
          </div>
        </div>
      </section>

      <div id="service-results" className="bg-[#050B14]">
        {visibleGroups.length === 0 ? (
          <section className={`${container} py-16 lg:py-20`} aria-labelledby="no-services-heading">
            <div className="rounded-2xl border border-[#334155] bg-[#071426] p-8 sm:p-12 text-center space-y-5"><h2 id="no-services-heading" className="text-2xl font-display font-bold">No services found for this search.</h2><p className="text-base text-[#94A3B8] max-w-xl mx-auto leading-relaxed">Try a different term or choose another group. You can also contact us if you are unsure which service fits.</p><div className="flex flex-col sm:flex-row justify-center gap-3"><button type="button" onClick={resetFilters} className="px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-semibold cursor-pointer">Show All Services</button><MarketingAction to="/contact" onNavigate={onNavigate} secondary>Contact Us</MarketingAction></div></div>
          </section>
        ) : visibleGroups.map((group, groupIndex) => (
          <section key={group.title} aria-labelledby={`service-group-${groupIndex}`} className="py-14 lg:py-16 border-b border-[#1E293B]">
            <div className={`${container} space-y-8`}>
              <div className="max-w-3xl space-y-3"><h2 id={`service-group-${groupIndex}`} className="text-3xl sm:text-4xl font-display font-bold leading-tight">{group.title}</h2><p className="text-base text-[#94A3B8] leading-relaxed">{group.description}</p></div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {group.items.map(({ service, label, description }) => (
                  <article key={service.slug} className="group rounded-2xl bg-[#071426] border border-[#1E293B] overflow-hidden flex flex-col hover:border-[#334155] transition-colors" aria-labelledby={`service-${service.slug}`}>
                    <CardImage image={serviceImage(service.slug)} className="card-image--flush" />
                    <div className="p-6 flex flex-col gap-5 flex-1">
                      <h3 id={`service-${service.slug}`} className="text-2xl font-display font-bold leading-tight"><a href={`/services/${service.slug}`} className="hover:text-[#38BDF8] transition-colors">{label}</a></h3>
                      <p className="text-base text-[#CBD5E1] leading-relaxed">{description}</p>
                      <div className="space-y-3"><p className="text-sm font-semibold text-[#94A3B8]">How we can help</p><ul className="space-y-2 text-sm text-[#CBD5E1]">{service.capabilities.slice(0, 3).map((capability) => <li key={capability.name} className="flex gap-2.5 items-start"><CheckCircle2 className="w-4 h-4 text-[#06B6D4] mt-0.5 shrink-0" aria-hidden="true" />{capability.name}</li>)}</ul></div>
                      <div className="mt-auto pt-5 border-t border-[#334155] flex flex-wrap items-center justify-between gap-4"><a href={`/services/${service.slug}`} aria-label={`Explore ${label}`} className="text-sm font-semibold text-[#38BDF8] hover:text-white hover:underline underline-offset-4 py-2">Explore Service</a><MarketingAction to={`/contact?tab=quote&service=${encodeURIComponent(service.title)}`} onNavigate={onNavigate} secondary>Request a Quote</MarketingAction></div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-[#F8FAFC] text-[#0F172A] py-16 lg:py-20">
        <div className={`${container} grid lg:grid-cols-12 gap-8 items-center`}>
          <div className="lg:col-span-8 space-y-4"><h2 className="text-3xl sm:text-4xl font-display font-bold leading-tight">Not sure what you need yet?</h2><p className="text-base text-[#475569] max-w-2xl leading-relaxed">Tell us what is slowing your organization down. We can help you compare options and define a suitable project, whether you need one service or several working together.</p></div><div className="lg:col-span-4 flex lg:justify-end"><MarketingAction to="/contact?tab=consultation" onNavigate={onNavigate}>Discuss Your Project</MarketingAction></div>
        </div>
      </section>
    </div>
  );
};
