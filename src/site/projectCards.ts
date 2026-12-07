/**
 * Cards for the home projects section.
 *
 * Every name, contractor and consultant below is copied from src/site/projects.ts
 * (the profile transcription). Nothing is invented. `documented` is true only where
 * the project also appears in DOCUMENTED, i.e. we hold a submittal, approval or
 * consultant review sheet for it.
 *
 * `logo` is a partner id from src/site/partners.json, i.e. a logo scanned from the
 * company profile. Where a company has no scan the card shows its initials instead.
 *
 * `photo` is licensed sector imagery, not a photograph of the project: the card
 * image shows the building type, and the alt text describes the building type.
 */
export type Bi = { ar: string; en: string };

export type Party = { name: string; logo?: string };

export type ProjectCardData = {
  name: Bi;
  place?: Bi;
  contractors: Party[];
  consultants: Party[];
  documented?: boolean;
  photo: string;
  alt: Bi;
};

export const HOME_PROJECT_CARDS: ProjectCardData[] = [
  {
    name: { ar: 'هيئة الرقابة الإدارية', en: 'Administrative Control Authority' },
    place: { ar: 'العاصمة الإدارية الجديدة', en: 'New Administrative Capital' },
    contractors: [{ name: 'Concord for Engineering and Contracting' }],
    consultants: [{ name: 'ECG', logo: 'consultant_06_ecg' }],
    photo: 'gov',
    alt: { ar: 'واجهة مبنى إداري حديث بالزجاج والحجر', en: 'Facade of a modern administrative building in glass and stone' },
  },
  {
    name: { ar: 'الحي المالي والتجاري CBD', en: 'CBD (Central Business District)' },
    place: { ar: 'العاصمة الإدارية الجديدة', en: 'New Administrative Capital' },
    contractors: [{ name: 'CSCEC', logo: 'client_10_cscec' }],
    consultants: [{ name: 'Dar Al-Handasa', logo: 'consultant_04_dar_al_handasah' }],
    documented: true,
    photo: 'towers',
    alt: { ar: 'أبراج زجاجية عالية من زاوية منخفضة', en: 'Tall glass towers seen from a low angle' },
  },
  {
    name: { ar: 'مترو القاهرة الكبرى الخط الثالث', en: 'Greater Cairo Metro Line 3' },
    place: { ar: 'القاهرة', en: 'Cairo' },
    contractors: [{ name: 'Arab Contractors', logo: 'client_01_arab_contractors' }],
    consultants: [
      { name: 'National Authority for Tunnels', logo: 'consultant_01_national_authority_for_tunnels' },
      { name: 'Systra', logo: 'consultant_02_systra' },
    ],
    documented: true,
    photo: 'metro',
    alt: { ar: 'رصيف محطة مترو أنفاق حديث', en: 'Platform of a modern underground metro station' },
  },
  {
    name: { ar: 'إيبيكو 3: مصنع المستحضرات البيولوجية (مشروع 1250)', en: 'EIPICO 3: Biologicals and Biosimilars Manufacturing Facility (Project 1250)' },
    contractors: [{ name: 'ROWAD Modern Engineering', logo: 'client_14_rowad_modern_engineering' }],
    consultants: [{ name: 'EHAF Consultant Engineering', logo: 'consultant_07_ehaf' }],
    documented: true,
    photo: 'factory',
    alt: { ar: 'هيكل مصنع صناعي بخطوط أنابيب وصهاريج', en: 'Industrial plant structure with pipework and tanks' },
  },
  {
    name: { ar: 'مصنع غزل المحلة (MHL-208)', en: 'Mehalla Spinning Factory (MHL-208)' },
    contractors: [{ name: 'Gama' }],
    consultants: [],
    documented: true,
    photo: 'factory2',
    alt: { ar: 'مبنى مصنع بهيكل صاج وأعمدة', en: 'Factory building with a steel frame and columns' },
  },
  {
    name: { ar: 'مستشفى القادة / مستشفى ضباط الأركان', en: 'Leaders Hospital (El Kada) / Staff Officer Hospital' },
    contractors: [{ name: 'Mira Teck (MEP contractor)' }],
    consultants: [{ name: 'Allied Consultants Ltd' }],
    photo: 'hospital',
    alt: { ar: 'ممر مستشفى حديث بإضاءة طبيعية', en: 'Modern hospital corridor with daylight' },
  },
  {
    name: { ar: 'الجامعة المصرية اليابانية للعلوم والتكنولوجيا (E-JUST)', en: 'Egypt Japanese University of Science & Technology (E-JUST)' },
    contractors: [
      { name: 'SIAC', logo: 'client_20_siac_construction' },
      { name: 'Dar Al Alamia', logo: 'client_24_dar_al_alamia' },
      { name: 'Al-Shorouk Construction' },
    ],
    consultants: [{ name: 'ECG', logo: 'consultant_06_ecg' }],
    photo: 'university',
    alt: { ar: 'مبنى جامعي بسقف معدني وزجاج', en: 'University building with a steel and glass roof' },
  },
  {
    name: { ar: 'القرية الرياضية بالعاصمة الجديدة', en: 'New Capital Sportive Village' },
    contractors: [{ name: 'Orascom Construction Egypt', logo: 'client_18_orascom_construction' }],
    consultants: [{ name: 'Sabbour Consulting', logo: 'consultant_13_sabbour_consulting' }],
    documented: true,
    photo: 'sports',
    alt: { ar: 'صالة رياضية مغطاة بأرضية ملعب ومدرجات', en: 'Indoor sports hall with a court and seating' },
  },
];
