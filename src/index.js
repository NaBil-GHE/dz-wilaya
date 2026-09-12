const { wilayas } = require('./data');

function normalizeText(value) {
  if (typeof value !== 'string') return '';
  return value
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function normalizeCode(code) {
  if (code === null || code === undefined || code === '') return null;
  const codeStr = String(code).trim().padStart(2, '0');
  return /^\d{2}$/.test(codeStr) ? codeStr : null;
}

function normalizePostalCode(codePostal) {
  if (codePostal === null || codePostal === undefined || codePostal === '') return null;
  const postalStr = String(codePostal).trim().padStart(5, '0');
  return /^\d{5}$/.test(postalStr) ? postalStr : null;
}

function getAllWilayas() {
  return wilayas.map((w) => ({ ...w }));
}

function getWilayaByCode(code) {
  const normalized = normalizeCode(code);
  if (!normalized) return undefined;
  const match = wilayas.find((wilaya) => wilaya.code === normalized);
  return match ? { ...match } : undefined;
}

function getWilayasByRegion(region) {
  const target = normalizeText(region);
  if (!target) return [];
  return wilayas
    .filter((wilaya) => normalizeText(wilaya.region) === target)
    .map((w) => ({ ...w }));
}

function getWilayaByName(name) {
  const target = normalizeText(name);
  if (!target) return undefined;
  const match = wilayas.find((wilaya) => normalizeText(wilaya.name) === target);
  return match ? { ...match } : undefined;
}

function getWilayaByArName(arName) {
  if (typeof arName !== 'string') return undefined;
  const target = arName.trim();
  if (!target) return undefined;
  const match = wilayas.find((wilaya) => wilaya.ar_name === target);
  return match ? { ...match } : undefined;
}

function getWilayaByCapital(capital) {
  const target = normalizeText(capital);
  if (!target) return undefined;
  const match = wilayas.find((wilaya) => normalizeText(wilaya.capital) === target);
  return match ? { ...match } : undefined;
}

function getWilayaByPostalCode(codePostal) {
  const normalized = normalizePostalCode(codePostal);
  if (!normalized) return undefined;
  const match = wilayas.find((wilaya) => String(wilaya.codePostal) === normalized);
  return match ? { ...match } : undefined;
}

function checkCodePostalWilayaMatch(code, codePostal) {
  const wilaya = getWilayaByCode(code);
  const normalizedPostal = normalizePostalCode(codePostal);
  return Boolean(wilaya && normalizedPostal && String(wilaya.codePostal) === normalizedPostal);
}

function validateWilayaCode(code) {
  const normalized = normalizeCode(code);
  if (!normalized) return false;
  return wilayas.some((wilaya) => wilaya.code === normalized);
}

function searchWilayas(query) {
  if (query === null || query === undefined) return [];
  const raw = String(query).trim();
  if (!raw) return [];
  const norm = normalizeText(raw);

  return wilayas
    .filter(
      (w) =>
        w.code === raw.padStart(2, '0') ||
        w.code.includes(raw) ||
        String(w.codePostal).includes(raw) ||
        normalizeText(w.name).includes(norm) ||
        normalizeText(w.capital).includes(norm) ||
        w.ar_name.includes(raw)
    )
    .map((w) => ({ ...w }));
}

function getRegions() {
  return [...new Set(wilayas.map((w) => w.region))];
}

module.exports = {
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
};
