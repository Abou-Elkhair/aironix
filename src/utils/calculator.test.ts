import test from 'node:test';
import assert from 'node:assert/strict';
import {
  pickSmacnaGauge,
  calculateDuctEstimate,
  validatePhoneNumber,
  buildCalculatorWhatsAppUrl,
  buildRfqWhatsAppUrl,
} from './calculator';

test('SMACNA gauge picker handles standard brackets and gap rules up to 500 Pa', () => {
  assert.deepEqual(pickSmacnaGauge(400, 'upTo500Pa'), { thicknessMm: 0.7, gauge: '24 GA' });
  assert.deepEqual(pickSmacnaGauge(600, 'upTo500Pa'), { thicknessMm: 0.7, gauge: '24 GA' });
  // Gap 601-720 mm -> next thicker step (0.8 mm / 22 GA)
  assert.deepEqual(pickSmacnaGauge(650, 'upTo500Pa'), { thicknessMm: 0.8, gauge: '22 GA' });
  assert.deepEqual(pickSmacnaGauge(800, 'upTo500Pa'), { thicknessMm: 0.8, gauge: '22 GA' });
  assert.deepEqual(pickSmacnaGauge(1220, 'upTo500Pa'), { thicknessMm: 0.8, gauge: '22 GA' });
  assert.deepEqual(pickSmacnaGauge(1500, 'upTo500Pa'), { thicknessMm: 1.0, gauge: '20 GA' });
  // Gap 2031-2400 mm -> next thicker step (1.2 mm / 18 GA)
  assert.deepEqual(pickSmacnaGauge(2100, 'upTo500Pa'), { thicknessMm: 1.2, gauge: '18 GA' });
  assert.deepEqual(pickSmacnaGauge(2600, 'upTo500Pa'), { thicknessMm: 1.2, gauge: '18 GA' });
});

test('SMACNA gauge picker handles > 500 Pa brackets', () => {
  assert.deepEqual(pickSmacnaGauge(450, 'over500Pa'), { thicknessMm: 0.8, gauge: '22 GA' });
  assert.deepEqual(pickSmacnaGauge(700, 'over500Pa'), { thicknessMm: 1.0, gauge: '20 GA' });
  assert.deepEqual(pickSmacnaGauge(1000, 'over500Pa'), { thicknessMm: 1.2, gauge: '18 GA' });
  assert.deepEqual(pickSmacnaGauge(1800, 'over500Pa'), { thicknessMm: 1.5, gauge: '16 GA' });
});

test('Rectangular duct calculation matches SMACNA + weight + +/-15% EGP range', () => {
  // 800 x 500 mm, L = 10 m, galvanized (95 EGP/kg), straight, qty 2
  // Longest side = 800 mm -> 0.8 mm (22 GA)
  // Area per unit = 2 * (0.8 + 0.5) * 10 = 26 m2
  // Weight per unit = 26 * 0.8 * 7.85 * 1.0 * 1.10 = 179.608 kg
  // Total weight = 359.216 kg
  // Base price = 359.216 * 95 = 34,125.52 EGP
  const result = calculateDuctEstimate({
    shape: 'rectangular',
    widthMm: '800',
    heightMm: '500',
    diameterMm: '500',
    lengthM: '10',
    material: 'galvanized',
    pressureClass: 'upTo500Pa',
    fittings: 'straight',
    quantity: '2',
  });

  assert.equal(result.valid, true);
  assert.equal(result.gauge?.thicknessMm, 0.8);
  assert.ok(Math.abs(result.areaPerUnitM2 - 26) < 0.0001);
  assert.ok(Math.abs(result.totalWeightKg - 359.216) < 0.001);
  assert.equal(result.minPriceEgp, Math.round(34125.52 * 0.85));
  assert.equal(result.maxPriceEgp, Math.round(34125.52 * 1.15));
});

test('Round duct with fittings and aluminum density computes accurately', () => {
  const result = calculateDuctEstimate({
    shape: 'round',
    widthMm: '500',
    heightMm: '500',
    diameterMm: '500',
    lengthM: '10',
    material: 'aluminum',
    pressureClass: 'upTo500Pa',
    fittings: 'withFittings',
    quantity: '1',
  });

  assert.equal(result.valid, true);
  assert.equal(result.gauge?.thicknessMm, 0.7);
  const expectedArea = Math.PI * 0.5 * 10;
  const expectedWeight = expectedArea * 0.7 * 2.70 * 1.3 * 1.1;
  assert.ok(Math.abs(result.areaPerUnitM2 - expectedArea) < 0.0001);
  assert.ok(Math.abs(result.totalWeightKg - expectedWeight) < 0.001);
});

test('Empty, invalid, non-positive, fractional, and extreme inputs return granular validation errors without throwing', () => {
  const result = calculateDuctEstimate({
    shape: 'rectangular',
    widthMm: '   ',
    heightMm: '-100',
    diameterMm: '0',
    lengthM: 'abc',
    material: 'galvanized',
    pressureClass: 'upTo500Pa',
    fittings: 'straight',
    quantity: '0',
  });

  assert.equal(result.valid, false);
  assert.equal(result.errors.widthMm, 'required');
  assert.equal(result.errors.heightMm, 'positiveNumber');
  assert.equal(result.errors.lengthM, 'invalidNumber');
  assert.equal(result.errors.quantity, 'positiveNumber');

  const extremeResult = calculateDuctEstimate({
    shape: 'round',
    widthMm: '500',
    heightMm: '500',
    diameterMm: '999999999',
    lengthM: '0.01',
    material: 'stainless',
    pressureClass: 'over500Pa',
    fittings: 'withFittings',
    quantity: '2.5',
  });

  assert.equal(extremeResult.valid, false);
  assert.equal(extremeResult.errors.diameterMm, 'dimensionRange');
  assert.equal(extremeResult.errors.lengthM, 'lengthRange');
  assert.equal(extremeResult.errors.quantity, 'quantityInteger');

  const tinyDimResult = calculateDuctEstimate({
    shape: 'rectangular',
    widthMm: '10',
    heightMm: '500',
    diameterMm: '500',
    lengthM: '100000',
    material: 'black',
    pressureClass: 'upTo500Pa',
    fittings: 'straight',
    quantity: '50000',
  });

  assert.equal(tinyDimResult.valid, false);
  assert.equal(tinyDimResult.errors.widthMm, 'dimensionRange');
  assert.equal(tinyDimResult.errors.lengthM, 'lengthRange');
  assert.equal(tinyDimResult.errors.quantity, 'quantityRange');
});

test('Phone validation accepts valid Egyptian/international numbers and rejects invalid ones', () => {
  assert.equal(validatePhoneNumber('01123686360'), true);
  assert.equal(validatePhoneNumber('+20 112 368 6360'), true);
  assert.equal(validatePhoneNumber('01001234567'), true);
  assert.equal(validatePhoneNumber('12345'), false);
  assert.equal(validatePhoneNumber('011236863'), false); // 9 digits invalid for 01x
  assert.equal(validatePhoneNumber('abc1234567'), false);
  assert.equal(validatePhoneNumber(''), false);
});

test('WhatsApp builders encode target company number and inputs', () => {
  const calc = calculateDuctEstimate({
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
  const calcUrl = buildCalculatorWhatsAppUrl(
    {
      shape: 'rectangular',
      widthMm: '800',
      heightMm: '500',
      diameterMm: '500',
      lengthM: '10',
      material: 'galvanized',
      pressureClass: 'upTo500Pa',
      fittings: 'straight',
      quantity: '1',
    },
    calc
  );
  assert.ok(calcUrl.startsWith('https://wa.me/201123686360?text='));
  assert.ok(decodeURIComponent(calcUrl).includes('800 × 500 مم'));

  const calcUrlEn = buildCalculatorWhatsAppUrl(
    {
      shape: 'rectangular',
      widthMm: '800',
      heightMm: '500',
      diameterMm: '500',
      lengthM: '10',
      material: 'galvanized',
      pressureClass: 'upTo500Pa',
      fittings: 'straight',
      quantity: '1',
    },
    calc,
    'en'
  );
  assert.ok(decodeURIComponent(calcUrlEn).includes('800 × 500 mm'));
  assert.ok(decodeURIComponent(calcUrlEn).includes('Galvanized Steel'));

  const rfqUrl = buildRfqWhatsAppUrl({
    name: 'م. طارق',
    company: 'أوراسكوم',
    phone: '01123686360',
    productNameAr: 'مجاري هواء دائرية حلزونية',
    specs: '500 م طولي',
    city: 'القاهرة الجديدة',
  });
  assert.ok(rfqUrl.startsWith('https://wa.me/201123686360?text='));
  assert.ok(decodeURIComponent(rfqUrl).includes('مجاري هواء دائرية حلزونية'));

  const rfqUrlEn = buildRfqWhatsAppUrl(
    {
      name: 'Eng. Tarek',
      company: 'Orascom',
      phone: '01123686360',
      productNameAr: 'Spiral Round Ducts',
      specs: '500 linear meters',
      city: 'New Cairo',
    },
    'en'
  );
  assert.ok(decodeURIComponent(rfqUrlEn).includes('Spiral Round Ducts'));
  assert.ok(decodeURIComponent(rfqUrlEn).includes('New Request for Quotation'));
});
