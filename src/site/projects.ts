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
  n, name: { ar, en }, contractors, consultants, page: String(n <= 4 ? 8 : n <= 10 ? 9 : n <= 16 ? 10 : n <= 21 ? 11 : n <= 27 ? 12 : 13),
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
  P(8, 'السوق السعودي / فندق الماسة', 'SAUDI MARKET / Almassa Hotel', ['Al Fath (MEP contractor)'], ['KAM Consultant Engineer'], ['العلمين الجديدة', 'New Alameen']),
  P(9, 'تجديد المعهد القومي للأورام', 'Renewal of the National Cancer Institute', ['EMCO (MEP contractor)'], ['Cairo University'], ['كورنيش النيل، القاهرة', 'Kornish Al Nile, Cairo'], ['تجديد وتطوير', 'Renewal and development']),
  P(10, 'مدينة مصر للألعاب الأولمبية: الصالات الرياضية', 'Egypt City for the Olympic Games: Sports Halls', ['RME (Rowad Modern Engineering)', 'GAMA', 'ORASCOM'], ['SUBBOUR', 'MECG']),
  P(11, 'مدينتي: منطقة الحرف ومنطقة الإدارة B10', 'Madinaty: Crafts Zone & B10 Administration Zone', ['Alex Construction'], ['Dar Al-Handasah', 'Space'], ['مدينتي', 'Madinaty']),
  P(12, 'مجمع السويس الطبي: مبنى العيادات والمستشفى', 'Suez Medical Complex: Clinics and Hospital Building', ['Al-Marasem International'], ['ECG'], ['السويس', 'Suez']),
  P(13, 'سنترال بارك: كل المباني الإدارية', 'Central Park: all administration buildings', ['Al-Marasem International'], ['Dar Al-Handasa'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital']),
  P(14, 'أبراج زد (ZED Towers)', 'ZED Towers', ['Rowad RME', 'Redcon', 'ORASCOM'], ['ECG'], ['الشيخ زايد', 'El-Sheikh Zayed'], ['تهوية الأبراج', 'Towers ventilation']),
  P(15, 'أبراج العلمين الجديدة', 'New Alamein Towers', ['SIAC'], ['ECG'], ['العلمين الجديدة', 'New Alamein'], ['تهوية وتكييف الأبراج', 'Towers ventilation and conditioning']),
  P(16, 'R5', 'R5', ['ASGC', 'RME', 'Al-Marasem', 'ORASCOM'], ['ECG'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital'], ['تهوية المباني', 'Buildings ventilation']),
  P(17, 'الحي المالي والتجاري CBD', 'CBD (Central Business District)', ['CSCEC'], ['Dar Al-Handasa'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital'], ['تهوية وتكييف الأبراج', 'Towers ventilation and conditioning']),
  P(18, 'القطار الكهربائي الخفيف LRT العاشر من رمضان: المحطات', 'LRT 10th of Ramadan Railway: Stations', ['CREC & AVIC JV'], ['Khatib & Alami'], ['العاشر من رمضان / العاصمة الجديدة', '10th of Ramadan / New Capital'], ['تهوية وتكييف المحطات', 'Stations ventilation and conditioning']),
  P(19, 'محطة بشتيل للسكة الحديد', 'Bashteel Railway Station', ['Hassan Allam'], ['Diaa Consulting'], ['بشتيل، القاهرة', 'Bashteel, Cairo'], ['تهوية وتكييف', 'Ventilation and conditioning']),
  P(20, 'محطة الضبعة النووية', 'El-Dabaa Nuclear Power Plant', ['Hassan Allam'], ['Rusatom'], ['الضبعة', 'El-Dabaa'], ['تهوية وتكييف', 'Ventilation and conditioning']),
  P(21, 'أبراج داون تاون العلمين', 'Alamein Down Town Towers', ['CSCEC'], ['Dar Al-Handasa'], ['العلمين الجديدة', 'New Alamein']),
  P(22, 'المدينة الثقافية', 'Cultural City', ['Orascom'], ['ECG']),
  P(23, 'الحي اللاتيني', 'Latin District', ['Gama', 'Red Sea', 'Redcon'], ['ECG'], ['العلمين الجديدة', 'New Alamein City']),
  P(24, 'مترو القاهرة الكبرى الخط الثالث', 'Greater Cairo Metro Line 3', ['Arab Contractors'], ['National Authority for Tunnels', 'Systra'], ['القاهرة', 'Cairo']),
  P(25, 'مترو القاهرة الكبرى الخط الثالث', 'Greater Cairo Metro Line 3', ['Colas Rail'], ['National Authority for Tunnels', 'Systra'], ['القاهرة', 'Cairo']),
  P(26, 'الجامعة المصرية اليابانية للعلوم والتكنولوجيا (E-JUST)', 'Egypt Japanese University of Science & Technology (E-JUST)', ['SIAC', 'Dar Al Alamia', 'Al-Shorouk Construction'], ['ECG']),
  P(27, 'فندق مانجروف', 'Mangrove Hotel', ['Solera'], ['Shaker']),
  P(28, 'جامعة بدية', 'Badya University', ['Emco Tech'], ['Julius Berger']),
  P(29, 'الإسكان الاستثماري', 'Investment Housing', ['El Salem for Contracting'], ['Armed Forces Engineering Authority']),
  P(30, 'الأكاديميات العسكرية', 'Military Academies', ['SIAC', 'Arab Contractors', 'ICS', 'TCC El-Mohamadya', 'Argynza'], ['Dar Al-Handasa'], ['العاصمة الإدارية الجديدة', 'New Administrative Capital']),
  P(31, 'مدينة المعرفة', 'Knowledge City', ['Red Sea', 'ICS', 'El Soadaa Group', 'Archirodon Construction'], ['ECG'], ['العاصمة الجديدة', 'New Capital']),
  P(32, 'السوق التجاري والحضاري بالمنهل، شرق مدينة نصر', 'Al-Manhal commercial & cultural market, east Nasr City', ['المؤسسة الهندسية للأعمال المعدنية (إيكو)'], ['Integrated Designs Group (مجموعة التصميمات المتكاملة)'], ['شرق مدينة نصر، القاهرة', 'East Nasr City, Cairo']),
];

/** Projects evidenced by submittal / approval documents (profile pp. 20-57). Only these carry dates. */
export type Documented = { name: Bi; contractor?: string; consultant?: string; doc: Bi; date?: string; page: string };
export const DOCUMENTED: Documented[] = [
  { name: { ar: 'محطة ضغط دهشور، الوحدتان 5 و6', en: 'Dahshour Compression Station, Units 5 and 6' }, contractor: 'GASCOOL', consultant: 'ENPPI', doc: { ar: 'قُبل طلب تقديم إيرونيكس كمصنّع لدكتات الصاج.', en: 'ENPPI accepted the request naming Aironix as sheet-metal duct manufacturer.' }, page: 'p-020' },
  { name: { ar: 'مصنع غزل المحلة', en: 'Mehalla Spinning Factory' }, contractor: 'GAMA', consultant: 'Howeedy', doc: { ar: 'دكتات وملحقات، معتمدة بملاحظات.', en: 'Ductwork and accessories approved as noted.' }, page: 'p-022' },
  { name: { ar: 'امتداد الداون تاون', en: 'Downtown Extension' }, contractor: 'ASGC', consultant: 'Associated Consultant', doc: { ar: 'مراجعة دكتات وملحقات، اعتماد بملاحظات.', en: 'Ductwork and accessories approved with comments.' }, page: 'p-024' },
  { name: { ar: 'ريفر جرين، العاصمة الإدارية', en: 'River Green, New Capital' }, contractor: 'Egypt Building for Construction', consultant: 'EHAF', doc: { ar: 'اعتماد بملاحظات لدكتات الصاج وملحقاتها.', en: 'Metal duct and accessories approved as noted.' }, page: 'p-037' },
  { name: { ar: 'قطار العاشر من رمضان', en: '10th of Ramadan Railway' }, consultant: 'Khatib & Alami', doc: { ar: 'اعتماد التأهيل المسبق للوصلة المرنة من إيرونيكس.', en: 'Aironix flexible-connection prequalification approved.' }, page: 'p-040–041' },
  { name: { ar: 'مترو الخط الثالث، ورشة إمبابة', en: 'Metro Line 3, Imbaba workshop' }, doc: { ar: 'دكتات وملحقات، حالة المستند D: تمت المراجعة.', en: 'Ductwork and accessories. Overall document status D, reviewed.' }, page: 'p-042' },
  { name: { ar: 'الحي المالي والتجاري بالعاصمة الإدارية', en: 'Central Business District, New Capital' }, contractor: 'CSCEC', consultant: 'Dar Al-Handasah', doc: { ar: 'قبول مبدئي لعينة واحدة ولحّام واحد لدكتات سحب الدخان، بشروط الفحص المذكورة.', en: 'Black-steel smoke duct. One sample and one welder accepted in principle, subject to inspection conditions.' }, page: 'p-043' },
  { name: { ar: 'بيراميد هيلز، المرحلة الثانية', en: 'Pyramid Hills, Phase II' }, contractor: 'Pinnacle Construction Projects', consultant: 'Kafrawy', doc: { ar: 'نموذج مراجعة دكتات الصاج يحمل كود B.', en: 'Sheet-metal duct submittal marked code B.' }, page: 'p-055' },
];
