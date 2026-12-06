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
