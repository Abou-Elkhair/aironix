import { useEffect, useState } from 'react';
import { usePath } from './router';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { FamilyPage } from './pages/FamilyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { familyBySlug } from './site/products';
import { SpecsPage } from './pages/SpecsPage';
import { Link, type Lang } from './components/ui';

const META: Record<string, { title: { ar: string; en: string }; desc: { ar: string; en: string } }> = {
  '/': {
    title: {
      ar: 'AIRONIX | تصنيع مجاري هواء التكييف المركزي في مصر',
      en: 'AIRONIX | HVAC sheet-metal ductwork manufacturer in Egypt',
    },
    desc: {
      ar: 'إيرونيكس لتكنولوجيا الهواء — تصنيع وتوريد مجاري الهواء المعدنية بمواصفة SMACNA في القاهرة الجديدة، مع ملف اعتماد وشهادات ميل لكل توريدة.',
      en: 'AIRONIX for Air Technology — SMACNA ductwork manufactured in New Cairo, delivered with a submittal file and mill certificates.',
    },
  },
  '/products/rectangular-duct': {
    title: {
      ar: 'مجاري مستطيلة مجلفنة | AIRONIX',
      en: 'Galvanized rectangular ductwork | AIRONIX',
    },
    desc: {
      ar: 'جدول سماكات SMACNA للمجاري المستطيلة المجلفنة: من 0.7 مم (24 ga) إلى 1.2 مم (18 ga)، وصلة Pittsburgh وTDF.',
      en: 'SMACNA gauge schedule for galvanized rectangular ducts: 0.7 mm (24 ga) to 1.2 mm (18 ga), Pittsburgh seam and TDF joints.',
    },
  },
  '/specifications': {
    title: {
      ar: 'جداول المواصفات الفنية | AIRONIX',
      en: 'Technical specification tables | AIRONIX',
    },
    desc: {
      ar: 'جداول سماكات ووصلات واختبارات مجاري الهواء: SMACNA، AMCA 500-D، NFPA 90A/96، وأرقام صفحات ملف الشركة لكل جدول.',
      en: 'Duct gauge, joint and test tables: SMACNA, AMCA 500-D, NFPA 90A/96, with the profile page reference for every table.',
    },
  },
};

export default function App() {
  const path = usePath();
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return (localStorage.getItem('aironix-lang') as Lang) || 'ar';
    } catch {
      return 'ar';
    }
  });

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('aironix-lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  useEffect(() => {
    const meta = META[path] || META['/'];
    document.title = meta.title[lang];
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.desc[lang]);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title[lang]);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.desc[lang]);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', window.location.origin + path);
  }, [path, lang]);

  const family = path.startsWith('/products/') ? familyBySlug(path.replace('/products/', '')) : undefined;

  let page;
  if (path === '/specifications') page = <SpecsPage lang={lang} />;
  else if (path === '/projects') page = <ProjectsPage lang={lang} />;
  else if (family) page = <FamilyPage family={family} lang={lang} />;
  else if (path === '/') page = <HomePage lang={lang} />;
  else
    page = (
      <section className="section">
        <div className="container-x">
          <p className="t-kicker">404</p>
          <h1 className="t-h2 mt-4">{lang === 'ar' ? 'الصفحة غير موجودة' : 'Page not found'}</h1>
          <div className="mt-8">
            <Link href="/" className="btn btn-primary">
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </Link>
          </div>
        </div>
      </section>
    );

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <SiteHeader lang={lang} onToggleLang={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))} />
      <main className="flex-1">{page}</main>
      <SiteFooter lang={lang} />
    </div>
  );
}
