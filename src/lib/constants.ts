/**
 * Official Company Contact Constants for Rawasi Al-Omar
 * Can be configured via environment variables
 */
const DEFAULT_WHATSAPP_NUMBER = "966575999956";
const DEFAULT_WHATSAPP_DISPLAY = "+966 57 599 9956";

const rawWhatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
const displayWhatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || DEFAULT_WHATSAPP_DISPLAY;

export const OFFICIAL_CONTACT = {
  raw: rawWhatsappNumber,
  display: displayWhatsappNumber,
  local: rawWhatsappNumber.startsWith("966")
    ? `0${rawWhatsappNumber.slice(3)}`
    : "0575999956",
  email: "info@rawasialomar.sa",
  hqCity: "الطائف",
  location: "الطائف، المملكة العربية السعودية",
  telUrl: `tel:+${rawWhatsappNumber}`,
  whatsappBaseUrl: `https://wa.me/${rawWhatsappNumber}`,
  getWhatsappUrl: (text?: string) => {
    const num =
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
    if (!text) return `https://wa.me/${num}`;
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  },
};
