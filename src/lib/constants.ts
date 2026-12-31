/**
 * Official Company Contact Constants for Rawasi Al-Omar
 * Can be configured via environment variables
 */
const DEFAULT_WHATSAPP_NUMBER = "966920020491";
const DEFAULT_WHATSAPP_DISPLAY = "920020491";

const rawWhatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
const displayWhatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || DEFAULT_WHATSAPP_DISPLAY;
const localWhatsappNumber = rawWhatsappNumber.startsWith("966")
  ? rawWhatsappNumber.slice(3).startsWith("9200")
    ? rawWhatsappNumber.slice(3)
    : `0${rawWhatsappNumber.slice(3)}`
  : rawWhatsappNumber;

export const OFFICIAL_CONTACT = {
  raw: rawWhatsappNumber,
  display: displayWhatsappNumber,
  local: localWhatsappNumber,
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
