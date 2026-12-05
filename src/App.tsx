import { useEffect, useState } from 'react';
import { COPY, PRODUCTS, SEO_META } from './data.js';
import { Header, type Language } from './components/Header';
import { Hero } from './components/Hero';
import { TrustAndClientsSection } from './components/TrustAndClientsSection';
import { ProductsSection } from './components/ProductsSection';
import { PriceCalculator } from './components/PriceCalculator';
import { ProjectsSection, type ProjectRecord } from './components/ProjectsSection';
import { IndustriesSection } from './components/IndustriesSection';
import { FactoryQualitySection } from './components/FactoryQualitySection';
import { DownloadsSection } from './components/DownloadsSection';
import { RfqSection, FooterAndMobileActions } from './components/RfqAndFooter';

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [activeProjectSector, setActiveProjectSector] = useState<string>('all');
  const [prefilledSpecs, setPrefilledSpecs] = useState<string>('');
  const [prefillNonce, setPrefillNonce] = useState<number>(0);

  // Sync HTML dir, lang, title, and bilingual SEO/OpenGraph tags whenever language switches
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const seo = SEO_META[lang];
    document.title = seo.title;
    setMetaContent('meta[name="description"]', seo.description);
    setMetaContent('meta[property="og:title"]', seo.ogTitle);
    setMetaContent('meta[property="og:description"]', seo.ogDescription);
    setMetaContent('meta[property="og:locale"]', seo.locale);
    setMetaContent('meta[name="twitter:title"]', seo.ogTitle);
    setMetaContent('meta[name="twitter:description"]', seo.ogDescription);

    const currentUrl = window.location.origin + window.location.pathname;
    setMetaContent('meta[property="og:url"]', currentUrl);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', currentUrl);
  }, [lang]);

  const copy = COPY[lang];

  const handleRequestQuoteForProduct = (productId: string) => {
    setSelectedProductId(productId);
    const rfqEl = document.getElementById('rfq');
    if (rfqEl) {
      rfqEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectIndustrySector = (sectorId: string) => {
    setActiveProjectSector(sectorId);
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestSimilarProject = (project: ProjectRecord) => {
    const note =
      lang === 'ar'
        ? `مشروع مشابه لـ: ${project.name.ar} (القطاع: ${project.sectorLabel.ar})`
        : `Similar project reference: ${project.name.en} (Sector: ${project.sectorLabel.en})`;
    setPrefilledSpecs(note);
    setPrefillNonce((n) => n + 1);
    const rfqEl = document.getElementById('rfq');
    if (rfqEl) {
      rfqEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2E3D40] overflow-x-hidden">
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        navCopy={copy.nav}
        langToggleLabel={copy.langToggle}
        langToggleAria={copy.langToggleAria}
      />

      <main className="flex-1">
        <Hero lang={lang} heroCopy={copy.hero} trustBar={copy.trustBar} />

        <TrustAndClientsSection lang={lang} copy={copy.clientsTrust} />

        <ProductsSection
          lang={lang}
          copy={copy.products}
          onRequestQuoteForProduct={handleRequestQuoteForProduct}
        />

        <PriceCalculator lang={lang} copy={copy.calculator} />

        <ProjectsSection
          lang={lang}
          activeSector={activeProjectSector}
          onSelectSector={setActiveProjectSector}
          onRequestSimilarProject={handleRequestSimilarProject}
          copy={copy.projects}
        />

        <IndustriesSection
          lang={lang}
          onSelectIndustrySector={handleSelectIndustrySector}
          copy={copy.industries}
        />

        <FactoryQualitySection lang={lang} copy={copy.quality} />

        <DownloadsSection lang={lang} copy={copy.downloads} />

        <RfqSection
          lang={lang}
          selectedProductId={selectedProductId}
          onSelectProductId={setSelectedProductId}
          prefilledSpecs={prefilledSpecs}
          prefillNonce={prefillNonce}
          rfqCopy={copy.rfq}
          footerCopy={copy.footer}
        />
      </main>

      <FooterAndMobileActions lang={lang} footerCopy={copy.footer} />
    </div>
  );
}
