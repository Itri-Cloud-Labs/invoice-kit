<div align="center">

<img src="https://raw.githubusercontent.com/Itri-Cloud-Labs/invoice-kit/main/site/public/favicon.svg" width="56" height="56" alt="">

# Invoice Kit

Typed factories that turn one object into a Moroccan business document as a PDF.

[![npm version](https://img.shields.io/npm/v/@ic-labs/invoice-kit)](https://www.npmjs.com/package/@ic-labs/invoice-kit) [![npm downloads](https://img.shields.io/npm/dm/@ic-labs/invoice-kit)](https://www.npmjs.com/package/@ic-labs/invoice-kit) [![CI](https://github.com/Itri-Cloud-Labs/invoice-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/Itri-Cloud-Labs/invoice-kit/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/npm/l/@ic-labs/invoice-kit)](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/packages/typescript/LICENSE)

[API](#api) · [Example](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/packages/typescript/examples/quick-start.mts) · [Sample PDFs](https://github.com/Itri-Cloud-Labs/invoice-kit/tree/main/site/public/samples) · [Changelog](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/packages/typescript/CHANGELOG.md)

</div>

Invoice Kit calculates line and document discounts, the taxable base, TVA, and totals; knows MAD, ICE, IF, RC, and RIB; validates input; and renders only the fields you give it. Labels are French by default, with Arabic (`ar-MA`) and a right-to-left layout built in.

## Installation

```bash
npm install @ic-labs/invoice-kit
```

Requires Node.js 18.17+, 20.3+, or 21+ (the range `sharp` supports). The package is ESM-only.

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

Save it as `quick-start.mts` and run `node quick-start.mts` (Node.js 22.18 or later runs TypeScript directly). It writes a one-page invoice with a total of 2.868,00 MAD: [see the output](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/packages/typescript/examples/invoice.pdf).

## Document types

| Factory | Document | Prices and totals | Sample |
| --- | --- | :---: | --- |
| `createInvoice` | Facture (invoice) | Yes | [facture.pdf](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/site/public/samples/facture.pdf) |
| `createQuote` | Devis (quote) | Yes | [devis.pdf](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/site/public/samples/devis.pdf) |
| `createPurchaseOrder` | Bon de commande (purchase order) | Yes | [bon-de-commande.pdf](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/site/public/samples/bon-de-commande.pdf) |
| `createDeliveryNote` | Bon de livraison (delivery note) | No | [bon-de-livraison.pdf](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/site/public/samples/bon-de-livraison.pdf) |
| `createReturnNote` | Bon de retour (return note) | No | [bon-de-retour.pdf](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/site/public/samples/bon-de-retour.pdf) |
| `createPriceRequest` | Demande de prix (price request) | No | [demande-de-prix.pdf](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/site/public/samples/demande-de-prix.pdf) |

All six factories take the same `DocumentInput`. Delivery notes, return notes, and price requests are quantity-only:

- item prices are optional and are normalized to `0`
- price columns, totals, and currency are not rendered
- `discounts`, `vatRate`, `paymentTerms`, and `bankInfo` are accepted but not rendered

Only `createPriceRequest` sets a default `title` (`Demande de prix`, or `طلب عرض أسعار` for `ar-MA`). Pass `title` to name the other documents.

## API

### Factories

```ts
createInvoice(input: DocumentInput): BusinessDocument
```

The other five factories have the same signature. Each validates `input`, computes line items and totals, and throws an `Error` naming the first invalid field.

### `BusinessDocument`

- `toJSON(): BusinessDocumentData` returns the normalized document, including computed `items` and `totals`.
- `toPDF(outputPathOrOptions?: string | PdfRenderOptions): Promise<Uint8Array>` renders the PDF, returns its bytes, and writes it to disk when you pass a path or `outputPath`.

```ts
const bytes = await invoice.toPDF();
await invoice.toPDF("./invoice.pdf");
await invoice.toPDF({ outputPath: "./invoice.pdf", fonts, spacing });
```

### `DocumentInput`

Every field is optional. A section that is not provided is not rendered.

| Field | Type | Notes |
| --- | --- | --- |
| `title` | `string` | Heading, such as `Facture` |
| `number` | `string` | Document number |
| `issueDate`, `dueDate` | `Date` | Rendered as `dd/MM/yyyy` |
| `issuer` | `Issuer` | Header block: a `Party` plus an optional `logo` URL |
| `seller` | `Party` | Selling entity shown in the body, separate from the issuer |
| `client` | `Party` | Customer or supplier |
| `items` | `LineItemInput[]` | Table rows; long tables continue across pages |
| `currency` | `string` | Shown in the PDF when set; amounts use `MAD` otherwise |
| `vatRate` | `number` | Decimal between `0` and `1`; defaults to `0.2` |
| `discounts` | `DiscountInput[]` | Document-level discounts |
| `paymentTerms` | `PaymentTerms` | `{ label, dueDate?, notes? }` |
| `bankInfo` | `BankInfo` | Local (RIB) or international (SWIFT/IBAN) transfer |
| `notes` | `string` | Free text below the bank details |
| `footer` | `string` | Centered at the bottom of the last page; `\n` for multiple lines. Defaults to the title and number |
| `colors` | `DocumentColors` | Hex palette overrides |
| `locale` | `"fr-MA" \| "ar-MA"` | Defaults to `fr-MA` |

```ts
interface Party {
  name?: string;
  addressLines?: string[];
  email?: string;
  phone?: string;
  city?: string;
  country?: string;
  taxId?: string;
  ice?: string;
  if?: string;
  rc?: string;
}

interface Issuer extends Party {
  logo?: string; // http(s) URL: PNG, JPEG, SVG, or WEBP
}

interface LineItemInput {
  name: string;
  quantity: number; // greater than 0
  unitPrice?: number; // or `price`; required for priced documents
  price?: number;
  unit?: string;
  description?: string;
  discountRate?: number; // 0.1 = 10%
}

interface DiscountInput {
  type: "percentage" | "fixed"; // percentage values are decimals: 0.02 = 2%
  value: number;
  label?: string;
}

type BankInfo =
  | { type: "local"; bankName: string; holderName: string; rib: string }
  | { type: "international"; bankName: string; holderName: string; swiftCode: string; iban: string };

interface DocumentColors {
  primary?: string; // header accent, table header, total row
  onPrimary?: string; // text on primary
  text?: string;
  metaText?: string;
  mutedText?: string; // section labels
  border?: string;
  footerText?: string;
}
```

### Totals

For invoices, quotes, and purchase orders with at least one item, `toJSON().totals` contains `subtotal`, `discountTotal`, `taxableBase`, `vatAmount`, and `total`. Line discounts (`discountRate`) apply first, then document `discounts`, then VAT on the taxable base. Amounts are rounded to two decimals.

### Validation

Factories reject empty provided names, address lines, `number`, `title`, `currency`, or `footer`; non-positive quantities; priced items without `unitPrice` or `price`; negative prices; and, on priced documents, negative document `discounts` or a `vatRate` outside `0`–`1`. They also reject a non-`http(s)` logo URL, missing bank fields for the selected transfer type, and colors that are not hex values like `#173d73`. A line `discountRate` outside `0`–`1` is clamped.

### Logos

`issuer.logo` is fetched during `toPDF()`. PNG and JPEG are embedded directly; SVG and WEBP are converted to PNG first. An unreachable or unsupported image makes `toPDF()` reject.

### Arabic

With `locale: "ar-MA"`, labels are Arabic and the page is mirrored so the issuer block, item column, and totals labels start on the right. Text follows the Unicode bidirectional algorithm, so mixed values such as `شركة الأطلس SARL`, phone numbers, RIBs, and amounts keep their reading order. Dates and amounts use Western digits.

The package embeds DejaVu Sans as a fallback, so Arabic renders without extra files, including Arabic values inside `fr-MA` documents. To use your own fonts, pass file paths, `Uint8Array`, or `ArrayBuffer` values:

```ts
await quote.toPDF({
  outputPath: "./devis-ar.pdf",
  fonts: {
    regular: "./fonts/NotoSansArabic-Regular.ttf",
    bold: "./fonts/NotoSansArabic-Bold.ttf"
  }
});
```

### Spacing

`toPDF({ spacing })` overrides individual layout gaps. Values are PDF points (72 points = 1 inch) and must be finite, non-negative numbers; omitted values keep their defaults. Larger values can push sections onto the next page.

| Option | Default | Controls |
| --- | ---: | --- |
| `issuerNameToDetails` | `10` | Issuer name to issuer details |
| `titleToMetadata` | `10` | Title to number/date |
| `metadataRowGap` | `7` | Between metadata rows |
| `headerToParties` | `30` (`34` quantity-only) | Header to seller/client section |
| `partyLabelToDetails` | `22` | Seller/client label to details |
| `partiesToTable` | `24` | Seller/client section to item table |
| `headerToTable` | `20` (`24` quantity-only) | Header to table when there are no parties |
| `tableToSummary` | `20` | Table to bank/totals row |
| `bankLabelToDetails` | `18` | Bank heading to details |
| `bankToNotes` | `16` | Bank details to notes |
| `notesLabelToDetails` | `18` | Notes heading to text |
| `detailLineGap` | `2` | Line spacing in issuer, party, bank, and table details |
| `tableHeaderHeight` | `28` | Item-table header height |
| `tableRowMinHeight` | `30` | Minimum item-row height |
| `tableRowVerticalPadding` | `16` | Vertical padding around wrapped row text |
| `tableTextTopPadding` | `9` | Text offset from the top of a row |
| `summaryRowHeight` | `26` | Height of each totals row |
| `summaryBottomGap` | `16` | Space below the bank/notes column |

### Other exports

The package also exports its types (`DocumentInput`, `BusinessDocumentData`, `PdfRenderOptions`, and the interfaces above), `computeLineItem`, `computeTotals`, `MOROCCO_DEFAULT_VAT_RATE`, and `getLabels(locale)`.

## Contributing

Development, testing, and release instructions live in the [repository README](https://github.com/Itri-Cloud-Labs/invoice-kit#development).

## License

[MIT](https://github.com/Itri-Cloud-Labs/invoice-kit/blob/main/packages/typescript/LICENSE)
