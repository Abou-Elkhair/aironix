/**
 * ============================================================================
 * AIRONIX FOR AIR TECHNOLOGY — CENTRAL EDITABLE DATA FILE (src/data.js)
 * ============================================================================
 * All website texts, prices, products, SMACNA tables, projects, and contact
 * information live here. The owner can update copy, prices, or photos here
 * without touching any React component code.
 * ============================================================================
 */

// EDIT THESE NUMBERS — Material unit prices in Egyptian Pounds (EGP) per kg
export const PRICE_PER_KG = {
  galvanized: 95, // Galvanized Steel (صاج مجلفن) — EGP / kg
  black: 90,      // Black Steel (صاج أسود) — EGP / kg
  stainless: 220, // Stainless Steel (ستانلس ستيل) — EGP / kg
  aluminum: 240,  // Aluminum reference density support (ألومنيوم) — EGP / kg
};

// Company contact & identity (exact verified facts only)
export const COMPANY = {
  brandName: 'AIRONIX',
  logoPath: '/assets/aistudio/IMG_0970_3b9c73c4.PNG',
  slogan: 'EVERY BREATH FLOWS THROUGH US',
  legalName: {
    ar: 'شركة إيرونيكس لتكنولوجيا الهواء',
    en: 'AIRONIX for Air Technology',
  },
  foundedYear: 2021,
  whatsappNumber: '201123686360',
  phoneDisplay: '+20 112 368 6360',
  phoneHref: 'tel:+201123686360',
  email: 'info@aironixeg.com',
  website: 'www.aironixeg.com',
  address: {
    ar: 'فيلا 328، جنوب الأكاديمية ج، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة، مصر',
    en: 'Villa 328, South Academy C, Street 90 North, Fifth Settlement, New Cairo, Egypt',
  },
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=South+Academy+C+Street+90+North+Fifth+Settlement+New+Cairo+Egypt',
};

// Verified Success Partners (Main Contractors) & Accredited Consultants from Company Profile
export const PARTNERS_LOGOS = [
  { id: 'arab-contractors', name: { ar: 'المقاولون العرب', en: 'The Arab Contractors' }, imagePath: '/photos/partners/01-arab-contractors.webp' },
  { id: 'armed-forces-eng', name: { ar: 'الهيئة الهندسية للقوات المسلحة', en: 'Armed Forces Engineering Authority' }, imagePath: '/photos/partners/02-armed-forces-eng.webp' },
  { id: 'almarasem', name: { ar: 'المراسم الدولية', en: 'Almarasem' }, imagePath: '/photos/partners/03-almarasem.webp' },
  { id: 'colas-rail', name: { ar: 'كولاس ريل', en: 'Colas Rail' }, imagePath: '/photos/partners/04-colas-rail.webp' },
  { id: 'avic-intl', name: { ar: 'AVIC International', en: 'AVIC International' }, imagePath: '/photos/partners/05-avic-intl.webp' },
  { id: 'hassan-allam', name: { ar: 'حسن علام للإنشاءات', en: 'Hassan Allam' }, imagePath: '/photos/partners/06-hassan-allam.webp' },
  { id: 'talaat-moustafa', name: { ar: 'مجموعة طلعت مصطفى', en: 'Talaat Moustafa Group' }, imagePath: '/photos/partners/07-talaat-moustafa.webp' },
  { id: 'elsewedy-electric', name: { ar: 'السويدي إلكتريك', en: 'Elsewedy Electric' }, imagePath: '/photos/partners/08-elsewedy-electric.webp' },
  { id: 'korra-energi', name: { ar: 'كورا إنرجي', en: 'Korra Energi' }, imagePath: '/photos/partners/09-korra-energi.webp' },
  { id: 'cscec', name: { ar: 'CSCEC الصينية', en: 'CSCEC' }, imagePath: '/photos/partners/10-cscec.webp' },
  { id: 'acud', name: { ar: 'العاصمة الإدارية للتنمية العمرانية', en: 'ACUD' }, imagePath: '/photos/partners/11-acud.webp' },
  { id: 'crec', name: { ar: 'CREC الصينية', en: 'CREC' }, imagePath: '/photos/partners/12-crec.webp' },
  { id: 'asgc', name: { ar: 'الشعفار للمقاولات العامة ASGC', en: 'ASGC Contracting' }, imagePath: '/photos/partners/13-asgc.webp' },
  { id: 'rowad-rme', name: { ar: 'رواد الهندسة الحديثة RME', en: 'Rowad Modern Engineering' }, imagePath: '/photos/partners/14-rowad-rme.webp' },
  { id: 'gieco', name: { ar: 'الغرابلي للأعمال الهندسية GIECO', en: 'GIECO' }, imagePath: '/photos/partners/15-gieco.webp' },
  { id: 'absal', name: { ar: 'أبسال للتجارة والمقاولات', en: 'Absal Trading & Contracting' }, imagePath: '/photos/partners/16-absal.webp' },
  { id: 'nextep', name: { ar: 'NeXTeP للمقاولات', en: 'NeXTeP Construction' }, imagePath: '/photos/partners/17-nextep.webp' },
  { id: 'orascom', name: { ar: 'أوراسكوم للإنشاءات', en: 'Orascom Construction' }, imagePath: '/photos/partners/18-orascom.webp' },
  { id: 'emco-tech', name: { ar: 'إمكو تك للمقاولات المتخصصة', en: 'Emco Tech' }, imagePath: '/photos/partners/19-emco-tech.webp' },
  { id: 'siac', name: { ar: 'سياك للإنشاءات', en: 'SIAC Construction' }, imagePath: '/photos/partners/20-siac.webp' },
  { id: 'el-soadaa', name: { ar: 'مجموعة السعداء', en: 'El Soadaa Group' }, imagePath: '/photos/partners/21-el-soadaa.webp' },
  { id: 'el-hazek', name: { ar: 'الحازق للإنشاءات', en: 'El Hazek Construction' }, imagePath: '/photos/partners/22-el-hazek.webp' },
  { id: 'solera', name: { ar: 'سوليرا', en: 'Solera' }, imagePath: '/photos/partners/23-solera.webp' },
  { id: 'dar-al-alamia', name: { ar: 'دار العالمية للإنشاءات', en: 'Dar Al Alamia Construction' }, imagePath: '/photos/partners/24-dar-al-alamia.webp' },
];

export const CONSULTANTS_LOGOS = [
  { id: 'nat', name: { ar: 'الهيئة القومية للأنفاق NAT', en: 'National Authority for Tunnels (NAT)' }, imagePath: '/photos/consultants/01-nat.webp' },
  { id: 'systra', name: { ar: 'سيسترا SYSTRA', en: 'SYSTRA' }, imagePath: '/photos/consultants/02-systra.webp' },
  { id: 'khatib-alami', name: { ar: 'خطيب وعلمي', en: 'Khatib & Alami' }, imagePath: '/photos/consultants/03-khatib-alami.webp' },
  { id: 'dar-al-handasa', name: { ar: 'دار الهندسة', en: 'Dar Al-Handasah' }, imagePath: '/photos/consultants/04-dar-al-handasa.webp' },
  { id: 'shaker', name: { ar: 'شاكر للاستشارات', en: 'Shaker Consultancy Group' }, imagePath: '/photos/consultants/05-shaker.webp' },
  { id: 'ecg', name: { ar: 'جماعة المهندسين الاستشاريين ECG', en: 'Engineering Consultants Group (ECG)' }, imagePath: '/photos/consultants/06-ecg.webp' },
  { id: 'ehaf', name: { ar: 'إيهاف للاستشارات الهندسية', en: 'EHAF Consulting Engineers' }, imagePath: '/photos/consultants/07-ehaf.webp' },
  { id: 'howeedy', name: { ar: 'هويدي للاستشارات الهندسية', en: 'Howeedy Engineering Consultants' }, imagePath: '/photos/consultants/08-howeedy.webp' },
  { id: 'luwa', name: { ar: 'لووا Luwa', en: 'Luwa' }, imagePath: '/photos/consultants/09-luwa.webp' },
  { id: 'ace-moharram', name: { ar: 'محرم باخوم ACE', en: 'ACE Moharram Bakhoum' }, imagePath: '/photos/consultants/10-ace-moharram.webp' },
  { id: 'el-raeid', name: { ar: 'الرائد للاستشارات الهندسية', en: 'El-Raeid Engineering Consultants' }, imagePath: '/photos/consultants/11-el-raeid.webp' },
  { id: 'cosmos-e', name: { ar: 'كوزموس إي', en: 'COSMOS-E' }, imagePath: '/photos/consultants/12-cosmos-e.webp' },
  { id: 'sabbour', name: { ar: 'صبور للاستشارات', en: 'Sabbour Consulting' }, imagePath: '/photos/consultants/13-sabbour.webp' },
  { id: 'perfect', name: { ar: 'بيرفكت للاستشارات الهندسية', en: 'Perfect Consulting Engineering' }, imagePath: '/photos/consultants/14-perfect.webp' },
  { id: 'el-afifi', name: { ar: 'بيت الخبرة العفيفي', en: 'El Afifi House of Expertise' }, imagePath: '/photos/consultants/15-el-afifi.webp' },
  { id: 'diaa-consult', name: { ar: 'ضياء كونسلت', en: 'Diaa Consult' }, imagePath: '/photos/consultants/16-diaa-consult.webp' },
  { id: 'gira', name: { ar: 'جيرا للاستشارات الهندسية', en: 'Gira Consultant Group' }, imagePath: '/photos/consultants/17-gira.webp' },
  { id: 'rmc', name: { ar: 'رأفت ميلر للاستشارات RMC', en: 'Raafat Miller Consulting (RMC)' }, imagePath: '/photos/consultants/18-rmc.webp' },
  { id: 'ihcg', name: { ar: 'IHCG للاستشارات', en: 'IHCG Design Consultancy' }, imagePath: '/photos/consultants/19-ihcg.webp' },
  { id: 'hydro', name: { ar: 'هيدرو للدراسات الهندسية', en: 'Hydro Engineering Studies' }, imagePath: '/photos/consultants/20-hydro.webp' },
  { id: 'pce', name: { ar: 'الدقة للاستشارات الهندسية PCE', en: 'Precision Consulting Engineering (PCE)' }, imagePath: '/photos/consultants/21-pce.webp' },
];

// Verified Major Clients & Project Owners extracted from Company Profile
export const CLIENT_LOGOS = [
  { id: 'nta', name: { ar: 'الأكاديمية الوطنية للتدريب NTA', en: 'National Training Academy (NTA)' }, imagePath: '/photos/clients/01-nta.webp' },
  { id: 'aca', name: { ar: 'هيئة الرقابة الإدارية', en: 'Administrative Control Authority' }, imagePath: '/photos/clients/02-aca.webp' },
  { id: 'aibank', name: { ar: 'بنك الاستثمار العربي aiBANK', en: 'Arab Investment Bank (aiBANK)' }, imagePath: '/photos/clients/03-aibank.webp' },
  { id: 'hdb', name: { ar: 'بنك التعمير والإسكان', en: 'Housing & Development Bank' }, imagePath: '/photos/clients/04-hdb.webp' },
  { id: 'mivida', name: { ar: 'ميفيدا إعمار مصر', en: 'Mivida — Emaar Misr' }, imagePath: '/photos/clients/05-mivida.webp' },
  { id: 'seoudi', name: { ar: 'أسواق سعودي', en: 'Seoudi Market' }, imagePath: '/photos/clients/06-seoudi.webp' },
  { id: 'madinaty', name: { ar: 'مدينتي القاهرة الجديدة', en: 'Madinaty New Cairo' }, imagePath: '/photos/clients/07-madinaty.webp' },
  { id: 'zed', name: { ar: 'أبراج زيد الشيخ زايد', en: 'ZED El Sheikh Zayed' }, imagePath: '/photos/clients/08-zed.webp' },
  { id: 'palm-hills', name: { ar: 'بالم هيلز للتعمير', en: 'Palm Hills Developments' }, imagePath: '/photos/clients/09-palm-hills.webp' },
  { id: 'taaleem', name: { ar: 'تعليم لخدمات الإدارة', en: 'Taaleem' }, imagePath: '/photos/clients/10-taaleem.webp' },
  { id: 'badya', name: { ar: 'مدينة باديا', en: 'Badya Creative City' }, imagePath: '/photos/clients/11-badya.webp' },
];

// Quality & Engineering Standards Seals from Company Profile cover
export const CERTIFICATION_BADGES = [
  { id: 'iso-9001', name: { ar: 'شهادة الجودة ISO 9001 (IGC / IAS)', en: 'ISO 9001 Certified (IGC / IAS)' }, imagePath: '/photos/trust/01-iso-9001.webp' },
  { id: 'iso-14001', name: { ar: 'شهادة البيئة ISO 14001 (IGC / IAS)', en: 'ISO 14001 Certified (IGC / IAS)' }, imagePath: '/photos/trust/02-iso-14001.webp' },
  { id: 'iso-45001', name: { ar: 'السلامة المهنية ISO 45001 (IGC / IAS)', en: 'ISO 45001 Certified (IGC / IAS)' }, imagePath: '/photos/trust/03-iso-45001.webp' },
  { id: 'smacna', name: { ar: 'مواصفة SMACNA الأمريكية', en: 'SMACNA Standard' }, imagePath: '/photos/trust/04-smacna.webp' },
  { id: 'astm', name: { ar: 'معايير الخامات ASTM International', en: 'ASTM International' }, imagePath: '/photos/trust/05-astm.webp' },
  { id: 'ashrae', name: { ar: 'مواصفة التكييف ASHRAE', en: 'ASHRAE Standard' }, imagePath: '/photos/trust/06-ashrae.webp' },
];

// Credibility Pillars grounded in verified Company Profile submittals & lab reports
export const TRUST_CREDENTIALS = [
  {
    id: 'lab-tests',
    title: {
      ar: 'اختبارات معملية معتمدة (HBRC و SGS)',
      en: 'Certified Lab Testing (HBRC & SGS)',
    },
    desc: {
      ar: 'تقارير فحص معتمدة من المركز القومي لبحوث الإسكان والبناء وSGS لاختبارات تسرب الهواء، الدامبرز، والجلفنة.',
      en: 'Third-party test reports from HBRC and SGS verifying air leakage, damper pressure drop, and zinc-coating quality.',
    },
  },
  {
    id: 'vendor-lists',
    title: {
      ar: 'مورّد معتمد لدى كبرى المطورين والاستشاريين',
      en: 'Approved Vendor Across Leading Developers',
    },
    desc: {
      ar: 'إدراج واعتماد رسمي في قوائم الموردين (Vendor Lists) بمشاريع EHAF وبالم هيلز وإنبي وأوراسكوم وECG.',
      en: 'Registered on approved vendor lists and material submittals for EHAF, Palm Hills, ENPPI, Orascom, and ECG.',
    },
  },
  {
    id: 'mill-submittals',
    title: {
      ar: 'شهادات منشأ وملفات اعتماد كاملة (Submittals)',
      en: 'Full Mill Test Certificates & Submittals',
    },
    desc: {
      ar: 'توثيق كامل لسماكات الصاج (Mill Test Certificates) ورسومات التصنيع لكل توريدة قبل الشحن للموقع.',
      en: 'Complete sheet-metal mill certificates, technical datasheets, and piece-tagged shop drawings supplied with every batch.',
    },
  },
];

// Hero Factory Live Walkthrough Video
export const FACTORY_VIDEO = {
  webmPath: '/videos/aironix-factory-hero.webm',
  mp4Path: '/videos/aironix-factory-hero.mp4',
  posterPath: '/videos/aironix-factory-poster.webp',
};

export const FACTORY_PHOTOS = [
  {
    id: 'factory-ductwork',
    imagePath: '/photos/factory/factory-ductwork.webp',
    caption: {
      ar: 'مجاري هواء مستطيلة وحلزونية مصنّعة ومثبتة بدقة هندسية',
      en: 'Precision-fabricated rectangular and spiral HVAC ductwork',
    },
  },
  {
    id: 'factory-spiral-stock',
    imagePath: '/photos/factory/factory-spiral-stock.webp',
    caption: {
      ar: 'مخزون خطوط إنتاج الدكت الحلزوني في مصنع إيرونيكس',
      en: 'Spiral round duct production stock inside AIRONIX facility',
    },
  },
  {
    id: 'factory-welding',
    imagePath: '/photos/factory/factory-welding.webp',
    caption: {
      ar: 'أعمال اللحام الدقيق للصاج الأسود والستانلس ستيل بالورشة',
      en: 'Precision TIG and continuous steel welding inside the workshop',
    },
  },
];

export const SEO_META = {
  ar: {
    title: 'AIRONIX | تصنيع دكت صاج التكييف المركزي في مصر',
    description:
      'شركة إيرونيكس لتكنولوجيا الهواء تصنع وتورّد دكت الصاج المجلفن والأسود والستانلس والدامبرز في مصر وفق معايير SMACNA و ASHRAE. احسب السعر واطلب عرضك الآن.',
    ogTitle: 'AIRONIX | تصنيع دكت صاج التكييف المركزي في مصر',
    ogDescription:
      'مصنع إيرونيكس لتصنيع مجاري الهواء المركزية بتقنية CNC وفق معايير SMACNA و ASHRAE في القاهرة الجديدة — احسب السعر التقديري واطلب عرضك الرسمي.',
    locale: 'ar_EG',
  },
  en: {
    title: 'AIRONIX | HVAC Sheet-Metal Ductwork Manufacturer Egypt',
    description:
      'AIRONIX manufactures HVAC galvanized, black steel, spiral & stainless ductwork plus dampers in Egypt to SMACNA & ASHRAE standards. Estimate cost & quote.',
    ogTitle: 'AIRONIX | HVAC Sheet-Metal Ductwork Manufacturer Egypt',
    ogDescription:
      'New Cairo CNC ductwork manufacturer supplying SMACNA & ASHRAE compliant galvanized, spiral, black steel, stainless ducts & dampers for mega projects.',
    locale: 'en_US',
  },
};

// SMACNA Rectangular Duct Thickness Tables (exact specification)
export const SMACNA_TABLES = {
  upTo500Pa: {
    id: 'upTo500Pa',
    title: {
      ar: 'جدول سماكات الصاج — فئة الضغط المتوسط حتى 500 باسكال (Up to 500 Pa)',
      en: 'SMACNA Thickness Schedule — Medium Pressure Class Up to 500 Pa',
    },
    subtitle: {
      ar: 'الوصـلات الطولية (Pittsburgh Lock) والعرضية (Standing S-Slip / Roll-On Flange TDF)',
      en: 'Longitudinal seams (Pittsburgh Lock) and transverse connections per SMACNA Standard',
    },
    rows: [
      { maxDimMm: 450, rangeLabel: { ar: 'حتى 450 مم', en: 'Up to 450 mm' }, imperial: 'Up to 18"', thicknessMm: 0.7, gauge: '24 GA', transverse: 'Standing S-Slip / T-1', reinforcement: { ar: 'تضليع (Beads)', en: 'Beads' } },
      { maxDimMm: 600, rangeLabel: { ar: '451 – 600 مم', en: '451 – 600 mm' }, imperial: '18" to 28"', thicknessMm: 0.7, gauge: '24 GA', transverse: 'Roll-On Flange 35 / TDF', reinforcement: { ar: 'تضليع (Beads)', en: 'Beads' } },
      { maxDimMm: 1000, rangeLabel: { ar: '721 – 1000 مم', en: '721 – 1000 mm' }, imperial: '29" to 40"', thicknessMm: 0.8, gauge: '22 GA', transverse: 'Roll-On Flange 35 / TDF', reinforcement: { ar: 'تضليع (Beads)', en: 'Beads' } },
      { maxDimMm: 1220, rangeLabel: { ar: '1025 – 1220 مم', en: '1025 – 1220 mm' }, imperial: '41" to 48"', thicknessMm: 0.8, gauge: '22 GA', transverse: 'Roll-On Flange 35 / TDF', reinforcement: { ar: 'تضليع (Beads)', en: 'Beads' } },
      { maxDimMm: 2030, rangeLabel: { ar: '1225 – 2030 مم', en: '1225 – 2030 mm' }, imperial: '49" to 81"', thicknessMm: 1.0, gauge: '20 GA', transverse: 'Roll-On Flange 35 / TDF', reinforcement: { ar: 'تضليع (Beads)', en: 'Beads' } },
      { maxDimMm: Infinity, rangeLabel: { ar: 'أكثر من 2400 مم', en: 'Over 2400 mm' }, imperial: 'Over 81"', thicknessMm: 1.2, gauge: '18 GA', transverse: 'Roll-On Flange / TDF', reinforcement: { ar: 'زاوية تقوية 40×40×4 مم', en: 'Intermediate Angle 40×40×4 mm' } },
    ],
  },
  over500Pa: {
    id: 'over500Pa',
    title: {
      ar: 'جدول سماكات الصاج — فئة الضغط المتوسط أعلى من 500 باسكال (Over 500 Pa)',
      en: 'SMACNA Thickness Schedule — Medium Pressure Class Over 500 Pa',
    },
    subtitle: {
      ar: 'مخصص لأنظمة الضغط المرتفع فوق 2 بوصة (500 Pa) مع زوايا تقوية بينية',
      en: 'Covers medium pressure class over 2" w.g. (500 Pa) with reinforced flanges and angles',
    },
    rows: [
      { maxDimMm: 450, rangeLabel: { ar: 'حتى 450 مم', en: 'Up to 450 mm' }, imperial: 'Up to 18"', thicknessMm: 0.8, gauge: '22 GA', transverse: 'Standing S-Slip / T-1', reinforcement: { ar: 'تضليع (Beads)', en: 'Beads' } },
      { maxDimMm: 600, rangeLabel: { ar: '451 – 600 مم', en: '451 – 600 mm' }, imperial: '19" to 24"', thicknessMm: 0.8, gauge: '22 GA', transverse: 'TDF Flange', reinforcement: { ar: 'تضليع (Beads)', en: 'Beads' } },
      { maxDimMm: 760, rangeLabel: { ar: '601 – 760 مم', en: '601 – 760 mm' }, imperial: '25" to 30"', thicknessMm: 1.0, gauge: '20 GA', transverse: 'Slide-On Flange 35', reinforcement: { ar: 'تضليع (Beads)', en: 'Beads' } },
      { maxDimMm: 1200, rangeLabel: { ar: '761 – 1200 مم', en: '761 – 1200 mm' }, imperial: '31" to 48"', thicknessMm: 1.2, gauge: '18 GA', transverse: 'Slide-On Flange 35', reinforcement: { ar: 'زاوية تقوية 40×40×4 مم', en: 'Intermediate Angle 40×40×4 mm' } },
      { maxDimMm: 2000, rangeLabel: { ar: '1221 – 2000 مم', en: '1221 – 2000 mm' }, imperial: '49" to 81"', thicknessMm: 1.5, gauge: '16 GA', transverse: 'Slide-On Flange 40', reinforcement: { ar: 'زاوية تقوية 40×40×4 مم', en: 'Intermediate Angle 40×40×4 mm' } },
      { maxDimMm: 2500, rangeLabel: { ar: '2000 – 2500 مم', en: '2000 – 2500 mm' }, imperial: '81" to 100"', thicknessMm: 1.5, gauge: '16 GA', transverse: 'Slide-On Flange 40', reinforcement: { ar: 'زاوية تقوية 40×40×4 مم', en: 'Intermediate Angle 40×40×4 mm' } },
      { maxDimMm: Infinity, rangeLabel: { ar: 'أكثر من 2500 مم', en: 'Over 2500 mm' }, imperial: 'Over 100"', thicknessMm: 1.5, gauge: '16 GA', transverse: 'Companion Angle 50×50×5 mm', reinforcement: { ar: 'زاوية تقوية 40×40×4 مم', en: 'Intermediate Angle 40×40×4 mm' } },
    ],
  },
};

// 9 Products — backed by compressed real photos extracted from Company Profile
export const PRODUCTS = [
  {
    id: 'galvanized-rectangular',
    category: 'ductwork',
    calculable: true,
    code: 'GI-RECT',
    photo: '/photos/products/01-rectangular-galvanized.webp',
    isCutout: true,
    photoSlot: 'public/photos/products/01-rectangular-galvanized.webp',
    name: {
      ar: 'مجاري هواء مستطيلة من الصاج المجلفن',
      en: 'Galvanized Steel Rectangular Ducts',
    },
    shortDesc: {
      ar: 'تصنيع آلي بمقاسات وسماكات مخصصة لخطوط التكييف المركزية والتهوية بأعلى دقة إغلاق.',
      en: 'Custom sizes and thicknesses fabricated on CNC coil lines for central HVAC supply, return, and exhaust networks.',
    },
    specs: {
      ar: [
        'سماكات من 0.5 مم إلى 1.5 مم وفق معيار SMACNA',
        'وصلات طولية Pittsburgh ووصلات عرضية TDF / TDC / Slip & Drive',
        'مقاومة عالية للتآكل مع تضليع وتقوية قياسية للضغوط المتوسطة',
      ],
      en: [
        'Thicknesses from 0.5 mm to 1.5 mm per SMACNA standards',
        'Pittsburgh lock seams with TDF, TDC, or Slip & Drive joints',
        'Beaded and reinforced construction for leak-tight airflow',
      ],
    },
  },
  {
    id: 'spiral-round',
    category: 'ductwork',
    calculable: true,
    code: 'SR-DUCT',
    photo: '/photos/products/02-spiral-round-ducts.webp',
    isCutout: false,
    photoSlot: 'public/photos/products/02-spiral-round-ducts.webp',
    name: {
      ar: 'مجاري هواء دائرية حلزونية (Spiral Ducts)',
      en: 'Spiral Round Ducts',
    },
    shortDesc: {
      ar: 'أنابيب هواء دائرية ملفوفة حلزونياً بصلابة هيكلية فائقة وفقد ضغط منخفض للمسافات المكشوفة.',
      en: 'Helically formed round ducts offering superior structural rigidity, minimal air leakage, and clean exposed aesthetics.',
    },
    specs: {
      ar: [
        'أقطار قياسية من 100 مم حتى 2500 مم وبأطوال حتى 3000 مم',
        'انخفاض مقاومة الهواء وتقليل الضوضاء في القاعات والأبراج',
        'متوفر بالصاج المجلفن والستانلس ستيل مع وصلات Slip-Fit أو فلانشات',
      ],
      en: [
        'Standard diameters 100 mm to 2500 mm, 3000 mm standard length',
        'Low friction loss and quiet airflow for exposed ceilings',
        'Available in galvanized or stainless steel with slip-fit or flanged ends',
      ],
    },
  },
  {
    id: 'longitudinal-round',
    category: 'ductwork',
    calculable: true,
    code: 'CSD-ROUND',
    photo: '/photos/products/03-longitudinal-round-ducts.webp',
    isCutout: false,
    photoSlot: 'public/photos/products/03-longitudinal-round-ducts.webp',
    name: {
      ar: 'مجاري هواء دائرية بلحام طولي (Grooved Seam)',
      en: 'Longitudinal Seam Round Ducts',
    },
    shortDesc: {
      ar: 'مجاري دائرية بوصلة طولية محكمة (Grooved أو Stitch Welded) للتطبيقات الهندسية المتنوعة.',
      en: 'Precision-rolled circular straight ducts with longitudinal grooved or stitch-welded seams for reliable HVAC distribution.',
    },
    specs: {
      ar: [
        'أقطار من 100 مم حتى 1400 مم بطول قياسي 1220 مم',
        'وصلات عرضية Crimp Joint مع تداخل مانع للتسرب',
        'تشكيل دقيق متوافق مع متطلبات الضغط المنخفض والمتوسط',
      ],
      en: [
        'Diameters 100 mm to 1400 mm in 1220 mm standard lengths',
        'Crimp joint with bead and mechanical lap fastening',
        'Engineered for low and medium pressure classes',
      ],
    },
  },
  {
    id: 'black-steel-welded',
    category: 'ductwork',
    calculable: true,
    code: 'BS-WELD',
    photo: '/photos/products/04-black-steel-welded.webp',
    isCutout: false,
    photoSlot: 'public/photos/products/04-black-steel-welded.webp',
    name: {
      ar: 'مجاري صاج أسود ملحومة (مستطيلة ودائرية بفلانشات)',
      en: 'Black Steel Welded Ducts',
    },
    shortDesc: {
      ar: 'مجاري صاج أسود ملحومة بالكامل مع فلانشات زوايا حديدية لأنظمة سحب الدخان ومطابخ الفنادق.',
      en: 'Continuously welded rectangular and round flanged black steel ducts for smoke extract and commercial kitchen exhaust.',
    },
    specs: {
      ar: [
        'سماكة 1.5 مم – 2.0 مم (16 / 14 Gauge) متوافقة مع NFPA 96 و SMACNA',
        'فلانشات زوايا ملحومة 50×50×5 مم مع جوانات حرارية مانعة للتسرب',
        'أبواب فحص وتنظيف معزولة مقاومة للحرارة العالية',
      ],
      en: [
        '1.5 mm – 2.0 mm (16 / 14 GA) heavy-duty welded construction',
        'Welded companion angle flanges with high-temp thermal gaskets',
        'Available in rectangular flanged and round flanged configurations',
      ],
    },
  },
  {
    id: 'stainless-steel',
    category: 'ductwork',
    calculable: true,
    code: 'SS-304/316',
    photo: '/photos/products/05-stainless-steel-ducts.webp',
    isCutout: false,
    photoSlot: 'public/photos/products/05-stainless-steel-ducts.webp',
    name: {
      ar: 'مجاري هواء من الستانلس ستيل (لحام طولي أو أرجون)',
      en: 'Stainless Steel Ducts',
    },
    shortDesc: {
      ar: 'مجاري ستانلس ستيل 304 و 316L ملحومة بالأرجون للمستشفيات والمصانع الدوائية والغذائية.',
      en: 'Corrosion-resistant 304 / 316L stainless steel rectangular and round ducts with longitudinal seam or TIG argon welding.',
    },
    specs: {
      ar: [
        'خامات ستانلس ستيل 304 و 316L مقاومة للرطوبة والأبخرة الكيميائية',
        'لحام أرجون نظيف محكم الإغلاق لمنع تسرب الأبخرة والملوثات',
        'مثالية لغرف العمليات ومعامل الأدوية ومطابخ المستشفيات والفنادق',
      ],
      en: [
        'Grade 304 & 316L stainless steel for hygiene and chemical resistance',
        'Longitudinal seam or precision TIG argon-welded airtight joints',
        'Ideal for hospitals, pharmaceutical cleanrooms, and labs',
      ],
    },
  },
  {
    id: 'aluminum-jacketing',
    category: 'specialty',
    calculable: false,
    code: 'AL-JACKET',
    photo: '/photos/products/06-aluminum-jacketing.webp',
    isCutout: false,
    photoSlot: 'public/photos/products/06-aluminum-jacketing.webp',
    name: {
      ar: 'تغليف الألومنيوم (Aluminum Jacketing)',
      en: 'Aluminum Jacketing',
    },
    shortDesc: {
      ar: 'ألواح وتكسية ألومنيوم مقصوصة آلياً لحماية العزل الحراري للمجاري الخارجية المعرضة للشمس والعوامل الجوية.',
      en: 'Precision-cut aluminum cladding protecting insulated outdoor ductwork against UV exposure, moisture, and mechanical wear.',
    },
    specs: {
      ar: [
        'حماية فعالة للعزل الصخري والصوف الزجاجي على الأسطح المكشوفة',
        'تشطيب دقيق للزوايا والقطع المخصصة لمنع تسرب مياه الأمطار',
        'وزن خفيف ومقاومة ممتازة للعوامل الجوية في المدن الساحلية والصحراوية',
      ],
      en: [
        'Weatherproof outer shield for thermally insulated rooftop ducts',
        'Precision-formed seams and elbows preventing moisture ingress',
        'Lightweight, corrosion-resistant aluminum alloy sheets',
      ],
    },
  },
  {
    id: 'textile-factory-ducts',
    category: 'specialty',
    calculable: false,
    code: 'TXT-HVAC',
    photo: '/photos/products/07-textile-factory-ducts.webp',
    isCutout: false,
    photoSlot: 'public/photos/products/07-textile-factory-ducts.webp',
    name: {
      ar: 'مجاري ترطيب وسحب ونقل لمصانع الغزل والنسيج (مع فتحات أرضية)',
      en: 'Textile-Factory Humidification, Exhaust & Transfer Ducts',
    },
    shortDesc: {
      ar: 'منظومة مجاري هواء متكاملة لصالات الغزل والنسيج تشمل مجاري الترطيب والسحب والفتحات الأرضية (Floor Air Slots).',
      en: 'Specialized rectangular humidification, round exhaust/transfer ducts, and two-piece floor air slots engineered for spinning & textile mills.',
    },
    specs: {
      ar: [
        'مجاري ترطيب مستطيلة ومجاري سحب ونقل دائرية كاملة بالاكسسوارات',
        'تصنيع فتحات الهواء الأرضية (Floor Air Slots) من قطعتين علوية وسفلية',
        'مصممة لتحمل الرطوبة المستمرة وضبط التوزيع الهوائي داخل خطوط الإنتاج',
      ],
      en: [
        'Main humidification rectangular ducts, round exhaust & transfer networks',
        'Custom Floor Air Slots fabricated with precision upper and lower pieces',
        'Built for continuous high-humidity industrial textile environments',
      ],
    },
  },
  {
    id: 'dampers',
    category: 'dampers',
    calculable: false,
    code: 'VCD / FSD',
    photo: '/photos/products/08-dampers.webp',
    isCutout: true,
    photoSlot: 'public/photos/products/08-dampers.webp',
    name: {
      ar: 'الدامبرز ومخمدات الهواء والحريق والدخان',
      en: 'Dampers (VCD, Pressure Relief, Counter Balance, Back Draft, Fire & Smoke)',
    },
    shortDesc: {
      ar: 'تشكيلة كاملة من الدامبرز: التحكم بالحجم (VCD)، تخفيف الضغط، الموازنة، منع الارتداد، ودامبرز الحريق والدخان.',
      en: 'Complete damper range: Volume Control (VCD1–VCD5), Pressure Relief (CID-PR), Counter Balance (CID-CB), Back Draft (CID-BD), and Fire & Smoke.',
    },
    specs: {
      ar: [
        'مخمدات التحكم بالحجم VCD بشفرات متوازية أو متعاكسة مع جوانات منع التسرب',
        'مخمدات القصور الذاتي: CID-PR وتخفيف الضغط، CID-CB للموازنة، CID-BD لمنع الارتداد',
        'دامبرز الحريق والدخان للإغلاق التلقائي ومنع انتشار اللهب عبر مجاري الهواء',
      ],
      en: [
        'Volume Control Dampers (parallel/opposed blades, manual or Belimo/Honeywell ready)',
        'Inertia Dampers: CID-PR (Pressure Relief), CID-CB (Counter Balance), CID-BD (Back Draft)',
        'Automatic Fire & Smoke Dampers for life-safety compartment isolation',
      ],
    },
  },
  {
    id: 'air-outlets-fittings',
    category: 'dampers',
    calculable: false,
    code: 'OUT-FIT',
    photo: '/photos/products/09-air-outlets-fittings.webp',
    isCutout: true,
    photoSlot: 'public/photos/products/09-air-outlets-fittings.webp',
    name: {
      ar: 'مخارج الهواء والقطع المكملة والاكسسوارات',
      en: 'Air Outlets, Fittings & Accessories',
    },
    shortDesc: {
      ar: 'مخارج هواء (دفيوزرات، جريلات، ريجسترز) وجميع القطع المكملة: أكواع، مساليب، تفريعات، وصناديق بلينوم.',
      en: 'Square/linear diffusers, grilles, and registers alongside CNC-cut elbows, concentric/eccentric reducers, transitions, and plenum boxes.',
    },
    specs: {
      ar: [
        'دفيوزرات مربعة ودائرية وخطية وجريلات سحب وهواء نقي بتشطيب متجانس',
        'أكواع نصف قطر ومساليب (Reducers) وتحويلات مربع إلى دائري وتفريعات',
        'وصلات مرنة عازلة للاهتزاز (PVC / Silicone) وأبواب فحص وفلانشات وزوايا ربط',
      ],
      en: [
        'Diffusers, grilles, and registers engineered for uniform indoor air distribution',
        'Radius elbows, tapers, square-to-round transitions, tees, and plenum boxes',
        'Flexible duct connectors, TDF/TDC corners, G-clamps, and access doors',
      ],
    },
  },
];

// Sector filter definitions for the Projects section
export const PROJECT_SECTORS = [
  { id: 'all', label: { ar: 'الكل', en: 'All' } },
  { id: 'gov', label: { ar: 'حكومي', en: 'Gov' } },
  { id: 'towers_residential', label: { ar: 'أبراج وسكني', en: 'Towers & Residential' } },
  { id: 'medical', label: { ar: 'طبي', en: 'Medical' } },
  { id: 'education', label: { ar: 'تعليمي', en: 'Education' } },
  { id: 'transport', label: { ar: 'نقل', en: 'Transport' } },
  { id: 'hospitality', label: { ar: 'ضيافة', en: 'Hospitality' } },
  { id: 'commercial', label: { ar: 'تجاري', en: 'Commercial' } },
];

// All 31 verified reference projects from the user brief
export const PROJECTS = [
  {
    id: 1,
    sectorGroup: 'gov',
    sectorLabel: { ar: 'حكومي', en: 'Gov' },
    name: { ar: 'مباني الوزارات بالعاصمة الإدارية الجديدة (9 وزارات)', en: 'Ministries Buildings, New Administrative Capital (9 Ministries)' },
    contractor: { ar: 'غير مدرج', en: 'Not listed' },
    consultant: { ar: 'غير مدرج', en: 'Not listed' },
  },
  {
    id: 2,
    sectorGroup: 'gov',
    sectorLabel: { ar: 'حكومي', en: 'Gov' },
    name: { ar: 'الأكاديمية الوطنية للتدريب — مدينة الشيخ زايد', en: 'National Training Academy, Zayed City' },
    contractor: { ar: 'الهيئة العربية للتصنيع', en: 'Arab Organization for Industrialization' },
    consultant: { ar: 'صبور للاستشارات الهندسية (SUBBOUR)', en: 'SUBBOUR' },
  },
  {
    id: 3,
    sectorGroup: 'gov',
    sectorLabel: { ar: 'حكومي', en: 'Gov' },
    name: { ar: 'مقر هيئة الرقابة الإدارية — العاصمة الإدارية الجديدة', en: 'Administrative Control Authority, NAC' },
    contractor: { ar: 'كونكورد للهندسة والمقاولات', en: 'Concord' },
    consultant: { ar: 'جماعة المهندسين الاستشاريين (ECG)', en: 'ECG' },
  },
  {
    id: 4,
    sectorGroup: 'commercial',
    sectorLabel: { ar: 'تجاري', en: 'Commercial' },
    name: { ar: 'بنك الاستثمار العربي — العاصمة الإدارية الجديدة', en: 'Arab Investment Bank, NAC' },
    contractor: { ar: 'مجموعة السعداء (El Soadaa Group)', en: 'El Soadaa Group' },
    consultant: { ar: 'إيهاف للاستشارات الهندسية (EHAF)', en: 'EHAF' },
  },
  {
    id: 5,
    sectorGroup: 'commercial',
    sectorLabel: { ar: 'تجاري', en: 'Commercial' },
    name: { ar: 'بنك التعمير والإسكان — العاصمة الإدارية الجديدة', en: 'Housing and Development Bank, NAC' },
    contractor: { ar: 'أوراسكوم للإنشاءات (Orascom)', en: 'Orascom' },
    consultant: { ar: 'أوراسكوم (Orascom)', en: 'Orascom' },
  },
  {
    id: 6,
    sectorGroup: 'towers_residential',
    sectorLabel: { ar: 'سكني', en: 'Residential' },
    name: { ar: 'كمبوند ميفيدا — القاهرة الجديدة', en: 'MIVIDA New Cairo' },
    contractor: { ar: 'الشعفار للمقاولات العامة (ASGC)', en: 'ASGC' },
    consultant: { ar: 'رأفت ميلر للاستشارات (RMC)', en: 'RMC' },
  },
  {
    id: 7,
    sectorGroup: 'medical',
    sectorLabel: { ar: 'طبي', en: 'Medical' },
    name: { ar: 'مستشفى ضباط الصف (القضاء)', en: 'Staff Officers Hospital (El Kadaa)' },
    contractor: { ar: 'ميرا تك (Mira Teck)', en: 'Mira Teck' },
    consultant: { ar: 'Allied Consultants', en: 'Allied Consultants' },
  },
  {
    id: 8,
    sectorGroup: 'hospitality',
    sectorLabel: { ar: 'ضيافة', en: 'Hospitality' },
    name: { ar: 'فندق الماسة (سوق سعودي) — العلمين الجديدة', en: 'Almassa Hotel (Saudi Market), New Alamein' },
    contractor: { ar: 'الفتح (Al Fath)', en: 'Al Fath' },
    consultant: { ar: 'KAM للاستشارات الهندسية', en: 'KAM' },
  },
  {
    id: 9,
    sectorGroup: 'medical',
    sectorLabel: { ar: 'طبي', en: 'Medical' },
    name: { ar: 'تجديد وتطوير المعهد القومي للأورام — القاهرة', en: 'National Cancer Institute Renewal, Cairo' },
    contractor: { ar: 'إمكو (EMCO)', en: 'EMCO' },
    consultant: { ar: 'جامعة القاهرة', en: 'Cairo University' },
  },
  {
    id: 10,
    sectorGroup: 'gov',
    sectorLabel: { ar: 'حكومي', en: 'Gov' },
    name: { ar: 'الصالات الرياضية بمدينة مصر للألعاب الأولمبية', en: 'Egypt City for Olympic Games Sports Halls' },
    contractor: { ar: 'رواد الهندسة الحديثة (RME) / جاما / أوراسكوم', en: 'RME, GAMA, Orascom' },
    consultant: { ar: 'صبور (SUBBOUR) / المجموعة الهندسية الاستشارية (MECG)', en: 'SUBBOUR, MECG' },
  },
  {
    id: 11,
    sectorGroup: 'commercial',
    sectorLabel: { ar: 'تجاري', en: 'Commercial' },
    name: { ar: 'منطقة الحرفيين والمنطقة الإدارية B10 — مدينتي', en: 'Madinaty Crafts Zone and B10 Admin Zone' },
    contractor: { ar: 'أليكس كونستركشن (Alex Construction)', en: 'Alex Construction' },
    consultant: { ar: 'دار الهندسة و سبيس (Dar Al-Handassa & Space)', en: 'Dar Al-Handassa and Space' },
  },
  {
    id: 12,
    sectorGroup: 'medical',
    sectorLabel: { ar: 'طبي', en: 'Medical' },
    name: { ar: 'مجمع السويس الطبي', en: 'Suez Medical Complex' },
    contractor: { ar: 'المراسم الدولية (Al-Marasem)', en: 'Al-Marasem' },
    consultant: { ar: 'جماعة المهندسين الاستشاريين (ECG)', en: 'ECG' },
  },
  {
    id: 13,
    sectorGroup: 'commercial',
    sectorLabel: { ar: 'تجاري', en: 'Commercial' },
    name: { ar: 'المباني الإدارية بالحديقة المركزية — العاصمة الإدارية', en: 'Central Park NAC Admin Buildings' },
    contractor: { ar: 'المراسم الدولية (Al-Marasem)', en: 'Al-Marasem' },
    consultant: { ar: 'دار الهندسة (Dar Al-Handassa)', en: 'Dar Al-Handassa' },
  },
  {
    id: 14,
    sectorGroup: 'towers_residential',
    sectorLabel: { ar: 'أبراج', en: 'Towers' },
    name: { ar: 'أبراج زيد (ZED Towers) — الشيخ زايد (أعمال التهوية)', en: 'ZED Towers, Sheikh Zayed (Ventilation)' },
    contractor: { ar: 'رواد (RME) / ريدكون / أوراسكوم', en: 'RME, Redcon, Orascom' },
    consultant: { ar: 'جماعة المهندسين الاستشاريين (ECG)', en: 'ECG' },
  },
  {
    id: 15,
    sectorGroup: 'towers_residential',
    sectorLabel: { ar: 'أبراج', en: 'Towers' },
    name: { ar: 'أبراج العلمين الجديدة (التهوية والتكييف)', en: 'New Alamein Towers (Ventilation and AC)' },
    contractor: { ar: 'سياك للإنشاءات (SIAC)', en: 'SIAC' },
    consultant: { ar: 'جماعة المهندسين الاستشاريين (ECG)', en: 'ECG' },
  },
  {
    id: 16,
    sectorGroup: 'towers_residential',
    sectorLabel: { ar: 'أبراج', en: 'Towers' },
    name: { ar: 'مباني الحي السكني R5 — العاصمة الإدارية الجديدة', en: 'R5 Buildings, NAC' },
    contractor: { ar: 'الشعفار (ASGC) / رواد (RME) / المراسم / أوراسكوم', en: 'ASGC, RME, Al-Marasm, Orascom' },
    consultant: { ar: 'جماعة المهندسين الاستشاريين (ECG)', en: 'ECG' },
  },
  {
    id: 17,
    sectorGroup: 'towers_residential',
    sectorLabel: { ar: 'أبراج', en: 'Towers' },
    name: { ar: 'أبراج منطقة الأعمال المركزية (CBD) — العاصمة الإدارية', en: 'CBD Towers, NAC' },
    contractor: { ar: 'CSCEC الصينية', en: 'CSCEC' },
    consultant: { ar: 'دار الهندسة (Dar Al-Handasa)', en: 'Dar Al-Handasa' },
  },
  {
    id: 18,
    sectorGroup: 'transport',
    sectorLabel: { ar: 'نقل', en: 'Transport' },
    name: { ar: 'محطات القطار الكهربائي الخفيف LRT — العاشر من رمضان', en: 'LRT 10th of Ramadan Stations' },
    contractor: { ar: 'تحالف CREC و AVIC JV', en: 'CREC and AVIC JV' },
    consultant: { ar: 'خطيب وعلمي (Khatib and Alami)', en: 'Khatib and Alami' },
  },
  {
    id: 19,
    sectorGroup: 'transport',
    sectorLabel: { ar: 'نقل', en: 'Transport' },
    name: { ar: 'محطة قطارات صعيد مصر — بشتيل', en: 'Bashteel Railway Station' },
    contractor: { ar: 'حسن علام للإنشاءات (Hassan Allam)', en: 'Hassan Allam' },
    consultant: { ar: 'ضياء كونسلت (Diaa Consulting)', en: 'Diaa Consulting' },
  },
  {
    id: 20,
    sectorGroup: 'gov',
    sectorLabel: { ar: 'حكومي', en: 'Gov' },
    name: { ar: 'محطة الضبعة النووية لتوليد الكهرباء', en: 'El-Dabaa Nuclear Power Plant' },
    contractor: { ar: 'حسن علام للإنشاءات (Hassan Allam)', en: 'Hassan Allam' },
    consultant: { ar: 'روساتوم (Rusatom)', en: 'Rusatom' },
  },
  {
    id: 21,
    sectorGroup: 'towers_residential',
    sectorLabel: { ar: 'أبراج', en: 'Towers' },
    name: { ar: 'أبراج الداون تاون — العلمين الجديدة', en: 'Alamein Downtown Towers' },
    contractor: { ar: 'CSCEC الصينية', en: 'CSCEC' },
    consultant: { ar: 'دار الهندسة (Dar Al-Handasa)', en: 'Dar Al-Handasa' },
  },
  {
    id: 22,
    sectorGroup: 'gov',
    sectorLabel: { ar: 'حكومي', en: 'Gov' },
    name: { ar: 'مدينة الفنون والثقافة — العاصمة الإدارية', en: 'Cultural City' },
    contractor: { ar: 'أوراسكوم للإنشاءات (Orascom)', en: 'Orascom' },
    consultant: { ar: 'جماعة المهندسين الاستشاريين (ECG)', en: 'ECG' },
  },
  {
    id: 23,
    sectorGroup: 'towers_residential',
    sectorLabel: { ar: 'سكني', en: 'Residential' },
    name: { ar: 'الحي اللاتيني — العلمين الجديدة', en: 'Latin District, New Alamein' },
    contractor: { ar: 'جاما / البحر الأحمر / ريدكون', en: 'Gama, Red Sea, Redcon' },
    consultant: { ar: 'جماعة المهندسين الاستشاريين (ECG)', en: 'ECG' },
  },
  {
    id: 24,
    sectorGroup: 'transport',
    sectorLabel: { ar: 'نقل', en: 'Transport' },
    name: { ar: 'الخط الثالث لمترو أنفاق القاهرة الكبرى (تعاقدان)', en: 'Greater Cairo Metro Line 3 (Two Contracts)' },
    contractor: { ar: 'المقاولون العرب و كولاس ريل (Colas Rail)', en: 'Arab Contractors and Colas Rail' },
    consultant: { ar: 'الهيئة القومية للأنفاق (NAT) و سيسترا (Systra)', en: 'NAT and Systra' },
  },
  {
    id: 25,
    sectorGroup: 'education',
    sectorLabel: { ar: 'تعليمي', en: 'Education' },
    name: { ar: 'الجامعة المصرية اليابانية للعلوم والتكنولوجيا (E-JUST)', en: 'Egypt-Japan University of Science and Technology' },
    contractor: { ar: 'سياك / دار العالمية / الشروق', en: 'SIAC, Dar Al Alamia, Al-Shorouk' },
    consultant: { ar: 'جماعة المهندسين الاستشاريين (ECG)', en: 'ECG' },
  },
  {
    id: 26,
    sectorGroup: 'hospitality',
    sectorLabel: { ar: 'ضيافة', en: 'Hospitality' },
    name: { ar: 'فندق مانجروف (Mangrove Hotel)', en: 'Mangrove Hotel' },
    contractor: { ar: 'سوليرا (Solera)', en: 'Solera' },
    consultant: { ar: 'شاكر للاستشارات (Shaker)', en: 'Shaker' },
  },
  {
    id: 27,
    sectorGroup: 'education',
    sectorLabel: { ar: 'تعليمي', en: 'Education' },
    name: { ar: 'جامعة باديا (Badya University)', en: 'Badya University' },
    contractor: { ar: 'إمكو تك (Emco Tech)', en: 'Emco Tech' },
    consultant: { ar: 'يوليوس برجر (Julius Berger)', en: 'Julius Berger' },
  },
  {
    id: 28,
    sectorGroup: 'towers_residential',
    sectorLabel: { ar: 'سكني', en: 'Residential' },
    name: { ar: 'الإسكان الاستثماري', en: 'Investment Housing' },
    contractor: { ar: 'السلام للمقاولات (Al-Salam Contracting)', en: 'Al-Salam Contracting' },
    consultant: { ar: 'الهيئة الهندسية للقوات المسلحة', en: 'Armed Forces Engineering Authority' },
  },
  {
    id: 29,
    sectorGroup: 'gov',
    sectorLabel: { ar: 'حكومي', en: 'Gov' },
    name: { ar: 'الأكاديميات العسكرية — العاصمة الإدارية الجديدة', en: 'Military Academies, NAC' },
    contractor: { ar: 'سياك / المقاولون العرب / أرجانزا / ICS / TCC المحمدية', en: 'SIAC, Arab Contractors, Arganza, ICS, TCC El-Mohamadya' },
    consultant: { ar: 'دار الهندسة (Dar Al-Handasa)', en: 'Dar Al-Handasa' },
  },
  {
    id: 30,
    sectorGroup: 'gov',
    sectorLabel: { ar: 'حكومي', en: 'Gov' },
    name: { ar: 'مدينة المعرفة — العاصمة الإدارية الجديدة', en: 'Knowledge City, NAC' },
    contractor: { ar: 'البحر الأحمر / ICS / السعداء / أركيرودون', en: 'Red Sea, ICS, El Soadaa, Archirodon' },
    consultant: { ar: 'جماعة المهندسين الاستشاريين (ECG)', en: 'ECG' },
  },
  {
    id: 31,
    sectorGroup: 'commercial',
    sectorLabel: { ar: 'تجاري', en: 'Commercial' },
    name: { ar: 'السوق التجاري والحضاري بالمنهل — مدينة نصر', en: 'El-Manhal Commercial Market, Nasr City' },
    contractor: { ar: 'المؤسسة الهندسية للأعمال المعدنية (ICO)', en: 'ICO' },
    consultant: { ar: 'مجموعة التصميمات المتكاملة (IDG)', en: 'Integrated Design Group' },
  },
];

// Industries served (exact 7 from company profile & prompt)
export const INDUSTRIES = [
  {
    id: 'commercial',
    sectorFilter: 'commercial',
    title: { ar: 'المباني الإدارية والتجارية', en: 'Commercial Buildings & Offices' },
    desc: {
      ar: 'مقرات البنوك، المباني الوزارية، والمراكز الإدارية الكبرى بأنظمة تهوية وتكييف متوازنة ومنخفضة الضوضاء.',
      en: 'Corporate headquarters, ministerial complexes, and office towers requiring balanced, quiet airflow.',
    },
  },
  {
    id: 'industrial',
    sectorFilter: 'gov',
    title: { ar: 'المصانع والمنشآت الصناعية', en: 'Industrial Manufacturing Plants' },
    desc: {
      ar: 'خطوط سحب الأبخرة والترطيب ومجاري الغزل والنسيج والمصانع الدوائية والغذائية.',
      en: 'High-capacity exhaust, textile humidification, cleanroom stainless steel, and process ventilation systems.',
    },
  },
  {
    id: 'towers',
    sectorFilter: 'towers_residential',
    titleText: { ar: 'المجمعات السكنية والأبراج الشاهقة', en: 'Residential Complexes & High-Rise Towers' },
    desc: {
      ar: 'أبراج العلمين والشيخ زايد والأحياء السكنية بأنظمة ضغط سلالم ومجاري هواء مطابقة لاشتراطات الدفاع المدني.',
      en: 'High-rise residential towers with stairwell pressurization and SMACNA-compliant vertical risers.',
    },
  },
  {
    id: 'hospitals',
    sectorFilter: 'medical',
    titleText: { ar: 'المستشفيات والمراكز الطبية', en: 'Hospitals & Healthcare Facilities' },
    desc: {
      ar: 'غرف العمليات والعناية المركزة والمعامل الطبية بمجاري هواء محكمة الإغلاق ومقاومة للتآكل.',
      en: 'Leak-tight galvanized and TIG-welded stainless steel ductwork for operating theaters and clinics.',
    },
  },
  {
    id: 'education',
    sectorFilter: 'education',
    titleText: { ar: 'المدارس والجامعات والمؤسسات التعليمية', en: 'Schools, Universities & Educational Campuses' },
    desc: {
      ar: 'المدرجات الجامعية والمباني البحثية والأكاديميات بتوزيع هوائي متجانس وكفاءة طاقة عالية.',
      en: 'University lecture halls, laboratories, and academies engineered for steady indoor air quality.',
    },
  },
  {
    id: 'retail',
    sectorFilter: 'commercial',
    titleText: { ar: 'المراكز التجارية والمولات', en: 'Shopping Malls & Retail Outlets' },
    desc: {
      ar: 'مجاري هواء دائرية حلزونية ومستطيلة عالية التدفق للمساحات التجارية الواسعة ومطاعم المولات.',
      en: 'High-volume spiral and rectangular ducts plus welded black steel kitchen exhausts for retail hubs.',
    },
  },
  {
    id: 'hotels',
    sectorFilter: 'hospitality',
    titleText: { ar: 'الفنادق والمنشآت السياحية', en: 'Hotels & Hospitality Venues' },
    desc: {
      ar: 'أنظمة تكييف غرف الضيافة والقاعات ومخمدات الدخان والحريق ومطابخ الفنادق.',
      en: 'Quiet guest-room air distribution, banquet hall ductwork, fire dampers, and heavy kitchen exhausts.',
    },
  },
].map((item) => ({
  ...item,
  title: item.titleText || item.title,
}));

// Factory CNC workflow & Quality Control steps (from company profile)
export const FACTORY_STEPS = [
  {
    step: '01',
    title: { ar: 'مراجعة الرسومات التنفيذية (Shop Drawings)', en: 'Shop Drawing Encoding & Nesting' },
    desc: {
      ar: 'تحويل المخططات الهندسية وحصر الكميات إلى برامج تشغيل رقمية لتقليل الهالك وضمان دقة المقاسات.',
      en: 'Encoding approved MEP shop drawings into CAD/CAM nesting software to maximize sheet yield and eliminate dimension errors.',
    },
  },
  {
    step: '02',
    title: { ar: 'القص والطي الرقمي CNC', en: 'CNC Coil Line & Plasma Cutting' },
    desc: {
      ar: 'تشغيل المجاري المستقيمة عبر خطوط اللف الآلي (Coil Line) وقص الأكواع والمساليب بماكينات البلازما CNC.',
      en: 'Automated coil-line folding for straight ducts and CNC plasma cutting for fittings, elbows, and transitions.',
    },
  },
  {
    step: '03',
    title: { ar: 'اللحام والتجميع والفلانشات', en: 'Precision Welding & Flange Assembly' },
    desc: {
      ar: 'تثبيت وصلات Pittsburgh و TDF / TDC ولحام الأرجون للستانلس ستيل واللحام المستمر للصاج الأسود.',
      en: 'Pittsburgh lock seaming, TDF/TDC flange assembly, continuous black-steel welding, and TIG argon welding for stainless steel.',
    },
  },
  {
    step: '04',
    title: { ar: 'الفحص الهندسي والترقيم والتوريد', en: 'QA/QC Inspection & Barcoded Delivery' },
    desc: {
      ar: 'فحص السماكات والجلفنة والأبعاد قبل الشحن مع ملصق تعريفي لكل قطعة (Tag No) وجدول تسليم معتمد.',
      en: 'Pre-dispatch inspection of gauge, zinc coating, and joints with full piece-level tagging and delivery notes.',
    },
  },
];

// Real downloadable PDF technical packages (compressed from verified Company Profile)
export const DOWNLOADS = [
  {
    id: 'company-profile',
    title: { ar: 'ملف تعريف الشركة (Company Profile)', en: 'Company Profile PDF' },
    desc: {
      ar: 'نبذة عن مصنع إيرونيكس، قدرات التصنيع، وقائمة المشاريع القومية وشركاء النجاح.',
      en: 'Overview of AIRONIX manufacturing facility, capabilities, national projects, and partner references.',
    },
    format: 'PDF',
    fileUrl: '/downloads/aironix-company-profile.pdf',
    fileName: 'AIRONIX-Company-Profile.pdf',
    meta: { ar: '1.4 ميجابايت · 16 صفحة', en: '1.4 MB · 16 Pages' },
  },
  {
    id: 'smacna-schedules',
    title: { ar: 'جداول السماكات والمواصفات (SMACNA)', en: 'SMACNA Thickness Schedules PDF' },
    desc: {
      ar: 'جداول سماكات الصاج المعتمدة (1" إلى 4" W.G.)، الوصلات الطولية والعرضية، وأوزان الصاج المجلفن.',
      en: 'Official SMACNA rectangular & round thickness schedules (1" to 4" W.G.), seam types, and galvanized steel weights.',
    },
    format: 'PDF',
    fileUrl: '/downloads/aironix-smacna-thickness-schedules.pdf',
    fileName: 'AIRONIX-SMACNA-Thickness-Schedules.pdf',
    meta: { ar: '1.2 ميجابايت · 10 صفحات', en: '1.2 MB · 10 Pages' },
  },
  {
    id: 'dampers-catalogue',
    title: { ar: 'كتالوج الدامبرز والوصلات المرنة', en: 'Dampers & Connectors Catalogue PDF' },
    desc: {
      ar: 'مواصفات مخمدات التحكم بالهواء VCD1–VCD5، الوصلات المرنة المقاومة للحريق، ومنحنيات الأداء.',
      en: 'Technical specifications for Volume Control Dampers (VCD1–VCD5), fire-rated flexible connectors, and performance charts.',
    },
    format: 'PDF',
    fileUrl: '/downloads/aironix-dampers-catalogue.pdf',
    fileName: 'AIRONIX-Dampers-Catalogue.pdf',
    meta: { ar: '2.5 ميجابايت · 23 صفحة', en: '2.5 MB · 23 Pages' },
  },
];

// UI Copy Dictionary (Arabic & English)
export const COPY = {
  ar: {
    langToggle: 'EN',
    langToggleAria: 'Switch language to English',
    nav: {
      products: 'المنتجات',
      calculator: 'حاسبة السعر',
      projects: 'المشاريع',
      quality: 'المصنع والجودة',
      rfq: 'اطلب عرض سعر',
    },
    hero: {
      kicker: 'تصنيع مجاري الهواء المركزية · القاهرة الجديدة · تأسست 2021',
      headline: 'دكت صاج بدقة هندسية لأكبر مشاريع مصر',
      subline:
        'شركة إيرونيكس لتكنولوجيا الهواء (AIRONIX) تصنع وتورّد مجاري الهواء المعدنية ومستلزمات التكييف المركزي وفق معايير SMACNA و ASHRAE عبر خطوط قص وتشكيل CNC متطورة في القاهرة الجديدة.',
      ctaPrimary: 'اطلب عرض سعر',
      ctaSecondary: 'جرّب حاسبة السعر',
      metrics: [
        { value: 'SMACNA / ASHRAE', label: 'المعايير الهندسية المعتمدة' },
        { value: '2021', label: 'تأسست في القاهرة الجديدة' },
        { value: 'CNC', label: 'قص بالبلازما وخطوط تشكيل آلية' },
        { value: '+30', label: 'مشروع قومي واستراتيجي' },
      ],
    },
    trustBar: [
      'مطابق لمعايير SMACNA و ASHRAE',
      'تأسست عام 2021 — القاهرة الجديدة',
      'مصنع CNC متكامل ولحام دقيق',
      'أكثر من 30 مشروعاً قومياً كبيراً',
    ],
    clientsTrust: {
      kicker: 'الاعتمادات وشركاء النجاح',
      title: 'ثقة كبرى المطورين وشركات المقاولات والجهات الاستشارية',
      subtitle:
        'اعتمادات رسمية وشهادات جودة عالمية واختبارات معملية تمنح استشاري المشروع والمقاول العام ثقة كاملة في كل توريدة.',
      certsTitle: 'شهادات الجودة والاعتمادات القياسية',
      clientsTitle: 'شعارات العملاء والهيئات الكبرى',
      clientsSubtitle: 'جهات حكومية وبنوك ومطورون عقاريون تشرّفنا بتوريد أنظمة مجاري الهواء لمشاريعهم:',
      partnersTitle: 'شركاء النجاح — شركات المقاولات الكبرى',
      partnersSubtitle: 'نعتز بشراكتنا المستمرة مع نخبة من كبرى شركات المقاولات العامة والإنشاءات في مصر:',
    },
    products: {
      kicker: 'خطوط الإنتاج والمنتجات',
      title: 'حلول تصنيع متكاملة لجميع أنظمة التكييف والتهوية',
      subtitle:
        'نصنع كافة أنواع مجاري الهواء المستطيلة والدائرية والملحومة والدامبرز ومخارج الهواء طبقاً للمخططات التنفيذية وجداول الكميات.',
      cta: 'اطلب عرض سعر',
      calcCta: 'حاسبة السعر',
      photoSlotLabel: 'مساحة صورة المصنع',
      categories: [
        { id: 'all', label: 'الكل' },
        { id: 'ductwork', label: 'مجاري الهواء' },
        { id: 'specialty', label: 'تطبيقات خاصة وتغليف' },
        { id: 'dampers', label: 'دامبرز ومخارج' },
      ],
    },
    calculator: {
      kicker: 'أداة التسعير الهندسي الفوري',
      title: 'حاسبة السعر التقديري',
      subtitle:
        'احسب سماكة الصاج حسب جدول SMACNA والمساحة والوزن التقديري ونطاق السعر بالجنيه المصري في ثوانٍ.',
      presetsLabel: 'مقاسات هندسية سريعة:',
      presets: [
        {
          id: 'branch',
          label: 'مجرى فرعي 400×300',
          values: { shape: 'rectangular', widthMm: '400', heightMm: '300', diameterMm: '300', lengthM: '12', material: 'galvanized', pressureClass: 'upTo500Pa', fittings: 'withFittings', quantity: '1' },
        },
        {
          id: 'main',
          label: 'خط رئيسي 1000×600',
          values: { shape: 'rectangular', widthMm: '1000', heightMm: '600', diameterMm: '600', lengthM: '20', material: 'galvanized', pressureClass: 'upTo500Pa', fittings: 'withFittings', quantity: '1' },
        },
        {
          id: 'spiral',
          label: 'دكت حلزوني Ø500',
          values: { shape: 'round', widthMm: '500', heightMm: '500', diameterMm: '500', lengthM: '18', material: 'galvanized', pressureClass: 'upTo500Pa', fittings: 'straight', quantity: '1' },
        },
        {
          id: 'kitchen',
          label: 'سحب مطابخ 600×400',
          values: { shape: 'rectangular', widthMm: '600', heightMm: '400', diameterMm: '400', lengthM: '15', material: 'black', pressureClass: 'over500Pa', fittings: 'withFittings', quantity: '1' },
        },
      ],
      blueprintTitle: 'المقطع العرضي التصميمي',
      shapeLabel: 'شكل الدكت',
      shapes: {
        rectangular: 'مستطيل (Rectangular)',
        round: 'دائري حلزوني (Round Spiral)',
      },
      widthLabel: 'العرض W (مم)',
      heightLabel: 'الارتفاع H (مم)',
      diameterLabel: 'القطر D (مم)',
      lengthLabel: 'الطول L (متر)',
      materialLabel: 'نوع الخامة',
      materials: {
        galvanized: 'صاج مجلفن (Galvanized)',
        black: 'صاج أسود (Black Steel)',
        stainless: 'ستانلس ستيل (Stainless)',
      },
      pressureLabel: 'فئة الضغط (SMACNA)',
      pressures: {
        upTo500: 'ضغط متوسط حتى 500 Pa',
        over500: 'ضغط متوسط أعلى من 500 Pa',
      },
      fittingsLabel: 'القطع المكملة والوصلات',
      fittingsOptions: {
        straight: 'مسار مستقيم فقط (Straight run only)',
        withFittings: 'يشمل الأكواع والوصلات (×1.3)',
      },
      quantityLabel: 'الكمية (عدد المسارات)',
      resultTitle: 'ملخص الحساب التقديري',
      gaugePrefix: 'السماكة حسب SMACNA:',
      gaugeUnit: 'مم',
      areaLabel: 'المساحة السطحية الإجمالية',
      areaUnit: 'م²',
      weightLabel: 'الوزن التقديري (شامل 10% فلانشات وهالك)',
      weightUnit: 'كجم',
      priceRangeLabel: 'نطاق التكلفة التقديرية (±15%)',
      currency: 'ج.م',
      disclaimer: 'سعر تقديري غير ملزم - العرض الرسمي بعد مراجعة المواصفات',
      ctaOfficial: 'اطلب العرض الرسمي',
      fixErrorsNote: 'يرجى تصحيح القيم غير الصالحة لعرض النتيجة وتفعيل طلب العرض الرسمي.',
      errors: {
        required: 'هذا الحقل مطلوب — يرجى إدخال رقم صحيح.',
        invalidNumber: 'قيمة غير صالحة — يرجى كتابة أرقام فقط.',
        positiveNumber: 'يجب أن تكون القيمة رقماً موجباً أكبر من الصفر.',
        dimensionRange: 'يرجى إدخال مقاس واقعي للدكت بين 50 و 10,000 مم.',
        lengthRange: 'يرجى إدخال طول واقعي بين 0.1 و 50,000 متر.',
        quantityInteger: 'الكمية يجب أن تكون عدداً صحيحاً بدون كسور.',
        quantityRange: 'يرجى إدخال كمية بين 1 و 10,000 مسار.',
      },
    },
    projects: {
      kicker: 'سجل الأعمال والمشاريع القومية',
      title: 'أكثر من 30 مشروعاً قومياً وتجارياً وطبياً في مصر',
      subtitle:
        'توريد مجاري الهواء ومستلزمات التكييف لأكبر شركات المقاولات العامة وتحت إشراف كبرى المكاتب الاستشارية.',
      kpis: [
        { value: '+31', label: 'مشروعاً قومياً منفذاً' },
        { value: '24', label: 'شريك مقاولات عامة' },
        { value: '21', label: 'مكتب استشارات هندسية' },
        { value: '7', label: 'قطاعات حيوية مخدومة' },
      ],
      featuredIds: [17, 24, 20],
      featuredTitle: 'مشاريع قومية بارزة',
      featuredBadge: 'مشروع رئيسي',
      searchPlaceholder: 'ابحث باسم المشروع أو المقاول أو الاستشاري...',
      clearSearch: 'مسح البحث',
      showAllBtn: (total) => `عرض كافة المشاريع (${total})`,
      showLessBtn: 'عرض أقل (أبرز 9 مشاريع)',
      emptyTitle: 'لا توجد مشاريع مطابقة لخيارات البحث',
      emptyDesc: 'جرّب تعديل كلمة البحث أو إعادة ضبط تصفية القطاع.',
      resetFilters: 'إعادة ضبط الفلاتر',
      requestSimilarBtn: 'طلب عرض سعر مماثل',
      contractorLabel: 'المقاول العام',
      consultantLabel: 'الاستشاري',
      showingCount: (shown, total) => `عرض ${shown} من أصل ${total} مشروعاً`,
      partnersTitle: 'شركاء النجاح وشركات المقاولات',
      partnersSubtitle: 'نخبة من كبرى شركات المقاولات والإنشاءات التي نعتز بتوريد مجاري الهواء لمشاريعها:',
      consultantsTitle: 'مكاتب استشارية معتمدة في مشاريعنا',
      consultantsSubtitle: 'مشاريع منفذة تحت إشراف واعتماد كبرى الدور الاستشارية في مصر والشرق الأوسط:',
    },
    industries: {
      kicker: 'القطاعات المخدومة',
      title: 'خبرة هندسية تلبي متطلبات كل قطاع',
      subtitle:
        'نكيّف المواصفات الفنية والسماكات ونوعية اللحامات لتناسب طبيعة التشغيل في كل منشأة.',
      exploreSector: 'استعرض مشاريع القطاع',
    },
    quality: {
      kicker: 'المصنع وضبط الجودة',
      title: 'من المخطط التنفيذي حتى التوريد بجودة مضمونة',
      subtitle:
        'تصنيع يعتمد على ماكينات CNC واللحام الدقيق، مع الالتزام الكامل بجداول SMACNA القياسية للسماكات والوصلات.',
      galleryTitle: 'لقطات من خطوط التصنيع والإنتاج',
      gallerySubtitle: 'خطوط تشكيل آلي ولحام وتجهيز مجاري الهواء داخل مصنع إيرونيكس:',
      tableFilterAll: 'عرض الجدولين معاً',
      tableFilterUpTo500: 'حتى 500 Pa',
      tableFilterOver500: 'أعلى من 500 Pa',
      finderLabel: 'محدد السماكة السريع — أدخل أطول ضلع للدكت (مم):',
      finderPlaceholder: 'مثال: 850',
      finderClear: 'مسح',
      finderResultLabel: 'السماكة المعتمدة:',
      colDim: 'المقاس (مم / بوصة)',
      colThickness: 'السماكة / Gauge',
      colTransverse: 'الوصلة العرضية',
      colReinforcement: 'التقوية',
    },
    downloads: {
      kicker: 'الملفات والبيانات الفنية',
      title: 'مركز التحميلات والمواصفات',
      subtitle: 'حمّل ملف تعريف الشركة وجداول سماكات SMACNA وكتالوج الدامبرز بصيغة PDF لاعتماد المواد والمواصفات.',
      downloadBtn: 'تحميل الملف PDF',
    },
    rfq: {
      kicker: 'التسعير السريع عبر واتساب',
      title: 'اطلب عرض سعر في أقل من دقيقة',
      subtitle:
        'أدخل بيانات المشروع والمنتج المطلوب وسيتم تجهيز رسالة الطلب الرسمية وإرسالها مباشرة لفريق المبيعات الهندسية.',
      fields: {
        name: 'الاسم الكامل',
        namePlaceholder: 'م. أحمد محمد',
        company: 'اسم الشركة / المكتب الهندسي',
        companyPlaceholder: 'شركة المقاولات أو المكتب الاستشاري',
        phone: 'رقم الهاتف / واتساب',
        phonePlaceholder: '01123686360',
        product: 'المنتج المطلوب',
        specs: 'المواصفات أو الكمية التقديرية',
        specsPlaceholder: 'مثال: 400 م² صاج مجلفن سماكة 0.8 مم أو قائمة كميات...',
        city: 'المدينة / موقع المشروع',
        cityPlaceholder: 'القاهرة الجديدة / العاصمة الإدارية / العلمين...',
      },
      submit: 'إرسال الطلب عبر واتساب',
      successTitle: 'تم تجهيز طلب عرض السعر بنجاح',
      successBody: 'يمكنك متابعة الإرسال مباشرة عبر واتساب إذا لم يفتح تلقائياً:',
      openWhatsappAgain: 'فتح محادثة واتساب',
      errors: {
        nameRequired: 'يرجى كتابة الاسم.',
        phoneRequired: 'يرجى إدخال رقم الهاتف.',
        phoneInvalid: 'رقم الهاتف غير صحيح. أدخل رقماً مصرياً أو دولياً صحيحاً (مثل 01123686360).',
      },
    },
    footer: {
      about:
        'شركة إيرونيكس لتكنولوجيا الهواء — مصنع ومورّد لأنظمة مجاري الهواء المعدنية ومستلزمات التكييف المركزي في مصر منذ عام 2021 وفق معايير SMACNA و ASHRAE.',
      contactTitle: 'بيانات التواصل والموقع',
      addressLabel: 'العنوان',
      phoneLabel: 'الهاتف وواتساب',
      emailLabel: 'البريد الإلكتروني',
      websiteLabel: 'الموقع الإلكتروني',
      mapTitle: 'موقع المقر — التجمع الخامس، القاهرة الجديدة',
      mapOpen: 'فتح الموقع في خرائط جوجل',
      copyright: '© 2021–2026 AIRONIX for Air Technology. جميع الحقوق محفوظة.',
      mobileStickyCta: 'اطلب عرض سعر',
      whatsappAria: 'تواصل معنا عبر واتساب',
    },
  },
  en: {
    langToggle: 'عربي',
    langToggleAria: 'Switch language to Arabic',
    nav: {
      products: 'Products',
      calculator: 'Calculator',
      projects: 'Projects',
      quality: 'Factory & QC',
      rfq: 'Request Quote',
    },
    hero: {
      kicker: 'HVAC Ductwork Manufacturing · New Cairo · Founded 2021',
      headline: "Precision-Engineered Sheet Metal Ductwork for Egypt's Mega Projects",
      subline:
        'AIRONIX for Air Technology manufactures and supplies premium HVAC sheet-metal ductwork, spiral ducts, black steel fire-rated ducts, and dampers in New Cairo — fabricated to SMACNA and ASHRAE standards using CNC lines.',
      ctaPrimary: 'Request Quote',
      ctaSecondary: 'Try Price Calculator',
      metrics: [
        { value: 'SMACNA / ASHRAE', label: 'Fabrication Standards' },
        { value: '2021', label: 'Founded in New Cairo' },
        { value: 'CNC', label: 'Automated Cutting & Bending' },
        { value: '30+', label: 'National Mega Projects' },
      ],
    },
    trustBar: [
      'SMACNA & ASHRAE Compliant',
      'Founded 2021 — New Cairo, Egypt',
      'CNC Cutting & Precision Welding Facility',
      'Over 30 National Mega Projects Delivered',
    ],
    clientsTrust: {
      kicker: 'Credibility, Clients & Success Partners',
      title: 'Trusted by Egypt’s Leading Developers, Contractors & Authorities',
      subtitle:
        'Certified quality management systems, accredited third-party lab tests, and approved vendor listings backing every project delivery.',
      certsTitle: 'ISO Certifications & Global Standards',
      clientsTitle: 'Clients & Project Owners',
      clientsSubtitle: 'Government authorities, financial institutions, and flagship real estate developments supplied by AIRONIX:',
      partnersTitle: 'Success Partners — Tier-1 Main Contractors',
      partnersSubtitle: 'Leading Egyptian and international contracting firms partnering with AIRONIX across mega projects:',
    },
    products: {
      kicker: 'Manufacturing Portfolio',
      title: 'Complete HVAC Ductwork & Airflow Components',
      subtitle:
        'Every duct, fitting, damper, and outlet is fabricated from approved shop drawings and bills of quantities to meet strict consulting specifications.',
      cta: 'Request Quote',
      calcCta: 'Estimate Cost',
      photoSlotLabel: 'Factory Photo',
      categories: [
        { id: 'all', label: 'All' },
        { id: 'ductwork', label: 'Ductwork Systems' },
        { id: 'specialty', label: 'Specialty & Cladding' },
        { id: 'dampers', label: 'Dampers & Outlets' },
      ],
    },
    calculator: {
      kicker: 'Instant Engineering Estimator',
      title: 'Estimated Price Calculator',
      subtitle:
        'Automatically selects the required SMACNA gauge from your longest side, calculates surface area and weight, and estimates an EGP price range.',
      presetsLabel: 'Quick Engineering Presets:',
      presets: [
        {
          id: 'branch',
          label: 'Branch 400×300',
          values: { shape: 'rectangular', widthMm: '400', heightMm: '300', diameterMm: '300', lengthM: '12', material: 'galvanized', pressureClass: 'upTo500Pa', fittings: 'withFittings', quantity: '1' },
        },
        {
          id: 'main',
          label: 'Main Header 1000×600',
          values: { shape: 'rectangular', widthMm: '1000', heightMm: '600', diameterMm: '600', lengthM: '20', material: 'galvanized', pressureClass: 'upTo500Pa', fittings: 'withFittings', quantity: '1' },
        },
        {
          id: 'spiral',
          label: 'Spiral Ø500',
          values: { shape: 'round', widthMm: '500', heightMm: '500', diameterMm: '500', lengthM: '18', material: 'galvanized', pressureClass: 'upTo500Pa', fittings: 'straight', quantity: '1' },
        },
        {
          id: 'kitchen',
          label: 'Kitchen Exhaust 600×400',
          values: { shape: 'rectangular', widthMm: '600', heightMm: '400', diameterMm: '400', lengthM: '15', material: 'black', pressureClass: 'over500Pa', fittings: 'withFittings', quantity: '1' },
        },
      ],
      blueprintTitle: 'Live Cross-Section Schematic',
      shapeLabel: 'Duct Shape',
      shapes: {
        rectangular: 'Rectangular',
        round: 'Round Spiral',
      },
      widthLabel: 'Width W (mm)',
      heightLabel: 'Height H (mm)',
      diameterLabel: 'Diameter D (mm)',
      lengthLabel: 'Length L (m)',
      materialLabel: 'Material',
      materials: {
        galvanized: 'Galvanized Steel',
        black: 'Black Steel',
        stainless: 'Stainless Steel',
      },
      pressureLabel: 'SMACNA Pressure Class',
      pressures: {
        upTo500: 'Medium Pressure — Up to 500 Pa',
        over500: 'Medium Pressure — Over 500 Pa',
      },
      fittingsLabel: 'Fittings & Transitions',
      fittingsOptions: {
        straight: 'Straight run only',
        withFittings: 'Includes elbows & transitions (×1.3)',
      },
      quantityLabel: 'Quantity (Runs)',
      resultTitle: 'Estimated Calculation Summary',
      gaugePrefix: 'SMACNA Thickness:',
      gaugeUnit: 'mm',
      areaLabel: 'Total Surface Area',
      areaUnit: 'm²',
      weightLabel: 'Estimated Weight (incl. 10% flanges & waste)',
      weightUnit: 'kg',
      priceRangeLabel: 'Estimated Price Range (±15%)',
      currency: 'EGP',
      disclaimer: 'Non-binding estimate — official quotation follows spec review',
      ctaOfficial: 'Request Official Quote',
      fixErrorsNote: 'Please correct the highlighted fields to calculate the estimate and request an official quote.',
      errors: {
        required: 'This field is required — please enter a valid number.',
        invalidNumber: 'Invalid input — please enter digits only.',
        positiveNumber: 'Value must be a positive number greater than 0.',
        dimensionRange: 'Enter a realistic duct dimension between 50 and 10,000 mm.',
        lengthRange: 'Enter a valid run length between 0.1 and 50,000 meters.',
        quantityInteger: 'Quantity must be a whole integer (no decimals).',
        quantityRange: 'Enter a valid quantity between 1 and 10,000 runs.',
      },
    },
    projects: {
      kicker: 'Reference Track Record',
      title: '30+ National Mega Projects Across Egypt',
      subtitle:
        'Trusted by Tier-1 Egyptian and international contractors under supervision of leading engineering consultants.',
      kpis: [
        { value: '31+', label: 'Delivered Mega Projects' },
        { value: '24', label: 'Main Contracting Partners' },
        { value: '21', label: 'Engineering Consultants' },
        { value: '7', label: 'Core Sectors Served' },
      ],
      featuredIds: [17, 24, 20],
      featuredTitle: 'Flagship National Highlights',
      featuredBadge: 'Flagship',
      searchPlaceholder: 'Search by project, contractor, or consultant...',
      clearSearch: 'Clear search',
      showAllBtn: (total) => `Show All Projects (${total})`,
      showLessBtn: 'Show Less (Top 9 Projects)',
      emptyTitle: 'No matching projects found',
      emptyDesc: 'Try a different keyword or reset the active sector filter.',
      resetFilters: 'Reset Filters',
      requestSimilarBtn: 'Request Similar Quote',
      contractorLabel: 'Main Contractor',
      consultantLabel: 'Consultant',
      showingCount: (shown, total) => `Showing ${shown} of ${total} projects`,
      partnersTitle: 'Success Partners & Main Contractors',
      partnersSubtitle: 'Leading Egyptian and international contractors we proudly supply for mega developments:',
      consultantsTitle: 'Accredited Engineering Consultants',
      consultantsSubtitle: 'Delivered under the inspection and approval of top regional consultancy firms:',
    },
    industries: {
      kicker: 'Industries Served',
      title: 'Engineered for Every Facility Class',
      subtitle:
        'Tailored gauges, seam locking, welding methods, and coatings for commercial, healthcare, industrial, and residential builds.',
      exploreSector: 'Explore Sector Projects',
    },
    quality: {
      kicker: 'Factory & Quality Control',
      title: 'CNC Precision & SMACNA Gauge Compliance',
      subtitle:
        'From shop-drawing CAD nesting to barcoded site delivery, every piece undergoes strict dimensional and coating verification.',
      galleryTitle: 'Inside the Fabrication Line',
      gallerySubtitle: 'Automated duct forming, spiral fabrication, and steel welding inside our workshop:',
      tableFilterAll: 'Show Both Tables',
      tableFilterUpTo500: 'Up to 500 Pa',
      tableFilterOver500: 'Over 500 Pa',
      finderLabel: 'Quick Gauge Finder — Enter Longest Duct Side (mm):',
      finderPlaceholder: 'e.g. 850',
      finderClear: 'Clear',
      finderResultLabel: 'Matched Gauge:',
      colDim: 'Max Side (mm / in)',
      colThickness: 'Thickness / Gauge',
      colTransverse: 'Transverse Joint',
      colReinforcement: 'Reinforcement',
    },
    downloads: {
      kicker: 'Technical Submittals',
      title: 'Downloads & Technical PDFs',
      subtitle: 'Download our official Company Profile, SMACNA Thickness Schedules, and Dampers Catalogue in PDF format for material submittals.',
      downloadBtn: 'Download PDF',
    },
    rfq: {
      kicker: 'Fast WhatsApp Quotation',
      title: 'Request a Quote in Under a Minute',
      subtitle:
        'Submit your project requirements below to generate a prefilled WhatsApp inquiry directly to our engineering sales team.',
      fields: {
        name: 'Full Name',
        namePlaceholder: 'Eng. Ahmed Mohamed',
        company: 'Company / Engineering Office',
        companyPlaceholder: 'Contracting or consulting firm',
        phone: 'Phone / WhatsApp Number',
        phonePlaceholder: '01123686360',
        product: 'Product',
        specs: 'Specifications or Estimated Quantity',
        specsPlaceholder: 'e.g., 400 m² galvanized rectangular duct 0.8 mm or BOQ summary...',
        city: 'City / Project Location',
        cityPlaceholder: 'New Cairo / NAC / New Alamein...',
      },
      submit: 'Send Quote Request via WhatsApp',
      successTitle: 'Quote Request Ready',
      successBody: 'If WhatsApp did not open automatically, use the direct link below:',
      openWhatsappAgain: 'Open WhatsApp Chat',
      errors: {
        nameRequired: 'Please enter your name.',
        phoneRequired: 'Please enter a phone number.',
        phoneInvalid: 'Invalid phone number. Enter a valid Egyptian or international number (e.g. 01123686360).',
      },
    },
    footer: {
      about:
        'AIRONIX for Air Technology — Egyptian manufacturer and supplier of HVAC sheet-metal ductwork founded in 2021 in New Cairo, fabricated to SMACNA and ASHRAE standards.',
      contactTitle: 'Contact & Location',
      addressLabel: 'Address',
      phoneLabel: 'Phone & WhatsApp',
      emailLabel: 'Email',
      websiteLabel: 'Website',
      mapTitle: 'Fifth Settlement, New Cairo Facility Office',
      mapOpen: 'Open in Google Maps',
      copyright: '© 2021–2026 AIRONIX for Air Technology. All rights reserved.',
      mobileStickyCta: 'Request Quote',
      whatsappAria: 'Chat on WhatsApp',
    },
  },
};
