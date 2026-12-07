/** Monitored business mailbox for project enquiries, separate from recruitment. */
export const SALES_EMAIL = "theplotarmour@gmail.com";

/** Business WhatsApp number, with the India country code wa.me requires. */
export const WHATSAPP_NUMBER = "918744069597";
export const WHATSAPP_DISPLAY = "+91 87440 69597";

export const whatsappLink = (message?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

/** Public business registrations, as shown on the certificates. */
export const REGISTRATIONS = [
  "PlotArmour is an MSME (Udyam) registered micro enterprise: UDYAM-DL-09-0039398",
  "GSTIN: 07TQDPS9711L1ZT",
  "Importer-Exporter Code holder",
];
