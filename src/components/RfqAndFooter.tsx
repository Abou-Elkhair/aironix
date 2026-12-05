import { useEffect, useState, type FormEvent } from 'react';
import { Mail, MapPin, MessageCircle, Phone, Globe, CheckCircle2 } from 'lucide-react';
import { COMPANY, PRODUCTS } from '../data.js';
import { buildRfqWhatsAppUrl, validatePhoneNumber } from '../utils/calculator';
import type { Language } from './Header';

interface FooterCopy {
  about: string;
  contactTitle: string;
  addressLabel: string;
  phoneLabel: string;
  emailLabel: string;
  websiteLabel: string;
  mapTitle: string;
  mapOpen: string;
  copyright: string;
  mobileStickyCta: string;
  whatsappAria: string;
}

interface RfqSectionProps {
  lang: Language;
  selectedProductId: string;
  onSelectProductId: (id: string) => void;
  prefilledSpecs?: string;
  prefillNonce?: number;
  rfqCopy: {
    kicker: string;
    title: string;
    subtitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      product: string;
      specs: string;
      specsPlaceholder: string;
      city: string;
      cityPlaceholder: string;
    };
    submit: string;
    successTitle: string;
    successBody: string;
    openWhatsappAgain: string;
    errors: {
      nameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
    };
  };
  footerCopy: FooterCopy;
}

interface FooterAndMobileActionsProps {
  lang: Language;
  footerCopy: FooterCopy;
}

export function RfqSection({
  lang,
  selectedProductId,
  onSelectProductId,
  prefilledSpecs,
  prefillNonce,
  rfqCopy,
  footerCopy,
}: RfqSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [specs, setSpecs] = useState('');
  const [city, setCity] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (prefillNonce && prefilledSpecs) {
      setSpecs(prefilledSpecs);
    }
  }, [prefillNonce, prefilledSpecs]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};

    if (!name.trim()) {
      nextErrors.name = rfqCopy.errors.nameRequired;
    }

    if (!phone.trim()) {
      nextErrors.phone = rfqCopy.errors.phoneRequired;
    } else if (!validatePhoneNumber(phone)) {
      nextErrors.phone = rfqCopy.errors.phoneInvalid;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const chosenProduct =
      PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

    const url = buildRfqWhatsAppUrl(
      {
        name,
        company,
        phone,
        productNameAr: chosenProduct.name[lang],
        specs,
        city,
      },
      lang
    );

    setSubmittedUrl(url);

    // Open WhatsApp link safely via anchor element click (avoids window.open)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  return (
    <section
      id="rfq"
      className="scroll-mt-16 py-14 md:py-24 bg-[#F8FBFC] border-b border-[#0E777F]/18"
    >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Form Intro & Direct Contact Card */}
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#C4371F] mb-2">
                {rfqCopy.kicker}
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#063A3F] mb-3"
                style={{ textWrap: 'balance' }}
              >
                {rfqCopy.title}
              </h2>
              <p className="text-[#2E3D40] text-base leading-relaxed mb-8">
                {rfqCopy.subtitle}
              </p>

              <div className="bg-gradient-to-br from-[#042327] to-[#063A3F] text-white border border-[#0E777F]/45 rounded-xl p-5 sm:p-6 space-y-4 shadow-md">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#FFB4A6] shrink-0 mt-3" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#CBE3E7]">
                      {footerCopy.phoneLabel}
                    </p>
                    <a
                      href={COMPANY.phoneHref}
                      dir="ltr"
                      className="inline-flex items-center min-h-[44px] text-base font-bold text-white hover:underline tabular-nums"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#FFB4A6] shrink-0 mt-3" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#CBE3E7]">
                      {footerCopy.emailLabel}
                    </p>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      dir="ltr"
                      className="inline-flex items-center min-h-[44px] text-base font-semibold text-white hover:underline"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FFB4A6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#CBE3E7]">
                      {footerCopy.addressLabel}
                    </p>
                    <p className="text-sm text-[#DAEEF3] leading-relaxed mt-0.5">
                      {COMPANY.address[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RFQ Form */}
            <div className="lg:col-span-7 bg-white border border-[#0E777F]/22 rounded-xl p-5 sm:p-8 shadow-sm">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-name"
                      className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                    >
                      {rfqCopy.fields.name} <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={rfqCopy.fields.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-company"
                      className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                    >
                      {rfqCopy.fields.company}
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={rfqCopy.fields.companyPlaceholder}
                      className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-phone"
                      className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                    >
                      {rfqCopy.fields.phone} <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder={rfqCopy.fields.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] tabular-nums bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-city"
                      className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                    >
                      {rfqCopy.fields.city}
                    </label>
                    <input
                      id="rfq-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={rfqCopy.fields.cityPlaceholder}
                      className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-product"
                    className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                  >
                    {rfqCopy.fields.product}
                  </label>
                  <select
                    id="rfq-product"
                    value={selectedProductId}
                    onChange={(e) => onSelectProductId(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                  >
                    {PRODUCTS.map((prod) => (
                      <option key={prod.id} value={prod.id}>
                        {prod.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rfq-specs"
                    className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                  >
                    {rfqCopy.fields.specs}
                  </label>
                  <textarea
                    id="rfq-specs"
                    rows={3}
                    value={specs}
                    onChange={(e) => setSpecs(e.target.value)}
                    placeholder={rfqCopy.fields.specsPlaceholder}
                    className="w-full px-3.5 py-2.5 text-base text-[#0A5C63] bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-5 py-3 inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-white bg-[#DC4429] hover:bg-[#BF351D] rounded-lg transition-colors cursor-pointer text-center leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C63]"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>{rfqCopy.submit}</span>
                </button>

                {submittedUrl && (
                  <div
                    role="status"
                    className="mt-4 p-4 bg-white border border-[#0E777F]/35 rounded-lg"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-[#0E777F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-2">
                        <p className="text-sm font-bold text-[#0A5C63]">
                          {rfqCopy.successTitle}
                        </p>
                        <p className="text-xs text-[#2E3D40]">{rfqCopy.successBody}</p>
                        <a
                          href={submittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-bold text-white bg-[#0E777F] hover:bg-[#09555B] rounded-lg"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>{rfqCopy.openWhatsappAgain}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
  );
}

export function FooterAndMobileActions({
  lang,
  footerCopy,
}: FooterAndMobileActionsProps) {
  const quickWhatsappHref = `https://wa.me/${COMPANY.whatsappNumber}`;

  return (
    <>
      {/* Footer */}
      <footer className="bg-gradient-to-b from-[#084D52] to-[#063A3F] text-white pt-12 pb-24 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            {/* Brand Summary */}
            <div className="md:col-span-5 space-y-3">
              <div className="inline-flex items-center bg-white rounded-lg px-3.5 py-2 shadow-sm">
                <img
                  src={COMPANY.logoPath}
                  alt={`${COMPANY.brandName} — ${COMPANY.slogan}`}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-sm font-semibold text-white">
                {COMPANY.legalName[lang]}
              </p>
              <p className="text-sm text-[#DAEEF3] leading-relaxed max-w-md">
                {footerCopy.about}
              </p>
            </div>

            {/* Contact Details */}
            <div className="md:col-span-4 space-y-3 text-sm">
              <h3 className="text-base font-bold text-white mb-2">
                {footerCopy.contactTitle}
              </h3>
              <p className="text-[#DAEEF3] leading-relaxed">{COMPANY.address[lang]}</p>
              <div className="pt-1 space-y-2">
                <div>
                  <a
                    href={COMPANY.phoneHref}
                    dir="ltr"
                    className="inline-flex items-center gap-2 min-h-[44px] text-white font-semibold hover:underline tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#F0583C]" aria-hidden="true" />
                    <span>{COMPANY.phoneDisplay}</span>
                  </a>
                </div>
                <div>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    dir="ltr"
                    className="inline-flex items-center gap-2 min-h-[44px] text-[#DAEEF3] hover:text-white hover:underline"
                  >
                    <Mail className="w-4 h-4 text-[#F0583C]" aria-hidden="true" />
                    <span>{COMPANY.email}</span>
                  </a>
                </div>
                <div className="inline-flex items-center gap-2 text-[#DAEEF3]" dir="ltr">
                  <Globe className="w-4 h-4 text-[#F0583C]" aria-hidden="true" />
                  <span>{COMPANY.website}</span>
                </div>
              </div>
            </div>

            {/* Schematic Location Map Placeholder */}
            <div className="md:col-span-3">
              <div className="bg-white/10 border border-white/18 rounded-xl p-4 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FFD5CC] mb-2">
                    <MapPin className="w-4 h-4 shrink-0 text-[#F0583C]" aria-hidden="true" />
                    <span>{footerCopy.mapTitle}</span>
                  </div>
                  {/* Schematic street grid representation */}
                  <svg
                    viewBox="0 0 200 90"
                    className="w-full h-auto rounded bg-[#052E32] border border-white/15 mb-3"
                    aria-hidden="true"
                  >
                    <line x1="0" y1="30" x2="200" y2="30" stroke="#78BCBC" strokeOpacity="0.3" strokeWidth="4" />
                    <line x1="0" y1="68" x2="200" y2="68" stroke="#78BCBC" strokeOpacity="0.18" strokeWidth="2" />
                    <line x1="65" y1="0" x2="65" y2="90" stroke="#78BCBC" strokeOpacity="0.22" strokeWidth="2" />
                    <line x1="140" y1="0" x2="140" y2="90" stroke="#78BCBC" strokeOpacity="0.22" strokeWidth="2" />
                    <circle cx="102" cy="48" r="7" fill="#F0583C" />
                    <circle cx="102" cy="48" r="3" fill="white" />
                    <text x="100" y="20" textAnchor="middle" fill="#DAEEF3" fontSize="8">
                      Street 90 North
                    </text>
                  </svg>
                </div>

                <a
                  href={COMPANY.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-3 py-2 text-xs font-bold text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors text-center"
                >
                  {footerCopy.mapOpen}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 text-xs text-[#DAEEF3] flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>{footerCopy.copyright}</p>
            <p dir="ltr" className="font-mono text-[#BCE0E8]">
              SMACNA · ASHRAE
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={quickWhatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={footerCopy.whatsappAria}
        className="fixed bottom-16 end-4 md:bottom-6 md:end-6 z-40 w-12 h-12 rounded-full bg-[#0E777F] hover:bg-[#09555B] text-white shadow-lg border border-white/25 flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0583C]"
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </a>

      {/* Sticky Mobile Bottom Bar (keeps total mobile sticky height <= 15% viewport) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-sm border-t border-[#0E777F]/15 px-3 py-1.5">
        <a
          href="#rfq"
          className="w-full min-h-[44px] flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#DC4429] hover:bg-[#BF351D] rounded-lg"
        >
          <span>{footerCopy.mobileStickyCta}</span>
        </a>
      </div>
    </>
  );
}
