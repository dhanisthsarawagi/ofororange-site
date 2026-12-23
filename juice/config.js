// Owner-provided WhatsApp number (India, +91). Change here only.
export const WHATSAPP_NUMBER = "918154002600";

export const waLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
