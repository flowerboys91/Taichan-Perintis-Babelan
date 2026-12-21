import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: "Sate Taichan Perintis | Danau Marakash, Babelan Bekasi",
  description:
    "Sate Taichan bakar arang khas Indonesia di Danau Marakash, Bahagia, Babelan, Bekasi. Nikmati Sate Daging Paha, Kulit Krispi, Campur, Sate Mentai, Coffee Bear, dan layanan catering acara setiap hari 17:00–23:00 WIB.",
  keywords: [
    "Sate Taichan Perintis",
    "Sate Taichan Babelan",
    "Sate Taichan Danau Marakash",
    "Sate Taichan Bekasi",
    "Sate Taichan Mentai",
    "Catering Sate Taichan Bekasi",
    "Kuliner Malam Babelan",
  ],
  openGraph: {
    title: "Sate Taichan Perintis — Rasa Berani. Gigitan Tak Terlupakan.",
    description:
      "Sate taichan bakar arang dengan sambal pedas nendang & tambah sambal gratis. Buka setiap hari 17:00–23:00 WIB di Danau Marakash, Babelan.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/hero/hero-taichan.jpg",
        width: 1152,
        height: 648,
        alt: "Sate Taichan Perintis bakar arang dengan sambal dan jeruk limau",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${bebasNeue.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-brand-bg text-white antialiased selection:bg-brand-orange selection:text-white">
        {children}
      </body>
    </html>
  );
}
