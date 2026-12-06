/** Every row below is transcribed from the company profile (pp. 8-13 and pp. 20-57). Nothing is added. */
export type Bi = { ar: string; en: string };
export type Project = {
  n: number;
  name: Bi;
  contractors: string[];
  consultants: string[];
  place?: Bi;
  scope?: Bi;
  page: string;
};

const P = (n: number, ar: string, en: string, contractors: string[], consultants: string[], place?: [string, string], scope?: [string, string]): Project => ({
  n, name: { ar, en }, contractors, consultants, page: n <= 8 ? 'p-008 – p-009' : n <= 16 ? 'p-010 – p-011' : n <= 24 ? 'p-011 – p-012' : 'p-012 – p-013',
  place: place ? { ar: place[0], en: place[1] } : undefined,
  scope: scope ? { ar: scope[0], en: scope[1] } : undefined,
});

export const PROJECTS: Project[] = [
  P(1, 'مباني الوزارات (9 وزارات)', 'Ministries Buildings (9 ministries)', [], [], ['العاصمة الإدارية الجديدة', 'New Administrative Capital']),
  P(2, 'الأكاديمية الوطنية للتدريب (NTA)', 'National Training Academy (NTA)', ['Arab Organization for Industrialization'], ['SUBBOUR'], ['مدينة زايد', 'Zayed City']),
  P(3, 'هيئة الرقابة الإدارية', 'Administrative Control Authority', ['Concord for Engineering and Contracting'], ['ECG'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital']),
  P(4, 'البنك العربي للاستثمار', 'Arab Investment Bank', ['El Soadaa Group'], ['EHAF'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital']),
  P(5, 'بنك التعمير والإسكان', 'Housing & Development Bank', ['ORASCOM'], ['ORASCOM'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital']),
  P(6, 'ميفيدا', 'MIVIDA', ['ASGC'], ['RMC'], ['القاهرة الجديدة', 'New Cairo']),
  P(7, 'مستشفى القادة / مستشفى ضباط الأركان', 'Leaders Hospital (El Kada) / Staff Officer Hospital', ['Mira Teck (MEP contractor)'], ['Allied Consultants Ltd']),
  P(8, 'السوق السعودي / فندق الماسة', 'SAUDI MARKET / Almassa Hotel', [], ['KAM Consultant Engineer'], ['العلمين الجديدة', 'New Alameen']),
  P(9, 'تجديد المعهد القومي للأورام', 'Renewal of the National Cancer Institute', ['EMCO (MEP contractor)'], ['Cairo University'], ['كورنيش النيل، القاهرة', 'Kornish Al Nile, Cairo'], ['تجديد وتطوير', 'Renewal and development']),
  P(10, 'مدينة مصر للألعاب الأولمبية: الصالات الرياضية', 'Egypt City for the Olympic Games: Sports Halls', ['RME (Rowad Modern Engineering)', 'GAMA', 'ORASCOM'], ['SUBBOUR', 'MECG']),
  P(11, 'مدينتي: منطقة الحرف ومنطقة الإدارة B10', 'Madinaty: Crafts Zone & B10 Administration Zone', ['Alex Construction'], ['HANDASSA & Space'], ['مدينتي', 'Madinaty']),
  P(12, 'مجمع السويس الطبي: مبنى العيادات والمستشفى', 'Suez Medical Complex: Clinics and Hospital Building', ['Al-Marasem International'], ['ECG'], ['السويس', 'Suez']),
  P(13, 'سنترال بارك: كل المباني الإدارية', 'Central Park: all administration buildings', ['Al-Marasem International'], ['Dar Al-Handasa'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital']),
  P(14, 'أبراج زد (ZED Towers)', 'ZED Towers', ['Rowad RME', 'Redcon', 'ORASCOM'], ['ECG'], ['الشيخ زايد', 'El-Sheikh Zayed'], ['تهوية الأبراج', 'Towers ventilation']),
  P(15, 'أبراج العلمين الجديدة', 'New Alamein Towers', ['SIAC'], ['ECG'], ['العلمين الجديدة', 'New Alamein'], ['تهوية وتكييف الأبراج', 'Towers ventilation and conditioning']),
  P(16, 'R5', 'R5', ['ASGC', 'Al-Marasem', 'ORASCOM'], ['ECG'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital'], ['تهوية المباني', 'Buildings ventilation']),
  P(17, 'الحي المالي والتجاري CBD', 'CBD (Central Business District)', ['CSCEC'], ['Dar Al-Handasa'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital'], ['تهوية وتكييف الأبراج', 'Towers ventilation and conditioning']),
  P(18, 'القطار الكهربائي الخفيف LRT العاشر من رمضان: المحطات', 'LRT 10th of Ramadan Railway: Stations', ['CREC & AVIC JV'], ['Khatib & Alami'], ['العاشر من رمضان / العاصمة الجديدة', '10th of Ramadan / New Capital'], ['تهوية وتكييف المحطات', 'Stations ventilation and conditioning']),
  P(19, 'محطة بشتيل للسكة الحديد', 'Bashteel Railway Station', ['Hassan Allam'], ['Diaa Consulting'], ['بشتيل، القاهرة', 'Bashteel, Cairo'], ['تهوية وتكييف', 'Ventilation and conditioning']),
  P(20, 'محطة الضبعة النووية', 'El-Dabaa Nuclear Power Plant', ['Hassan Allam'], ['Rusatom'], ['الضبعة', 'El-Dabaa'], ['تهوية وتكييف', 'Ventilation and conditioning']),
  P(21, 'أبراج داون تاون العلمين', 'Alamein Down Town Towers', ['CSCEC'], ['Dar Al-Handasa'], ['العلمين الجديدة', 'New Alamein']),
  P(22, 'المدينة الثقافية', 'Cultural City', ['Orascom'], ['ECG']),
  P(23, 'الحي اللاتيني', 'Latin District', ['Gama', 'Red Sea', 'Redcon'], ['ECG'], ['العلمين الجديدة', 'New Alamein City']),
  P(24, 'مترو القاهرة الكبرى الخط الثالث', 'Greater Cairo Metro Line 3', ['Arab Contractors'], ['National Authority for Tunnels', 'Systra'], ['القاهرة', 'Cairo']),
  P(25, 'مترو القاهرة الكبرى الخط الثالث (الحزمة الثانية)', 'Greater Cairo Metro Line 3 (second package)', ['Colas Rail'], ['National Authority for Tunnels', 'Systra'], ['القاهرة', 'Cairo']),
  P(26, 'الجامعة المصرية اليابانية للعلوم والتكنولوجيا (E-JUST)', 'Egypt Japanese University of Science & Technology (E-JUST)', ['SIAC', 'Dar Al Alamia', 'Al-Shorouk Construction'], ['ECG']),
  P(27, 'فندق مانجروف', 'Mangrove Hotel', ['Solera'], ['Shaker']),
  P(28, 'جامعة بدية', 'Badya University', ['Emco Tech'], ['Julius Berger']),
  P(29, 'الإسكان الاستثماري', 'Investment Housing', ['El Salem for Contracting'], ['Armed Forces Engineering Authority']),
  P(30, 'الأكاديميات العسكرية', 'Military Academies', ['SIAC', 'Arab Contractors', 'ICS', 'TCC El-Mohamadya'], ['Dar Al-Handasa'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital']),
  P(31, 'مدينة المعرفة', 'Knowledge City', ['Red Sea', 'ICS', 'El Soadaa Group', 'Archirodon Construction'], ['ECG'], ['العاصمة الجديدة', 'New Capital']),
  P(32, 'السوق التجاري والحضاري بالمنهل، شرق مدينة نصر', 'Al-Manhal commercial & cultural market, east Nasr City', [], ['Integrated Designs Group (مجموعة التصميمات المتكاملة)'], ['شرق مدينة نصر، القاهرة', 'East Nasr City, Cairo']),
];

/** Projects evidenced by submittal / approval documents (profile pp. 20-57). Only these carry dates. */
export type Documented = { name: Bi; contractor?: string; consultant?: string; doc: Bi; date?: string; page: string };
export const DOCUMENTED: Documented[] = [
  { name: { ar: 'محطة ضغط دهشور، الوحدتان 5 و6 (مشروع تأهيل مجمع الكوكر)', en: 'Dahshour Compression Station, Units 5 & 6 (Coker Complex Rehabilitation)' }, contractor: 'The Egyptian Co. for Coaling Projects', consultant: 'ENPPI', doc: { ar: 'طلب قبول مورّد/مقاول باطن: Aironix كمصنّع لدكتات الصاج. مقبول', en: 'Supplier/sub-contractor request: Aironix as duct sheet-metal manufacturer. Accepted' }, date: '2023-03-20 / 2023-09-03', page: 'p-020' },
  { name: { ar: 'PUKKA (مشروع 1195)', en: 'PUKKA (Project 1195)' }, consultant: 'EHAF Consulting Engineers', doc: { ar: 'اعتماد خامات دكتات الصاج. معتمد مع ملاحظات', en: 'Duct metal submittal. Approved as noted' }, date: '2023-10-18', page: 'p-023' },
  { name: { ar: 'مصنع غزل المحلة (MHL-208)', en: 'Mehalla Spinning Factory (MHL-208)' }, contractor: 'Gama', doc: { ar: 'اعتماد خامات', en: 'Material submittal' }, page: 'p-022, p-048' },
  { name: { ar: 'إيبيكو 3: مصنع المستحضرات البيولوجية (مشروع 1250)', en: 'EIPICO 3: Biologicals and Biosimilars Manufacturing Facility (Project 1250)' }, contractor: 'ROWAD Modern Engineering', consultant: 'EHAF Consultant Engineering', doc: { ar: 'اعتماد تصنيع دكتات صاج مجلفنة وسوداء', en: 'Galvanized and black steel duct fabrication submittal' }, page: 'p-032, p-033' },
  { name: { ar: 'ريفر جرين، العاصمة الجديدة (مشروع 1259)', en: 'RIVER GREEN, New Capital (Project 1259, Main Package)' }, contractor: 'Egypt Building for Construction', consultant: 'EHAF Consulting Engineers', doc: { ar: 'اعتماد دكتات الصاج وملحقاتها', en: 'Metal duct and accessories submittal' }, page: 'p-037' },
  { name: { ar: 'مشروع قطار العاشر من رمضان (عقد 76/M)', en: '10th of Ramadan Railway Project (Contract 76/M)' }, consultant: 'Khatib & Alami Egypt', doc: { ar: 'اعتماد دكتات التكييف HVAC-600-0003 و HVAC-600-0012', en: 'Duct for HVAC system approvals HVAC-600-0003 and HVAC-600-0012' }, date: '2021-10', page: 'p-038, p-040, p-041' },
  { name: { ar: 'مترو القاهرة الخط الثالث، المرحلة 3', en: 'Cairo Metro Line 3, Phase 3' }, doc: { ar: 'ورقة مراجعة المستشار', en: 'Consultant document review sheet' }, page: 'p-042' },
  { name: { ar: 'الحي المالي والتجاري بالعاصمة الإدارية (E18066-0200S)', en: 'Central Business District, New Administrative Capital (E18066-0200S)' }, doc: { ar: 'ورقة مراجعة اعتماد (بجداول SMACNA)', en: 'Submittal review sheet (references SMACNA tables)' }, date: '2022-06-07', page: 'p-043' },
  { name: { ar: 'القرية الرياضية بالعاصمة الجديدة', en: 'New Capital Sportive Village' }, contractor: 'Orascom Construction Egypt', consultant: 'Sabbour Consulting', doc: { ar: 'نموذج اعتماد خامات ISC-OC-MS-ME-0000139', en: 'Material submittal ISC-OC-MS-ME-0000139 Rev.01' }, page: 'p-056' },
  { name: { ar: 'بيراميد هيلز (المرحلة 1)', en: 'Pyramid Hills (Phase 1)' }, contractor: 'Pinnacle Construction Projects', consultant: 'KAFRAWY Consulting Engineering Group', doc: { ar: 'اعتماد خامات', en: 'Material submittal' }, date: '2021-08-11', page: 'p-055' },
  { name: { ar: 'District 5 السكني', en: 'District 5 Residential' }, doc: { ar: 'اعتماد: مخارج هواء، دامبرز، دكتات', en: 'Submittal: air outlets, dampers, duct work' }, page: 'p-025' },
  { name: { ar: 'مشروع داون تاون إكستنشن', en: 'Downtown Extension Project' }, doc: { ar: 'أوراق اعتماد', en: 'Submittal sheets' }, page: 'p-024, p-027, p-047' },
  { name: { ar: 'شركة مودرن جاس', en: 'Modern Gas Company' }, doc: { ar: 'غلاف اعتماد GCLIHCG-SUB-HV-0002', en: 'Submittal cover GCLIHCG-SUB-HV-0002 Rev.01' }, date: '2024-02-21', page: 'p-034' },
  { name: { ar: 'مصنع EPIC', en: '"EPIC Factory"' }, doc: { ar: 'اعتماد خامات', en: 'Material submittal' }, page: 'p-033' },
];
