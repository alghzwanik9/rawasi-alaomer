/**
 * Official Company Contact Constants for Rawasi Al-Omar
 * Can be configured via environment variables
 */
export const OFFICIAL_CONTACT = {
  raw: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "966538881885",
  display: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+966 53 888 1885",
  local: "0538881885",
  email: "info@rawasialomar.sa",
  telUrl: `tel:+${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "966538881885"}`,
  whatsappBaseUrl: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "966538881885"}`,
  getWhatsappUrl: (text?: string) => {
    const num = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "966538881885";
    if (!text) return `https://wa.me/${num}`;
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  },
};
