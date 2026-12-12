// Numéros WhatsApp publics de ToumaiLearn (format international).
// Bot Miroir Darija, à ajouter aux groupes de promo : NEXT_PUBLIC_BOT_WHATSAPP sur Vercel, sinon le numéro fourni le 10/12/2026.
export const BOT_WHATSAPP = (process.env.NEXT_PUBLIC_BOT_WHATSAPP || "+212 675437304").trim();
// Support (questions, bugs, paiement, annales) : un numéro lu par une personne, distinct du bot.
// NEXT_PUBLIC_SUPPORT_WHATSAPP sur Vercel pour le changer sans toucher au code.
export const SUPPORT_WHATSAPP = (process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || "+212 672951255").trim();
export const lienWhatsApp = (numero: string, texte: string) => `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(texte)}`;
// Lien direct vers le support, message pré-rempli (marche aussi sans compte).
export const lienSupport = (texte = "Bonjour, j'ai besoin d'aide sur ToumaiLearn : ") => lienWhatsApp(SUPPORT_WHATSAPP, texte);
