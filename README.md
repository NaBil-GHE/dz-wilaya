# DZ-WILAYA 🇩🇿

[![CI](https://github.com/NaBil-GHE/dz-wilaya/actions/workflows/ci.yml/badge.svg)](https://github.com/NaBil-GHE/dz-wilaya/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Lightweight, zero-dependency JavaScript & TypeScript library for querying, searching, and validating all **69 Algerian Wilayas** (provinces) — supporting both CommonJS (`require`) and ES Modules (`import`) with accent-insensitive and Arabic search.

## Installation

```bash
npm install dz-wilaya
```

## Usage

### CommonJS

```javascript
const {
  getAllWilayas,
  getWilayaByCode,
  getWilayaByName,
  searchWilayas,
  validateWilayaCode,
} = require('dz-wilaya');

const algiers = getWilayaByCode(16); // or "16"
// { code: "16", name: "Alger", ar_name: "الجزائر", region: "Nord", capital: "Alger", codePostal: "16000" }

const bejaia = getWilayaByName('Bejaia'); // Accent- and case-insensitive -> Béjaïa (06)
const matches = searchWilayas('وهر');      // Arabic search -> [ Oran (31) ]
```

### ES Modules / TypeScript

```typescript
import { getWilayaByCode, getRegions, type Wilaya } from 'dz-wilaya';

const oran: Wilaya | undefined = getWilayaByCode('31');
const regions: string[] = getRegions();
```

## API Reference

| Function | Description | Returns |
| :--- | :--- | :--- |
| `getAllWilayas()` | Returns a copy of all 69 Algerian wilayas | `Wilaya[]` |
| `getWilayaByCode(code)` | Find a wilaya by 2-digit string or number (`5` → `"05"`) | `Wilaya \| undefined` |
| `getWilayaByName(name)` | Case- and accent-insensitive lookup (`"Bejaia"` → `"Béjaïa"`) | `Wilaya \| undefined` |
| `getWilayaByArName(arName)` | Exact Arabic name lookup (`"الجزائر"`, `"وهران"`) | `Wilaya \| undefined` |
| `getWilayasByRegion(region)` | Filter wilayas by region (case-insensitive) | `Wilaya[]` |
| `getRegions()` | List all unique region names in the dataset | `string[]` |
| `getWilayaByCapital(capital)` | Case- and accent-insensitive capital lookup | `Wilaya \| undefined` |
| `getWilayaByPostalCode(postal)` | Lookup by 5-digit postal code (string or number) | `Wilaya \| undefined` |
| `checkCodePostalWilayaMatch(code, postal)` | Strict boolean check matching wilaya code & postal code | `boolean` |
| `validateWilayaCode(code)` | Validates whether a code corresponds to an existing wilaya (`01`–`69`) | `boolean` |
| `searchWilayas(query)` | Search across code, French name, Arabic name, capital, and postal code | `Wilaya[]` |

## Testing

```bash
npm test
```

## Author

**Nabil GHENISSA** — [GitHub](https://github.com/NaBil-GHE) · [Portfolio](https://www.nabilll.tech)

## License

[MIT](LICENSE)
