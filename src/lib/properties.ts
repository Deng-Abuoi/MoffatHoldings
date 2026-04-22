export type PropertyType = "rent" | "sale";

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  location: string;
  bedrooms: number;
  bedroomLabel: string;
  price: number;
  priceLabel: string;
  size?: string;
  image: string;
  amenities: string[];
  featured?: boolean;
  badge?: string;
}

export const properties: Property[] = [
  // For Rent
  {
    id: "rent-001",
    title: "1BR Apartment",
    type: "rent",
    location: "Kileleshwa",
    bedrooms: 1,
    bedroomLabel: "1 Bed",
    price: 70000,
    priceLabel: "KSh 70,000/mo",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    amenities: ["Swimming Pool", "Gym", "Generator", "24/7 Security", "Parking"],
    featured: true,
    badge: "Hot Deal",
  },
  {
    id: "rent-002",
    title: "1BR + Study",
    type: "rent",
    location: "Kileleshwa",
    bedrooms: 1,
    bedroomLabel: "1 Bed + Study",
    price: 70000,
    priceLabel: "KSh 70,000/mo",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    amenities: ["Swimming Pool", "Gym", "Generator", "Borehole Water", "24/7 Security"],
  },
  {
    id: "rent-003",
    title: "2BR Master Ensuite",
    type: "rent",
    location: "Kileleshwa",
    bedrooms: 2,
    bedroomLabel: "2 Beds",
    price: 85000,
    priceLabel: "KSh 85,000/mo",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    amenities: ["Swimming Pool", "Gym", "Generator", "High-Speed Lifts", "24/7 Security"],
    featured: true,
  },
  {
    id: "rent-004",
    title: "2BR Master Ensuite",
    type: "rent",
    location: "Kileleshwa",
    bedrooms: 2,
    bedroomLabel: "2 Beds",
    price: 85000,
    priceLabel: "KSh 85,000/mo",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    amenities: ["Swimming Pool", "Gym", "Generator", "Electric Fence", "CCTV"],
  },
  {
    id: "rent-005",
    title: "Luxury 2BR Master Ensuite",
    type: "rent",
    location: "Kileleshwa",
    bedrooms: 2,
    bedroomLabel: "2 Beds",
    price: 100000,
    priceLabel: "KSh 100,000/mo",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
    amenities: ["Heated Pool", "Gym", "Rooftop Lounge", "Sauna & Steam", "24/7 Security"],
    featured: true,
    badge: "Luxury",
  },
  {
    id: "rent-006",
    title: "2BR Master Ensuite",
    type: "rent",
    location: "Kilimani",
    bedrooms: 2,
    bedroomLabel: "2 Beds",
    price: 85000,
    priceLabel: "KSh 85,000/mo",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    amenities: ["Swimming Pool", "Gym", "Generator", "Kids Play Area", "Landscaped Gardens"],
  },
  {
    id: "rent-007",
    title: "4BR All-Ensuite + DSQ",
    type: "rent",
    location: "Lavington",
    bedrooms: 4,
    bedroomLabel: "4 Beds + DSQ",
    price: 230000,
    priceLabel: "KSh 230,000/mo",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    amenities: ["Private Garden", "Heated Pool", "Gym", "DSQ", "Entertainment Lounge", "24/7 Security"],
    featured: true,
    badge: "Premium",
  },
  // For Sale
  {
    id: "sale-001",
    title: "1BR Apartment",
    type: "sale",
    location: "Kilimani",
    bedrooms: 1,
    bedroomLabel: "1 Bed",
    price: 5900000,
    priceLabel: "KSh 5.9M",
    size: "50 sqm",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    amenities: ["Swimming Pool", "Gym", "Generator", "24/7 Security", "Parking"],
  },
  {
    id: "sale-002",
    title: "2BR Apartment",
    type: "sale",
    location: "Westlands",
    bedrooms: 2,
    bedroomLabel: "2 Beds",
    price: 10700000,
    priceLabel: "KSh 10.7M",
    size: "107.57 sqm",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    amenities: ["Swimming Pool", "Gym", "High-Speed Internet", "Basement Parking", "24/7 Security"],
    featured: true,
    badge: "Best Value",
  },
  {
    id: "sale-003",
    title: "2BR + DSQ",
    type: "sale",
    location: "Westlands",
    bedrooms: 2,
    bedroomLabel: "2 Beds + DSQ",
    price: 15500000,
    priceLabel: "KSh 15.5M",
    size: "131 sqm",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    amenities: ["Swimming Pool", "Gym", "DSQ", "Sky Terrace", "24/7 Security"],
    featured: true,
  },
  {
    id: "sale-004",
    title: "2BR + DSQ",
    type: "sale",
    location: "Westlands",
    bedrooms: 2,
    bedroomLabel: "2 Beds + DSQ",
    price: 16950000,
    priceLabel: "KSh 16.95M",
    size: "145 sqm",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    amenities: ["Swimming Pool", "Gym", "DSQ", "Sky Terrace", "Residents Lounge", "24/7 Security"],
  },
];

export const locations = ["All Locations", "Kileleshwa", "Kilimani", "Westlands", "Lavington"];
export const bedroomOptions = ["Any", "1", "2", "3", "4+"];

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((p) => p.featured);
}
