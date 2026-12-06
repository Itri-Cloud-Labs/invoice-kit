# Changelog

All notable changes to this project will be documented in this file.

## 0.4.1

- Correct taxable bases and totals for full and 75% line discounts, including stacked document discounts
- Preserve fractional VAT percentages in PDF labels

## 0.4.0

- Render Arabic text in reading order: lines are reordered with the Unicode bidirectional algorithm and shaped as whole runs, fixing reversed word order, misplaced spaces, and reversed digits
- Keep phone numbers, RIBs, references, and amounts intact inside right-to-left lines, and mirror brackets
- Mirror the page layout for `ar-MA` documents so the issuer, item column, and totals labels start on the right
- Format `ar-MA` dates with Western digits, matching amounts and Moroccan usage
- Size the totals amount column to its content and grow totals rows for wrapped labels instead of clipping them
- Draw Arabic content in `fr-MA` documents with the bundled DejaVu Sans fallback instead of unreadable glyphs
- Add `phone`, `email`, and `listSeparator` to `TemplateLabels`, localize them in Arabic, and correct the `الأساس` spelling
- Keep unbroken runs (long emails, references, units) inside their column by splitting words wider than the available width
- Continue Arabic text blocks that exceed a page onto a new page instead of drawing below the page edge
- Flow item rows taller than a page across pages: every cell continues on the next page, the table header and border repeat, and the text stops above the reserved footer area
- Reject layouts that cannot fit a single table line on a page (an extreme `spacing.detailLineGap` or footer) instead of adding pages forever
- Fall back to the bundled font when any character in a run is missing, not only the first one

## 0.3.2

- Preserve row padding when long item names wrap across multiple lines
- Reserve multiline footer space from item tables, totals, and notes
- Keep item tables below header logos and make footer placement independent of preceding content

## 0.3.1-test.3

- Match the npm trusted publisher's canonical GitHub repository identity
- Follow npm's supported GitHub Actions setup for OIDC publication

## 0.3.1-test.2

- Verify npm trusted publishing without token authentication injected by `actions/setup-node`

## 0.3.1-test.1

- Exercise the tag-based npm trusted publishing and GitHub Release workflow

## 0.3.0

- Add `createPriceRequest` for generating Moroccan `Demande de prix` documents
- Render price requests with product and quantity columns only, normalizing supplied monetary fields to zero and omitting totals
- Provide localized default titles in French (`Demande de prix`) and Arabic (`طلب عرض أسعار`), while allowing custom titles
- Cover price-request normalization, localization, PDF wrapping, row expansion, and overlap prevention

## 0.2.1

- Preserve complete product names in delivery and return notes by wrapping long item labels instead of shortening them with an ellipsis
- Expand stock-movement rows to fit wrapped labels and keep subsequent rows from overlapping
- Add regression coverage for long product names across every supported document type

## 0.1.15

- Give issuer metadata, seller/client details, bank information, item tables, notes, and totals a more generous vertical rhythm
- Increase table and summary row padding while preserving one-page output for standard invoices and automatic pagination for longer documents
- Place bank details below the item table, aligned beside the totals summary instead of pushing it downward
- Allow every major PDF spacing value to be overridden through `toPDF({ spacing })` while retaining the current layout as the default

## 0.1.14

- Use a vendored, self-contained PDFKit runtime with embedded built-in font metrics so ESM server bundles do not depend on CommonJS `__dirname` or PDFKit asset files
- Embed the DejaVu Sans Arabic fallback fonts as runtime bytes so PDF generation does not depend on resolving font files from `node_modules`
- Accept custom PDF fonts as filesystem paths, `Uint8Array` values, or `ArrayBuffer` values

## 0.1.13

- Add Moroccan-style `Bon de retour` support with its own factory, localized title, and quantity-only PDF rendering
- Treat return notes like delivery notes for validation and totals by omitting financial output and normalizing pricing to zero

## 0.1.12

- Fix wrapped issuer names so header details start below the rendered issuer title without overlapping

## 0.1.11

- Add remote logo conversion for SVG and WEBP sources so `issuer.logo` is no longer limited to PNG and JPEG
- Bundle an Arabic-capable DejaVu Sans fallback so Arabic PDFs render without requiring user-supplied font files

## 0.1.10

- Add broader automated behavior tests for delivery-note normalization, sparse documents, bank-field validation, and remote logo format failures
- Harden string validation so missing required string fields now raise library errors instead of raw runtime `TypeError`s

## 0.1.9

- Add automated unit tests for totals, validation, sparse documents, delivery note normalization, and pagination
- Add multi-page item table rendering with repeated table headers on new pages
- Extract shared PDF renderer helpers and add automatic fallback discovery for common Arabic system fonts

## 0.1.8

- Add optional document color customization with named palette slots for accents, text, borders, and footer text
- Validate color overrides as hex values and document the new `colors` module in the README

## 0.1.7

- Add a small overall spacing increase across document metadata, party sections, and trailing notes areas
- Keep delivery notes roomier while also giving invoices, quotes, and purchase orders more breathing room

## 0.1.6

- Increase delivery note header, party section, and table spacing for a roomier layout
- Slightly enlarge delivery note logo fit while keeping financial documents compact

## 0.1.1

- Improve PDF pagination to avoid wasteful extra pages in common document layouts
- Update publish automation to skip cleanly when npm auth is not configured

## 0.1.0

- Initial release of `@ic-labs/invoice-kit`
- Support for invoices, quotes, purchase orders, and delivery notes
- Moroccan business fields and VAT defaults
- PDF rendering with remote logo URL support for PNG/JPEG
- French and Arabic labels
