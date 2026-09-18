const test = require('node:test');
const assert = require('node:assert/strict');
const {
  getAllWilayas,
  getWilayaByCode,
  getWilayasByRegion,
  getWilayaByName,
  getWilayaByArName,
  getWilayaByCapital,
  getWilayaByPostalCode,
  checkCodePostalWilayaMatch,
  validateWilayaCode,
  searchWilayas,
  getRegions,
} = require('../src/index');

test('dataset integrity: all 69 wilayas have unique codes and 5-digit string postal codes', () => {
  const all = getAllWilayas();
  assert.equal(all.length, 69);

  const codes = new Set();
  for (const w of all) {
    assert.match(w.code, /^\d{2}$/, `Invalid code: ${w.code}`);
    assert.equal(typeof w.codePostal, 'string', `codePostal must be string for ${w.code}`);
    assert.match(w.codePostal, /^\d{5}$/, `Invalid postal code for ${w.code}: ${w.codePostal}`);
    assert.ok(w.name.length > 0);
    assert.ok(w.ar_name.length > 0);
    assert.ok(w.region.length > 0);
    assert.ok(w.capital.length > 0);
    assert.equal(codes.has(w.code), false, `Duplicate code: ${w.code}`);
    codes.add(w.code);
  }
});

test('getAllWilayas returns defensive copy', () => {
  const copy = getAllWilayas();
  copy.pop();
  copy[0].name = 'Mutated';
  assert.equal(getAllWilayas().length, 69);
  assert.equal(getWilayaByCode('01').name, 'Adrar');
});

test('getWilayaByCode supports strings, numbers, and leading-zero normalization', () => {
  assert.equal(getWilayaByCode('16').name, 'Alger');
  assert.equal(getWilayaByCode(5).name, 'Batna');
  assert.equal(getWilayaByCode('60').name, 'Barika');
  assert.equal(getWilayaByCode('99'), undefined);
  assert.equal(getWilayaByCode(null), undefined);
  assert.equal(getWilayaByCode(''), undefined);
});

test('getWilayaByName supports case-insensitive and accent-insensitive lookup', () => {
  assert.equal(getWilayaByName('alger').code, '16');
  assert.equal(getWilayaByName('Bejaia').code, '06');
  assert.equal(getWilayaByName('Béjaïa').code, '06');
  assert.equal(getWilayaByName('Tebessa').code, '12');
  assert.equal(getWilayaByName(undefined), undefined);
});

test('getWilayaByArName finds wilayas by Arabic name', () => {
  assert.equal(getWilayaByArName('وهران').code, '31');
  assert.equal(getWilayaByArName('بريكة').code, '60');
  assert.equal(getWilayaByArName(''), undefined);
});

test('getWilayasByRegion and getRegions work safely', () => {
  const regions = getRegions();
  assert.ok(regions.includes('Nord'));
  assert.ok(regions.includes('Sud'));
  assert.ok(getWilayasByRegion('nord').length > 0);
  assert.deepEqual(getWilayasByRegion(null), []);
});

test('getWilayaByCapital and getWilayaByPostalCode work for strings and numbers', () => {
  assert.equal(getWilayaByCapital('oran').code, '31');
  assert.equal(getWilayaByPostalCode('16000').code, '16');
  assert.equal(getWilayaByPostalCode(59000).code, '59');
  assert.equal(getWilayaByPostalCode('01000').code, '01');
  assert.equal(getWilayaByPostalCode(1000).code, '01');
});

test('checkCodePostalWilayaMatch returns strict boolean', () => {
  assert.strictEqual(checkCodePostalWilayaMatch('16', '16000'), true);
  assert.strictEqual(checkCodePostalWilayaMatch(59, 59000), true);
  assert.strictEqual(checkCodePostalWilayaMatch('16', '01000'), false);
  assert.strictEqual(checkCodePostalWilayaMatch('99', '99000'), false);
});

test('validateWilayaCode validates 01..69 accurately', () => {
  assert.strictEqual(validateWilayaCode('01'), true);
  assert.strictEqual(validateWilayaCode(5), true);
  assert.strictEqual(validateWilayaCode(69), true);
  assert.strictEqual(validateWilayaCode('70'), false);
  assert.strictEqual(validateWilayaCode('abc'), false);
  assert.strictEqual(validateWilayaCode(null), false);
});

test('searchWilayas matches by name, Arabic name, code, and postal code', () => {
  assert.ok(searchWilayas('beja').some((w) => w.code === '06'));
  assert.ok(searchWilayas('وهر').some((w) => w.code === '31'));
  assert.ok(searchWilayas('16000').some((w) => w.code === '16'));
  assert.deepEqual(searchWilayas(''), []);
});

test('ESM entrypoint exports the same API', async () => {
  const esm = await import('../src/index.mjs');
  assert.equal(esm.getWilayaByCode(31).name, 'Oran');
  assert.equal(esm.getAllWilayas().length, 69);
});
