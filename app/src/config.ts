// =============================================================================
// WISKOST - Boarding House Website Configuration
// =============================================================================
// All site content is configured here. Components render nothing when their
// primary config fields are empty strings or empty arrays.
// =============================================================================

// WhatsApp Configuration
export const whatsappConfig = {
  number: "6281394882490",
  defaultMessage: "Halo kak, saya tertarik dengan kamar di WISKOST. Apakah masih tersedia?",
  getWhatsAppLink: (message?: string) => {
    const text = encodeURIComponent(message || whatsappConfig.defaultMessage);
    return `https://wa.me/${whatsappConfig.number}?text=${text}`;
  },
  getRoomMessage: (roomName: string) => {
    return `Halo kak, saya ingin tanya ketersediaan kamar tipe ${roomName} di WISKOST.`;
  }
};

// -----------------------------------------------------------------------------
// Site Config
// -----------------------------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  keywords: string;
  ogImage: string;
  canonical: string;
}

export const siteConfig: SiteConfig = {
  title: "WISKOST - Kos Nyaman di Kawasan Industri Cikarang",
  description: "WISKOST menyediakan kos nyaman dan strategis di kawasan industri Cikarang. Fasilitas lengkap dengan harga terjangkau, dekat Delta Silicon, rumah sakit, dan area kuliner.",
  language: "id",
  keywords: "kos cikarang, kos murah, kos dekat pabrik, kos industri, kos nyaman, kos delta silicon, kos bekasi",
  ogImage: "/images/og-image.jpg",
  canonical: "https://wiskost.com",
};

// -----------------------------------------------------------------------------
// Navigation Config
// -----------------------------------------------------------------------------
export interface NavDropdownItem {
  name: string;
  href: string;
}

export interface NavLink {
  name: string;
  href: string;
  icon: string;
  dropdown?: NavDropdownItem[];
}

export interface NavigationConfig {
  brandName: string;
  brandSubname: string;
  tagline: string;
  navLinks: NavLink[];
  ctaButtonText: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "WISKOST",
  brandSubname: "Boarding House",
  tagline: "Kos Nyaman Cikarang",
  navLinks: [
    { name: "Beranda", href: "#home", icon: "Home" },
    { name: "Kamar", href: "#rooms", icon: "Bed" },
    { name: "Fasilitas", href: "#facilities", icon: "Sparkles" },
    { name: "Lokasi", href: "#location", icon: "MapPin" },
    { name: "FAQ", href: "#faq", icon: "HelpCircle" },
    { name: "Kontak", href: "#contact", icon: "Phone" },
  ],
  ctaButtonText: "Hubungi Kami",
};

// -----------------------------------------------------------------------------
// Preloader Config
// -----------------------------------------------------------------------------
export interface PreloaderConfig {
  brandName: string;
  brandSubname: string;
  yearText: string;
}

export const preloaderConfig: PreloaderConfig = {
  brandName: "WISKOST",
  brandSubname: "Boarding House",
  yearText: "Since 2018",
};

// -----------------------------------------------------------------------------
// Hero Config
// -----------------------------------------------------------------------------
export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

export interface HeroConfig {
  scriptText: string;
  mainTitle: string;
  ctaButtonText: string;
  ctaTarget: string;
  stats: HeroStat[];
  decorativeText: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  scriptText: "Kos Nyaman & Strategis",
  mainTitle: "Kos Eksklusif di\nKawasan Industri",
  ctaButtonText: "Pesan Sekarang",
  ctaTarget: "#rooms",
  stats: [
    { value: 50, suffix: "+", label: "Kamar Tersedia" },
    { value: 500, suffix: "+", label: "Penghuni Puas" },
    { value: 6, suffix: "th", label: "Pengalaman" },
  ],
  decorativeText: "WISKOST BOARDING HOUSE",
  backgroundImage: "/images/hero-building.jpg",
};

// -----------------------------------------------------------------------------
// Room Showcase Config (adapted from Wine Showcase)
// -----------------------------------------------------------------------------
export interface Room {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  year?: string;
  image: string;
  filter: string;
  glowColor: string;
  description: string;
  tastingNotes?: string;
  alcohol?: string;
  temperature?: string;
  aging?: string;
  features: string[];
  size: string;
  occupancy: string;
  facilities: string[];
}

export interface RoomFeature {
  icon: string;
  title: string;
  description: string;
}

export interface RoomQuote {
  text: string;
  attribution: string;
  prefix: string;
}

export interface RoomShowcaseConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  rooms: Room[];
  features: RoomFeature[];
  quote: RoomQuote;
}

export const roomShowcaseConfig: RoomShowcaseConfig = {
  scriptText: "Pilihan Kamar",
  subtitle: "TIPE KAMAR",
  mainTitle: "Pilih Kamar Sesuai Kebutuhan",
  rooms: [
    {
      id: "standard",
      name: "Standard Room",
      subtitle: "Kamar Standar Nyaman",
      price: "Rp 850.000",
      year: "2024",
      image: "/images/room-standard.jpg",
      filter: "",
      glowColor: "bg-emerald-500/15",
      description: "Kamar standar yang nyaman dengan fasilitas lengkap. Cocok untuk pekerja yang mengutamakan efisiensi biaya tanpa mengorbankan kenyamanan.",
      tastingNotes: "Nyaman dan hemat",
      alcohol: "N/A",
      temperature: "18-24°C",
      aging: "Siap huni",
      features: ["AC", "WiFi", "Kamar Mandi Luar"],
      size: "12 m²",
      occupancy: "1 orang",
      facilities: ["AC", "WiFi", "Lemari", "Kasur", "Meja", "Kursi"],
    },
    {
      id: "executive",
      name: "Executive Room",
      subtitle: "Kamar Premium Eksklusif",
      price: "Rp 1.200.000",
      year: "2024",
      image: "/images/room-executive.jpg",
      filter: "",
      glowColor: "bg-amber-500/15",
      description: "Kamar eksekutif dengan fasilitas premium dan kamar mandi dalam. Ideal untuk profesional yang menginginkan privasi dan kenyamanan maksimal.",
      tastingNotes: "Premium dan eksklusif",
      alcohol: "N/A",
      temperature: "18-24°C",
      aging: "Siap huni",
      features: ["AC", "WiFi", "Kamar Mandi Dalam", "Air Panas"],
      size: "16 m²",
      occupancy: "1-2 orang",
      facilities: ["AC", "WiFi", "Kamar Mandi Dalam", "Air Panas", "Lemari Besar", "Kasur Premium", "Meja Kerja"],
    },
    {
      id: "large",
      name: "Large Room",
      subtitle: "Kamar Luas untuk Berbagi",
      price: "Rp 1.500.000",
      year: "2024",
      image: "/images/room-large.jpg",
      filter: "",
      glowColor: "bg-blue-500/15",
      description: "Kamar luas yang dapat menampung 2-3 orang. Sempurna untuk teman atau kolega yang ingin berbagi biaya sewa dengan tetap nyaman.",
      tastingNotes: "Luas dan nyaman",
      alcohol: "N/A",
      temperature: "18-24°C",
      aging: "Siap huni",
      features: ["AC", "WiFi", "Kamar Mandi Dalam", "Balkon"],
      size: "24 m²",
      occupancy: "2-3 orang",
      facilities: ["AC", "WiFi", "Kamar Mandi Dalam", "Air Panas", "2 Kasur", "2 Lemari", "Meja", "Balkon"],
    },
  ],
  features: [
    { icon: "Wind", title: "AC & Ventilasi", description: "Pendingin ruangan di setiap kamar untuk kenyamanan maksimal" },
    { icon: "Wifi", title: "WiFi High Speed", description: "Internet berkecepatan tinggi untuk kerja dan streaming" },
    { icon: "Droplets", title: "Air Panas", description: "Shower air panas tersedia di kamar mandi dalam" },
    { icon: "Shield", title: "Keamanan 24 Jam", description: "CCTV dan penjagaan untuk keamanan penghuni" },
  ],
  quote: {
    text: "Tinggal di WISKOST membuat saya lebih fokus bekerja. Fasilitas lengkap dan lokasi strategis dekat pabrik.",
    attribution: "Andi, Penghuni Executive Room",
    prefix: "Testimoni",
  },
};

// -----------------------------------------------------------------------------
// Gallery Config (adapted from Winery Carousel)
// -----------------------------------------------------------------------------
export interface GallerySlide {
  image: string;
  title: string;
  subtitle: string;
  area: string;
  unit: string;
  description: string;
}

export interface GalleryConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  locationTag: string;
  slides: GallerySlide[];
}

export const galleryConfig: GalleryConfig = {
  scriptText: "Galeri",
  subtitle: "LIHAT LEBIH DEKAT",
  mainTitle: "Suasana WISKOST",
  locationTag: "Cikarang, Bekasi",
  slides: [
    {
      image: "/images/gallery-building.jpg",
      title: "Bangunan Utama",
      subtitle: "Tampak Depan",
      area: "3",
      unit: "Lantai",
      description: "Bangunan modern dengan desain minimalis dan area parkir yang luas.",
    },
    {
      image: "/images/gallery-room.jpg",
      title: "Interior Kamar",
      subtitle: "Executive Room",
      area: "16",
      unit: "m²",
      description: "Kamar yang rapi dengan furnitur berkualitas dan pencahayaan optimal.",
    },
    {
      image: "/images/gallery-facility.jpg",
      title: "Fasilitas Bersama",
      subtitle: "Dapur & Laundry",
      area: "50",
      unit: "m²",
      description: "Area dapur dan laundry yang bersah dan terawat untuk kenyamanan bersama.",
    },
    {
      image: "/images/gallery-parking.jpg",
      title: "Area Parkir",
      subtitle: "Parkir Motor & Mobil",
      area: "100",
      unit: "m²",
      description: "Area parkir luas dengan sistem keamanan CCTV 24 jam.",
    },
  ],
};

// -----------------------------------------------------------------------------
// Facilities Config (adapted from Museum)
// -----------------------------------------------------------------------------
export interface FacilityTabContent {
  title: string;
  description: string;
  highlight: string;
}

export interface FacilityTab {
  id: string;
  name: string;
  icon: string;
  image: string;
  content: FacilityTabContent;
}

export interface FacilityQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface FacilitiesConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  tabs: FacilityTab[];
  timeline?: { year: string; event: string }[];
  openingHours: string;
  openingHoursLabel: string;
  ctaButtonText: string;
  yearBadge?: string;
  yearBadgeLabel?: string;
  quote: FacilityQuote;
  founderPhoto?: string;
  founderPhotoAlt?: string;
}

export const facilitiesConfig: FacilitiesConfig = {
  scriptText: "Fasilitas Lengkap",
  subtitle: "KENYAMANAN PRIORITAS",
  mainTitle: "Semua yang Anda Butuhkan",
  introText: "WISKOST dilengkapi dengan berbagai fasilitas untuk memastikan kenyamanan penghuni. Dari kebutuhan dasar hingga fasilitas premium, semua tersedia.",
  timeline: [
    { year: "2018", event: "WISKOST berdiri dengan 20 kamar" },
    { year: "2020", event: "Perluasan menjadi 50 kamar" },
    { year: "2022", event: "Renovasi fasilitas utama" },
    { year: "2024", event: "Launching website resmi" },
  ],
  tabs: [
    {
      id: "connectivity",
      name: "Konektivitas",
      icon: "Wifi",
      image: "/images/facility-wifi.jpg",
      content: {
        title: "WiFi High Speed",
        description: "Internet berkecepatan tinggi hingga 100 Mbps tersedia di seluruh area kos. Cocok untuk kerja remote, streaming, dan video call.",
        highlight: "100 Mbps Unlimited",
      },
    },
    {
      id: "kitchen",
      name: "Dapur",
      icon: "UtensilsCrossed",
      image: "/images/facility-kitchen.jpg",
      content: {
        title: "Dapur Bersama",
        description: "Dapur lengkap dengan kompor gas, kulkas bersama, microwave, dan peralatan masak. Area yang bersih dan terawat setiap hari.",
        highlight: "Bersih & Terawat",
      },
    },
    {
      id: "laundry",
      name: "Laundry",
      icon: "WashingMachine",
      image: "/images/facility-laundry.jpg",
      content: {
        title: "Area Laundry",
        description: "Mesin cuci otomatis dan area jemuran yang luas. Tersedia juga layanan laundry kiloan dengan harga terjangkau.",
        highlight: "Mesin Cuci Gratis",
      },
    },
    {
      id: "parking",
      name: "Parkir",
      icon: "Car",
      image: "/images/facility-parking.jpg",
      content: {
        title: "Area Parkir",
        description: "Parkir motor dan mobil yang luas dengan pengawasan CCTV 24 jam. Akses kartu untuk keamanan tambahan.",
        highlight: "CCTV 24 Jam",
      },
    },
  ],
  openingHours: "Buka 24 Jam",
  openingHoursLabel: "Akses Kos",
  ctaButtonText: "Lihat Semua Fasilitas",
  yearBadge: "2018",
  yearBadgeLabel: "Berdiri Sejak",
  quote: {
    prefix: "Fasilitas",
    text: "Fasilitas lengkap membuat hidup lebih mudah. Tidak perlu khawatir soal kebersihan dan keamanan.",
    attribution: "Management WISKOST",
  },
  founderPhoto: "/images/story-building.jpg",
  founderPhotoAlt: "Bangunan WISKOST",
};

// -----------------------------------------------------------------------------
// Testimonials & Info Config (adapted from News)
// -----------------------------------------------------------------------------
export interface NewsArticle {
  id: number;
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface StoryQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface StoryTimelineItem {
  value: string;
  label: string;
}

export interface InfoConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  viewAllText?: string;
  readMoreText?: string;
  articles?: { id: number; image: string; title: string; excerpt: string; date: string; category: string }[];
  testimonialsScriptText: string;
  testimonialsSubtitle: string;
  testimonialsMainTitle: string;
  testimonials: Testimonial[];
  storyScriptText: string;
  storySubtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  storyTimeline: StoryTimelineItem[];
  storyQuote: StoryQuote;
  storyImage: string;
  storyImageCaption: string;
}

export const infoConfig: InfoConfig = {
  scriptText: "Testimoni",
  subtitle: "APA KATA MEREKA",
  mainTitle: "Pengalaman Penghuni",
  viewAllText: "Lihat Semua",
  readMoreText: "Baca Selengkapnya",
  articles: [],
  testimonialsScriptText: "Ulasan",
  testimonialsSubtitle: "TESTIMONI",
  testimonialsMainTitle: "Dari Para Penghuni",
  testimonials: [
    {
      name: "Budi Santoso",
      role: "Karyawan Delta Silicon",
      text: "Lokasi sangat strategis, cuma 5 menit ke pabrik. Fasilitas lengkap dan kebersihan terjaga.",
      rating: 5,
    },
    {
      name: "Siti Rahayu",
      role: "Staff Admin",
      text: "Sudah 2 tahun tinggal di sini. Admin responsif dan lingkungan nyaman. Recommended!",
      rating: 5,
    },
    {
      name: "Ahmad Fauzi",
      role: "Engineer",
      text: "WiFi kencang, AC dingin, dan air panas selalu tersedia. Pelayanan ramah dan profesional.",
      rating: 5,
    },
  ],
  storyScriptText: "Tentang Kami",
  storySubtitle: "CERITA KAMI",
  storyTitle: "Mengapa Memilih WISKOST?",
  storyParagraphs: [
    "WISKOST didirikan pada tahun 2018 dengan visi menyediakan hunian nyaman dan terjangkau untuk pekerja di kawasan industri Cikarang.",
    "Kami memahami kebutuhan profesional muda yang mengutamakan kenyamanan, keamanan, dan akses mudah ke tempat kerja. Setiap detail kami rancang untuk membuat Anda merasa seperti di rumah.",
    "Dengan pengalaman lebih dari 6 tahun, kami terus berinovasi untuk memberikan pelayanan terbaik bagi penghuni.",
  ],
  storyTimeline: [
    { value: "2018", label: "Berdiri" },
    { value: "50+", label: "Kamar" },
    { value: "500+", label: "Penghuni" },
    { value: "6th", label: "Tahun" },
  ],
  storyQuote: {
    prefix: "Visi",
    text: "Menjadi pilihan utama hunian nyaman untuk profesional di kawasan industri Cikarang.",
    attribution: "Founder WISKOST",
  },
  storyImage: "/images/story-building.jpg",
  storyImageCaption: "Bangunan WISKOST",
};

// -----------------------------------------------------------------------------
// Location Config
// -----------------------------------------------------------------------------
export interface LocationConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  address: string;
  googleMapsEmbed: string;
  nearbyPlaces: NearbyPlace[];
  ctaButtonText: "Dapatkan Petunjuk Arah";
}

export interface NearbyPlace {
  name: string;
  distance: string;
  icon: string;
}

export const locationConfig: LocationConfig = {
  scriptText: "Lokasi Strategis",
  subtitle: "LOKASI",
  mainTitle: "Dekat dengan Semua",
  introText: "WISKOST berlokasi strategis di pusat kawasan industri Cikarang. Dekat dengan pabrik-pabrik besar, rumah sakit, pusat perbelanjaan, dan area kuliner.",
  address: "Jl. Industri Raya No. 123, Cikarang Selatan, Bekasi 17530",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.1234567890123!2d107.12345678901234!3d-6.123456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMDcnMjQuNCJTIDEwN8KwMDcnMjQuNCJF!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid",
  nearbyPlaces: [
    { name: "Delta Silicon Industrial", distance: "5 menit", icon: "Factory" },
    { name: "RS Mitra Keluarga", distance: "10 menit", icon: "Hospital" },
    { name: "Lippo Cikarang", distance: "15 menit", icon: "ShoppingBag" },
    { name: "Stasiun Cikarang", distance: "20 menit", icon: "Train" },
    { name: "AEON Mall", distance: "25 menit", icon: "ShoppingCart" },
    { name: "Area Kuliner", distance: "5 menit", icon: "Utensils" },
  ],
  ctaButtonText: "Dapatkan Petunjuk Arah",
};

// -----------------------------------------------------------------------------
// FAQ Config
// -----------------------------------------------------------------------------
export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  faqs: FAQItem[];
  ctaText: string;
  ctaButtonText: string;
}

export const faqConfig: FAQConfig = {
  scriptText: "FAQ",
  subtitle: "PERTANYAAN UMUM",
  mainTitle: "Yang Sering Ditanyakan",
  introText: "Temukan jawaban untuk pertanyaan umum seputar WISKOST. Jika ada pertanyaan lain, jangan ragu untuk menghubungi kami.",
  faqs: [
    {
      question: "Apakah kamar masih tersedia?",
      answer: "Ketersediaan kamar dapat berubah setiap saat. Silakan hubungi kami via WhatsApp untuk informasi ketersediaan kamar terkini.",
    },
    {
      question: "Berapa biaya deposit?",
      answer: "Biaya deposit sebesar 1 bulan sewa. Deposit akan dikembalikan saat checkout dengan syarat tidak ada kerusakan dan tagihan sudah lunas.",
    },
    {
      question: "Apakah boleh bawa tamu?",
      answer: "Tamu diperbolehkan mengunjungi dengan waktu kunjungan maksimal sampai jam 21:00. Tamu tidak diperbolehkan menginap.",
    },
    {
      question: "Bagaimana sistem pembayarannya?",
      answer: "Pembayaran dilakukan setiap awal bulan untuk sewa bulanan. Bisa transfer bank atau tunai ke admin.",
    },
    {
      question: "Apakah termasuk listrik dan air?",
      answer: "Biaya listrik dan air sudah termasuk dalam harga sewa bulanan. Tidak ada biaya tambahan.",
    },
    {
      question: "Berapa lama minimal sewa?",
      answer: "Minimal sewa adalah 1 bulan. Untuk sewa jangka panjang (6 bulan atau 1 tahun) ada diskon khusus.",
    },
    {
      question: "Apakah boleh membawa hewan peliharaan?",
      answer: "Mohon maaf, hewan peliharaan tidak diperbolehkan untuk kenyamanan semua penghuni.",
    },
    {
      question: "Bagaimana cara survey kamar?",
      answer: "Anda bisa survey kamar dengan menghubungi kami via WhatsApp terlebih dahulu untuk janjian waktu.",
    },
  ],
  ctaText: "Masih ada pertanyaan?",
  ctaButtonText: "Hubungi Kami",
};

// -----------------------------------------------------------------------------
// Contact Form Config
// -----------------------------------------------------------------------------
export interface ContactInfoItem {
  icon: string;
  label: string;
  value: string;
  subtext: string;
}

export interface ContactFormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  visitDateLabel: string;
  visitorsLabel: string;
  visitorsOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  submittingText: string;
  successMessage: string;
  errorMessage: string;
}

export interface ContactFormConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  contactInfoTitle: string;
  contactInfo: ContactInfoItem[];
  form: ContactFormFields;
  privacyNotice: string;
  formEndpoint: string;
}

export const contactFormConfig: ContactFormConfig = {
  scriptText: "Hubungi Kami",
  subtitle: "KONTAK",
  mainTitle: "Mari Berbicara",
  introText: "Punya pertanyaan atau ingin survey kamar? Hubungi kami melalui WhatsApp atau isi form di bawah. Kami akan merespons secepatnya.",
  contactInfoTitle: "Info Kontak",
  contactInfo: [
    {
      icon: "MapPin",
      label: "Alamat",
      value: "Jl. Industri Raya No. 123",
      subtext: "Cikarang Selatan, Bekasi 17530",
    },
    {
      icon: "Phone",
      label: "WhatsApp",
      value: "+62 813-9488-2490",
      subtext: "Respon cepat via WhatsApp",
    },
    {
      icon: "Mail",
      label: "Email",
      value: "info@wiskost.com",
      subtext: "Untuk pertanyaan umum",
    },
    {
      icon: "Clock",
      label: "Jam Operasional",
      value: "08:00 - 20:00 WIB",
      subtext: "Senin - Minggu",
    },
  ],
  form: {
    nameLabel: "Nama Lengkap",
    namePlaceholder: "Masukkan nama Anda",
    emailLabel: "Email",
    emailPlaceholder: "email@anda.com",
    phoneLabel: "Nomor WhatsApp",
    phonePlaceholder: "+62 8xx-xxxx-xxxx",
    visitDateLabel: "Tanggal Survey",
    visitorsLabel: "Jumlah Orang",
    visitorsOptions: ["1", "2", "3", "4+"],
    messageLabel: "Pesan",
    messagePlaceholder: "Tulis pesan atau pertanyaan Anda...",
    submitText: "Kirim Pesan",
    submittingText: "Mengirim...",
    successMessage: "Pesan berhasil dikirim! Kami akan menghubungi Anda segera.",
    errorMessage: "Terjadi kesalahan. Silakan coba lagi.",
  },
  privacyNotice: "Dengan mengirim form ini, Anda menyetujui kebijakan privasi kami.",
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
};

// -----------------------------------------------------------------------------
// Footer Config
// -----------------------------------------------------------------------------
export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterContactItem {
  icon: string;
  text: string;
}

export interface FooterConfig {
  brandName: string;
  tagline: string;
  description: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactItems: FooterContactItem[];
  newsletterLabel: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  newsletterErrorText: string;
  newsletterEndpoint: string;
  copyrightText: string;
  legalLinks: { name: string; href: string }[];
  icpText?: string;
  backToTopText: string;
  ageVerificationText?: string;
}

export const footerConfig: FooterConfig = {
  brandName: "WISKOST",
  tagline: "Boarding House",
  description: "Kos nyaman dan strategis di kawasan industri Cikarang. Fasilitas lengkap dengan harga terjangkau.",
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "https://instagram.com/wiskost" },
    { icon: "Facebook", label: "Facebook", href: "https://facebook.com/wiskost" },
    { icon: "MessageCircle", label: "WhatsApp", href: whatsappConfig.getWhatsAppLink() },
  ],
  linkGroups: [
    {
      title: "Navigasi",
      links: [
        { name: "Beranda", href: "#home" },
        { name: "Kamar", href: "#rooms" },
        { name: "Fasilitas", href: "#facilities" },
        { name: "Lokasi", href: "#location" },
      ],
    },
    {
      title: "Layanan",
      links: [
        { name: "Tipe Kamar", href: "#rooms" },
        { name: "Fasilitas", href: "#facilities" },
        { name: "FAQ", href: "#faq" },
        { name: "Kontak", href: "#contact" },
      ],
    },
  ],
  contactItems: [
    { icon: "MapPin", text: "Jl. Industri Raya No. 123, Cikarang" },
    { icon: "Phone", text: "+62 813-9488-2490" },
    { icon: "Mail", text: "info@wiskost.com" },
  ],
  newsletterLabel: "Berlangganan Info",
  newsletterPlaceholder: "Email Anda",
  newsletterButtonText: "Daftar",
  newsletterSuccessText: "Terima kasih telah berlangganan!",
  newsletterErrorText: "Terjadi kesalahan. Silakan coba lagi.",
  newsletterEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
  copyrightText: "© 2024 WISKOST. All rights reserved.",
  legalLinks: [
    { name: "Kebijakan Privasi", href: "/privacy-policy" },
    { name: "Syarat & Ketentuan", href: "/terms-conditions" },
  ],
  icpText: "",
  backToTopText: "Kembali ke Atas",
  ageVerificationText: "",
};

// -----------------------------------------------------------------------------
// Scroll To Top Config
// -----------------------------------------------------------------------------
export interface ScrollToTopConfig {
  ariaLabel: string;
}

export const scrollToTopConfig: ScrollToTopConfig = {
  ariaLabel: "Kembali ke atas",
};

// -----------------------------------------------------------------------------
// Floating WhatsApp Button Config
// -----------------------------------------------------------------------------
export interface FloatingWhatsAppConfig {
  enabled: boolean;
  position: "left" | "right";
  message: string;
  label: string;
}

export const floatingWhatsAppConfig: FloatingWhatsAppConfig = {
  enabled: true,
  position: "right",
  message: "Halo kak, saya tertarik dengan kamar di WISKOST. Apakah masih tersedia?",
  label: "Chat WhatsApp",
};

// -----------------------------------------------------------------------------
// Backward Compatibility Exports (for template sections)
// -----------------------------------------------------------------------------

// WineShowcase -> RoomShowcase
export const wineShowcaseConfig = { ...roomShowcaseConfig, wines: roomShowcaseConfig.rooms };
export type Wine = Room;
export type WineFeature = RoomFeature;
export type WineQuote = RoomQuote;
export type WineShowcaseConfig = RoomShowcaseConfig & { wines: Room[] };

// WineryCarousel -> Gallery
export const wineryCarouselConfig = galleryConfig;
export type CarouselSlide = GallerySlide;
export type WineryCarouselConfig = GalleryConfig;

// Museum -> Facilities
export const museumConfig = facilitiesConfig;
export type TimelineEvent = never;
export type MuseumTabContent = FacilityTabContent;
export type MuseumTab = FacilityTab;
export type MuseumQuote = FacilityQuote;
export type MuseumConfig = FacilitiesConfig;

// News -> Info (Testimonials & Story)
export const newsConfig = infoConfig;
export type NewsConfig = InfoConfig;

// Add missing footer properties for backward compatibility
export const footerConfigExtended = {
  ...footerConfig,
  icpText: "",
  ageVerificationText: "",
};
