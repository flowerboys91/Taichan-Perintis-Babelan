export interface BulkPriceTier {
  skewers: number;
  price: number;
  priceLabel: string;
}

export const BULK_ORDER_TIERS: BulkPriceTier[] = [
  { skewers: 10, price: 25000, priceLabel: "Rp25.000" },
  { skewers: 15, price: 38000, priceLabel: "Rp38.000" },
  { skewers: 20, price: 50000, priceLabel: "Rp50.000" },
  { skewers: 25, price: 63000, priceLabel: "Rp63.000" },
  { skewers: 30, price: 75000, priceLabel: "Rp75.000" },
  { skewers: 35, price: 88000, priceLabel: "Rp88.000" },
  { skewers: 40, price: 100000, priceLabel: "Rp100.000" },
  { skewers: 45, price: 113000, priceLabel: "Rp113.000" },
  { skewers: 50, price: 125000, priceLabel: "Rp125.000" },
  { skewers: 55, price: 138000, priceLabel: "Rp138.000" },
  { skewers: 60, price: 150000, priceLabel: "Rp150.000" },
  { skewers: 65, price: 163000, priceLabel: "Rp163.000" },
  { skewers: 70, price: 175000, priceLabel: "Rp175.000" },
  { skewers: 75, price: 188000, priceLabel: "Rp188.000" },
  { skewers: 80, price: 200000, priceLabel: "Rp200.000" },
  { skewers: 85, price: 213000, priceLabel: "Rp213.000" },
  { skewers: 90, price: 225000, priceLabel: "Rp225.000" },
  { skewers: 95, price: 238000, priceLabel: "Rp238.000" },
  { skewers: 100, price: 250000, priceLabel: "Rp250.000" },
];

export const EVENT_TYPES = [
  "Acara Keluarga",
  "Acara Kampus",
  "Acara Kantor",
  "Acara Komunitas",
  "Pesta & Perayaan",
  "Lainnya",
] as const;

export const SATE_VARIANTS = [
  "Sate Taichan Daging (Paha)",
  "Sate Taichan Kulit",
  "Sate Taichan Campur (Daging + Kulit)",
  "Sate Taichan Mentai",
  "Kombinasi Beberapa Varian",
] as const;

export const CATERING_SUITABLE_FOR = [
  {
    title: "Acara Keluarga",
    description: "Arisan, syukuran, hingga kumpul malam keluarga besar.",
  },
  {
    title: "Acara Kampus",
    description: "Konsumsi panitia, seminar, dan malam keakraban mahasiswa.",
  },
  {
    title: "Acara Kantor",
    description: "Lembur tim, makan malam divisi, hingga gathering kantor.",
  },
  {
    title: "Acara Komunitas",
    description: "Kopdar komunitas motor, olahraga, dan hobi di Bekasi.",
  },
  {
    title: "Pesta & Perayaan",
    description: "Ulang tahun, tasyakuran, dan malam perayaan spesial.",
  },
] as const;
