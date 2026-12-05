import { useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { PRICE_PER_KG } from '../data.js';
import {
  calculateDuctEstimate,
  buildCalculatorWhatsAppUrl,
  type CalculatorInput,
  type DuctMaterial,
  type DuctShape,
  type FittingsMode,
  type PressureClass,
  type ValidationErrorCode,
} from '../utils/calculator';
import type { Language } from './Header';

interface CalculatorPreset {
  id: string;
  label: string;
  values: {
    shape: string;
    widthMm: string;
    heightMm: string;
    diameterMm: string;
    lengthM: string;
    material: string;
    pressureClass: string;
    fittings: string;
    quantity: string;
  };
}

interface PriceCalculatorProps {
  lang: Language;
  copy: {
    kicker: string;
    title: string;
    subtitle: string;
    presetsLabel: string;
    presets: CalculatorPreset[];
    blueprintTitle: string;
    shapeLabel: string;
    shapes: { rectangular: string; round: string };
    widthLabel: string;
    heightLabel: string;
    diameterLabel: string;
    lengthLabel: string;
    materialLabel: string;
    materials: { galvanized: string; black: string; stainless: string };
    pressureLabel: string;
    pressures: { upTo500: string; over500: string };
    fittingsLabel: string;
    fittingsOptions: { straight: string; withFittings: string };
    quantityLabel: string;
    resultTitle: string;
    gaugePrefix: string;
    gaugeUnit: string;
    areaLabel: string;
    areaUnit: string;
    weightLabel: string;
    weightUnit: string;
    priceRangeLabel: string;
    currency: string;
    disclaimer: string;
    ctaOfficial: string;
    fixErrorsNote: string;
    errors: Record<ValidationErrorCode, string>;
  };
}

function DuctCrossSectionSvg({
  shape,
  widthMm,
  heightMm,
  diameterMm,
  gaugeLabel,
  valid,
}: {
  shape: DuctShape;
  widthMm: string;
  heightMm: string;
  diameterMm: string;
  gaugeLabel: string;
  valid: boolean;
}) {
  if (!valid) {
    return (
      <svg viewBox="0 0 260 112" className="w-full h-24" aria-hidden="true">
        <rect
          x="65"
          y="20"
          width="130"
          height="68"
          rx="4"
          fill="none"
          stroke="#89CED6"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <text x="130" y="58" textAnchor="middle" fill="#CBE3E7" fontSize="11">
          — × —
        </text>
      </svg>
    );
  }

  if (shape === 'round') {
    return (
      <svg viewBox="0 0 260 118" className="w-full h-24" aria-hidden="true">
        <circle cx="130" cy="54" r="38" fill="#042327" stroke="#89CED6" strokeWidth="2.2" />
        <circle
          cx="130"
          cy="54"
          r="31"
          fill="none"
          stroke="#89CED6"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <line x1="86" y1="54" x2="174" y2="54" stroke="#F0583C" strokeWidth="1.4" />
        <text x="130" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
          Ø {diameterMm.trim()} mm · {gaugeLabel}
        </text>
      </svg>
    );
  }

  const wVal = Math.max(Number(widthMm) || 800, 1);
  const hVal = Math.max(Number(heightMm) || 500, 1);
  const ratio = Math.min(Math.max(wVal / hVal, 0.55), 2.3);
  const rectH = Math.round(58 / Math.max(1, ratio * 0.68));
  const rectW = Math.min(Math.round(rectH * ratio), 156);
  const x = Math.round((260 - rectW) / 2);
  const y = Math.round((90 - rectH) / 2);

  return (
    <svg viewBox="0 0 260 118" className="w-full h-24" aria-hidden="true">
      {/* TDF corner flange frame */}
      <rect
        x={x - 5}
        y={y - 5}
        width={rectW + 10}
        height={rectH + 10}
        rx="2"
        fill="none"
        stroke="#89CED6"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Main rectangular duct cross-section */}
      <rect
        x={x}
        y={y}
        width={rectW}
        height={rectH}
        fill="#042327"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      {/* Diagonal bracing lines (engineering cross-break motif) */}
      <line x1={x} y1={y} x2={x + rectW} y2={y + rectH} stroke="#89CED6" strokeOpacity="0.28" strokeWidth="1" />
      <line x1={x + rectW} y1={y} x2={x} y2={y + rectH} stroke="#89CED6" strokeOpacity="0.28" strokeWidth="1" />
      {/* Width & height readout */}
      <text x="130" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
        {widthMm.trim()} × {heightMm.trim()} mm · {gaugeLabel}
      </text>
    </svg>
  );
}

export function PriceCalculator({ lang, copy }: PriceCalculatorProps) {
  const [input, setInput] = useState<CalculatorInput>({
    shape: 'rectangular',
    widthMm: '800',
    heightMm: '500',
    diameterMm: '500',
    lengthM: '10',
    material: 'galvanized',
    pressureClass: 'upTo500Pa',
    fittings: 'straight',
    quantity: '1',
  });

  const result = useMemo(
    () => calculateDuctEstimate(input, PRICE_PER_KG),
    [input]
  );

  const whatsappUrl = useMemo(
    () => buildCalculatorWhatsAppUrl(input, result, lang),
    [input, result, lang]
  );

  const updateField = <K extends keyof CalculatorInput>(
    key: K,
    value: CalculatorInput[K]
  ) => {
    setInput((prev) => ({ ...prev, [key]: value }));
  };

  const getErrorMsg = (code?: ValidationErrorCode) =>
    code ? copy.errors[code] || copy.errors.invalidNumber : undefined;

  const formatNum = (val: number, decimals = 1) =>
    val.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  const formatInt = (val: number) => val.toLocaleString('en-US');

  return (
    <section
      id="calculator"
      className="scroll-mt-16 py-14 md:py-24 blueprint-grid border-b border-[#0E777F]/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10 md:mb-12">
          <p className="text-sm font-semibold text-[#C4371F] mb-2">{copy.kicker}</p>
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#063A3F] mb-3"
            style={{ textWrap: 'balance' }}
          >
            {copy.title}
          </h2>
          <p className="text-[#2E3D40] text-base leading-relaxed">{copy.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Inputs Panel */}
          <div className="lg:col-span-7 bg-white border border-[#0E777F]/22 rounded-xl p-5 sm:p-6 shadow-sm">
            <div className="space-y-5">
              {/* Quick Engineering Presets */}
              <div className="pb-4 border-b border-[#0E777F]/12">
                <span className="block text-xs font-bold text-[#063A3F] mb-2">
                  {copy.presetsLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {copy.presets.map((preset) => {
                    const isMatch =
                      input.shape === preset.values.shape &&
                      input.material === preset.values.material &&
                      input.lengthM === preset.values.lengthM &&
                      (preset.values.shape === 'rectangular'
                        ? input.widthMm === preset.values.widthMm &&
                          input.heightMm === preset.values.heightMm
                        : input.diameterMm === preset.values.diameterMm);
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setInput(preset.values as CalculatorInput)}
                        className={`min-h-[44px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C63] ${
                          isMatch
                            ? 'bg-[#063A3F] text-white border-[#063A3F]'
                            : 'bg-[#F4FAFB] text-[#063A3F] border-[#0E777F]/25 hover:border-[#0E777F]/60'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Duct Shape Segmented Toggle */}
              <div>
                <span className="block text-sm font-semibold text-[#0A5C63] mb-2">
                  {copy.shapeLabel}
                </span>
                <div
                  role="group"
                  aria-label={copy.shapeLabel}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 bg-[#EBF6F8] rounded-lg"
                >
                  {(['rectangular', 'round'] as DuctShape[]).map((shapeKey) => {
                    const active = input.shape === shapeKey;
                    return (
                      <button
                        key={shapeKey}
                        type="button"
                        onClick={() => updateField('shape', shapeKey)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer leading-snug text-center ${
                          active
                            ? 'bg-white text-[#0A5C63] shadow-sm'
                            : 'text-[#2E3D40] hover:text-[#0A5C63]'
                        }`}
                      >
                        {copy.shapes[shapeKey]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dimensions Row */}
              {input.shape === 'rectangular' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="calc-width"
                      className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                    >
                      {copy.widthLabel}
                    </label>
                    <input
                      id="calc-width"
                      type="text"
                      inputMode="decimal"
                      dir="ltr"
                      value={input.widthMm}
                      onChange={(e) => updateField('widthMm', e.target.value)}
                      aria-invalid={Boolean(result.errors.widthMm)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] tabular-nums bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                    />
                    {result.errors.widthMm && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {getErrorMsg(result.errors.widthMm)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="calc-height"
                      className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                    >
                      {copy.heightLabel}
                    </label>
                    <input
                      id="calc-height"
                      type="text"
                      inputMode="decimal"
                      dir="ltr"
                      value={input.heightMm}
                      onChange={(e) => updateField('heightMm', e.target.value)}
                      aria-invalid={Boolean(result.errors.heightMm)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] tabular-nums bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                    />
                    {result.errors.heightMm && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {getErrorMsg(result.errors.heightMm)}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="calc-diameter"
                    className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                  >
                    {copy.diameterLabel}
                  </label>
                  <input
                    id="calc-diameter"
                    type="text"
                    inputMode="decimal"
                    dir="ltr"
                    value={input.diameterMm}
                    onChange={(e) => updateField('diameterMm', e.target.value)}
                    aria-invalid={Boolean(result.errors.diameterMm)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] tabular-nums bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                  />
                  {result.errors.diameterMm && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                      {getErrorMsg(result.errors.diameterMm)}
                    </p>
                  )}
                </div>
              )}

              {/* Length & Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="calc-length"
                    className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                  >
                    {copy.lengthLabel}
                  </label>
                  <input
                    id="calc-length"
                    type="text"
                    inputMode="decimal"
                    dir="ltr"
                    value={input.lengthM}
                    onChange={(e) => updateField('lengthM', e.target.value)}
                    aria-invalid={Boolean(result.errors.lengthM)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] tabular-nums bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                  />
                  {result.errors.lengthM && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                      {getErrorMsg(result.errors.lengthM)}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="calc-quantity"
                    className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                  >
                    {copy.quantityLabel}
                  </label>
                  <input
                    id="calc-quantity"
                    type="text"
                    inputMode="numeric"
                    dir="ltr"
                    value={input.quantity}
                    onChange={(e) => updateField('quantity', e.target.value)}
                    aria-invalid={Boolean(result.errors.quantity)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] tabular-nums bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                  />
                  {result.errors.quantity && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                      {getErrorMsg(result.errors.quantity)}
                    </p>
                  )}
                </div>
              </div>

              {/* Material & Pressure Class */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="calc-material"
                    className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                  >
                    {copy.materialLabel}
                  </label>
                  <select
                    id="calc-material"
                    value={input.material}
                    onChange={(e) => updateField('material', e.target.value as DuctMaterial)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                  >
                    <option value="galvanized">{copy.materials.galvanized}</option>
                    <option value="black">{copy.materials.black}</option>
                    <option value="stainless">{copy.materials.stainless}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="calc-pressure"
                    className="block text-sm font-semibold text-[#0A5C63] mb-1.5"
                  >
                    {copy.pressureLabel}
                  </label>
                  <select
                    id="calc-pressure"
                    value={input.pressureClass}
                    onChange={(e) =>
                      updateField('pressureClass', e.target.value as PressureClass)
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 text-base text-[#0A5C63] bg-white border border-[#0E777F]/25 rounded-lg focus:outline-none focus:border-[#0E777F] focus:ring-2 focus:ring-[#0E777F]/15"
                  >
                    <option value="upTo500Pa">{copy.pressures.upTo500}</option>
                    <option value="over500Pa">{copy.pressures.over500}</option>
                  </select>
                </div>
              </div>

              {/* Fittings Toggle */}
              <div>
                <span className="block text-sm font-semibold text-[#0A5C63] mb-2">
                  {copy.fittingsLabel}
                </span>
                <div
                  role="group"
                  aria-label={copy.fittingsLabel}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 bg-[#EBF6F8] rounded-lg"
                >
                  {(['straight', 'withFittings'] as FittingsMode[]).map((mode) => {
                    const active = input.fittings === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => updateField('fittings', mode)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer leading-snug text-center ${
                          active
                            ? 'bg-white text-[#0A5C63] shadow-sm'
                            : 'text-[#2E3D40] hover:text-[#0A5C63]'
                        }`}
                      >
                        {copy.fittingsOptions[mode]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Live Results Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#042327] via-[#063A3F] to-[#0A5C63] text-white rounded-xl p-5 sm:p-6 flex flex-col justify-between shadow-lg border border-[#0E777F]/35">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/15">
                <h3 className="text-lg font-bold text-white">{copy.resultTitle}</h3>
                <span dir="ltr" className="text-xs font-mono text-[#DAEEF3] tabular-nums whitespace-nowrap">
                  {result.valid
                    ? input.shape === 'rectangular'
                      ? `${input.widthMm.trim()}×${input.heightMm.trim()} mm`
                      : `Ø ${input.diameterMm.trim()} mm`
                    : '—'}
                </span>
              </div>

              {/* Dynamic SVG Duct Cross-Section Preview */}
              <div className="mt-4 bg-[#031B1E]/75 border border-white/12 rounded-lg px-3 py-2">
                <p className="text-[11px] font-medium text-[#CBE3E7] mb-1">
                  {copy.blueprintTitle}
                </p>
                <DuctCrossSectionSvg
                  shape={input.shape}
                  widthMm={input.widthMm}
                  heightMm={input.heightMm}
                  diameterMm={input.diameterMm}
                  gaugeLabel={result.gauge ? result.gauge.gauge : ''}
                  valid={result.valid}
                />
              </div>

              {result.valid && result.gauge ? (
                <div className="mt-4 space-y-4">
                  {/* SMACNA Auto-Picked Gauge */}
                  <div className="bg-white/10 border border-white/18 rounded-lg p-3.5">
                    <p className="text-sm font-medium text-[#DAEEF3]">
                      {copy.gaugePrefix}{' '}
                      <strong className="text-white font-bold tabular-nums">
                        {result.gauge.thicknessMm} {copy.gaugeUnit}
                      </strong>{' '}
                      <span dir="ltr" className="inline-block text-[#DAEEF3] font-mono text-xs tabular-nums">
                        ({result.gauge.gauge})
                      </span>
                    </p>
                  </div>

                  {/* Key Numerical Readouts */}
                  <dl className="space-y-3 text-sm border-b border-white/15 pb-5">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[#DAEEF3]">{copy.areaLabel}</dt>
                      <dd className="font-bold text-white tabular-nums">
                        {formatNum(result.totalAreaM2, 2)} {copy.areaUnit}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[#DAEEF3]">{copy.weightLabel}</dt>
                      <dd className="font-bold text-white tabular-nums">
                        {formatNum(result.totalWeightKg, 1)} {copy.weightUnit}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[#DAEEF3]">{copy.materialLabel}</dt>
                      <dd className="font-semibold text-white">
                        {copy.materials[input.material as 'galvanized' | 'black' | 'stainless']}
                      </dd>
                    </div>
                  </dl>

                  {/* Price Range Output */}
                  <div>
                    <p className="text-xs font-medium text-[#DAEEF3] mb-1">
                      {copy.priceRangeLabel}
                    </p>
                    <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums flex flex-wrap items-baseline gap-2">
                      <span dir="ltr">
                        {formatInt(result.minPriceEgp)} – {formatInt(result.maxPriceEgp)}
                      </span>
                      <span className="text-lg font-semibold text-[#FFD5CC]">
                        {copy.currency}
                      </span>
                    </p>
                    <p className="mt-2 text-xs text-[#DAEEF3] leading-relaxed">
                      {copy.disclaimer}
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  role="status"
                  className="mt-6 p-4 rounded-lg bg-white/10 border border-white/20 text-sm text-white leading-relaxed"
                >
                  {copy.fixErrorsNote}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-white/15">
              {result.valid ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-4 py-3 inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-white bg-[#DC4429] hover:bg-[#BF351D] rounded-lg transition-colors text-center leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{copy.ctaOfficial}</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full min-h-[48px] px-4 py-3 inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-white/60 bg-white/10 rounded-lg cursor-not-allowed text-center leading-snug"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{copy.ctaOfficial}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
