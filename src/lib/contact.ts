// Numéros WhatsApp publics de ToumaiLearn (format international).
// Bot Miroir Darija, à ajouter aux groupes de promo : NEXT_PUBLIC_BOT_WHATSAPP sur Vercel, sinon le numéro fourni le 10/12/2026.
export const BOT_WHATSAPP = (process.env.NEXT_PUBLIC_BOT_WHATSAPP || "+212 675437304").trim();
// Support : NEXT_PUBLIC_SUPPORT_WHATSAPP, sinon le même numéro.
export const SUPPORT_WHATSAPP = (process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || BOT_WHATSAPP).trim();
export const lienWhatsApp = (numero: string, texte: string) => `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(texte)}`;
