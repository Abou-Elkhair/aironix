import { CONTACT, HOME } from '../content.js';
import { COZY } from '../site/cozy.js';
import { FAMILIES } from '../site/products';
import { ProductCard } from '../components/ProductCard';
import { Link, Reveal, T, type Lang } from '../components/ui';

export function ProductsPage({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[300px]"
          style={{ background: 'radial-gradient(55% 100% at 60% 0%, #DCEDE8 0%, rgba(245,245,243,0) 72%)' }}
        />
        <div className="container-x relative pb-10 pt-8 md:pb-14 md:pt-12">
          <nav className="t-cap mb-5 flex items-center gap-2 text-[13px]">
            <Link href="/" className="link-line">{ar ? 'الرئيسية' : 'Home'}</Link>
            <span className="text-line">/</span>
            <span>{ar ? 'المنتجات' : 'Products'}</span>
          </nav>
          <h1 className="t-display max-w-[22ch]">
            {ar ? 'تمان عائلات، وكل واحدة بجدولها' : 'Eight families, each with its own tables'}
          </h1>
          <p className="t-body mt-5 max-w-[54ch] text-muted">
            {ar
              ? 'اختار العائلة واقرا السماكة والوصلة والتقوية قبل ما تطلب عرض. كل رقم على الكارت له جدول كامل في صفحة المواصفات، ومكتوب جنبه صفحة ملف الشركة.'
              : 'Pick a family and read the gauge, joint and reinforcement before asking for a quote. Every figure on a card has a full table on the specifications page, with its profile page beside it.'}
          </p>
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className="container-x grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FAMILIES.map((f, i) => (
            <Reveal key={f.slug}>
              <ProductCard family={f} lang={lang} />
            </Reveal>
          ))}
        </div>
        <div className="container-x mt-10 flex flex-wrap items-center gap-4">
          <Link href="/specifications" className="btn btn-ghost">{ar ? 'كل الجداول الفنية' : 'All technical tables'}</Link>
          <Link href="/technical-office" className="link-underline text-[15px] font-medium">
            {ar ? 'المكتب الفني والملفات' : 'Technical office and files'}
          </Link>
        </div>
      </section>

      <section className="bg-deep py-12 text-white md:py-16">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="t-h2 max-w-[24ch] text-white">{T(COZY.closing.title, lang)}</h2>
            <p className="mt-3 max-w-[42ch] text-[14px] leading-7 text-white/70">{T(COZY.closing.sub, lang)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/#rfq" className="btn btn-primary bg-accent hover:bg-accent/90">{T(HOME.hero.cta1, lang)}</Link>
            <a href={CONTACT.phoneHref} className="tnum text-[15px] text-white/80 hover:text-white" dir="ltr">{CONTACT.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
