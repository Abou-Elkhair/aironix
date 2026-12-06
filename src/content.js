/**
 * AIRONIX site content — every figure here is traceable to the 196-page company
 * profile. Page references are the scan page numbers (p-0xx) kept in the
 * content inventory. Nothing on this site may be added without a page reference.
 */

export const CONTACT = {
  brandLatin: 'AIRONIX',
  brandArabic: { ar: 'إيرونيكس لتكنولوجيا الهواء', en: 'AIRONIX for Air Technology' },
  slogan: 'EVERY BREATH FLOWS THROUGH US',
  phoneDisplay: '+20 112 368 6360',
  phoneHref: 'tel:+201123686360',
  whatsapp: '201123686360',
  email: 'info@aironixeg.com',
  website: 'www.aironixeg.com',
  address: {
    ar: 'فيلا 328، جنوب الأكاديمية C، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة، مصر',
    en: 'Villa 328, South Academy C, Street 90 North, Fifth Settlement, New Cairo, Egypt',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=South+Academy+C+Street+90+North+Fifth+Settlement+New+Cairo+Egypt',
};

export const NAV = [
  { href: '/products', label: { ar: 'المنتجات', en: 'Products' } },
  { href: '/specifications', label: { ar: 'المواصفات', en: 'Specifications' } },
  { href: '/projects', label: { ar: 'المشاريع', en: 'Projects' } },
  { href: '/technical-office', label: { ar: 'المكتب الفني', en: 'Technical office' } },
  { href: '/approvals', label: { ar: 'الاعتمادات', en: 'Approvals' } },
];

export const HOME = {
  hero: {
    kicker: { ar: 'مصنع دكتات هواء · القاهرة الجديدة · منذ 2021', en: 'Duct manufacturer · New Cairo · since 2021' },
    title: {
      ar: 'دكتات هواء مصنّعة بمواصفة SMACNA، تُسلَّم بملف اعتماد كامل',
      en: 'Sheet-metal ductwork built to SMACNA, delivered with a complete submittal file',
    },
    sub: {
      ar: 'إيرونيكس لتكنولوجيا الهواء تصنّع وتورّد دكتات الهواء المعدنية بخطوط قص وتشكيل CNC، ومع كل توريدة شهادات ميل للصاج ورسومات تصنيع وملف اعتماد قبل الشحن للموقع.',
      en: 'AIRONIX for Air Technology manufactures and supplies metal ductwork on CNC cutting and forming lines. Every delivery ships with mill certificates, fabrication drawings and a submittal file.',
    },
    cta1: { ar: 'اطلب عرض سعر', en: 'Request a quote' },
    cta2: { ar: 'المواصفات الفنية', en: 'Technical specifications' },
    note: {
      ar: 'مجلفن · أسود ملحوم · ستانلس · مستطيل ودائري — ضغط منخفض ومتوسط',
      en: 'Galvanized · welded black steel · stainless — rectangular and round, low and medium pressure',
    },
  },
  stats: [
    { value: { ar: '2021', en: '2021' }, label: { ar: 'سنة التأسيس', en: 'Established' } },
    {
      value: { ar: 'SMACNA · ASHRAE', en: 'SMACNA · ASHRAE' },
      label: { ar: 'المواصفات المُصنَّع عليها', en: 'Fabrication standards' },
    },
    {
      value: { ar: 'AMCA 500-D', en: 'AMCA 500-D' },
      label: { ar: 'اختبار الدامبرز', en: 'Damper testing' },
    },
  ],
  products: {
    kicker: { ar: 'المنتجات', en: 'Products' },
    title: { ar: 'خمسة أنواع دكتات، لكل نوع جدول سماكات خاص', en: 'Five duct types, each with its own gauge schedule' },
    sub: {
      ar: 'اختر النوع لتقرأ السماكات والوصلات والحدود الفنية قبل أن تطلب العرض.',
      en: 'Pick a type to read gauges, joints and technical limits before you ask for a price.',
    },
    items: [
      {
        id: 'rectangular',
        glyph: 'rect',
        name: { ar: 'دكتات مستطيلة مجلفنة', en: 'Galvanized rectangular ducts' },
        spec: {
          ar: '0.7 مم (24 ga) حتى 1.2 مم (18 ga) · وصلة Pittsburgh · TDF أو رول-أون فلانج',
          en: '0.7 mm (24 ga) to 1.2 mm (18 ga) · Pittsburgh seam · TDF or roll-on flange',
        },
        href: '/products/rectangular-duct',
      },
      {
        id: 'spiral',
        glyph: 'spiral',
        name: { ar: 'دكتات دائرية حلزونية', en: 'Spiral round ducts' },
        spec: {
          ar: 'خط Spiro Tubeformer · أطوال 3000 مم · حتى ‎±10 بوصة ماء للمجلفن',
          en: 'Spiro Tubeformer line · 3000 mm standard length · up to ‎±10 in. wg, galvanized',
        },
        href: '/products/spiral-duct',
      },
      {
        id: 'longitudinal',
        glyph: 'longitudinal',
        name: { ar: 'دكتات دائرية طولية', en: 'Longitudinal-seam round ducts' },
        spec: {
          ar: 'وصلة طولية · تثبيت ميكانيكي كل 152 مم · وصلة كريمب بحلقة',
          en: 'Longitudinal seam · mechanical fastening at 152 mm · crimp joint with bead',
        },
        href: '/products/longitudinal-round',
      },
      {
        id: 'black',
        glyph: 'black',
        name: { ar: 'دكتات سوداء ملحومة', en: 'Welded black steel ducts' },
        spec: {
          ar: '14 ga (2.0 مم) لأنظمة الحريق وسحب الدخان · زاوية 50×50×5 مم ملحومة',
          en: '14 ga (2.0 mm) for fire-rated and smoke-extract systems · welded 50×50×5 mm angle',
        },
        href: '/products/black-steel-welded',
      },
      {
        id: 'stainless',
        glyph: 'stainless',
        name: { ar: 'دكتات ستانلس ستيل', en: 'Stainless steel ducts' },
        spec: {
          ar: '304/316L · وصلة طولية أو لحام أرجون · مستطيل ودائري',
          en: '304/316L · longitudinal seam or argon welded · rectangular and round',
        },
        href: '/products/stainless-duct',
      },
    ],
  },
  process: {
    kicker: { ar: 'التصنيع', en: 'Fabrication' },
    title: { ar: 'أربع خطوات، وكل خطوة لها مخرَج موثّق', en: 'Four steps, each with a documented output' },
    sub: {
      ar: 'الخطوط والأجهزة المذكورة هي نفسها المذكورة في ملف الشركة، بدون أرقام طاقة إنتاجية لم تُعلَن.',
      en: 'The lines and machines below are the ones named in the company profile. No capacity figures are claimed because the profile states none.',
    },
    steps: [
      {
        no: '01',
        name: { ar: 'القص', en: 'Cutting' },
        body: {
          ar: 'Coil Line للقطاعات المستطيلة المستقيمة بعرض قياسي 1220 مم، وقص بلازما للوصلات (Fittings).',
          en: 'Coil Line for straight rectangular sections at a 1220 mm standard width, plasma cutting for fittings.',
        },
      },
      {
        no: '02',
        name: { ar: 'التشكيل', en: 'Forming' },
        body: {
          ar: 'ثني آلي وتشكيل على ماكينة Spiro Tubeformer للمواسير الحلزونية الدائرية.',
          en: 'Automated bending, and a Spiro Tubeformer for spiral round duct.',
        },
      },
      {
        no: '03',
        name: { ar: 'اللحام والإحكام', en: 'Welding and sealing' },
        body: {
          ar: 'لحام دقيق لدكتات الصاج الأسود والستانلس، وحشوات معتمدة Superlite GP-150 للأنظمة المقاومة للحريق.',
          en: 'Precision welding for black steel and stainless, with approved Superlite GP-150 gasket for fire-rated systems.',
        },
      },
      {
        no: '04',
        name: { ar: 'التتبّع والتسليم', en: 'Tracking and delivery' },
        body: {
          ar: 'تقطيع وتوسيم الوصلات ببرنامج MEP، شهادات ميل لكل لفّة صاج، وملف Submittal يُعتمد قبل الشحن.',
          en: 'Nesting and tagging in MEP software, mill certificates per coil, and a submittal file approved before shipping.',
        },
      },
    ],
  },
  specs: {
    kicker: { ar: 'المواصفات', en: 'Specifications' },
    title: { ar: 'جدول السماكة يبدأ من أقصى ضلع', en: 'The gauge schedule starts from the longest side' },
    sub: {
      ar: 'مجلفن مستطيل، ضغط متوسط أعلى من 500 Pa، حسب SMACNA — كما في ملف الشركة ص 100.',
      en: 'Galvanized rectangular, medium pressure above 500 Pa, per SMACNA — as printed in the profile, p-100.',
    },
    columns: [
      { ar: 'أقصى ضلع', en: 'Longest side' },
      { ar: 'السماكة', en: 'Gauge' },
      { ar: 'الوصلة الطولية', en: 'Longitudinal seam' },
      { ar: 'الوصلة العرضية', en: 'Transverse joint' },
    ],
    rows: [
      ['حتى 450 مم (18″)', '0.7 مم (24 ga)', 'Pittsburgh', 'TDF / رول-أون'],
      ['451–600 مم (18″–28″)', '0.7 مم (24 ga)', 'Pittsburgh', 'TDF / رول-أون'],
      ['737–1016 مم (29″–40″)', '—', 'Pittsburgh', 'TDF / رول-أون'],
      ['1025–1220 مم (41″–48″)', '—', 'Pittsburgh', 'TDF / رول-أون'],
      ['1225–2030 مم (49″–81″)', '—', 'Pittsburgh', 'TDF / رول-أون'],
      ['أكثر من 2400 مم (81″)', '1.2 مم (18 ga) + تقوية زاوية 40×40×4 مم', 'Pittsburgh', 'TDF / رول-أون'],
    ],
    rowsEn: [
      ['Up to 450 mm (18″)', '0.7 mm (24 ga)', 'Pittsburgh', 'TDF / roll-on'],
      ['451–600 mm (18″–28″)', '0.7 mm (24 ga)', 'Pittsburgh', 'TDF / roll-on'],
      ['737–1016 mm (29″–40″)', '—', 'Pittsburgh', 'TDF / roll-on'],
      ['1025–1220 mm (41″–48″)', '—', 'Pittsburgh', 'TDF / roll-on'],
      ['1225–2030 mm (49″–81″)', '—', 'Pittsburgh', 'TDF / roll-on'],
      ['Over 2400 mm (81″)', '1.2 mm (18 ga) + 40×40×4 mm angle reinforcement', 'Pittsburgh', 'TDF / roll-on'],
    ],
    note: {
      ar: 'الشرطات تعني أن ملف الشركة يذكر الحجم داخل الجدول دون ذكر السماكة صريحًا؛ تُثبَّت من المكتب الفني قبل التنفيذ.',
      en: 'A dash means the profile lists the size inside the schedule without printing the gauge; the technical office fixes it before fabrication.',
    },
    cta: { ar: 'كل جداول المواصفات', en: 'All specification tables' },
  },
  projects: {
    kicker: { ar: 'المشاريع', en: 'Projects' },
    title: { ar: 'أعمال موثّقة بأسماء المقاول والاستشاري', en: 'Work documented with its contractor and consultant' },
    sub: {
      ar: 'ثلاثة من مشاريع القائمة المرجعية في ملف الشركة، بالنطاق المكتوب فيه فقط.',
      en: 'Three entries from the reference list in the profile, with only the scope it states.',
    },
    items: [
      {
        name: { ar: 'المنطقة المركزية للأعمال — CBD', en: 'Central Business District (CBD)' },
        location: { ar: 'العاصمة الإدارية الجديدة', en: 'New Administrative Capital' },
        facts: [
          { k: { ar: 'المقاول', en: 'Contractor' }, v: { ar: 'CSCEC', en: 'CSCEC' } },
          { k: { ar: 'الاستشاري', en: 'Consultant' }, v: { ar: 'دار الهندسة', en: 'Dar Al-Handasa' } },
          { k: { ar: 'النطاق', en: 'Scope' }, v: { ar: 'تهوية وتكييف الأبراج', en: 'Tower ventilation and air conditioning' } },
        ],
      },
      {
        name: { ar: 'محطة الضبعة النووية', en: 'El-Dabaa Nuclear Power Plant' },
        location: { ar: 'الضبعة', en: 'El-Dabaa' },
        facts: [
          { k: { ar: 'المقاول', en: 'Contractor' }, v: { ar: 'حسن علام للإنشاءات', en: 'Hassan Allam Construction' } },
          { k: { ar: 'الاستشاري', en: 'Consultant' }, v: { ar: 'Rusatom', en: 'Rusatom' } },
          { k: { ar: 'النطاق', en: 'Scope' }, v: { ar: 'تهوية وتكييف', en: 'Ventilation and air conditioning' } },
        ],
      },
      {
        name: { ar: 'الخط الثالث لمترو القاهرة', en: 'Greater Cairo Metro Line 3' },
        location: { ar: 'القاهرة', en: 'Cairo' },
        facts: [
          { k: { ar: 'المقاول', en: 'Contractor' }, v: { ar: 'المقاولون العرب', en: 'The Arab Contractors' } },
          { k: { ar: 'الاستشاري', en: 'Consultant' }, v: { ar: 'الهيئة القومية للأنفاق و SYSTRA', en: 'National Authority for Tunnels & SYSTRA' } },
          { k: { ar: 'النطاق', en: 'Scope' }, v: { ar: 'غير مذكور في الملف', en: 'Not stated in the profile' } },
        ],
      },
    ],
    cta: { ar: 'قائمة المشاريع الكاملة', en: 'Full project list' },
  },
  proof: {
    kicker: { ar: 'الاعتمادات', en: 'Approvals' },
    title: { ar: 'أوراق يمكن للاستشاري أن يقرأها', en: 'Documents a consultant can actually read' },
    sub: {
      ar: 'لا شهادات ISO خاصة بإيرونيكس؛ العلامات التي تظهر في الملف على شهادات مورّد الصاج. هذه هي أوراق الاعتماد الحقيقية.',
      en: 'There is no ISO certificate issued to AIRONIX; the ISO marks in the profile belong to the steel supplier. These are the real approval documents.',
    },
    items: [
      {
        label: { ar: 'قائمة موردين معتمدة', en: 'Approved vendor list' },
        value: { ar: 'EHAF للاستشارات الهندسية', en: 'EHAF Consulting Engineers' },
        ref: {
          ar: 'القسم 23 — بند Metal Duct — مورد Aironix — يوليو 2022 — مراجعة C0',
          en: 'Division 23 — Metal Duct — manufacturer Aironix — July 2022 — Rev. C0',
        },
      },
      {
        label: { ar: 'خطاب اعتماد', en: 'Approval letter' },
        value: { ar: 'ACE للاستشارات الهندسية (مهندس)', en: 'ACE Consulting Engineers (Mohandes)' },
        ref: {
          ar: '15 سبتمبر 2022 — دكتات مجلفنة وسوداء، دامبرز، وصلات مرنة، مخرجـات هواء',
          en: '15 September 2022 — GI and black steel ducts, dampers, flexible connectors, air outlets',
        },
      },
      {
        label: { ar: 'تقرير اختبار', en: 'Test report' },
        value: { ar: 'SGS — GZIN1911059431PS', en: 'SGS — GZIN1911059431PS' },
        ref: { ar: 'UL 94 — تصنيف V-0 لقماش الوصلة المرنة', en: 'UL 94 — classification V-0, flexible connector fabric' },
      },
      {
        label: { ar: 'اختبارات حريق', en: 'Fire testing' },
        value: { ar: 'جامعة القاهرة — DRTPC', en: 'Cairo University — DRTPC' },
        ref: { ar: 'BS 476 جزء 4 وجزء 24 — ISO 5658-2:2006', en: 'BS 476 part 4 and part 24 — ISO 5658-2:2006' },
      },
      {
        label: { ar: 'اختبار دامبرز', en: 'Damper testing' },
        value: { ar: 'AMCA 500-D-2012', en: 'AMCA 500-D-2012' },
        ref: {
          ar: 'تسريب Class II — سرعة 3000 fpm — ضغط تشغيل 6″ wg',
          en: 'Leakage Class II — 3000 fpm — 6″ wg operating pressure',
        },
      },
    ],
  },
  logos: {
    title: { ar: 'من مشاريع القائمة المرجعية', en: 'From the reference project list' },
    items: [
      { src: '/photos/clients/01-nta.webp', alt: { ar: 'الأكاديمية الوطنية للتدريب', en: 'National Training Academy' } },
      { src: '/photos/clients/02-aca.webp', alt: { ar: 'هيئة الرقابة الإدارية', en: 'Administrative Control Authority' } },
      { src: '/photos/clients/03-aibank.webp', alt: { ar: 'بنك الاستثمار العربي', en: 'Arab Investment Bank' } },
      { src: '/photos/clients/04-hdb.webp', alt: { ar: 'بنك التعمير والإسكان', en: 'Housing & Development Bank' } },
      { src: '/photos/clients/05-mivida.webp', alt: { ar: 'ميفيدا', en: 'MIVIDA' } },
      { src: '/photos/clients/08-zed.webp', alt: { ar: 'أبراج زيد', en: 'ZED Towers' } },
    ],
  },
  quote: {
    kicker: { ar: 'عرض سعر', en: 'Request a quote' },
    title: { ar: 'ابعت المقاسات، وخد عرض على واتساب', en: 'Send the sizes, get the price on WhatsApp' },
    sub: {
      ar: 'اكتب نوع الدكت والمقاسات والسماكة المطلوبة، وهيتبعت على واتساب المصنع مباشرة.',
      en: 'Write the duct type, sizes and required gauge; it goes straight to the factory WhatsApp.',
    },
    fields: {
      name: { ar: 'الاسم', en: 'Name' },
      company: { ar: 'الشركة / المشروع', en: 'Company / project' },
      phone: { ar: 'الموبايل', en: 'Phone' },
      note: { ar: 'نوع الدكت والمقاسات', en: 'Duct type and sizes' },
    },
    submit: { ar: 'إرسال على واتساب', en: 'Send on WhatsApp' },
    mailAlt: { ar: 'أو ابعت على الإيميل', en: 'Or send an email' },
    thanks: { ar: 'واتساب اتفتح في تاب جديد.', en: 'WhatsApp opened in a new tab.' },
  },
};

export const PRODUCT = {
  breadcrumb: { ar: 'الرئيسية / المنتجات / مستطيلة مجلفنة', en: 'Home / Products / Galvanized rectangular' },
  kicker: { ar: 'دكتات مستطيلة', en: 'Rectangular ducts' },
  title: { ar: 'دكتات هواء مستطيلة مجلفنة', en: 'Galvanized rectangular ductwork' },
  intro: {
    ar: 'تُصنَّع من صاج مجلفن على خط Coil Line بعرض قياسي 1220 مم، بوصلة طولية Pittsburgh ووصلات عرضية TDF أو رول-أون، وتُصنَّف ضغط منخفض (حتى 500 Pa) أو ضغط متوسط (أعلى من 500 Pa) حسب SMACNA.',
    en: 'Fabricated from galvanized coil on the Coil Line at a 1220 mm standard width, with a Pittsburgh longitudinal seam and TDF or roll-on transverse joints, classified low pressure (up to 500 Pa) or medium pressure (above 500 Pa) per SMACNA.',
  },
  facts: [
    { k: { ar: 'الشكل', en: 'Shape' }, v: { ar: 'مستطيل، بمقاسات وسماكات حسب الطلب', en: 'Rectangular, custom sizes and thicknesses' } },
    { k: { ar: 'الخامة', en: 'Material' }, v: { ar: 'صاج مجلفن ASTM A653 — تغطية Z275/Z350 أو G90/G115', en: 'Galvanized steel to ASTM A653 — Z275 / Z350 or G90 / G115 coating' } },
    { k: { ar: 'السماكة', en: 'Gauge' }, v: { ar: '0.7 مم (24 ga) حتى 1.2 مم (18 ga)', en: '0.7 mm (24 ga) to 1.2 mm (18 ga)' } },
    { k: { ar: 'الوصلة الطولية', en: 'Longitudinal seam' }, v: { ar: 'Pittsburgh', en: 'Pittsburgh' } },
    { k: { ar: 'الوصلة العرضية', en: 'Transverse joint' }, v: { ar: 'TDF أو رول-أون فلانج', en: 'TDF or roll-on flange' } },
    { k: { ar: 'المواصفة', en: 'Standard' }, v: { ar: 'SMACNA — جدول الضغط المنخفض والمتوسط', en: 'SMACNA — low and medium pressure schedules' } },
  ],
  sections: [
    {
      id: 'schedule',
      title: { ar: 'جدول السماكات — ضغط متوسط أعلى من 500 Pa', en: 'Gauge schedule — medium pressure, above 500 Pa' },
      body: {
        ar: 'حسب SMACNA كما في ملف الشركة ص 100. الأحجام الكبيرة تحتاج تقوية زاوية 40×40×4 مم.',
        en: 'Per SMACNA as printed in the profile, p-100. Large sizes need 40×40×4 mm angle reinforcement.',
      },
      kind: 'table',
    },
    {
      id: 'low',
      title: { ar: 'ضغط منخفض — حتى 500 Pa', en: 'Low pressure — up to 500 Pa' },
      body: {
        ar: 'ملف الشركة ص 102: عرض لفّة 1250 مم، سماكة 0.7 مم، وصلة عرضية T-25 a/b بارتفاع فلانج 36 مم، وطول نهائي 1150 مم، بتقوية خرزات.',
        en: 'Profile p-102: 1250 mm coil width, 0.7 mm gauge, T-25 a/b transverse joint with a 36 mm flange height, 1150 mm finished length, bead reinforcement.',
      },
      kind: 'list',
      items: [
        ['عرض اللفة', '1250 مم'],
        ['السماكة', '0.7 مم'],
        ['الوصلة العرضية', 'T-25 a/b'],
        ['ارتفاع الفلانج', '36 مم'],
        ['الطول النهائي', '1150 مم'],
        ['التقوية', 'خرزات (Beads)'],
      ],
      itemsEn: [
        ['Coil width', '1250 mm'],
        ['Gauge', '0.7 mm'],
        ['Transverse joint', 'T-25 a/b'],
        ['Flange height', '36 mm'],
        ['Finished length', '1150 mm'],
        ['Reinforcement', 'Beads'],
      ],
    },
    {
      id: 'fire',
      title: { ar: 'أسود ملحوم — أنظمة الحريق وسحب الدخان', en: 'Welded black steel — fire and smoke extract' },
      body: {
        ar: 'ملف الشركة ص 120: سماكة 14 ga (2.0 مم) لكل الأحجام، زاوية 50×50×5 مم ملحومة، مسامير 8 مم، حشوة Superlite GP-150، وعرض صاج 1250 مم.',
        en: 'Profile p-120: 14 ga (2.0 mm) for all sizes, welded 50×50×5 mm angle, 8 mm bolts, Superlite GP-150 gasket, 1250 mm sheet width.',
      },
      kind: 'list',
      items: [
        ['السماكة', '14 ga (2.0 مم) لكل الأحجام'],
        ['التقوية', 'زاوية 50×50×5 مم ملحومة'],
        ['المسامير', '8 مم'],
        ['الحشوة الحرارية', 'Superlite GP-150'],
        ['عرض الصاج', '1250 مم'],
      ],
      itemsEn: [
        ['Gauge', '14 ga (2.0 mm), all sizes'],
        ['Reinforcement', 'Welded 50×50×5 mm angle'],
        ['Bolts', '8 mm'],
        ['Thermal gasket', 'Superlite GP-150'],
        ['Sheet width', '1250 mm'],
      ],
    },
    {
      id: 'kitchen',
      title: { ar: 'أسود ملحوم — مطابخ وتهوية الشفط', en: 'Welded black steel — kitchen ventilation' },
      body: {
        ar: 'ملف الشركة ص 166: من لفائف صاج مدرفل على البارد، بسماكة لا تقل عن 16 ga، ومطابق لـ NFPA 96.',
        en: 'Profile p-166: from cold-rolled coil, minimum 16 gauge, compliant with NFPA 96.',
      },
      kind: 'list',
      items: [
        ['الحد الأدنى للسماكة', '16 ga'],
        ['المواصفة', 'NFPA 96'],
      ],
      itemsEn: [
        ['Minimum gauge', '16 ga'],
        ['Standard', 'NFPA 96'],
      ],
    },
    {
      id: 'used',
      title: { ar: 'الاستخدام', en: 'Where it is used' },
      body: {
        ar: 'تغذية ورجوع الهواء في المباني الإدارية والفندقية والمستشفيات والمصانع، وسحب الدخان بالصاج الأسود الملحوم، وتهوية المطابخ بالأسود الملحوم 16 ga.',
        en: 'Supply and return air in office, hotel, hospital and industrial buildings; smoke extract in welded black steel; kitchen extract in 16 ga welded black steel.',
      },
      kind: 'text',
    },
    {
      id: 'qa',
      title: { ar: 'التصنيع والفحص', en: 'Fabrication and quality control' },
      body: {
        ar: 'قص على Coil Line، قص بلازما للوصلات، ثني آلي، لحام دقيق. التقطيع والتوسيم ببرنامج MEP، ومع كل توريدة شهادات ميل للصاج ورسومات تصنيع وملف اعتماد قبل الشحن.',
        en: 'Coil Line cutting, plasma cutting for fittings, automated bending, precision welding. Nesting and tagging in MEP software; every delivery carries mill certificates, fabrication drawings and an approved submittal file before shipping.',
      },
      kind: 'text',
    },
  ],
  rfq: { ar: 'اطلب عرض لهذا النوع', en: 'Request a quote for this type' },
  back: { ar: 'كل المنتجات', en: 'All products' },
};

export const SPECS = {
  kicker: { ar: 'المواصفات', en: 'Specifications' },
  title: { ar: 'جداول المواصفات الفنية', en: 'Technical specification tables' },
  intro: {
    ar: 'كل جدول هنا منقول من ملف الشركة مع رقم الصفحة. ما لم يُذكر في الملف لا يظهر هنا.',
    en: 'Every table here is taken from the company profile with its page number. Anything the profile does not state does not appear.',
  },
  blocks: [
    {
      id: 'rectangular-gi',
      title: { ar: 'مجلفن مستطيل — ضغط متوسط أعلى من 500 Pa', en: 'Galvanized rectangular — medium pressure above 500 Pa' },
      source: { ar: 'ملف الشركة ص 100', en: 'Profile p-100' },
      kind: 'table',
      columns: [
        { ar: 'أقصى ضلع', en: 'Longest side' },
        { ar: 'السماكة', en: 'Gauge' },
        { ar: 'الوصلة الطولية', en: 'Longitudinal seam' },
        { ar: 'الوصلة العرضية', en: 'Transverse joint' },
      ],
      rows: HOME.specs.rows,
      rowsEn: HOME.specs.rowsEn,
      note: HOME.specs.note,
    },
    {
      id: 'rectangular-low',
      title: { ar: 'مجلفن مستطيل — ضغط منخفض حتى 500 Pa', en: 'Galvanized rectangular — low pressure up to 500 Pa' },
      source: { ar: 'ملف الشركة ص 102', en: 'Profile p-102' },
      kind: 'list',
      items: [
        ['عرض اللفة', '1250 مم'],
        ['السماكة', '0.7 مم'],
        ['الوصلة العرضية', 'T-25 a/b'],
        ['ارتفاع الفلانج', '36 مم'],
        ['الطول النهائي', '1150 مم'],
        ['التقوية', 'خرزات'],
      ],
      itemsEn: [
        ['Coil width', '1250 mm'],
        ['Gauge', '0.7 mm'],
        ['Transverse joint', 'T-25 a/b'],
        ['Flange height', '36 mm'],
        ['Finished length', '1150 mm'],
        ['Reinforcement', 'Beads'],
      ],
    },
    {
      id: 'round',
      title: { ar: 'دكتات دائرية — طولية وحلزونية', en: 'Round ducts — longitudinal and spiral' },
      source: { ar: 'ملف الشركة ص 115 و154', en: 'Profile p-115 and p-154' },
      kind: 'list',
      items: [
        ['الوصلة الطولية', 'تراكب وتثبيت ميكانيكي كل 152 مم كحد أقصى'],
        ['الوصلة', 'كريمب بحلقة، تراكب 25 مم'],
        ['الوصلات (Fittings)', 'حسب SMACNA الطبعة الثانية 1995 — ص 3.4 و3.8'],
        ['المواسير الحلزونية', 'حسب SMACNA الطبعة الثالثة 2005 — ص 3.50'],
        ['الطول القياسي', '3000 مم، وأطوال حسب الطلب'],
        ['الضغط', '‎±10 بوصة ماء مجلفن · ‎±10 بوصة ماء ستانلس 304/316 · ‎±2 بوصة ماء ألومنيوم'],
      ],
      itemsEn: [
        ['Longitudinal seam', 'Lap and mechanical fastening at 152 mm max interval'],
        ['Joint', 'Crimp joint with bead, 25 mm overlap'],
        ['Fittings', 'Per SMACNA 2nd edition 1995 — pp. 3.4 / 3.8'],
        ['Spiral tube', 'Per SMACNA 3rd edition 2005 — p. 3.50'],
        ['Standard length', '3000 mm, custom lengths available'],
        ['Pressure', '‎±10 in. wg galvanized · ‎±10 in. wg stainless 304/316 · ‎±2 in. wg aluminum'],
      ],
    },
    {
      id: 'black-steel',
      title: { ar: 'أسود ملحوم — حريق وسحب دخان', en: 'Welded black steel — fire and smoke extract' },
      source: { ar: 'ملف الشركة ص 120', en: 'Profile p-120' },
      kind: 'list',
      items: [
        ['السماكة', '14 ga (2.0 مم) لكل الأحجام'],
        ['التقوية', 'زاوية 50×50×5 مم ملحومة'],
        ['المسامير', '8 مم'],
        ['الحشوة الحرارية', 'Superlite GP-150'],
        ['عرض الصاج', '1250 مم'],
      ],
      itemsEn: [
        ['Gauge', '14 ga (2.0 mm), all sizes'],
        ['Reinforcement', 'Welded 50×50×5 mm angle'],
        ['Bolts', '8 mm'],
        ['Thermal gasket', 'Superlite GP-150'],
        ['Sheet width', '1250 mm'],
      ],
    },
    {
      id: 'welded',
      title: { ar: 'أسود ملحوم — مطابخ', en: 'Welded black steel — kitchens' },
      source: { ar: 'ملف الشركة ص 166', en: 'Profile p-166' },
      kind: 'list',
      items: [
        ['الخامة', 'لفائف صاج مدرفل على البارد'],
        ['الحد الأدنى للسماكة', '16 ga'],
        ['المواصفة', 'NFPA 96'],
      ],
      itemsEn: [
        ['Material', 'Cold-rolled steel coil'],
        ['Minimum gauge', '16 ga'],
        ['Standard', 'NFPA 96'],
      ],
    },
    {
      id: 'vcd',
      title: { ar: 'دامبرز التحكم في الحجم — VCD1 إلى VCD5', en: 'Volume control dampers — VCD1 to VCD5' },
      source: { ar: 'ملف الشركة ص 182–195', en: 'Profile pp. 182–195' },
      kind: 'list',
      items: [
        ['النماذج', 'VCD1 أحادي الجدار GI/SS · VCD2 مزدوج AL · VCD3 مزدوج AL ثقيل · VCD4 دائري GI · VCD5 دائري مزدوج GI'],
        ['ضغط التشغيل الأقصى', '6 بوصة ماء (1500 Pa)'],
        ['التسريب', 'Class II حسب AMCA 500-D-12'],
        ['السرعة', '3000 fpm (15 م/ث)'],
        ['أقصى هبوط ضغط عند الغلق', '2000 Pa'],
        ['المحرك', 'Belimo on/off 24V AC أو 230V AC، واختياري Spring return'],
        ['المواد', 'GI حسب ASTM A653 (Z275/Z350) · ألومنيوم AA1100/AA3003 · ستانلس 304/316L'],
        ['المقاسات الكبيرة', 'أكبر من 1200×1000 مم تحتاج Mullion وسطي، وأكبر من 800 مم تحتاج تقوية ريش'],
      ],
      itemsEn: [
        ['Models', 'VCD1 single skin GI/SS · VCD2 double skin AL · VCD3 heavy duty double skin AL · VCD4 round GI · VCD5 round double skin GI'],
        ['Max operating pressure', '6 in. wg (1500 Pa)'],
        ['Leakage', 'Class II per AMCA 500-D-12'],
        ['Velocity', '3000 fpm (15 m/s)'],
        ['Max pressure drop when closed', '2000 Pa'],
        ['Actuator', 'Belimo on/off 24V AC or 230V AC, optional spring return'],
        ['Materials', 'GI to ASTM A653 (Z275/Z350) · aluminum AA1100/AA3003 · stainless 304/316L'],
        ['Large sizes', 'Over 1200×1000 mm needs a centre mullion; over 800 mm needs blade stiffeners'],
      ],
    },
    {
      id: 'flexible',
      title: { ar: 'وصلة مرنة — Flexible duct connector', en: 'Flexible duct connector' },
      source: { ar: 'ملف الشركة ص 175–180', en: 'Profile pp. 175–180' },
      kind: 'list',
      items: [
        ['الصاج', '0.4 مم (28 ga)'],
        ['طول اللفة', '25 م (82 قدم)'],
        ['عروض القماش', '60/70/75/100/150 مم، وغيرها حسب الطلب'],
        ['المواصفة', 'NFPA 90A و NFPA 90B'],
        ['مدى الحرارة', '−30 إلى 180°C · −40 إلى 300°C · حتى 500°C لمدة ساعتين حسب النوع'],
        ['الوزن', '490/520/650 وحتى 1100 جم/م²'],
        ['التركيب', 'TDF/TDC أو Slip-on flange أو Roll-on flange من الجانبين'],
      ],
      itemsEn: [
        ['Steel', '0.4 mm (28 ga)'],
        ['Roll length', '25 m (82 ft)'],
        ['Fabric widths', '60/70/75/100/150 mm, others on request'],
        ['Standard', 'NFPA 90A and NFPA 90B'],
        ['Temperature', '−30 to 180°C · −40 to 300°C · up to 500°C for 2 hours, by grade'],
        ['Weight', '490/520/650 and up to 1100 g/m²'],
        ['Installation', 'TDF/TDC, slip-on flange or roll-on flange from both sides'],
      ],
    },
  ],
  standards: {
    title: { ar: 'المواصفات المذكورة في ملف الشركة', en: 'Standards named in the company profile' },
    list: [
      'SMACNA — 2nd edition 1995 / 3rd edition 2005',
      'ASHRAE',
      'NFPA 96 · NFPA 90A · NFPA 90B',
      'AMCA 500-D-2012',
      'ASTM A653 · ASTM A1000 · ASTM A924',
      'BS EN 10142:1991 · EN 10143',
      'UL 94 · UL 33',
      'BS 476 part 4 · BS 476 part 24',
      'ISO 5658-2:2006 · ISO 6383-1:2015 · ISO 527-2:2012 · ISO 527-3:2018',
    ],
  },
  request: { ar: 'اطلب ملف الاعتماد للمشروع', en: 'Request the submittal pack' },
};

export const FOOTER = {
  cols: {
    products: { ar: 'المنتجات', en: 'Products' },
    company: { ar: 'الشركة', en: 'Company' },
    contact: { ar: 'التواصل', en: 'Contact' },
  },
  companyLinks: [
    { href: '/process', label: { ar: 'التصنيع والجودة', en: 'Fabrication and quality' } },
    { href: '/projects', label: { ar: 'المشاريع', en: 'Projects' } },
    { href: '/approvals', label: { ar: 'الاعتمادات', en: 'Approvals' } },
    { href: '/technical-office', label: { ar: 'المكتب الفني', en: 'Technical office' } },
    { href: '/about', label: { ar: 'الشركة', en: 'Company' } },
    { href: '/contact', label: { ar: 'التواصل', en: 'Contact' } },
  ],
  rights: {
    ar: 'إيرونيكس لتكنولوجيا الهواء — القاهرة الجديدة، مصر',
    en: 'AIRONIX for Air Technology — New Cairo, Egypt',
  },
};
