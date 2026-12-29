/**
 * Sumber konten & kontak tunggal untuk seluruh website.
 *
 * Ubah teks/data di file ini — komponen tidak menyimpan konten sendiri.
 * Foto & logo diganti lewat folder `public/images/` (nama file tetap).
 */

export type IconName =
  | "logo"
  | "whatsapp"
  | "arrow"
  | "box"
  | "print"
  | "med"
  | "hat"
  | "game"
  | "build"
  | "cup"
  | "truck"
  | "hand"
  | "award"
  | "bolt"
  | "shield"
  | "users"
  | "bag"
  | "pin"
  | "phone"
  | "mail"
  | "instagram"
  | "tiktok"
  | "youtube"
  | "linkedin";

/* ------------------------------------------------------------------ */
/* Data perusahaan                                                     */
/* ------------------------------------------------------------------ */

const COMPANY = {
  name: "PT Artha Land Group",
  address: "Kota Serang, Banten",
  /** Kota & provinsi — dipakai untuk metadata SEO lokal. */
  city: "Serang",
  region: "Banten",
  country: "ID",
  /** Nomor WhatsApp untuk link wa.me (format internasional, tanpa "+"). */
  waNumber: process.env.NEXT_PUBLIC_WA_NUMBER?.replace(/[^0-9]/g, "") || "6285220590574",
  /** Nomor yang ditampilkan di website. */
  phoneDisplay: "0852-2059-0574",
  email: "Ptarthalandgroup@gmail.com",
  /**
   * Domain produksi. Bisa dioverride lewat env saat domain final dibeli,
   * tanpa mengubah kode: NEXT_PUBLIC_SITE_DOMAIN=arthalandgroup.com
   */
  domain: process.env.NEXT_PUBLIC_SITE_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "") || "arthalandgroup.com",
} as const;

export const company = COMPANY;

export const siteUrl = `https://${COMPANY.domain}`;

/* ------------------------------------------------------------------ */
/* Pesan WhatsApp                                                      */
/* ------------------------------------------------------------------ */

/** Pesan awal untuk semua tombol WhatsApp. */
export const waMessage = "Halo Artha Land Group, saya ingin konsultasi";

/** Link WhatsApp dengan pesan awal. */
export const waUrl = `https://wa.me/${COMPANY.waNumber}?text=${encodeURIComponent(waMessage)}`;

/**
 * Link WhatsApp dengan pesan khusus, mis. dari kartu unit usaha.
 * Membuat setiap kartu bisa diklik dan langsung membuka chat yang relevan,
 * tanpa perlu halaman detail per unit.
 */
export function waLink(message: string): string {
  return `https://wa.me/${COMPANY.waNumber}?text=${encodeURIComponent(message)}`;
}

/* ------------------------------------------------------------------ */
/* SEO / metadata                                                      */
/* ------------------------------------------------------------------ */

/**
 * Default: boleh diindeks (tujuan website adalah muncul di Google).
 * Matikan saat masih preview dengan NEXT_PUBLIC_ALLOW_INDEX=false.
 */
export const allowIndex = process.env.NEXT_PUBLIC_ALLOW_INDEX !== "false";

export const seo = {
  title: "Artha Land Group | Solusi Terintegrasi untuk Kebutuhan Bisnis Anda",
  /** Judul untuk hasil pencarian Google — menyertakan lokasi (SEO lokal). */
  titleTemplate: "PT Artha Land Group — Pengadaan, Konstruksi & Percetakan di Serang, Banten",
  description:
    "PT Artha Land Group menyediakan pengadaan barang & jasa, percetakan, alat kesehatan, alat berat, rental PlayStation, konstruksi, truck tanki air, hingga kuliner & café di Kota Serang, Banten.",
  keywords: [
    "Artha Land Group",
    "PT Artha Land Group",
    "pengadaan barang dan jasa Serang",
    "percetakan Serang",
    "alat kesehatan Banten",
    "sewa alat berat Banten",
    "rental PlayStation Serang",
    "kontraktor konstruksi Serang",
    "truck tanki air Serang",
    "truck tanki air Banten",
    "kuliner dan cafe Serang",
    "perusahaan Serang Banten",
  ],
  ogAlt: "Gedung kantor PT Artha Land Group",
  themeColor: "#0a1a33",
} as const;

/* ------------------------------------------------------------------ */
/* Gambar & logo (file di public/images/, nama file tetap)             */
/* ------------------------------------------------------------------ */

export const favicon = "/images/logo.png";

export const ogImage = {
  src: "/images/og.jpg",
  width: 1200,
  height: 675,
} as const;

export const logo = {
  /** File logo asli (public/images/logo.png). */
  src: "/images/logo.png",
  width: 512,
  height: 512,
  alt: "Logo PT Artha Land Group",
  /** Teks di samping mark logo. */
  brand: "ARTHA LAND",
  brandSuffix: "GROUP",
} as const;

export type PhotoKey =
  | "hero"
  | "pengadaan"
  | "percetakan"
  | "alkes"
  | "alatberat"
  | "playstation"
  | "konstruksi"
  | "kuliner"
  | "tanki";

/** Seluruh foto armada truck tanki air (public/images/tanki/tanki-01.jpeg … tanki-11.jpeg). */
export const tankiPhotos: { src: string; alt: string }[] = Array.from({ length: 11 }, (_, i) => ({
  src: `/images/tanki/tanki-${String(i + 1).padStart(2, "0")}.jpeg`,
  alt: `Armada truck tanki air PT Artha Land Group (${i + 1})`,
}));

export const photos: Record<PhotoKey, { src: string; alt: string }> = {
  hero: { src: "/images/hero.jpg", alt: "Gedung kantor modern PT Artha Land Group" },
  pengadaan: { src: "/images/pengadaan.jpg", alt: "Gudang dan logistik pengadaan barang" },
  percetakan: { src: "/images/percetakan.jpg", alt: "Mesin cetak digital percetakan" },
  alkes: { src: "/images/alkes.jpg", alt: "Peralatan medis alat kesehatan" },
  alatberat: { src: "/images/alatberat.jpg", alt: "Ekskavator alat berat" },
  playstation: { src: "/images/playstation.jpg", alt: "Konsol PlayStation 5" },
  konstruksi: { src: "/images/konstruksi.jpg", alt: "Proyek konstruksi bangunan" },
  kuliner: { src: "/images/kuliner.jpg", alt: "Burger dan minuman café" },
  tanki: { src: "/images/tanki/tanki-03.jpeg", alt: "Armada truck tanki air PT Artha Land Group" },
};

/* ------------------------------------------------------------------ */
/* Navigasi                                                            */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Unit Usaha", href: "#unit" },
  { label: "Produk", href: "#produk" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Kontak", href: "#kontak" },
] as const;

/* ------------------------------------------------------------------ */
/* Hero & trust bar                                                    */
/* ------------------------------------------------------------------ */

export const hero = {
  eyebrow: "PT ARTHA LAND GROUP",
  title: "Solusi Terintegrasi untuk Kebutuhan Bisnis Anda",
  paragraph:
    "Menyediakan berbagai layanan dan produk unggulan di bidang pengadaan, percetakan, alat kesehatan, alat berat, hiburan, konstruksi, truck tanki air, hingga kuliner.",
  primaryCta: { label: "Lihat Produk", href: "#produk" },
  secondaryCta: { label: "Tentang Kami", href: "#tentang" },
} as const;

export const trustItems: { icon: IconName; title: string; text: string }[] = [
  { icon: "hand", title: "Terpercaya", text: "Legal & Berizin Resmi" },
  { icon: "award", title: "Profesional", text: "Tim Berpengalaman" },
  { icon: "box", title: "Produk Lengkap", text: "Berbagai Kebutuhan Usaha" },
  { icon: "bolt", title: "Layanan Cepat", text: "Responsif & Tepat Waktu" },
  { icon: "shield", title: "Kualitas Terjamin", text: "Standar dan Bergaransi" },
];

/* ------------------------------------------------------------------ */
/* Unit bisnis                                                         */
/* ------------------------------------------------------------------ */

export type Unit = {
  icon: IconName;
  /** Judul dengan baris baru sesuai index.html (elemen <br>). */
  label: string;
  /** Foto background kartu. */
  photo: PhotoKey;
};

export const units: Unit[] = [
  { icon: "box", label: "Pengadaan\nBarang & Jasa", photo: "pengadaan" },
  { icon: "print", label: "Percetakan\n& Digital Printing", photo: "percetakan" },
  { icon: "med", label: "Alat\nKesehatan", photo: "alkes" },
  { icon: "hat", label: "Alat Berat\n& Operasional", photo: "alatberat" },
  { icon: "game", label: "Hiburan\n& Rental PlayStation", photo: "playstation" },
  { icon: "build", label: "Konstruksi\n& Kontraktor", photo: "konstruksi" },
  { icon: "cup", label: "Kuliner\n& Café", photo: "kuliner" },
  { icon: "truck", label: "Truck Tanki\nAir", photo: "tanki" },
];

/* ------------------------------------------------------------------ */
/* Produk & layanan                                                    */
/* ------------------------------------------------------------------ */

export type Product = {
  title: string;
  description: string;
  photo: PhotoKey;
  /** Label yang tampil bila foto belum tersedia. */
  photoLabel: string;
};

export const products: Product[] = [
  {
    title: "Produk Percetakan",
    description: "Kartu nama, brosur, banner, merchandise, dll",
    photo: "percetakan",
    photoLabel: "Foto Percetakan",
  },
  {
    title: "Alat Kesehatan",
    description: "Perlengkapan medis berkualitas & bersertifikat",
    photo: "alkes",
    photoLabel: "Foto Alat Kesehatan",
  },
  {
    title: "Rental & Penjualan PlayStation",
    description: "PS3, PS4, PS5, game & aksesoris",
    photo: "playstation",
    photoLabel: "Foto PlayStation",
  },
  {
    title: "Kuliner & Café",
    description: "Menu makanan, minuman & ruang santai",
    photo: "kuliner",
    photoLabel: "Foto Kuliner",
  },
];

/* ------------------------------------------------------------------ */
/* Statistik "Mengapa Memilih Kami?"                                   */
/* ------------------------------------------------------------------ */

export type Stat = {
  icon: IconName;
  value: string;
  label: string;
  /** Statistik terakhir memakai ukuran teks lebih kecil (lihat index.html). */
  last?: boolean;
};

export const stats = {
  heading: "Mengapa\nMemilih Kami?",
  items: [
    { icon: "users", value: "100+", label: "Klien & Mitra" },
    { icon: "bag", value: "500+", label: "Proyek & Pengadaan" },
    { icon: "award", value: "8+", label: "Lini Usaha Aktif" },
    {
      icon: "shield",
      value: "Bersertifikat",
      label: "Legal & Berizin Resmi",
      last: true,
    },
  ] as Stat[],
} as const;

/* ------------------------------------------------------------------ */
/* CTA banner                                                          */
/* ------------------------------------------------------------------ */

export const cta = {
  title: "Butuh Solusi untuk\nKebutuhan Usaha Anda?",
  text: "Konsultasikan kebutuhan pengadaan, percetakan, alat kesehatan, hingga layanan lainnya bersama tim kami.",
  button: "Konsultasi Sekarang",
} as const;

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

/** Link yang halamannya belum tersedia cukup memakai "#". */
export const footer = {
  companyInfo: {
    heading: "Informasi Perusahaan",
    links: [
      { label: "Tentang Kami", href: "#tentang" },
      { label: "Unit Usaha", href: "#unit" },
      { label: "Produk & Layanan", href: "#produk" },
      { label: "Kontak", href: "#kontak" },
    ],
  },
  unitUsaha: {
    heading: "Unit Usaha",
    links: [
      { label: "Pengadaan Barang & Jasa", href: "#unit" },
      { label: "Rental PlayStation", href: "#unit" },
      { label: "Percetakan", href: "#unit" },
      { label: "Konstruksi", href: "#unit" },
      { label: "Alat Kesehatan", href: "#unit" },
      { label: "Kuliner & Café", href: "#unit" },
      { label: "Alat Berat", href: "#unit" },
      { label: "Truck Tanki Air", href: "#unit" },
    ],
  },
  contact: {
    heading: "Kontak Kami",
  },
  social: {
    heading: "Ikuti Kami",
    /**
     * Isi URL asli saat tersedia. Kosongkan ("") untuk menyembunyikan ikon.
     * Saat ini dikosongkan karena akun resmi belum diberikan klien.
     */
    links: [
      { label: "Instagram", icon: "instagram" as IconName, href: "" },
      { label: "TikTok", icon: "tiktok" as IconName, href: "" },
      { label: "YouTube", icon: "youtube" as IconName, href: "" },
      { label: "LinkedIn", icon: "linkedin" as IconName, href: "" },
    ] as { label: string; icon: IconName; href: string }[],
  },
  copyright: "© 2026 PT Artha Land Group. All Rights Reserved.",
  /**
   * Dikosongkan sampai dokumen aslinya ada. Link "#" yang bisa diklik
   * lebih buruk daripada tidak ditampilkan sama sekali.
   */
  legal: [] as { label: string; href: string }[],
} as const;
