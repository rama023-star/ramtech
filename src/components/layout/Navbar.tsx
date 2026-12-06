import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Sliders,
  Sparkles,
  Layers,
  ShieldCheck,
  Code2,
  Wrench,
} from 'lucide-react';
import { RamTechLogo } from '../ui/RamTechLogo';
import { DynamicIcon } from '../ui/DynamicIcon';
import { servicesData } from '../../data/servicesData';
import { solutionsData } from '../../data/solutionsData';
import { productsData } from '../../data/productsData';
import { SiteConfigType } from '../../config/siteConfig';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  siteConfig: SiteConfigType;
  onOpenConfigModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  siteConfig,
  onOpenConfigModal,
}) => {
  const [announcementVisible, setAnnouncementVisible] = useState(
    siteConfig.announcementBar.enabled
  );
  const [activeMegaMenu, setActiveMegaMenu] = useState<'services' | 'solutions' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const [mobileMenuTop, setMobileMenuTop] = useState(80);

  useEffect(() => {
    const header = navRef.current;
    if (!header) return;
    const measureHeader = () => setMobileMenuTop(header.getBoundingClientRect().bottom);
    const observer = new ResizeObserver(measureHeader);
    observer.observe(header);
    measureHeader();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMegaMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMegaMenu(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isActive = (basePath: string) => {
    if (basePath === '/') return currentPath === '/';
    return currentPath === basePath || currentPath.startsWith(`${basePath}/`);
  };

  const publishedServices = servicesData.filter((s) => s.isPublished);
  const isRefreshedPage = currentPath === '/' || currentPath === '/services' || currentPath.startsWith('/services/') || currentPath === '/products' || currentPath.startsWith('/products/') || currentPath === '/portfolio' || currentPath === '/contact';
  const serviceGroups = [
    {
      title: 'Software & Digital',
      icon: Code2,
      items: publishedServices.filter((s) => s.categoryGroup === 'Software & Digital'),
    },
    {
      title: 'Enterprise Systems & AI',
      icon: Layers,
      items: publishedServices.filter((s) => s.categoryGroup === 'Enterprise Systems & AI'),
    },
    {
      title: 'Infrastructure & Security',
      icon: ShieldCheck,
      items: publishedServices.filter((s) => s.categoryGroup === 'Infrastructure & Security'),
    },
    {
      title: 'Advisory & Managed IT',
      icon: Wrench,
      items: publishedServices.filter((s) => s.categoryGroup === 'Advisory & Managed IT'),
    },
  ];

  return (
    <header ref={navRef} onClick={(event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.target instanceof Element && event.target.closest('a[href]')) { setActiveMegaMenu(null); setMobileMenuOpen(false); }
    }} className="sticky top-0 z-50 w-full">
      {/* Optional Announcement Bar */}
      {announcementVisible && siteConfig.announcementBar.enabled && (
        <div className="bg-[#071426] border-b border-[#1E293B] text-xs text-[#CBD5E1] px-4 py-2">
          <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#2563EB]/20 text-[#06B6D4] border border-[#2563EB]/40 font-mono-tech text-[10px] font-semibold tracking-wider shrink-0">
                <Sparkles className="w-3 h-3" />
                {isRefreshedPage ? 'RAM TECH' : siteConfig.announcementBar.badge}
              </span>
              <span className="truncate text-[#E2E8F0]">
                {isRefreshedPage ? 'Software, networking & security for your organization.' : siteConfig.announcementBar.message}
              </span>
              <a href={siteConfig.announcementBar.ctaRoute}
                className="hidden md:inline-flex items-center gap-1 text-[#06B6D4] hover:text-white font-medium underline underline-offset-4 shrink-0 cursor-pointer"
              >
                {isRefreshedPage ? 'Explore Products' : siteConfig.announcementBar.ctaLabel}
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {!isRefreshedPage && onOpenConfigModal && <button
                type="button"
                onClick={onOpenConfigModal}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[#94A3B8] hover:text-[#06B6D4] transition-colors cursor-pointer"
                title="Inspect or test live site configuration (Forms, Subdomains, Contact)"
              >
                <Sliders className="w-3 h-3 text-[#06B6D4]" />
                <span className="hidden sm:inline">CONFIG INSPECTOR</span>
              </button>}
              <button
                type="button"
                onClick={() => setAnnouncementVisible(false)}
                aria-label="Dismiss announcement"
                className="text-[#94A3B8] hover:text-white p-0.5 rounded transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Sticky Navigation Bar */}
      <div
        className={`w-full transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[#050B14]/95 backdrop-blur-md border-[#1E293B] shadow-lg shadow-black/40'
            : 'bg-[#050B14]/90 backdrop-blur-sm border-[#1E293B]/80'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href={'/'}
            className="text-left focus:outline-none cursor-pointer shrink-0"
            aria-label="RAM TECH Home"
          >
            <RamTechLogo variant="light" />
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-1 text-sm font-medium"
          >
            <a aria-current={isActive('/') ? 'page' : undefined} href={'/'}
              className={`px-3 py-2 rounded-md transition-colors cursor-pointer relative ${
                isActive('/')
                  ? 'text-white bg-[#0B1B32]'
                  : 'text-[#CBD5E1] hover:text-white hover:bg-[#0B1B32]/50'
              }`}
            >
              Home
              {isActive('/') && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#06B6D4]" />
              )}
            </a>

            <a aria-current={isActive('/about') ? 'page' : undefined} href={'/about'}
              className={`px-3 py-2 rounded-md transition-colors cursor-pointer relative ${
                isActive('/about')
                  ? 'text-white bg-[#0B1B32]'
                  : 'text-[#CBD5E1] hover:text-white hover:bg-[#0B1B32]/50'
              }`}
            >
              About Us
              {isActive('/about') && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#06B6D4]" />
              )}
            </a>

            {/* Services Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('services')}
            >
              <button
                type="button"
                aria-expanded={activeMegaMenu === 'services'}
                onClick={() =>
                  setActiveMegaMenu(activeMegaMenu === 'services' ? null : 'services')
                }
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-md transition-colors cursor-pointer relative ${
                  isActive('/services') || activeMegaMenu === 'services'
                    ? 'text-white bg-[#0B1B32]'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-[#0B1B32]/50'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMegaMenu === 'services' ? 'rotate-180 text-[#06B6D4]' : ''
                  }`}
                />
                {isActive('/services') && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#06B6D4]" />
                )}
              </button>
            </div>

            {/* Solutions Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('solutions')}
            >
              <button
                type="button"
                aria-expanded={activeMegaMenu === 'solutions'}
                onClick={() =>
                  setActiveMegaMenu(activeMegaMenu === 'solutions' ? null : 'solutions')
                }
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-md transition-colors cursor-pointer relative ${
                  isActive('/solutions') || activeMegaMenu === 'solutions'
                    ? 'text-white bg-[#0B1B32]'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-[#0B1B32]/50'
                }`}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMegaMenu === 'solutions' ? 'rotate-180 text-[#06B6D4]' : ''
                  }`}
                />
                {isActive('/solutions') && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#06B6D4]" />
                )}
              </button>
            </div>

            <a aria-current={isActive('/products') ? 'page' : undefined} href={'/products'}
              onMouseEnter={() => setActiveMegaMenu(null)}
              className={`px-3 py-2 rounded-md transition-colors cursor-pointer relative ${
                isActive('/products')
                  ? 'text-white bg-[#0B1B32]'
                  : 'text-[#CBD5E1] hover:text-white hover:bg-[#0B1B32]/50'
              }`}
            >
              Products
              {isActive('/products') && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#06B6D4]" />
              )}
            </a>

            <a aria-current={isActive('/industries') ? 'page' : undefined} href={'/industries'}
              onMouseEnter={() => setActiveMegaMenu(null)}
              className={`px-3 py-2 rounded-md transition-colors cursor-pointer relative ${
                isActive('/industries')
                  ? 'text-white bg-[#0B1B32]'
                  : 'text-[#CBD5E1] hover:text-white hover:bg-[#0B1B32]/50'
              }`}
            >
              Industries
              {isActive('/industries') && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#06B6D4]" />
              )}
            </a>

            <a aria-current={isActive('/portfolio') ? 'page' : undefined} href={'/portfolio'}
              onMouseEnter={() => setActiveMegaMenu(null)}
              className={`px-3 py-2 rounded-md transition-colors cursor-pointer relative ${
                isActive('/portfolio')
                  ? 'text-white bg-[#0B1B32]'
                  : 'text-[#CBD5E1] hover:text-white hover:bg-[#0B1B32]/50'
              }`}
            >
              Portfolio
              {isActive('/portfolio') && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#06B6D4]" />
              )}
            </a>

            <a aria-current={isActive('/insights') ? 'page' : undefined} href={'/insights'}
              onMouseEnter={() => setActiveMegaMenu(null)}
              className={`px-3 py-2 rounded-md transition-colors cursor-pointer relative ${
                isActive('/insights')
                  ? 'text-white bg-[#0B1B32]'
                  : 'text-[#CBD5E1] hover:text-white hover:bg-[#0B1B32]/50'
              }`}
            >
              Insights
              {isActive('/insights') && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#06B6D4]" />
              )}
            </a>

            <a aria-current={isActive('/contact') ? 'page' : undefined} href={'/contact'}
              onMouseEnter={() => setActiveMegaMenu(null)}
              className={`px-3 py-2 rounded-md transition-colors cursor-pointer relative ${
                isActive('/contact')
                  ? 'text-white bg-[#0B1B32]'
                  : 'text-[#CBD5E1] hover:text-white hover:bg-[#0B1B32]/50'
              }`}
            >
              Contact
              {isActive('/contact') && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#06B6D4]" />
              )}
            </a>
          </nav>

          {/* Primary Navigation Actions */}
          <div className="hidden xl:flex items-center gap-3">
            <a href={'/contact?tab=quote'}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium text-sm border border-[#3B82F6]/50 shadow-sm transition-all cursor-pointer group"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4 text-[#06B6D4] group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex xl:hidden items-center gap-2">
            <a href={'/contact?tab=quote'}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium cursor-pointer"
            >
              <span>Get a Quote</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="p-2.5 rounded-lg bg-[#0B1B32] border border-[#1E293B] text-white hover:border-[#06B6D4] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* SERVICES MEGA MENU */}
        {activeMegaMenu === 'services' && (
          <div
            onMouseLeave={() => setActiveMegaMenu(null)}
            className="hidden xl:block w-full bg-[#071426] border-t border-b border-[#1E293B] shadow-2xl"
          >
            <div className="max-w-[1380px] mx-auto px-8 py-8">
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#1E293B]">
                <div>
                  <span className="text-[11px] font-mono-tech uppercase tracking-widest text-[#06B6D4]">
                    01 // COMPLETE SERVICE ECOSYSTEM
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mt-0.5">
                    Multidisciplinary Enterprise Technology Capabilities
                  </h3>
                </div>
                <a href={'/services'}
                  className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#06B6D4] hover:text-white transition-colors cursor-pointer"
                >
                  <span>View All 13 Service Domains</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-4 gap-6">
                {serviceGroups.map((group) => {
                  const GroupIcon = group.icon;
                  return (
                    <div key={group.title} className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#94A3B8] pb-2 border-b border-[#1E293B]">
                        <GroupIcon className="w-3.5 h-3.5 text-[#06B6D4]" />
                        <span>{group.title}</span>
                      </div>
                      <ul className="space-y-1.5">
                        {group.items.map((service) => (
                          <li key={service.id}>
                            <a href={`/services/${service.slug}`}
                              className="block w-full text-left p-2 rounded-lg hover:bg-[#0B1B32] transition-colors group cursor-pointer flex items-start gap-2.5"
                            >
                              <div className="p-1.5 rounded bg-[#050B14] border border-[#1E293B] text-[#06B6D4] group-hover:border-[#2563EB] shrink-0 mt-0.5">
                                <DynamicIcon name={service.iconName} className="w-3.5 h-3.5" />
                              </div>
                              <div>
                                <div className="text-sm font-medium text-white group-hover:text-[#06B6D4] transition-colors">
                                  {service.shortTitle}
                                </div>
                                <div className="text-[11px] text-[#94A3B8] line-clamp-1 mt-0.5">
                                  {service.capabilities.length} core capabilities
                                </div>
                              </div>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SOLUTIONS MEGA MENU */}
        {activeMegaMenu === 'solutions' && (
          <div
            onMouseLeave={() => setActiveMegaMenu(null)}
            className="hidden xl:block w-full bg-[#071426] border-t border-b border-[#1E293B] shadow-2xl"
          >
            <div className="max-w-[1380px] mx-auto px-8 py-8">
              <div className="grid grid-cols-12 gap-8">
                {/* Left 8 cols: Cross-Domain Enterprise Architecture Solutions */}
                <div className="col-span-8">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#1E293B]">
                    <div>
                      <span className="text-[11px] font-mono-tech uppercase tracking-widest text-[#06B6D4]">
                        02 // INTEGRATED ENTERPRISE ARCHITECTURES
                      </span>
                      <h3 className="text-base font-display font-bold text-white mt-0.5">
                        Turnkey Business & Infrastructure Blueprints
                      </h3>
                    </div>
                    <a href={'/solutions'}
                      className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase text-[#06B6D4] hover:text-white cursor-pointer"
                    >
                      <span>Explore All Solutions</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {solutionsData.map((sol) => (
                      <a href={'/solutions'}
                        key={sol.id}
                        className="text-left p-4 rounded-xl bg-[#0B1B32]/70 hover:bg-[#0B1B32] border border-[#1E293B] hover:border-[#2563EB] transition-all group cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono-tech text-[#06B6D4] uppercase">
                            {sol.code}
                          </span>
                          <DynamicIcon
                            name={sol.iconName}
                            className="w-4 h-4 text-[#94A3B8] group-hover:text-[#06B6D4]"
                          />
                        </div>
                        <div className="text-sm font-display font-semibold text-white group-hover:text-[#06B6D4] transition-colors">
                          {sol.title}
                        </div>
                        <p className="text-xs text-[#94A3B8] mt-1 line-clamp-2">
                          {sol.subtitle}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Right 4 cols: Featured RAM TECH Software Products */}
                <div className="col-span-4 bg-[#050B14] rounded-xl p-5 border border-[#1E293B] flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#06B6D4]">
                      SAAS PRODUCT ECOSYSTEM
                    </span>
                    <h4 className="text-sm font-display font-bold text-white mt-1">
                      Configurable Management Systems
                    </h4>
                    <p className="text-xs text-[#94A3B8] mt-1 mb-4">
                      Pre-engineered platforms for rapid organizational deployment:
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {productsData.slice(0, 6).map((prd) => (
                        <a href={`/products/${prd.slug}`}
                          key={prd.id}
                          className="text-left px-2.5 py-2 rounded bg-[#0B1B32]/80 hover:bg-[#2563EB]/20 border border-[#1E293B] hover:border-[#2563EB] transition-colors cursor-pointer"
                        >
                          <div className="text-xs font-semibold text-white">{prd.name}</div>
                          <div className="text-[10px] font-mono-tech text-[#06B6D4]">
                            {prd.status}
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#1E293B] flex items-center justify-between">
                    <a href={'/products'}
                      className="text-xs font-mono-tech text-[#06B6D4] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>View All 12 Products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <a href={'/contact?tab=consultation'}
                      className="text-xs text-[#94A3B8] hover:text-white cursor-pointer"
                    >
                      Book Consultation
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MOBILE NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" style={{ top: mobileMenuTop }} className="xl:hidden fixed inset-x-0 bottom-0 bg-[#050B14]/98 backdrop-blur-xl z-50 overflow-y-auto border-t border-[#1E293B]">
          <div className="p-4 sm:p-6 space-y-2">
            <a aria-current={isActive('/') ? 'page' : undefined} href={'/'}
              className={`block w-full text-left px-4 py-3 rounded-lg font-display font-medium text-base ${
                isActive('/') ? 'bg-[#2563EB] text-white' : 'text-[#E2E8F0] hover:bg-[#0B1B32]'
              }`}
            >
              Home
            </a>

            <a aria-current={isActive('/about') ? 'page' : undefined} href={'/about'}
              className={`block w-full text-left px-4 py-3 rounded-lg font-display font-medium text-base ${
                isActive('/about') ? 'bg-[#2563EB] text-white' : 'text-[#E2E8F0] hover:bg-[#0B1B32]'
              }`}
            >
              About Us
            </a>

            {/* Mobile Services Accordion */}
            <div className="border border-[#1E293B] rounded-lg overflow-hidden bg-[#071426]">
              <div className="flex items-center justify-between">
                <a href={'/services'}
                  className="flex-1 text-left px-4 py-3 font-display font-medium text-base text-[#E2E8F0]"
                >
                  Services (13 Domains)
                </a>
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpandedSection(
                      mobileExpandedSection === 'services' ? null : 'services'
                    )
                  }
                  aria-label="Toggle services submenu"
                  className="px-4 py-3 text-[#06B6D4]"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpandedSection === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              {mobileExpandedSection === 'services' && (
                <div className="px-4 pb-3 pt-1 border-t border-[#1E293B] space-y-1.5 bg-[#050B14]">
                  {publishedServices.map((srv) => (
                    <a href={`/services/${srv.slug}`}
                      key={srv.id}
                      className="block w-full text-left py-2 px-2 rounded text-sm text-[#CBD5E1] hover:text-[#06B6D4] flex items-center justify-between"
                    >
                      <span>{srv.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a aria-current={isActive('/solutions') ? 'page' : undefined} href={'/solutions'}
              className={`block w-full text-left px-4 py-3 rounded-lg font-display font-medium text-base ${
                isActive('/solutions')
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#E2E8F0] hover:bg-[#0B1B32]'
              }`}
            >
              Solutions
            </a>

            <a aria-current={isActive('/products') ? 'page' : undefined} href={'/products'}
              className={`block w-full text-left px-4 py-3 rounded-lg font-display font-medium text-base ${
                isActive('/products')
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#E2E8F0] hover:bg-[#0B1B32]'
              }`}
            >
              Products (RAM Ecosystem)
            </a>

            <a aria-current={isActive('/industries') ? 'page' : undefined} href={'/industries'}
              className={`block w-full text-left px-4 py-3 rounded-lg font-display font-medium text-base ${
                isActive('/industries')
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#E2E8F0] hover:bg-[#0B1B32]'
              }`}
            >
              Industries
            </a>

            <a aria-current={isActive('/portfolio') ? 'page' : undefined} href={'/portfolio'}
              className={`block w-full text-left px-4 py-3 rounded-lg font-display font-medium text-base ${
                isActive('/portfolio')
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#E2E8F0] hover:bg-[#0B1B32]'
              }`}
            >
              Portfolio
            </a>

            <a aria-current={isActive('/insights') ? 'page' : undefined} href={'/insights'}
              className={`block w-full text-left px-4 py-3 rounded-lg font-display font-medium text-base ${
                isActive('/insights')
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#E2E8F0] hover:bg-[#0B1B32]'
              }`}
            >
              Insights & Resources
            </a>

            <a aria-current={isActive('/careers') ? 'page' : undefined} href={'/careers'}
              className={`block w-full text-left px-4 py-3 rounded-lg font-display font-medium text-base ${
                isActive('/careers')
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#E2E8F0] hover:bg-[#0B1B32]'
              }`}
            >
              Careers
            </a>

            <a aria-current={isActive('/contact') ? 'page' : undefined} href={'/contact'}
              className={`block w-full text-left px-4 py-3 rounded-lg font-display font-medium text-base ${
                isActive('/contact')
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#E2E8F0] hover:bg-[#0B1B32]'
              }`}
            >
              Contact
            </a>

            <div className="pt-4 mt-4 border-t border-[#1E293B] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href={'/contact?tab=quote'}
                className="w-full py-3 px-4 rounded-lg bg-[#2563EB] text-white font-medium text-center text-sm flex items-center justify-center gap-2"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href={'/contact?tab=consultation'}
                className="w-full py-3 px-4 rounded-lg bg-[#0B1B32] border border-[#1E293B] text-white font-medium text-center text-sm"
              >
                Request Consultation
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
