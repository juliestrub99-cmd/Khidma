export type Category = {
  id: string;
  slug: string;
  nameAr: string;
  nameFr: string;
  nameEn: string;
  icon: string;
  color: string;
};

export const categories: Category[] = [
  { id: "c1", slug: "plumbing", nameAr: "سباكة", nameFr: "Plomberie", nameEn: "Plumbing", icon: "Wrench", color: "#0E5C57" },
  { id: "c2", slug: "electricity", nameAr: "كهرباء", nameFr: "Électricité", nameEn: "Electricity", icon: "Zap", color: "#B8863A" },
  { id: "c3", slug: "cleaning", nameAr: "تنظيف", nameFr: "Nettoyage", nameEn: "Cleaning", icon: "Sparkles", color: "#0E5C57" },
  { id: "c4", slug: "painting", nameAr: "دهان", nameFr: "Peinture", nameEn: "Painting", icon: "Paintbrush", color: "#B84066" },
  { id: "c5", slug: "car-wash", nameAr: "غسيل سيارات", nameFr: "Lavage auto", nameEn: "Car wash", icon: "Car", color: "#0E5C57" },
  { id: "c6", slug: "moving", nameAr: "نقل عفش", nameFr: "Déménagement", nameEn: "Moving", icon: "Truck", color: "#B8863A" },
];

export type Provider = {
  id: string;
  fullName: string;
  categorySlug: string;
  zone: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  fromPrice: number;
  currency: string;
  avatarUrl: string;
  bio: string;
  portfolio: string[];
};

export const providers: Provider[] = [
  {
    id: "p1",
    fullName: "Ahmed Hassan",
    categorySlug: "plumbing",
    zone: "سموحة",
    rating: 4.9,
    reviewCount: 128,
    verified: true,
    fromPrice: 150,
    currency: "EGP",
    avatarUrl: "https://i.pravatar.cc/150?img=12",
    bio: "8 سنوات خبرة في السباكة المنزلية والتجارية.",
    portfolio: [],
  },
  {
    id: "p2",
    fullName: "Sara Aziz",
    categorySlug: "cleaning",
    zone: "سيدي جابر",
    rating: 4.7,
    reviewCount: 54,
    verified: false,
    fromPrice: 100,
    currency: "EGP",
    avatarUrl: "https://i.pravatar.cc/150?img=32",
    bio: "خدمات تنظيف منازل ومكاتب باحترافية.",
    portfolio: [],
  },
  {
    id: "p3",
    fullName: "Omar Fathy",
    categorySlug: "electricity",
    zone: "ميامي",
    rating: 5.0,
    reviewCount: 39,
    verified: true,
    fromPrice: 200,
    currency: "EGP",
    avatarUrl: "https://i.pravatar.cc/150?img=51",
    bio: "كهربائي معتمد، تركيب وصيانة جميع الأعطال الكهربائية.",
    portfolio: [],
  },
];

export type Booking = {
  id: string;
  providerName: string;
  service: string;
  status: "PENDING" | "CONFIRMED" | "IN_PROGRESS" | "COMPLETED";
  scheduledAt: string;
  totalPrice: number;
  currency: string;
};

export const bookings: Booking[] = [
  {
    id: "b1",
    providerName: "Ahmed Hassan",
    service: "تسليك مواسير",
    status: "CONFIRMED",
    scheduledAt: "2026-07-22T10:00:00",
    totalPrice: 150,
    currency: "EGP",
  },
  {
    id: "b2",
    providerName: "Sara Aziz",
    service: "تنظيف شقة",
    status: "IN_PROGRESS",
    scheduledAt: "2026-07-19T14:00:00",
    totalPrice: 300,
    currency: "EGP",
  },
];
