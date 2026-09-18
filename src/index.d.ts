export interface Wilaya {
  code: string;
  name: string;
  ar_name: string;
  region: string;
  capital: string;
  codePostal: string;
}

export function getAllWilayas(): Wilaya[];
export function getWilayaByCode(code: string | number): Wilaya | undefined;
export function getWilayasByRegion(region: string): Wilaya[];
export function getWilayaByName(name: string): Wilaya | undefined;
export function getWilayaByArName(arName: string): Wilaya | undefined;
export function getWilayaByCapital(capital: string): Wilaya | undefined;
export function getWilayaByPostalCode(codePostal: string | number): Wilaya | undefined;
export function checkCodePostalWilayaMatch(code: string | number, codePostal: string | number): boolean;
export function validateWilayaCode(code: string | number): boolean;
export function searchWilayas(query: string | number): Wilaya[];
export function getRegions(): string[];
