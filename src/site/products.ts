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
  tableLead?: Bi;
  closing?: Bi;
};

export const FAMILIES: Family[] = [
  {
    slug: 'rectangular-duct',
    art: 'rect',
    name: { ar: 'دكتات مستطيلة مجلفنة', en: 'Galvanized rectangular duct' },
    kicker: { ar: 'SMACNA · ضغط منخفض ومتوسط', en: 'SMACNA · low and medium pressure' },
    intro: {
      ar: 'أساس شبكة التكييف المركزي. بنشكّله على Coil Line بعرض 1220 مم، بوصلة طولية Pittsburgh ووصلة عرضية TDF أو رول-أون، والسمك من جدول SMACNA حسب فئة الضغط وأطول ضلع.',
      en: 'The backbone of any central HVAC network. Formed on a Coil Line at 1220 mm, with a Pittsburgh longitudinal seam, a TDF or roll-on flange joint, and SMACNA gauges for the pressure class and the longest side.',
    },
    facts: [
      { k: { ar: 'السماكة', en: 'Gauge' }, v: { ar: '0.7 مم (24 ga) حتى 1.2 مم (18 ga)', en: '0.7 mm (24 ga) to 1.2 mm (18 ga)' } },
      { k: { ar: 'الوصلة الطولية', en: 'Longitudinal seam' }, v: { ar: 'Pittsburgh', en: 'Pittsburgh' } },
      { k: { ar: 'الوصلة العرضية', en: 'Transverse joint' }, v: { ar: 'TDF أو رول-أون فلانج', en: 'TDF or roll-on flange' } },
      { k: { ar: 'عرض اللفة', en: 'Coil width' }, v: { ar: '1220 مم (قطاع الضغط المنخفض 1250 مم)', en: '1220 mm (1250 mm on the low-pressure detail)' } },
    ],
    blocks: ['rectangular-gi', 'rectangular-low'],
    uses: { ar: 'مباني إدارية، مستشفيات، مولات، أبراج، مصانع', en: 'Offices, hospitals, malls, towers, factories' },
    page: { ar: 'بروفايلنا ص 100 و102', en: 'Profile p-100 and p-102' },
    tableLead: {
      ar: 'ابدأ من أطول ضلع في المقطع، هو اللي بيحدد السمك والوصلة. الأحجام الكبيرة بتحتاج تقوية زاوية 40×40×4 مم.',
      en: '',
    },
    closing: {
      ar: 'عندك شبكة مستطيلة بالمقاسات؟ ابعت المقاسات والسماكة على واتساب، والرد بييجي بعرض.',
      en: '',
    },
  },
  {
    slug: 'spiral-duct',
    art: 'spiral',
    name: { ar: 'دكتات دائرية حلزونية', en: 'Spiral round duct' },
    kicker: { ar: 'Spiro Tubeformer · طول 3000 مم', en: 'Spiro Tubeformer · 3000 mm' },
    intro: {
      ar: 'بتتصنّع على Spiro Tubeformer بطول 3000 مم، وبأطوال حسب الطلب. بتنفع في خطوط التغذية والرجوع، ولما المسار يحتاج مرونة أكتر من المستطيل.',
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
    page: { ar: 'بروفايلنا ص 115 و154', en: 'Profile p-115 and p-154' },
    tableLead: {
      ar: 'الجدول بيحدد الوصلة والضغط: تثبيت ميكانيكي كل 152 مم، كريمب بحلقة بتراكب 25 مم، وضغط لحد ±10 بوصة ماء للمجلفن.',
      en: '',
    },
    closing: { ar: 'عندك مسار دائري؟ ابعت الأقطار والأطوال على واتساب.', en: '' },
  },
  {
    slug: 'longitudinal-round',
    art: 'longitudinal',
    name: { ar: 'دكتات دائرية طولية', en: 'Longitudinal-seam round duct' },
    kicker: { ar: 'أقطار كبيرة', en: 'Large diameters' },
    intro: {
      ar: 'وصلة طولية بتثبيت ميكانيكي منتظم. للأقطار الكبيرة والضغوط اللي الحلزوني مش بيغطيها.',
      en: 'A longitudinal seam with mechanical fastening at a fixed interval. It covers the larger diameters and the pressures spiral tube does not.',
    },
    facts: [
      { k: { ar: 'الوصلة الطولية', en: 'Longitudinal seam' }, v: { ar: 'تراكب وتثبيت ميكانيكي كل 152 مم كحد أقصى', en: 'Lap and mechanical fastening at 152 mm max interval' } },
      { k: { ar: 'الوصلة بين القطع', en: 'Joint' }, v: { ar: 'كريمب بحلقة، تراكب 25 مم', en: 'Crimp joint with bead, 25 mm overlap' } },
      { k: { ar: 'الطول القياسي', en: 'Standard length' }, v: { ar: '3000 مم', en: '3000 mm' } },
    ],
    blocks: ['round'],
    page: { ar: 'بروفايلنا ص 115', en: 'Profile p-115' },
    tableLead: {
      ar: 'الفرق هنا في الوصلة: تثبيت ميكانيكي كل 152 مم كحد أقصى، وكريمب بحلقة بتراكب 25 مم.',
      en: '',
    },
    closing: { ar: 'ابعت الأقطار والضغط على واتساب، وهنرد بالوصلة المناسبة.', en: '' },
  },
  {
    slug: 'black-steel-welded',
    art: 'black',
    name: { ar: 'دكتات سوداء ملحومة للحريق وسحب الدخان', en: 'Welded black steel for fire and smoke extract' },
    kicker: { ar: 'حريق وسحب دخان · 14 ga', en: 'Fire and smoke extract · 14 ga' },
    intro: {
      ar: 'سماكة واحدة لكل الأحجام، زاوية ملحومة للتقوية، وحشوة حرارية معتمدة. دي العائلة اللي استشاري الحريق بيسأل عليها الأول.',
      en: 'Welded black steel duct for fire-rated and smoke-extract systems: one gauge for all sizes, a welded angle for reinforcement, and an approved thermal gasket. This is the family a fire consultant asks about first.',
    },
    facts: [
      { k: { ar: 'السماكة', en: 'Gauge' }, v: { ar: '14 ga (2.0 مم) لكل الأحجام', en: '14 ga (2.0 mm) for all sizes' } },
      { k: { ar: 'التقوية', en: 'Reinforcement' }, v: { ar: 'زاوية 50×50×5 مم ملحومة', en: 'Welded 50×50×5 mm angle' } },
      { k: { ar: 'الحشوة الحرارية', en: 'Thermal gasket' }, v: { ar: 'Superlite GP-150', en: 'Superlite GP-150' } },
      { k: { ar: 'المسامير', en: 'Bolts' }, v: { ar: '8 مم', en: '8 mm' } },
    ],
    blocks: ['black-steel'],
    page: { ar: 'بروفايلنا ص 120', en: 'Profile p-120' },
    tableLead: {
      ar: '14 ga لكل الأحجام، تقوية بزاوية 50×50×5 مم ملحومة، مسامير 8 مم، وحشوة Superlite GP-150 على عرض صاج 1250 مم.',
      en: '',
    },
    closing: { ar: 'عندك شبكة سحب دخان؟ ابعت المقاسات والضغط على واتساب.', en: '' },
  },
  {
    slug: 'kitchen-duct',
    art: 'kitchen',
    name: { ar: 'دكتات مطابخ على NFPA 96', en: 'Kitchen extract duct — NFPA 96' },
    kicker: { ar: 'NFPA 96 · 16 ga كحد أدنى', en: 'NFPA 96 · 16 ga minimum' },
    intro: {
      ar: 'شبكة شفط المطابخ على NFPA 96: لفائف صاج مدرفل على البارد، 16 ga كحد أدنى، وملحومة.',
      en: 'Kitchen extract duct to NFPA 96: made from cold-rolled steel coil, 16 ga minimum, welded.',
    },
    facts: [
      { k: { ar: 'الخامة', en: 'Material' }, v: { ar: 'لفائف صاج مدرفل على البارد', en: 'Cold-rolled steel coil' } },
      { k: { ar: 'الحد الأدنى للسماكة', en: 'Minimum gauge' }, v: { ar: '16 ga', en: '16 ga' } },
      { k: { ar: 'المواصفة', en: 'Standard' }, v: { ar: 'NFPA 96', en: 'NFPA 96' } },
    ],
    blocks: ['welded'],
    page: { ar: 'بروفايلنا ص 166', en: 'Profile p-166' },
    tableLead: { ar: 'لفائف صاج مدرفل على البارد، 16 ga كحد أدنى، على NFPA 96.', en: '' },
    closing: { ar: 'مطبخ صناعي أو شبكة شفط؟ ابعت المقاسات على واتساب.', en: '' },
  },
  {
    slug: 'stainless-duct',
    art: 'stainless',
    name: { ar: 'دكتات ستانلس ستيل', en: 'Stainless steel duct' },
    kicker: { ar: '304 / 316L', en: '304 / 316L' },
    intro: {
      ar: 'ستانلس 304 أو 316L، مستطيل أو دائري، بوصلة طولية أو لحام أرجون. بيتطلب في المطابخ الصناعية والمعامل والمستشفيات، وفي أي مكان فيه رطوبة أو مواد كيميائية.',
      en: 'Stainless duct in 304 or 316L, rectangular or round, longitudinal seam or argon welded. It is specified for industrial kitchens, laboratories, hospitals and anywhere with moisture or chemicals.',
    },
    facts: [
      { k: { ar: 'الدرجات', en: 'Grades' }, v: { ar: '304 / 316L', en: '304 / 316L' } },
      { k: { ar: 'اللحام', en: 'Welding' }, v: { ar: 'وصلة طولية أو لحام أرجون', en: 'Longitudinal seam or argon welded' } },
      { k: { ar: 'الأشكال', en: 'Shapes' }, v: { ar: 'مستطيل ودائري', en: 'Rectangular and round' } },
      { k: { ar: 'الضغط', en: 'Pressure' }, v: { ar: '±10 بوصة ماء للدرجتين 304/316', en: '±10 in. wg for both 304 and 316' } },
    ],
    blocks: ['round'],
    page: { ar: 'بروفايلنا ص 154', en: 'Profile p-154' },
    tableLead: { ar: 'ضغط لحد ±10 بوصة ماء للدرجتين 304 و316، ووصلة طولية أو لحام أرجون.', en: '' },
    closing: { ar: 'ابعت الدرجة (304 أو 316L) والمقاسات على واتساب.', en: '' },
  },
  {
    slug: 'fittings',
    art: 'taper',
    name: { ar: 'وصلات ومصنوعات الصاج', en: 'Fittings and sheet-metal work' },
    kicker: { ar: 'بلازما CNC · جداول SMACNA', en: 'CNC plasma · SMACNA tables' },
    intro: {
      ar: 'الأكواع والمخاريط والتحويلات والصناديق (Plenum) بتتقص بلازما وتتشكّل على ماكينات CNC، بأبعاد من جداول SMACNA للوصلات. أي قطعة في الشبكة مش ماسورة مستقيمة بتدخل هنا.',
      en: 'Elbows, tapers, transitions and plenum boxes are plasma cut and formed on CNC machines, with dimensions from the SMACNA fitting tables. Anything in the network that is not a straight run sits here.',
    },
    facts: [
      { k: { ar: 'القطع', en: 'Cutting' }, v: { ar: 'بلازما CNC', en: 'CNC plasma' } },
      { k: { ar: 'الأبعاد', en: 'Dimensions' }, v: { ar: 'جداول SMACNA للوصلات — ص 131', en: 'SMACNA fitting dimension tables — p-131' } },
      { k: { ar: 'الأنواع', en: 'Types' }, v: { ar: 'كوع، كوع طويل، كوع متوسط، Drop cheek، Mitre، مخروط', en: 'Radius bend, long radius, medium radius, drop cheek, mitre, taper' } },
      { k: { ar: 'الخامات', en: 'Materials' }, v: { ar: 'مجلفن، أسود، ستانلس، ألومنيوم', en: 'Galvanized, black steel, stainless, aluminum' } },
    ],
    blocks: [],
    page: { ar: 'بروفايلنا ص 131', en: 'Profile p-131' },
    closing: { ar: 'عندك رسومات وصلات؟ ابعتها على واتساب مع المقاسات.', en: '' },
  },
  {
    slug: 'volume-control-damper',
    art: 'vcd',
    name: { ar: 'دامبرز التحكم في الحجم VCD1–VCD5', en: 'Volume control dampers VCD1–VCD5' },
    kicker: { ar: 'AMCA 500-D · Class II', en: 'AMCA 500-D · Class II' },
    intro: {
      ar: 'خمسة نماذج، أحادي ومزدوج الجدار، لمستطيل ودائري، بمحرك Belimo واختبار تسريب Class II حسب AMCA 500-D.',
      en: 'Five damper models, single and double skin, for rectangular and round duct, with Belimo actuators and Class II leakage tested to AMCA 500-D.',
    },
    facts: [
      { k: { ar: 'النماذج', en: 'Models' }, v: { ar: 'VCD1 · VCD2 · VCD3 · VCD4 · VCD5', en: 'VCD1 · VCD2 · VCD3 · VCD4 · VCD5' } },
      { k: { ar: 'التسريب', en: 'Leakage' }, v: { ar: 'Class II حسب AMCA 500-D-12', en: 'Class II per AMCA 500-D-12' } },
      { k: { ar: 'أقصى ضغط تشغيل', en: 'Max operating pressure' }, v: { ar: '6 بوصة ماء (1500 Pa)', en: '6 in. wg (1500 Pa)' } },
      { k: { ar: 'السرعة', en: 'Velocity' }, v: { ar: '3000 fpm (15 م/ث)', en: '3000 fpm (15 m/s)' } },
    ],
    blocks: ['vcd'],
    page: { ar: 'بروفايلنا ص 182–195', en: 'Profile pp. 182–195' },
    tableLead: {
      ar: 'أقصى ضغط تشغيل 6 بوصة ماء، سرعة 3000 fpm، وأقصى هبوط ضغط عند الغلق 2000 Pa. أكبر من 1200×1000 مم بيحتاج Mullion وسطي.',
      en: '',
    },
    closing: { ar: 'ابعت المقاس ومعدل الهواء على واتساب، ونجهز النموذج المناسب.', en: '' },
  },
];

export const familyBySlug = (slug: string) => FAMILIES.find((f) => f.slug === slug);
