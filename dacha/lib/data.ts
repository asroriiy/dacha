export type Dacha = {
  id: number;
  name: string;
  location: string;
  region: string;
  capacity: number;
  rooms: number;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  amenities: string[];
  lat: number;
  lng: number;
  lastBooked?: string;
  isFavorite?: boolean;
};

export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: "all", name: "Hammasi", image: "🏡" },
  { id: "chorvoq", name: "Chorvoq", image: "🏔️" },
  { id: "oqtosh", name: "Oqtosh", image: "🌊" },
  { id: "toshkent", name: "Toshkent", image: "🏙️" },
  { id: "chimgan", name: "Chimgan", image: "⛷️" },
  { id: "parkent", name: "Parkent", image: "🌿" },
];

export const dachas: Dacha[] = [
  {
    id: 1,
    name: "Hi-Tech Sarvar Villa",
    location: "Chorvoq",
    region: "chorvoq",
    capacity: 20,
    rooms: 6,
    price: 3000000,
    originalPrice: 3500000,
    discount: 15,
    rating: 4.75,
    reviews: 8,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    amenities: ["pool", "wifi", "parking", "bbq", "ac"],
    lat: 41.573,
    lng: 70.012,
    lastBooked: "30.10.2025",
  },
  {
    id: 2,
    name: "Johas Villa",
    location: "Qibray",
    region: "toshkent",
    capacity: 10,
    rooms: 5,
    price: 2500000,
    originalPrice: 2900000,
    discount: 14,
    rating: 4.95,
    reviews: 21,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    ],
    amenities: ["pool", "wifi", "parking", "bbq"],
    lat: 41.428,
    lng: 69.513,
    lastBooked: "28.10.2025",
  },
  {
    id: 3,
    name: "Begzod House",
    location: "Chorvoq",
    region: "chorvoq",
    capacity: 8,
    rooms: 4,
    price: 1200000,
    rating: 4.7,
    reviews: 17,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    ],
    amenities: ["wifi", "parking", "bbq", "ac"],
    lat: 41.590,
    lng: 70.030,
    lastBooked: "30.10.2025",
  },
  {
    id: 4,
    name: "Shodyor Villa",
    location: "Chimgan",
    region: "chimgan",
    capacity: 15,
    rooms: 5,
    price: 1600000,
    rating: 4.8,
    reviews: 12,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
    ],
    amenities: ["pool", "wifi", "parking", "bbq", "ac", "sauna"],
    lat: 41.555,
    lng: 70.065,
    lastBooked: "29.10.2025",
  },
  {
    id: 5,
    name: "Royal Dacha",
    location: "Oqtosh",
    region: "oqtosh",
    capacity: 25,
    rooms: 8,
    price: 4500000,
    rating: 4.9,
    reviews: 34,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    ],
    amenities: ["pool", "wifi", "parking", "bbq", "ac", "sauna", "gym"],
    lat: 41.515,
    lng: 70.085,
    lastBooked: "31.10.2025",
  },
  {
    id: 6,
    name: "Green Garden",
    location: "Parkent",
    region: "parkent",
    capacity: 12,
    rooms: 4,
    price: 900000,
    originalPrice: 1100000,
    discount: 18,
    rating: 4.6,
    reviews: 9,
    image: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80",
    ],
    amenities: ["wifi", "parking", "bbq"],
    lat: 41.298,
    lng: 69.683,
    lastBooked: "27.10.2025",
  },
  {
    id: 7,
    name: "Sky View Villa",
    location: "Chimgan",
    region: "chimgan",
    capacity: 18,
    rooms: 6,
    price: 2800000,
    rating: 4.85,
    reviews: 15,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
    ],
    amenities: ["pool", "wifi", "parking", "bbq", "ac"],
    lat: 41.565,
    lng: 70.050,
    lastBooked: "30.10.2025",
  },
  {
    id: 8,
    name: "Natura House",
    location: "Chorvoq",
    region: "chorvoq",
    capacity: 6,
    rooms: 3,
    price: 750000,
    rating: 4.5,
    reviews: 7,
    image: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=800&q=80",
    ],
    amenities: ["wifi", "parking"],
    lat: 41.580,
    lng: 70.020,
    lastBooked: "26.10.2025",
  },
];

export function formatPrice(price: number): string {
  return price.toLocaleString("uz-UZ") + " so'm";
}

export function getAmenityIcon(amenity: string): string {
  const icons: Record<string, string> = {
    pool: "🏊",
    wifi: "📶",
    parking: "🅿️",
    bbq: "🔥",
    ac: "❄️",
    sauna: "🧖",
    gym: "💪",
  };
  return icons[amenity] || "✓";
}
