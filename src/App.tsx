import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { defaultSiteConfig, SiteConfigType } from './config/siteConfig';
import { applyPageSEO } from './utils/seoManager';
import { findPage, getPageSEO } from './data/pageRoutes';
import { normalizeRoute, parseRouteString, readBrowserRoute, legacyTarget } from './utils/routes';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingActions } from './components/layout/FloatingActions';
import { ConfigInspectorModal } from './components/layout/ConfigInspectorModal';
import { CompanyProfileModal } from './components/layout/CompanyProfileModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { ProductsOverviewPage } from './pages/ProductsOverviewPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { PortfolioOverviewPage } from './pages/PortfolioOverviewPage';
import { PortfolioDetailPage } from './pages/PortfolioDetailPage';
import { InsightsOverviewPage } from './pages/InsightsOverviewPage';
import { InsightDetailPage } from './pages/InsightDetailPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage, ContactFormTab } from './pages/ContactPage';
import { LegalPage, LegalDocType } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App({ initialRoute }: { initialRoute?: string } = {}) {
  const [siteConfig, setSiteConfig] = useState<SiteConfigType>(defaultSiteConfig);
  const [routeString, setRouteString] = useState(() => normalizeRoute(initialRoute ?? (typeof window === 'undefined' ? '/' : readBrowserRoute())));
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const navigate = useCallback((target: string) => {
    const next = normalizeRoute(target);
    if (next !== window.location.pathname + window.location.search + window.location.hash) window.history.pushState(null, '', next);
    setRouteString(next);
  }, []);

  useEffect(() => {
    const syncLocation = () => {
      const next = readBrowserRoute();
      if (legacyTarget(window.location.hash)) window.history.replaceState(null, '', next);
      setRouteString(next);
    };
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    return () => { window.removeEventListener('popstate', syncLocation); window.removeEventListener('hashchange', syncLocation); };
  }, []);

  const parsed = parseRouteString(routeString);
  const previousPath = useRef(parsed.pathname);
  useEffect(() => {
    applyPageSEO(getPageSEO(parsed.pathname));
    const changedPage = previousPath.current !== parsed.pathname;
    previousPath.current = parsed.pathname;
    const timer = window.setTimeout(() => {
      const target = parsed.anchor ? document.getElementById(parsed.anchor) : document.getElementById('main-content');
      if (!target) return;
      if (changedPage || parsed.anchor) {
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      if (changedPage || parsed.anchor) {
        const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
        window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight), behavior: 'instant' });
      }
    }, 220);
    return () => window.clearTimeout(timer);
  }, [parsed.pathname, parsed.anchor]);

  const renderPage = () => {
    const p = parsed.pathname;
    if (!findPage(p)) return <NotFoundPage onNavigate={navigate} />;

    if (p === '/') {
      return <HomePage onNavigate={navigate} siteConfig={siteConfig} />;
    }
    if (p === '/about') {
      return (
        <AboutPage
          onNavigate={navigate}
          siteConfig={siteConfig}
          onDownloadProfile={() => setProfileModalOpen(true)}
        />
      );
    }
    if (p === '/services') {
      return <ServicesOverviewPage onNavigate={navigate} />;
    }
    if (p.startsWith('/services/')) {
      const slug = p.replace('/services/', '');
      return <ServiceDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (p === '/solutions') {
      return <SolutionsPage onNavigate={navigate} />;
    }
    if (p === '/products') {
      return (
        <ProductsOverviewPage onNavigate={navigate} siteConfig={siteConfig} />
      );
    }
    if (p.startsWith('/products/')) {
      const slug = p.replace('/products/', '');
      return (
        <ProductDetailPage
          slug={slug}
          onNavigate={navigate}
          siteConfig={siteConfig}
        />
      );
    }
    if (p === '/industries') {
      return <IndustriesPage onNavigate={navigate} />;
    }
    if (p === '/portfolio') {
      return <PortfolioOverviewPage onNavigate={navigate} />;
    }
    if (p.startsWith('/portfolio/')) {
      const slug = p.replace('/portfolio/', '');
      return <PortfolioDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (p === '/insights') {
      return <InsightsOverviewPage onNavigate={navigate} />;
    }
    if (p.startsWith('/insights/')) {
      const slug = p.replace('/insights/', '');
      return <InsightDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (p === '/careers') {
      return (
        <CareersPage
          onNavigate={navigate}
          siteConfig={siteConfig}
        />
      );
    }
    if (p === '/contact') {
      const tabParam = parsed.query.tab as ContactFormTab | undefined;
      const validTab: ContactFormTab =
        tabParam === 'quote' ||
        tabParam === 'consultation' ||
        tabParam === 'demo' ||
        tabParam === 'general'
          ? tabParam
          : 'general';

      return (
        <ContactPage
          initialTab={validTab}
          initialService={parsed.query.service || ''}
          initialProduct={parsed.query.product || ''}
          onNavigate={navigate}
          siteConfig={siteConfig}
        />
      );
    }
    if (p.startsWith('/legal/')) {
      const rawKey = p.replace('/legal/', '');
      const docType: LegalDocType =
        rawKey === 'terms' ||
        rawKey === 'cookies' ||
        rawKey === 'accessibility'
          ? rawKey
          : 'privacy';
      return <LegalPage docType={docType} onNavigate={navigate} />;
    }

    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050B14] text-white" onClick={(event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin || !['http:', 'https:'].includes(url.protocol) || /\.[a-z0-9]+$/i.test(url.pathname)) return;
      event.preventDefault();
      navigate(url.pathname + url.search + url.hash);
    }}>
      {/* Skip to main content link for keyboard/screen-reader accessibility */}
      <a
        href={`${routeString.split('#')[0]}#main-content`}
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById('main-content');
          if (!main) return;
          main.focus({ preventScroll: true });
          const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
          window.scrollTo({ top: Math.max(0, main.getBoundingClientRect().top + window.scrollY - headerHeight), behavior: 'instant' });
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#06B6D4] focus:text-[#050B14] focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar
        currentPath={parsed.pathname}
        onNavigate={navigate}
        siteConfig={siteConfig}
        onOpenConfigModal={import.meta.env.DEV ? () => setConfigModalOpen(true) : undefined}
      />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={parsed.pathname}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={navigate}
        siteConfig={siteConfig}
        onOpenConfigModal={import.meta.env.DEV ? () => setConfigModalOpen(true) : undefined}
        onDownloadProfile={() => setProfileModalOpen(true)}
      />

      <FloatingActions siteConfig={siteConfig} />

      {import.meta.env.DEV && <ConfigInspectorModal
        isOpen={configModalOpen}
        onClose={() => setConfigModalOpen(false)}
        siteConfig={siteConfig}
        onUpdateConfig={setSiteConfig}
      />}

      <CompanyProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        siteConfig={siteConfig}
      />
    </div>
  );
}

export default App;
