/* Product families. Every field is taken from the company profile; the page reference is kept on each table. */
import type { ArtKind } from '../components/ProductArt';

export type Bi = { ar: string; en: string };
export type Family = {
  slug: string;
  art: ArtKind;
  name: Bi;
  kicker: Bi;
  intro: Bi;
  facts: { k: Bi; v: Bi }[];
  blocks: string[];
  uses?: Bi;
  page: Bi;
};

export const FAMILIES: Family[] = [
  {
    slug: 'rectangular-duct',
    art: 'rect',
    name: { ar: 'مجاري مستطيلة مجلفنة', en: 'Galvanized rectangular duct' },
    kicker: { ar: 'العائلة الأولى', en: 'Family 01' },
    intro: {
      ar: 'المجاري المستطيلة المجلفنة هي أساس أي شبكة تكييف مركزية. بنصنّعها على Coil Line بعرض قياسي 1220 مم، بوصلة طولية Pittsburgh ووصلة عرضية TDF أو رول-أون فلانج، وبجدول سماكات من SMACNA حسب الضغط وأكبر ضلع.',
      en: 'Galvanized rectangular duct is the backbone of a central HVAC network. We form it on a Coil Line at a 1220 mm standard width, with a Pittsburgh longitudinal seam and a TDF or roll-on flange transverse joint, to the SMACNA gauge schedule for the pressure class and the longest side.',
    },
    facts: [
      { k: { ar: 'السماكة', en: 'Gauge' }, v: { ar: '0.7 مم (24 ga) حتى 1.2 مم (18 ga)', en: '0.7 mm (24 ga) to 1.2 mm (18 ga)' } },
      { k: { ar: 'الوصلة الطولية', en: 'Longitudinal seam' }, v: { ar: 'Pittsburgh', en: 'Pittsburgh' } },
      { k: { ar: 'الوصلة العرضية', en: 'Transverse joint' }, v: { ar: 'TDF أو رول-أون فلانج', en: 'TDF or roll-on flange' } },
      { k: { ar: 'عرض اللفة', en: 'Coil width' }, v: { ar: '1220 مم (قطاع الضغط المنخفض 1250 مم)', en: '1220 mm (1250 mm on the low-pressure detail)' } },
    ],
    blocks: ['rectangular-gi', 'rectangular-low'],
    uses: { ar: 'مباني إدارية، مستشفيات، مولات، أبراج، مصانع', en: 'Offices, hospitals, malls, towers, factories' },
    page: { ar: 'ملف الشركة ص 100 و102', en: 'Profile p-100 and p-102' },
  },
  {
    slug: 'spiral-duct',
    art: 'spiral',
    name: { ar: 'مجاري دائرية حلزونية', en: 'Spiral round duct' },
    kicker: { ar: 'العائلة الثانية', en: 'Family 02' },
    intro: {
      ar: 'المجاري الحلزونية بتتصنّع على Spiro Tubeformer بطول قياسي 3000 مم وأطوال حسب الطلب. بتستخدم في خطوط التغذية والرجوع، وفي الأماكن اللي المساحة فيها ضيقة أو المسار محتاج مرونة أكتر من المستطيل.',
      en: 'Spiral duct is formed on a Spiro Tubeformer at a 3000 mm standard length, with custom lengths available. It is used on supply and return runs, and where the route needs more flexibility or a tighter space than rectangular.',
    },
    facts: [
      { k: { ar: 'الطول القياسي', en: 'Standard length' }, v: { ar: '3000 مم، وأطوال حسب الطلب', en: '3000 mm, custom lengths available' } },
      { k: { ar: 'الضغط', en: 'Pressure' }, v: { ar: 'حتى ±10 بوصة ماء مجلفن، ±2 بوصة ماء ألومنيوم', en: 'Up to ±10 in. wg galvanized, ±2 in. wg aluminum' } },
      { k: { ar: 'المواسير', en: 'Tube' }, v: { ar: 'حسب SMACNA الطبعة الثالثة 2005 — ص 3.50', en: 'Per SMACNA 3rd edition 2005 — p. 3.50' } },
      { k: { ar: 'الوصلات', en: 'Fittings' }, v: { ar: 'حسب SMACNA الطبعة الثانية 1995 — ص 3.4 و3.8', en: 'Per SMACNA 2nd edition 1995 — pp. 3.4 / 3.8' } },
    ],
    blocks: ['round'],
    uses: { ar: 'خطوط التغذية والرجوع، غرف الماكينات، المصانع', en: 'Supply and return runs, plant rooms, factories' },
    page: { ar: 'ملف الشركة ص 115 و154', en: 'Profile p-115 and p-154' },
  },
  {
    slug: 'longitudinal-round',
    art: 'longitudinal',
    name: { ar: 'مجاري دائرية طولية', en: 'Longitudinal-seam round duct' },
    kicker: { ar: 'العائلة الثالثة', en: 'Family 03' },
    intro: {
      ar: 'المجاري الدائرية ذات الوصلة الطولية بتتعمل بلحام أو تثبيت ميكانيكي على مسافات منتظمة، وبتُستخدم في الأحجام الكبيرة والضغوط اللي الحلزوني مش بيغطيها.',
      en: 'Longitudinal-seam round duct is made with a lap and mechanical fastening at a fixed interval. It covers the larger diameters and the pressures that spiral tube does not.',
    },
    facts: [
      { k: { ar: 'الوصلة الطولية', en: 'Longitudinal seam' }, v: { ar: 'تراكب وتثبيت ميكانيكي كل 152 مم كحد أقصى', en: 'Lap and mechanical fastening at 152 mm max interval' } },
      { k: { ar: 'الوصلة بين القطع', en: 'Joint' }, v: { ar: 'كريمب بحلقة، تراكب 25 مم', en: 'Crimp joint with bead, 25 mm overlap' } },
      { k: { ar: 'الطول القياسي', en: 'Standard length' }, v: { ar: '3000 مم', en: '3000 mm' } },
    ],
    blocks: ['round'],
    page: { ar: 'ملف الشركة ص 115', en: 'Profile p-115' },
  },
  {
    slug: 'black-steel-welded',
    art: 'black',
    name: { ar: 'مجاري أسود ملحوم — حريق وسحب دخان', en: 'Welded black steel — fire and smoke extract' },
    kicker: { ar: 'العائلة الرابعة', en: 'Family 04' },
    intro: {
      ar: 'مجاري الصاج الأسود الملحوم للأنظمة المقاومة للحريق وسحب الدخان: سماكة واحدة لكل الأحجام، زاوية ملحومة للتقوية، وحشوة حرارية معتمدة. دي العائلة اللي بيسأل عليها استشاري الحريق قبل أي حاجة.',
      en: 'Welded black steel duct for fire-rated and smoke-extract systems: one gauge for all sizes, a welded angle for reinforcement, and an approved thermal gasket. This is the family a fire consultant asks about first.',
    },
    facts: [
      { k: { ar: 'السماكة', en: 'Gauge' }, v: { ar: '14 ga (2.0 مم) لكل الأحجام', en: '14 ga (2.0 mm) for all sizes' } },
      { k: { ar: 'التقوية', en: 'Reinforcement' }, v: { ar: 'زاوية 50×50×5 مم ملحومة', en: 'Welded 50×50×5 mm angle' } },
      { k: { ar: 'الحشوة الحرارية', en: 'Thermal gasket' }, v: { ar: 'Superlite GP-150', en: 'Superlite GP-150' } },
      { k: { ar: 'المسامير', en: 'Bolts' }, v: { ar: '8 مم', en: '8 mm' } },
    ],
    blocks: ['black-steel'],
    page: { ar: 'ملف الشركة ص 120', en: 'Profile p-120' },
  },
  {
    slug: 'kitchen-duct',
    art: 'kitchen',
    name: { ar: 'مجاري مطابخ — NFPA 96', en: 'Kitchen extract duct — NFPA 96' },
    kicker: { ar: 'العائلة الخامسة', en: 'Family 05' },
    intro: {
      ar: 'مجاري سحب المطابخ اللي بتتطلب مواصفة NFPA 96: من لفائف صاج مدرفل على البارد، بسماكة 16 ga كحد أدنى، وملحومة.',
      en: 'Kitchen extract duct to NFPA 96: made from cold-rolled steel coil, 16 ga minimum, welded.',
    },
    facts: [
      { k: { ar: 'الخامة', en: 'Material' }, v: { ar: 'لفائف صاج مدرفل على البارد', en: 'Cold-rolled steel coil' } },
      { k: { ar: 'الحد الأدنى للسماكة', en: 'Minimum gauge' }, v: { ar: '16 ga', en: '16 ga' } },
      { k: { ar: 'المواصفة', en: 'Standard' }, v: { ar: 'NFPA 96', en: 'NFPA 96' } },
    ],
    blocks: ['welded'],
    page: { ar: 'ملف الشركة ص 166', en: 'Profile p-166' },
  },
  {
    slug: 'stainless-duct',
    art: 'stainless',
    name: { ar: 'مجاري ستانلس ستيل', en: 'Stainless steel duct' },
    kicker: { ar: 'العائلة السادسة', en: 'Family 06' },
    intro: {
      ar: 'مجاري ستانلس 304 أو 316L، مستطيلة أو دائرية، بوصلة طولية أو لحام أرجون. بتتطلب في المطابخ الصناعية، المعامل، والمستشفيات، وفي أي مكان فيه رطوبة أو مواد كيميائية.',
      en: 'Stainless duct in 304 or 316L, rectangular or round, longitudinal seam or argon welded. It is specified for industrial kitchens, laboratories, hospitals and anywhere with moisture or chemicals.',
    },
    facts: [
      { k: { ar: 'الدرجات', en: 'Grades' }, v: { ar: '304 / 316L', en: '304 / 316L' } },
      { k: { ar: 'اللحام', en: 'Welding' }, v: { ar: 'وصلة طولية أو لحام أرجون', en: 'Longitudinal seam or argon welded' } },
      { k: { ar: 'الأشكال', en: 'Shapes' }, v: { ar: 'مستطيل ودائري', en: 'Rectangular and round' } },
      { k: { ar: 'الضغط', en: 'Pressure' }, v: { ar: '±10 بوصة ماء للدرجتين 304/316', en: '±10 in. wg for both 304 and 316' } },
    ],
    blocks: ['round'],
    page: { ar: 'ملف الشركة ص 154', en: 'Profile p-154' },
  },
  {
    slug: 'fittings',
    art: 'taper',
    name: { ar: 'وصلات ومصنوعات الصاج', en: 'Fittings and sheet-metal work' },
    kicker: { ar: 'العائلة السابعة', en: 'Family 07' },
    intro: {
      ar: 'الأكواع، المخاريط، التحويلات، والصناديق (Plenum) بتتقص بلازما وتتشكّل على ماكينات CNC، بأبعاد من جداول SMACNA للوصلات. أي قطعة في الشبكة ليست ماسورة مستقيمة بتدخل هنا.',
      en: 'Elbows, tapers, transitions and plenum boxes are plasma cut and formed on CNC machines, with dimensions from the SMACNA fitting tables. Anything in the network that is not a straight run sits here.',
    },
    facts: [
      { k: { ar: 'القطع', en: 'Cutting' }, v: { ar: 'بلازما CNC', en: 'CNC plasma' } },
      { k: { ar: 'الأبعاد', en: 'Dimensions' }, v: { ar: 'جداول SMACNA للوصلات — ص 131', en: 'SMACNA fitting dimension tables — p-131' } },
      { k: { ar: 'الأنواع', en: 'Types' }, v: { ar: 'كوع، كوع طويل، كوع متوسط، Drop cheek، Mitre، مخروط', en: 'Radius bend, long radius, medium radius, drop cheek, mitre, taper' } },
      { k: { ar: 'الخامات', en: 'Materials' }, v: { ar: 'مجلفن، أسود، ستانلس، ألومنيوم', en: 'Galvanized, black steel, stainless, aluminum' } },
    ],
    blocks: [],
    page: { ar: 'ملف الشركة ص 131', en: 'Profile p-131' },
  },
  {
    slug: 'volume-control-damper',
    art: 'vcd',
    name: { ar: 'دامبرز التحكم في الحجم VCD1–VCD5', en: 'Volume control dampers VCD1–VCD5' },
    kicker: { ar: 'العائلة الثامنة', en: 'Family 08' },
    intro: {
      ar: 'خمسة نماذج دامبرز، أحادي ومزدوج الجدار، لمجاري مستطيلة ودائرية، بمحرك Belimo واختبار تسريب Class II حسب AMCA 500-D.',
      en: 'Five damper models, single and double skin, for rectangular and round duct, with Belimo actuators and Class II leakage tested to AMCA 500-D.',
    },
    facts: [
      { k: { ar: 'النماذج', en: 'Models' }, v: { ar: 'VCD1 · VCD2 · VCD3 · VCD4 · VCD5', en: 'VCD1 · VCD2 · VCD3 · VCD4 · VCD5' } },
      { k: { ar: 'التسريب', en: 'Leakage' }, v: { ar: 'Class II حسب AMCA 500-D-12', en: 'Class II per AMCA 500-D-12' } },
      { k: { ar: 'أقصى ضغط تشغيل', en: 'Max operating pressure' }, v: { ar: '6 بوصة ماء (1500 Pa)', en: '6 in. wg (1500 Pa)' } },
      { k: { ar: 'السرعة', en: 'Velocity' }, v: { ar: '3000 fpm (15 م/ث)', en: '3000 fpm (15 m/s)' } },
    ],
    blocks: ['vcd'],
    page: { ar: 'ملف الشركة ص 182–195', en: 'Profile pp. 182–195' },
  },
];

export const familyBySlug = (slug: string) => FAMILIES.find((f) => f.slug === slug);
