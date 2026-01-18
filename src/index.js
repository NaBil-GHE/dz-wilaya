const {wilayas} = require('./data');

function getWilayaByCode(code) {
  return wilayas.find(wilaya => wilaya.code === code);
}
function getWilayasByRegion(region) {
  return wilayas.filter(wilaya => wilaya.region.toLowerCase() === region.toLowerCase());
}

function getAllWilayas() {
  return wilayas;
}
