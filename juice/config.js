// Cafe WhatsApp number (India, +91). Change here only.
export const WHATSAPP_NUMBER = "918490926644";

export const waLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
