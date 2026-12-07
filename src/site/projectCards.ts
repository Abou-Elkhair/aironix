/**
 * Cards for the home projects section.
 *
 * Every name, contractor and consultant below is copied from src/site/projects.ts
 * (the profile transcription). Nothing is invented. `documented` is true only where
 * the project also appears in DOCUMENTED, i.e. we hold a submittal, approval or
 * consultant review sheet for it.
 *
 * `photo` is licensed sector imagery, not a photograph of the project: the card
 * image shows the building type, and the alt text describes the building type.
 */
export type Bi = { ar: string; en: string };

export type ProjectCardData = {
  name: Bi;
  place?: Bi;
  contractors: string[];
  consultants: string[];
  documented?: boolean;
  photo: string;
  alt: Bi;
};

export const HOME_PROJECT_CARDS: ProjectCardData[] = [
  {
    name: { ar: 'هيئة الرقابة الإدارية', en: 'Administrative Control Authority' },
    place: { ar: 'العاصمة الإدارية الجديدة', en: 'New Administrative Capital' },
    contractors: ['Concord for Engineering and Contracting'],
    consultants: ['ECG'],
    photo: 'gov',
    alt: { ar: 'واجهة مبنى إداري حديث بالزجاج والحجر', en: 'Facade of a modern administrative building in glass and stone' },
  },
  {
    name: { ar: 'الحي المالي والتجاري CBD', en: 'CBD (Central Business District)' },
    place: { ar: 'العاصمة الإدارية الجديدة', en: 'New Administrative Capital' },
    contractors: ['CSCEC'],
    consultants: ['Dar Al-Handasa'],
    documented: true,
    photo: 'towers',
    alt: { ar: 'أبراج زجاجية عالية من زاوية منخفضة', en: 'Tall glass towers seen from a low angle' },
  },
  {
    name: { ar: 'مترو القاهرة الكبرى الخط الثالث', en: 'Greater Cairo Metro Line 3' },
    place: { ar: 'القاهرة', en: 'Cairo' },
    contractors: ['Arab Contractors'],
    consultants: ['National Authority for Tunnels', 'Systra'],
    documented: true,
    photo: 'metro',
    alt: { ar: 'رصيف محطة مترو أنفاق حديث', en: 'Platform of a modern underground metro station' },
  },
  {
    name: { ar: 'إيبيكو 3: مصنع المستحضرات البيولوجية (مشروع 1250)', en: 'EIPICO 3: Biologicals and Biosimilars Manufacturing Facility (Project 1250)' },
    contractors: ['ROWAD Modern Engineering'],
    consultants: ['EHAF Consultant Engineering'],
    documented: true,
    photo: 'factory',
    alt: { ar: 'هيكل مصنع صناعي بخطوط أنابيب وصهاريج', en: 'Industrial plant structure with pipework and tanks' },
  },
  {
    name: { ar: 'مصنع غزل المحلة (MHL-208)', en: 'Mehalla Spinning Factory (MHL-208)' },
    contractors: ['Gama'],
    consultants: [],
    documented: true,
    photo: 'factory2',
    alt: { ar: 'مبنى مصنع بهيكل صاج وأعمدة', en: 'Factory building with a steel frame and columns' },
  },
  {
    name: { ar: 'مستشفى القادة / مستشفى ضباط الأركان', en: 'Leaders Hospital (El Kada) / Staff Officer Hospital' },
    contractors: ['Mira Teck (MEP contractor)'],
    consultants: ['Allied Consultants Ltd'],
    photo: 'hospital',
    alt: { ar: 'ممر مستشفى حديث بإضاءة طبيعية', en: 'Modern hospital corridor with daylight' },
  },
  {
    name: { ar: 'الجامعة المصرية اليابانية للعلوم والتكنولوجيا (E-JUST)', en: 'Egypt Japanese University of Science & Technology (E-JUST)' },
    contractors: ['SIAC', 'Dar Al Alamia', 'Al-Shorouk Construction'],
    consultants: ['ECG'],
    photo: 'university',
    alt: { ar: 'مبنى جامعي بسقف معدني وزجاج', en: 'University building with a steel and glass roof' },
  },
  {
    name: { ar: 'القرية الرياضية بالعاصمة الجديدة', en: 'New Capital Sportive Village' },
    contractors: ['Orascom Construction Egypt'],
    consultants: ['Sabbour Consulting'],
    documented: true,
    photo: 'sports',
    alt: { ar: 'صالة رياضية مغطاة بأرضية ملعب ومدرجات', en: 'Indoor sports hall with a court and seating' },
  },
];
