export interface WhatsAppContact {
  id: string;
  label: string;
  displayNumber: string;
  rawNumber: string; // digits only with country code for wa.me
  url: string;
  role: string;
}

export const SITE_CONFIG = {
  brandName: "SATE TAICHAN PERINTIS",
  brandShort: "TAICHAN PERINTIS",
  tagline: "Bakar Arang Asli • Danau Marakash, Babelan",
  businessType: "Kuliner Jalanan Khas Indonesia",
  location: {
    area: "Danau Marakash",
    subdistrict: "Bahagia, Kecamatan Babelan",
    city: "Kabupaten Bekasi, Jawa Barat 17610",
    country: "Indonesia",
    fullAddress:
      "Danau Marakash, Bahagia, Kecamatan Babelan, Kabupaten Bekasi, Jawa Barat 17610, Indonesia",
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Danau+Marakash,+Bahagia,+Kecamatan+Babelan,+Kabupaten+Bekasi,+Jawa+Barat+17610",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Danau%20Marakash,%20Bahagia,%20Babelan,%20Kabupaten%20Bekasi&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  hours: {
    display: "Setiap Hari, 17:00–23:00 WIB",
    shortDisplay: "17:00–23:00 WIB",
    daysDisplay: "Buka Setiap Hari",
    openHourWib: 17,
    closeHourWib: 23,
  },
  links: {
    instagram: "https://www.instagram.com/taichanperintis/",
    instagramHandle: "@taichanperintis",
    grabFood:
      "https://food.grab.com/id/en/restaurant/sate-taichan-perintis-bahagia-delivery/6-C6MJLB3CA3NKWE",
  },
  whatsappContacts: [
    {
      id: "wa-1",
      label: "WhatsApp Admin 1",
      displayNumber: "+62 852-1080-5773",
      rawNumber: "6285210805773",
      url: "https://wa.me/6285210805773",
      role: "Info Kedai & Katering",
    },
    {
      id: "wa-2",
      label: "WhatsApp Admin 2",
      displayNumber: "+62 856-9746-7116",
      rawNumber: "6285697467116",
      url: "https://wa.me/6285697467116",
      role: "Pesanan Besar & Acara",
    },
  ] satisfies WhatsAppContact[],
  images: {
    hero: "/images/hero/hero-taichan.jpg",
    atmosphere: "/images/atmosphere/night-atmosphere.jpg",
    beverages: "/images/menu/beverages.jpg",
    oishiiKumaMentai: "/images/packages/oishii-kuma-mentai.jpg",
  },
} as const;
