import { COMPANY, PRICE_PER_KG } from '../data.js';

export type DuctShape = 'rectangular' | 'round';
export type DuctMaterial = 'galvanized' | 'black' | 'stainless' | 'aluminum';
export type PressureClass = 'upTo500Pa' | 'over500Pa';
export type FittingsMode = 'straight' | 'withFittings';

export interface CalculatorInput {
  shape: DuctShape;
  widthMm: string;
  heightMm: string;
  diameterMm: string;
  lengthM: string;
  material: DuctMaterial;
  pressureClass: PressureClass;
  fittings: FittingsMode;
  quantity: string;
}

export interface SmacnaGaugeSelection {
  thicknessMm: number;
  gauge: string;
}

export type ValidationErrorCode =
  | 'required'
  | 'invalidNumber'
  | 'positiveNumber'
  | 'dimensionRange'
  | 'lengthRange'
  | 'quantityInteger'
  | 'quantityRange';

export interface ValidationErrors {
  widthMm?: ValidationErrorCode;
  heightMm?: ValidationErrorCode;
  diameterMm?: ValidationErrorCode;
  lengthM?: ValidationErrorCode;
  quantity?: ValidationErrorCode;
}

export const CALCULATOR_BOUNDS = {
  minDimensionMm: 50,
  maxDimensionMm: 10000,
  minLengthM: 0.1,
  maxLengthM: 50000,
  minQuantity: 1,
  maxQuantity: 10000,
} as const;

export interface CalculationResult {
  valid: boolean;
  errors: ValidationErrors;
  longestSideMm: number;
  gauge: SmacnaGaugeSelection | null;
  areaPerUnitM2: number;
  totalAreaM2: number;
  weightPerUnitKg: number;
  totalWeightKg: number;
  estimatedPriceEgp: number;
  minPriceEgp: number;
  maxPriceEgp: number;
}

export const MATERIAL_DENSITY_KG_M2_MM: Record<DuctMaterial, number> = {
  galvanized: 7.85,
  black: 7.85,
  stainless: 7.85,
  aluminum: 2.70,
};

/**
 * Picks SMACNA thickness (mm) and Gauge from longest dimension in mm.
 * For source-table gaps (e.g. 601-720 mm and 2031-2400 mm in the <= 500 Pa table,
 * or 1001-1024 mm / 1221-1224 mm), always rounds up to the next thicker step
 * or the enveloping bracket as specified.
 */
export function pickSmacnaGauge(
  longestSideMm: number,
  pressureClass: PressureClass = 'upTo500Pa'
): SmacnaGaugeSelection {
  if (!Number.isFinite(longestSideMm) || longestSideMm <= 0) {
    return { thicknessMm: 0.7, gauge: '24 GA' };
  }

  if (pressureClass === 'over500Pa') {
    if (longestSideMm <= 600) {
      return { thicknessMm: 0.8, gauge: '22 GA' };
    }
    if (longestSideMm <= 760) {
      return { thicknessMm: 1.0, gauge: '20 GA' };
    }
    if (longestSideMm <= 1200) {
      return { thicknessMm: 1.2, gauge: '18 GA' };
    }
    return { thicknessMm: 1.5, gauge: '16 GA' };
  }

  // Medium pressure class up to 500 Pa:
  // Up to 450 = 0.7 (24 GA)
  // 451 - 600 = 0.7 (24 GA)
  // Gap 601 - 720 -> next thicker step = 0.8 (22 GA)
  // 721 - 1000 = 0.8 (22 GA)
  // 1025 - 1220 = 0.8 (22 GA)
  // 1225 - 2030 = 1.0 (20 GA) (and 1221-1224 -> 1.0 mm)
  // Gap 2031 - 2400 -> next thicker step = 1.2 (18 GA)
  // Over 2400 = 1.2 (18 GA)
  if (longestSideMm <= 600) {
    return { thicknessMm: 0.7, gauge: '24 GA' };
  }
  if (longestSideMm <= 1220) {
    return { thicknessMm: 0.8, gauge: '22 GA' };
  }
  if (longestSideMm <= 2030) {
    return { thicknessMm: 1.0, gauge: '20 GA' };
  }
  return { thicknessMm: 1.2, gauge: '18 GA' };
}

export function parsePositiveNumber(raw: string): number | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) return null;
  return num;
}

function validateNumericField(
  raw: string,
  min: number,
  max: number,
  rangeError: ValidationErrorCode,
  requireInteger = false
): { value: number | null; error?: ValidationErrorCode } {
  if (typeof raw !== 'string' || !raw.trim()) {
    return { value: null, error: 'required' };
  }
  const num = Number(raw.trim());
  if (!Number.isFinite(num)) {
    return { value: null, error: 'invalidNumber' };
  }
  if (num <= 0) {
    return { value: null, error: 'positiveNumber' };
  }
  if (requireInteger && !Number.isInteger(num)) {
    return { value: null, error: 'quantityInteger' };
  }
  if (num < min || num > max) {
    return { value: null, error: rangeError };
  }
  return { value: num };
}

export function calculateDuctEstimate(
  input: CalculatorInput,
  pricePerKgMap: Record<string, number> = PRICE_PER_KG
): CalculationResult {
  const errors: ValidationErrors = {};

  const lengthCheck = validateNumericField(
    input.lengthM,
    CALCULATOR_BOUNDS.minLengthM,
    CALCULATOR_BOUNDS.maxLengthM,
    'lengthRange'
  );
  const quantityCheck = validateNumericField(
    input.quantity,
    CALCULATOR_BOUNDS.minQuantity,
    CALCULATOR_BOUNDS.maxQuantity,
    'quantityRange',
    true
  );

  let widthMm: number | null = null;
  let heightMm: number | null = null;
  let diameterMm: number | null = null;

  if (input.shape === 'rectangular') {
    const wCheck = validateNumericField(
      input.widthMm,
      CALCULATOR_BOUNDS.minDimensionMm,
      CALCULATOR_BOUNDS.maxDimensionMm,
      'dimensionRange'
    );
    const hCheck = validateNumericField(
      input.heightMm,
      CALCULATOR_BOUNDS.minDimensionMm,
      CALCULATOR_BOUNDS.maxDimensionMm,
      'dimensionRange'
    );
    widthMm = wCheck.value;
    heightMm = hCheck.value;
    if (wCheck.error) errors.widthMm = wCheck.error;
    if (hCheck.error) errors.heightMm = hCheck.error;
  } else {
    const dCheck = validateNumericField(
      input.diameterMm,
      CALCULATOR_BOUNDS.minDimensionMm,
      CALCULATOR_BOUNDS.maxDimensionMm,
      'dimensionRange'
    );
    diameterMm = dCheck.value;
    if (dCheck.error) errors.diameterMm = dCheck.error;
  }

  if (lengthCheck.error) errors.lengthM = lengthCheck.error;
  if (quantityCheck.error) errors.quantity = quantityCheck.error;

  if (Object.keys(errors).length > 0) {
    return {
      valid: false,
      errors,
      longestSideMm: 0,
      gauge: null,
      areaPerUnitM2: 0,
      totalAreaM2: 0,
      weightPerUnitKg: 0,
      totalWeightKg: 0,
      estimatedPriceEgp: 0,
      minPriceEgp: 0,
      maxPriceEgp: 0,
    };
  }

  const validLengthM = lengthCheck.value as number;
  const validQuantity = quantityCheck.value as number;

  const longestSideMm =
    input.shape === 'rectangular'
      ? Math.max(widthMm as number, heightMm as number)
      : (diameterMm as number);

  const gauge = pickSmacnaGauge(longestSideMm, input.pressureClass);

  // Surface area in m^2 (dimensions converted from mm to m)
  const areaPerUnitM2 =
    input.shape === 'rectangular'
      ? 2 * (((widthMm as number) + (heightMm as number)) / 1000) * validLengthM
      : Math.PI * ((diameterMm as number) / 1000) * validLengthM;

  const totalAreaM2 = areaPerUnitM2 * validQuantity;

  const density = MATERIAL_DENSITY_KG_M2_MM[input.material] ?? 7.85;
  const baseWeightPerUnit = areaPerUnitM2 * gauge.thicknessMm * density;
  const fittingsMultiplier = input.fittings === 'withFittings' ? 1.3 : 1.0;
  const flangesAndWasteMultiplier = 1.1; // +10% for flanges and waste

  const weightPerUnitKg = baseWeightPerUnit * fittingsMultiplier * flangesAndWasteMultiplier;
  const totalWeightKg = weightPerUnitKg * validQuantity;

  const unitPrice = pricePerKgMap[input.material] ?? PRICE_PER_KG.galvanized;
  const estimatedPriceEgp = totalWeightKg * unitPrice;
  const minPriceEgp = Math.round(estimatedPriceEgp * 0.85);
  const maxPriceEgp = Math.round(estimatedPriceEgp * 1.15);

  return {
    valid: true,
    errors: {},
    longestSideMm,
    gauge,
    areaPerUnitM2,
    totalAreaM2,
    weightPerUnitKg,
    totalWeightKg,
    estimatedPriceEgp,
    minPriceEgp,
    maxPriceEgp,
  };
}

/**
 * Validates Egyptian or international phone numbers (10 to 15 digits after stripping formatting).
 */
export function validatePhoneNumber(phone: string): boolean {
  const trimmed = phone.trim();
  if (!trimmed) return false;
  // Allow optional leading + and spaces/dashes/parentheses
  if (!/^[+\d\s()-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  // Standard Egyptian mobile: 010/011/012/015 + 8 digits = 11 digits, or 201... = 12 digits
  // General phone numbers: 10 to 15 digits
  if (digits.length < 10 || digits.length > 15) return false;
  // If starting with 01 (local Egyptian mobile), enforce 11 digits
  if (digits.startsWith('01') && digits.length !== 11) return false;
  return true;
}

export function buildCalculatorWhatsAppUrl(
  input: CalculatorInput,
  result: CalculationResult,
  lang: 'ar' | 'en' = 'ar'
): string {
  if (lang === 'en') {
    const shapeEn = input.shape === 'rectangular' ? 'Rectangular Duct' : 'Spiral Round Duct';
    const dimEn =
      input.shape === 'rectangular'
        ? `${input.widthMm} × ${input.heightMm} mm`
        : `Ø ${input.diameterMm} mm`;
    const materialMapEn: Record<DuctMaterial, string> = {
      galvanized: 'Galvanized Steel',
      black: 'Black Steel',
      stainless: 'Stainless Steel',
      aluminum: 'Aluminum',
    };
    const fittingsEn =
      input.fittings === 'withFittings' ? 'Includes elbows & transitions (×1.3)' : 'Straight run only';
    const pressureEn =
      input.pressureClass === 'over500Pa' ? 'Medium pressure > 500 Pa' : 'Medium pressure ≤ 500 Pa';

    const lines = [
      'Hello AIRONIX for Air Technology,',
      'Please send an official quotation based on the following calculator estimate:',
      `- Shape: ${shapeEn}`,
      `- Dimensions: ${dimEn}`,
      `- Length: ${input.lengthM} m`,
      `- Quantity: ${input.quantity}`,
      `- Material: ${materialMapEn[input.material]}`,
      `- Pressure Class: ${pressureEn}`,
      `- Fittings: ${fittingsEn}`,
    ];

    if (result.valid && result.gauge) {
      lines.push(
        `- SMACNA Recommended Thickness: ${result.gauge.thicknessMm} mm (${result.gauge.gauge})`,
        `- Estimated Weight: ${result.totalWeightKg.toFixed(1)} kg`,
        `- Estimated Budget Range: ${result.minPriceEgp.toLocaleString('en-US')} - ${result.maxPriceEgp.toLocaleString('en-US')} EGP`
      );
    }

    return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  const shapeAr = input.shape === 'rectangular' ? 'دكت مستطيل' : 'دكت دائري حلزوني';
  const dimAr =
    input.shape === 'rectangular'
      ? `${input.widthMm} × ${input.heightMm} مم`
      : `قطر ${input.diameterMm} مم`;
  const materialMap: Record<DuctMaterial, string> = {
    galvanized: 'صاج مجلفن',
    black: 'صاج أسود',
    stainless: 'ستانلس ستيل',
    aluminum: 'ألومنيوم',
  };
  const fittingsAr =
    input.fittings === 'withFittings' ? 'يشمل الأكواع والوصلات (×1.3)' : 'مسار مستقيم فقط';
  const pressureAr =
    input.pressureClass === 'over500Pa' ? 'ضغط متوسط أعلى من 500 Pa' : 'ضغط متوسط حتى 500 Pa';

  const lines = [
    'السلام عليكم شركة إيرونيكس (AIRONIX)،',
    'أرجو تزويدي بعرض سعر رسمي بناءً على بيانات حاسبة السعر التقديري:',
    `- الشكل: ${shapeAr}`,
    `- الأبعاد: ${dimAr}`,
    `- الطول: ${input.lengthM} متر`,
    `- الكمية: ${input.quantity}`,
    `- الخامة: ${materialMap[input.material]}`,
    `- فئة الضغط: ${pressureAr}`,
    `- الوصلات والأكواع: ${fittingsAr}`,
  ];

  if (result.valid && result.gauge) {
    lines.push(
      `- السماكة المقترحة حسب SMACNA: ${result.gauge.thicknessMm} مم (${result.gauge.gauge})`,
      `- الوزن التقديري: ${result.totalWeightKg.toFixed(1)} كجم`,
      `- النطاق التقديري في الحاسبة: ${result.minPriceEgp.toLocaleString('en-US')} - ${result.maxPriceEgp.toLocaleString('en-US')} ج.م`
    );
  }

  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildRfqWhatsAppUrl(
  fields: {
    name: string;
    company: string;
    phone: string;
    productNameAr: string;
    specs: string;
    city: string;
  },
  lang: 'ar' | 'en' = 'ar'
): string {
  if (lang === 'en') {
    const lines = [
      'Hello AIRONIX for Air Technology,',
      'New Request for Quotation (RFQ):',
      `- Name: ${fields.name.trim()}`,
      `- Company / Office: ${fields.company.trim() || 'Not specified'}`,
      `- Phone: ${fields.phone.trim()}`,
      `- Product: ${fields.productNameAr}`,
      `- City / Project: ${fields.city.trim() || 'Not specified'}`,
      `- Specs / Quantity: ${fields.specs.trim() || 'Please contact for details'}`,
    ];

    return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  const lines = [
    'السلام عليكم شركة إيرونيكس (AIRONIX)،',
    'طلب عرض سعر جديد:',
    `- الاسم: ${fields.name.trim()}`,
    `- الشركة / المكتب: ${fields.company.trim() || 'غير محدد'}`,
    `- رقم الهاتف: ${fields.phone.trim()}`,
    `- المنتج المطلوب: ${fields.productNameAr}`,
    `- المدينة / المشروع: ${fields.city.trim() || 'غير محدد'}`,
    `- المواصفات / الكمية: ${fields.specs.trim() || 'يرجى التواصل للتفاصيل'}`,
  ];

  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
