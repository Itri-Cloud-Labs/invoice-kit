<div align="center">

<img src="https://raw.githubusercontent.com/Itri-Cloud-Labs/invoice-kit/main/site/public/favicon.svg" width="56" height="56" alt="">

# Invoice Kit

Libraries that turn one object into a Moroccan business document as a PDF.

[![npm version](https://img.shields.io/npm/v/@ic-labs/invoice-kit)](https://www.npmjs.com/package/@ic-labs/invoice-kit) [![npm downloads](https://img.shields.io/npm/dm/@ic-labs/invoice-kit)](https://www.npmjs.com/package/@ic-labs/invoice-kit) [![CI](https://github.com/Itri-Cloud-Labs/invoice-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/Itri-Cloud-Labs/invoice-kit/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/npm/l/@ic-labs/invoice-kit)](./LICENSE)

[API docs](./packages/typescript/README.md#api) · [Example](./packages/typescript/examples/quick-start.mts) · [Sample PDFs](./site/public/samples) · [Changelog](./packages/typescript/CHANGELOG.md)

</div>

Invoice Kit generates Facture, Devis, Bon de commande, Bon de livraison, Bon de retour, and Demande de prix documents. It calculates discounts, TVA, and totals, knows MAD, ICE, IF, RC, and RIB, and labels documents in French or Arabic.

| Language | Package | Status |
| --- | --- | --- |
| TypeScript | [`@ic-labs/invoice-kit`](./packages/typescript) | Available on npm |
| Python | [`ic-labs-invoice-kit`](./packages/python) | Planned, not implemented |

Each language lives in its own package and is versioned and released on its own.

## Installation

```bash
npm install @ic-labs/invoice-kit
```

Requires Node.js 18.17+, 20.3+, or 21+.

## Quick start

```ts
import { createInvoice } from "@ic-labs/invoice-kit";

const invoice = createInvoice({
  title: "Facture",
  number: "FAC-2026-0412",
  issueDate: new Date("2026-10-05"),
  issuer: {
    name: "Atlas Papeterie SARL",
    addressLines: ["27 Rue Ibnou Mounir, Maarif"],
    city: "Casablanca",
    ice: "002734610000058"
  },
  client: {
    name: "Librairie Al Manar",
    addressLines: ["112 Avenue Mohammed V"],
    city: "Rabat"
  },
  items: [
    { name: "Papier A4 80 g", quantity: 40, unitPrice: 38, unit: "rame" },
    { name: "Tampon encreur bleu", quantity: 6, unitPrice: 145, unit: "piece" }
  ],
  vatRate: 0.2,
  paymentTerms: { label: "Paiement sous 30 jours" },
  bankInfo: {
    type: "local",
    bankName: "Attijariwafa Bank",
    holderName: "Atlas Papeterie SARL",
    rib: "007 780 0002734610000058 41"
  }
});

await invoice.toPDF("invoice.pdf");
```

Save it as `quick-start.mts` and run `node quick-start.mts` (Node.js 22.18 or later runs TypeScript directly). It writes [a one-page invoice](./packages/typescript/examples/invoice.pdf) with a total of 2.868,00 MAD.

## Document types

| Factory | Document | Prices and totals | Sample |
| --- | --- | :---: | --- |
| `createInvoice` | Facture (invoice) | Yes | [facture.pdf](./site/public/samples/facture.pdf) |
| `createQuote` | Devis (quote) | Yes | [devis.pdf](./site/public/samples/devis.pdf) |
| `createPurchaseOrder` | Bon de commande (purchase order) | Yes | [bon-de-commande.pdf](./site/public/samples/bon-de-commande.pdf) |
| `createDeliveryNote` | Bon de livraison (delivery note) | No | [bon-de-livraison.pdf](./site/public/samples/bon-de-livraison.pdf) |
| `createReturnNote` | Bon de retour (return note) | No | [bon-de-retour.pdf](./site/public/samples/bon-de-retour.pdf) |
| `createPriceRequest` | Demande de prix (price request) | No | [demande-de-prix.pdf](./site/public/samples/demande-de-prix.pdf) |

## API

Every factory takes a `DocumentInput` and returns a `BusinessDocument` with `toJSON()` and `toPDF()`. The [package README](./packages/typescript/README.md#api) documents every input field, validation rule, Arabic font option, and PDF spacing setting.

## Development

Install the TypeScript dependencies from the repository root:

```bash
npm run install:typescript
```

The root commands delegate to `packages/typescript`:

```bash
npm run typecheck:typescript
npm run build:typescript
npm run test:typescript   # builds, then runs the node:test suite
npm run smoke:typescript  # writes sample PDFs for manual inspection
npm run pack:typescript
```

CI runs the same typecheck, build, unit tests, smoke test, and pack dry run on every pull request.

### Website

The site in `site/` (Vite, React, Tailwind CSS v4) imports the totals, validation, and label modules from `packages/typescript/src`, so the figures and error messages on the page come from the library code.

```bash
npm run install:site
npm run dev:site
npm run build:site
```

The PDFs in `site/public/samples` are rendered by the built library. After changing the renderer or `site/src/demo/sample-data.js`, rebuild the package and regenerate them:

```bash
npm run build:typescript
npm run samples:site
```

### Releasing TypeScript

Releases publish to npm and create a GitHub Release. Ordinary pushes to `main` never publish.

1. Update `packages/typescript/package.json` and `packages/typescript/CHANGELOG.md` in a pull request.
2. Merge the pull request after CI passes.
3. Tag the merged commit as `typescript-v<version>` and push the tag.
4. Confirm the npm publication and the matching GitHub Release.

The tag version must match the package version, and the changelog must contain a non-empty `## <version>` section. Stable versions publish under npm's `latest` tag; prerelease versions publish under `next` and create a GitHub prerelease.

Publishing uses npm trusted publishing: the npm package must trust `.github/workflows/publish.yml` in this repository with the `npm` GitHub environment.

## License

[MIT](./LICENSE)
