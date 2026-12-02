export function externalUrl(value?: string) {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url.href : undefined;
  } catch {
    return undefined;
  }
}

const commercialWhatsAppNumber = "5541996350420";
const commercialWhatsAppBaseUrl = `https://wa.me/${commercialWhatsAppNumber}`;
const commercialWhatsAppMessage = "Olá! Conheci a Polimads pelo site e gostaria de entender como vocês podem contribuir para o crescimento digital da minha marca.";
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const privacy = process.env.NEXT_PUBLIC_PRIVACY_URL?.trim();

export const siteConfig = {
  name: "Polimads",
  whatsappNumber: commercialWhatsAppNumber,
  email: email && /^[\w.!#$%&'*+/=?^_`{|}~-]+@[\w-]+(?:\.[\w-]+)+$/.test(email) ? email : undefined,
  instagram: externalUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  url: externalUrl(process.env.NEXT_PUBLIC_SITE_URL),
  privacy: externalUrl(privacy) ?? (privacy && /^\/(?![\\/])[^\s]*$/.test(privacy) ? privacy : undefined),
  whatsappMessage: commercialWhatsAppMessage,
};

export const whatsappHref = `${commercialWhatsAppBaseUrl}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

export const contactChannels = [
  { name: "WhatsApp", href: whatsappHref },
  { name: "Instagram", href: siteConfig.instagram },
  { name: "E-mail comercial", href: siteConfig.email ? `mailto:${encodeURIComponent(siteConfig.email).replace("%40", "@")}` : undefined },
];

export const contactChannelsId = "canais-de-contato";
export const commercialContactHref = whatsappHref;
