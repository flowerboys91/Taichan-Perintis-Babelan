export interface SateMenuItem {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  portion: string;
  description: string;
  badge?: string;
  spiceNote: string;
  image: string;
  imageAlt: string;
  hasPosterText?: boolean;
}

export type BeverageCategory = "Semua" | "Kopi & Andalan" | "Teh & Susu" | "Segar & Lainnya";

export interface BeverageItem {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  category: Exclude<BeverageCategory, "Semua">;
  note: string;
  featured?: boolean;
}

export interface SpecialPackageItem {
  id: string;
  name: string;
  contents: string;
  price: number;
  priceLabel: string;
  tag: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  hasPosterText?: boolean;
}

export const SATE_MENU_NOTE =
  "Porsi reguler Sate Taichan sudah termasuk bumbu pelengkap, jeruk limau, bawang goreng, dan sambal. Tambah sambal gratis!";

export const SATE_MENU: SateMenuItem[] = [
  {
    id: "sate-daging",
    name: "Sate Taichan Daging (Paha)",
    price: 25000,
    priceLabel: "Rp25.000",
    portion: "10 tusuk",
    badge: "Terlaris",
    spiceNote: "Sambal Taichan + Limau",
    description:
      "Potongan daging paha ayam pilihan yang empuk dan gurih, dimarinasi bawang putih dan jeruk nipis lalu dibakar di atas bara arang hingga harum menggoda.",
    image: "/images/menu/sate-taichan-reguler.jpg",
    imageAlt:
      "Sate Taichan Perintis Paha 10 tusuk dengan bawang goreng, sambal taichan, garam, dan jeruk limau",
    hasPosterText: true,
  },
  {
    id: "sate-kulit",
    name: "Sate Taichan Kulit",
    price: 25000,
    priceLabel: "Rp25.000",
    portion: "10 tusuk",
    badge: "Favorit",
    spiceNote: "Gurih Renyah",
    description:
      "Kulit ayam berbumbu gurih yang dibakar garing di luar namun tetap kenyal di dalam, makin nikmat dengan perasan limau segar dan sambal pedas.",
    image: "/images/menu/sate-taichan-reguler.jpg",
    imageAlt:
      "Sate Taichan Perintis Kulit 10 tusuk dengan bawang goreng, sambal taichan, garam, dan jeruk limau",
    hasPosterText: true,
  },
  {
    id: "sate-campur",
    name: "Sate Taichan Campur",
    price: 25000,
    priceLabel: "Rp25.000",
    portion: "5 daging + 5 kulit",
    badge: "Seimbang",
    spiceNote: "2 Tekstur dalam 1 Porsi",
    description:
      "Kombinasi pas 5 tusuk daging paha empuk dan 5 tusuk kulit renyah dalam satu porsi lengkap dengan taburan bawang goreng.",
    image: "/images/menu/sate-taichan-reguler.jpg",
    imageAlt:
      "Sate Taichan Perintis Campur 10 tusuk dengan bawang goreng, sambal taichan, garam, dan jeruk limau",
    hasPosterText: true,
  },
  {
    id: "sate-mentai",
    name: "Sate Taichan Mentai",
    price: 30000,
    priceLabel: "Rp30.000",
    portion: "10 tusuk",
    badge: "Andalan",
    spiceNote: "Saus Mentai Bakar Lembut",
    description:
      "Sate taichan bakar arang disiram saus mentai lembut yang dipanggang api hingga harum, dilengkapi taburan nori, wijen sangrai, dan sambal terpisah.",
    image: "/images/menu/sate-mentai.jpg",
    imageAlt:
      "Sate Taichan Mentai dengan saus mentai lembut bakar api, nori, wijen, dan sambal",
    hasPosterText: true,
  },
  {
    id: "lontong",
    name: "Lontong",
    price: 3000,
    priceLabel: "Rp3.000",
    portion: "1 porsi",
    spiceNote: "Pelengkap Kenyang",
    description:
      "Lontong padat lembut berbalut aroma daun pisang yang pas disantap bareng sate taichan panas dan sambal pedas.",
    image: "/images/menu/lontong.jpg",
    imageAlt: "Lontong daun pisang potongan rapi disajikan di piring gelap",
    hasPosterText: true,
  },
];

export const BEVERAGE_CATEGORIES: BeverageCategory[] = [
  "Semua",
  "Kopi & Andalan",
  "Teh & Susu",
  "Segar & Lainnya",
];

export const BEVERAGES: BeverageItem[] = [
  {
    id: "coffee-bear",
    name: "Coffee Bear",
    price: 15000,
    priceLabel: "Rp15.000",
    category: "Kopi & Andalan",
    note: "Minuman kopi susu andalan favorit pasangan sate pedas",
    featured: true,
  },
  {
    id: "milo",
    name: "Milo",
    price: 8000,
    priceLabel: "Rp8.000",
    category: "Teh & Susu",
    note: "Cokelat malt dingin atau hangat yang lembut dan nikmat",
  },
  {
    id: "teh-tarik",
    name: "Teh Tarik",
    price: 7000,
    priceLabel: "Rp7.000",
    category: "Teh & Susu",
    note: "Teh susu pekat berbusa lembut khas kedai malam",
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    price: 7000,
    priceLabel: "Rp7.000",
    category: "Kopi & Andalan",
    note: "Paduan matcha lembut dan susu segar dingin",
    featured: true,
  },
  {
    id: "good-day",
    name: "Good Day",
    price: 7000,
    priceLabel: "Rp7.000",
    category: "Kopi & Andalan",
    note: "Kopi instan lembut praktis pelepas kantuk",
  },
  {
    id: "nutrisari",
    name: "Nutrisari",
    price: 5000,
    priceLabel: "Rp5.000",
    category: "Segar & Lainnya",
    note: "Minuman jeruk segar penyeimbang rasa pedas sambal",
  },
  {
    id: "susu-putih",
    name: "Susu Putih",
    price: 5000,
    priceLabel: "Rp5.000",
    category: "Teh & Susu",
    note: "Susu manis lembut pereda pedas alami",
  },
  {
    id: "teh-manis",
    name: "Teh Manis",
    price: 5000,
    priceLabel: "Rp5.000",
    category: "Teh & Susu",
    note: "Es teh manis atau hangat klasik teman nongkrong",
    featured: true,
  },
  {
    id: "kapal-api",
    name: "Kapal Api",
    price: 5000,
    priceLabel: "Rp5.000",
    category: "Kopi & Andalan",
    note: "Kopi hitam mantap aroma kuat",
  },
  {
    id: "teh-tawar",
    name: "Teh Tawar",
    price: 4000,
    priceLabel: "Rp4.000",
    category: "Teh & Susu",
    note: "Seduhan teh ringan tanpa gula (dingin/hangat)",
  },
  {
    id: "air-mineral",
    name: "Air Mineral",
    price: 4000,
    priceLabel: "Rp4.000",
    category: "Segar & Lainnya",
    note: "Air mineral botolan dingin atau suhu ruang",
  },
  {
    id: "jasjus",
    name: "Jasjus",
    price: 3000,
    priceLabel: "Rp3.000",
    category: "Segar & Lainnya",
    note: "Minuman buah dingin ramah di kantong",
  },
  {
    id: "tea-jus",
    name: "Tea Jus",
    price: 3000,
    priceLabel: "Rp3.000",
    category: "Segar & Lainnya",
    note: "Es teh rasa segar pilihan hemat",
  },
  {
    id: "es-batu",
    name: "Es Batu",
    price: 1000,
    priceLabel: "Rp1.000",
    category: "Segar & Lainnya",
    note: "Tambahan es batu ekstra segar",
  },
];

export const SPECIAL_PACKAGES: SpecialPackageItem[] = [
  {
    id: "oishii-kuma-set",
    name: "Oishii Kuma Set",
    contents: "1 sate + 1 lontong + 1 Coffee Bear",
    price: 40000,
    priceLabel: "Rp40.000",
    tag: "Paket Andalan",
    description:
      "Paket lengkap favorit pecinta taichan dan kopi susu andalan Coffee Bear dalam satu set praktis.",
    image: "/images/packages/oishii-kuma-set.jpg",
    imageAlt: "Oishii Kuma Set Original berisi 1 sate taichan 10 tusuk, 1 lontong, dan 1 Coffee Bear",
    highlights: ["1 Porsi Sate Taichan", "1 Lontong", "1 Coffee Bear"],
    hasPosterText: true,
  },
  {
    id: "oishii-kuma-mentai",
    name: "Oishii Kuma Mentai",
    contents: "1 sate mentai + 1 lontong + 1 Coffee Bear",
    price: 45000,
    priceLabel: "Rp45.000",
    tag: "Paling Dicari",
    description:
      "Nikmatnya Sate Taichan Mentai berlimpah saus lembut bakar api dipasangkan dengan lontong dan segarnya Coffee Bear.",
    image: "/images/packages/oishii-kuma-mentai.jpg",
    imageAlt: "Oishii Kuma Mentai berisi 1 sate mentai, 1 lontong, dan 1 Coffee Bear",
    highlights: ["1 Sate Taichan Mentai", "1 Lontong", "1 Coffee Bear"],
    hasPosterText: true,
  },
  {
    id: "paket-single",
    name: "Paket Single",
    contents: "1 sate + 1 es teh manis",
    price: 30000,
    priceLabel: "Rp30.000",
    tag: "Pas Untuk Sendiri",
    description:
      "Pilihan simpel untuk makan malam cepat: 10 tusuk sate taichan panas lengkap dengan es teh manis segar.",
    image: "/images/packages/paket-single.jpg",
    imageAlt: "Paket Single berisi 1 sate taichan 10 tusuk, 1 lontong, dan 1 es teh manis",
    highlights: ["1 Porsi Sate Taichan", "1 Es Teh Manis"],
    hasPosterText: true,
  },
  {
    id: "paket-berdua",
    name: "Paket Berdua",
    contents: "2 sate + 2 lontong + 2 es teh manis",
    price: 60000,
    priceLabel: "Rp60.000",
    tag: "Hemat Berpasangan",
    description:
      "Makan malam bareng pasangan atau sahabat jadi lebih puas dan hemat dengan porsi lengkap untuk dua orang.",
    image: "/images/packages/paket-berdua.jpg",
    imageAlt: "Paket Berdua berisi 2 sate taichan 10 tusuk, 2 lontong, dan 2 es teh manis",
    highlights: ["2 Porsi Sate Taichan", "2 Lontong", "2 Es Teh Manis"],
    hasPosterText: true,
  },
  {
    id: "paket-nongkrong",
    name: "Paket Nongkrong",
    contents: "4 sate + 4 lontong + 4 es teh manis",
    price: 120000,
    priceLabel: "Rp120.000",
    tag: "Rame-Rame",
    description:
      "Dirancang untuk kumpul malam seru bareng geng atau keluarga kecil di Danau Marakash maupun pesan antar.",
    image: "/images/packages/paket-nongkrong.jpg",
    imageAlt: "Paket Nongkrong berisi 4 sate taichan 10 tusuk, 4 lontong, dan 4 es teh manis",
    highlights: ["4 Porsi Sate Taichan", "4 Lontong", "4 Es Teh Manis"],
    hasPosterText: true,
  },
];
