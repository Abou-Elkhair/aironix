import { useEffect, useState } from 'react';
import { usePath } from './router';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { FamilyPage } from './pages/FamilyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { familyBySlug } from './site/products';
import { SpecsPage } from './pages/SpecsPage';
import { ProductsPage } from './pages/ProductsPage';
import { TechnicalOfficePage } from './pages/TechnicalOfficePage';
import { ApprovalsPage } from './pages/ApprovalsPage';
import { ProcessPage } from './pages/ProcessPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { Link, type Lang } from './components/ui';
import { CONTACT } from './content.js';

const META: Record<string, { title: { ar: string; en: string }; desc: { ar: string; en: string } }> = {
  '/': {
    title: {
      ar: 'AIRONIX | دكتات صاج بمواصفة SMACNA، مصنع في التجمع الخامس',
      en: 'AIRONIX | HVAC sheet-metal ductwork manufacturer in Egypt',
    },
    desc: {
      ar: 'إيرونيكس لتكنولوجيا الهواء، مصنع دكتات صاج في التجمع الخامس من 2021. دكتات مستطيلة ودائرية بمواصفة SMACNA، وكل توريدة بملف اعتماد وشهادات ميل.',
      en: 'AIRONIX for Air Technology — SMACNA ductwork manufactured in New Cairo, delivered with a submittal file and mill certificates.',
    },
  },
  '/products/rectangular-duct': {
    title: {
      ar: 'دكتات مستطيلة مجلفنة | AIRONIX',
      en: 'Galvanized rectangular ductwork | AIRONIX',
    },
    desc: {
      ar: 'جدول سماكات SMACNA للمستطيل المجلفن من 0.7 مم (24 ga) لـ1.2 مم (18 ga)، بوصلة Pittsburgh وTDF.',
      en: 'SMACNA gauge schedule for galvanized rectangular ducts: 0.7 mm (24 ga) to 1.2 mm (18 ga), Pittsburgh seam and TDF joints.',
    },
  },
  '/products/spiral-duct': {
    title: { ar: 'دكتات دائرية حلزونية | AIRONIX', en: 'Spiral round duct | AIRONIX' },
    desc: { ar: 'دكتات دائرية حلزونية على Spiro Tubeformer بطول 3000 مم، بضغط لحد ±10 بوصة ماء للمجلفن.', en: 'Spiral round duct formed on a Spiro Tubeformer at 3000 mm, up to ±10 in. wg galvanized.' },
  },
  '/products/longitudinal-round': {
    title: { ar: 'دكتات دائرية طولية | AIRONIX', en: 'Longitudinal-seam round duct | AIRONIX' },
    desc: { ar: 'وصلة طولية بتثبيت ميكانيكي كل 152 مم، للأقطار الكبيرة والضغوط اللي الحلزوني مش بيغطيها.', en: 'Longitudinal seam with mechanical fastening at 152 mm, for large diameters and higher pressures.' },
  },
  '/products/black-steel-welded': {
    title: { ar: 'دكتات سوداء ملحومة للحريق وسحب الدخان | AIRONIX', en: 'Welded black steel duct | AIRONIX' },
    desc: { ar: 'دكتات سوداء ملحومة للحريق وسحب الدخان، 14 ga لكل الأحجام، وحشوة Superlite GP-150.', en: 'Welded black steel duct for fire and smoke extract, 14 ga for all sizes, Superlite GP-150 gasket.' },
  },
  '/products/kitchen-duct': {
    title: { ar: 'دكتات مطابخ على NFPA 96 | AIRONIX', en: 'Kitchen extract duct, NFPA 96 | AIRONIX' },
    desc: { ar: 'دكتات شفط مطابخ على NFPA 96 من لفائف مدرفلة على البارد، 16 ga كحد أدنى.', en: 'Kitchen extract duct to NFPA 96 from cold-rolled coil, 16 ga minimum.' },
  },
  '/products/stainless-duct': {
    title: { ar: 'دكتات ستانلس ستيل | AIRONIX', en: 'Stainless steel duct | AIRONIX' },
    desc: { ar: 'دكتات ستانلس 304 و316L، مستطيل ودائري، بوصلة طولية أو لحام أرجون.', en: 'Stainless duct 304 and 316L, rectangular and round, longitudinal seam or argon welded.' },
  },
  '/products/fittings': {
    title: { ar: 'وصلات ومصنوعات الصاج | AIRONIX', en: 'Fittings and sheet-metal work | AIRONIX' },
    desc: { ar: 'أكواع ومخاريط وتحويلات وصناديق، قص بلازما على ماكينات CNC بأبعاد من جداول SMACNA.', en: 'Elbows, tapers, transitions and boxes, plasma cut on CNC machines to SMACNA tables.' },
  },
  '/products/volume-control-damper': {
    title: { ar: 'دامبرز التحكم في الحجم VCD1–VCD5 | AIRONIX', en: 'Volume control dampers VCD1–VCD5 | AIRONIX' },
    desc: { ar: 'دامبرز VCD1–VCD5، أحادي ومزدوج الجدار، تسريب Class II حسب AMCA 500-D.', en: 'VCD1–VCD5 dampers, single and double skin, Class II leakage to AMCA 500-D.' },
  },
  '/specifications': {
    title: {
      ar: 'جداول المواصفات الفنية | AIRONIX',
      en: 'Technical specification tables | AIRONIX',
    },
    desc: {
      ar: 'جداول السماكة والوصلات والاختبارات: SMACNA، AMCA 500-D، NFPA 90A و96.',
      en: 'Duct gauge, joint and test tables: SMACNA, AMCA 500-D, NFPA 90A/96, with the profile page reference for every table.',
    },
  },
  '/products': {
    title: { ar: 'المنتجات | AIRONIX', en: 'Products | AIRONIX' },
    desc: {
      ar: '8 عائلات دكتات: مستطيل مجلفن، حلزوني، دائري طولي، أسود ملحوم للحريق، مطابخ NFPA 96، ستانلس، وصلات، ودامبرز VCD.',
      en: 'Eight duct families: galvanized rectangular, spiral, welded black steel, NFPA 96 kitchen, stainless, fittings and VCD dampers.',
    },
  },
  '/technical-office': {
    title: { ar: 'المكتب الفني | AIRONIX', en: 'Technical office | AIRONIX' },
    desc: {
      ar: 'رسومات تصنيع، جداول Duct Construction، اعتماد خامات، ومتابعة الاعتماد مع الاستشاري قبل التصنيع.',
      en: 'Shop drawings, duct construction sheets, material approvals and submittal follow-up with the consultant before fabrication.',
    },
  },
  '/approvals': {
    title: { ar: 'الاعتمادات والاختبارات | AIRONIX', en: 'Approvals and tests | AIRONIX' },
    desc: {
      ar: 'قائمة موردين معتمدة من EHAF، خطاب اعتماد من ACE، شهادات ميل من موردي الصاج، واختبارات معامل مستقلة.',
      en: 'EHAF approved vendor list, ACE approval letter, supplier mill certificates and independent laboratory tests.',
    },
  },
  '/process': {
    title: { ar: 'التصنيع والأسئلة الشائعة | AIRONIX', en: 'Fabrication and FAQ | AIRONIX' },
    desc: {
      ar: 'الماكينات اللي بنشتغل عليها، خمس خطوات من الرسم للتسليم، وأسئلة المقاولين عن المواصفات والتوريد.',
      en: 'The machines named in the profile, five steps from drawing to delivery, and the questions contractors ask.',
    },
  },
  '/about': {
    title: { ar: 'الشركة | AIRONIX', en: 'Company | AIRONIX' },
    desc: {
      ar: 'إيرونيكس لتكنولوجيا الهواء، مصنع دكتات صاج في التجمع الخامس من 2021، بيشتغل مع مكاتب استشارية وشركات مقاولات.',
      en: 'AIRONIX for Air Technology, a sheet-metal duct factory in Fifth Settlement since 2021.',
    },
  },
  '/contact': {
    title: { ar: 'التواصل | AIRONIX', en: 'Contact | AIRONIX' },
    desc: {
      ar: 'عنوان المصنع في التجمع الخامس، واتساب وتليفون وإيميل.',
      en: 'Factory address in Fifth Settlement, WhatsApp, phone and email.',
    },
  },
  '/projects': {
    title: { ar: 'المشاريع | AIRONIX', en: 'Projects | AIRONIX' },
    desc: {
      ar: 'قائمة المشاريع بالمقاولين والاستشاريين ومراجعات المواد المتاحة.',
      en: 'Project references, contractors, consultants and selected material reviews.',
    },
  },
};

function WhatsAppFab({ lang }: { lang: Lang }) {
  const [raised, setRaised] = useState(false);
  const path = usePath();
  useEffect(() => {
    const submit = document.querySelector<HTMLButtonElement>('form button[type="submit"]');
    if (!submit) { setRaised(false); return; }
    const update = () => {
      const rect = submit.getBoundingClientRect();
      const bottom = window.innerHeight;
      setRaised(rect.bottom > bottom - 76 && rect.top < bottom - 12);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [path]);
  const label = lang === 'ar' ? 'كلّمنا على واتساب' : 'Message us on WhatsApp';
  return (
    <a
      href={`https://wa.me/${CONTACT.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={raised ? { bottom: 'calc(6.5rem + env(safe-area-inset-bottom))' } : undefined}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_-10px_rgba(12,59,58,.6)] transition-transform duration-200 hover:-translate-y-0.5 print:hidden"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2zm0 18.02c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.14.82.84-3.07-.2-.32a8.1 8.1 0 0 1-1.24-4.31c0-4.48 3.64-8.12 8.12-8.12s8.12 3.64 8.12 8.12-3.64 8.12-8.12 8.12zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
      </svg>
    </a>
  );
}

export default function App() {
  const path = usePath();
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem('aironix-lang') === 'en' ? 'en' : 'ar';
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
  else if (path === '/products') page = <ProductsPage lang={lang} />;
  else if (path === '/technical-office') page = <TechnicalOfficePage lang={lang} />;
  else if (path === '/approvals') page = <ApprovalsPage lang={lang} />;
  else if (path === '/process') page = <ProcessPage lang={lang} />;
  else if (path === '/about') page = <AboutPage lang={lang} />;
  else if (path === '/contact') page = <ContactPage lang={lang} />;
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
      <WhatsAppFab lang={lang} />
      <SiteFooter lang={lang} />
    </div>
  );
}
