export type Product = {
  id: string;
  emoji: string;
  name: string;
  price: number;
  origin: string;
  packaging: string;
};

export const products: Product[] = [
  {
    id: "riz-blanc",
    emoji: "🌾",
    name: "Riz blanc parfumé",
    price: 22500,
    origin: "Casamance, Sénégal",
    packaging: "Sac de 50 kg",
  },
  {
    id: "mais-jaune",
    emoji: "🌽",
    name: "Maïs jaune séché",
    price: 12000,
    origin: "Thiès, Sénégal",
    packaging: "Sac de 50 kg",
  },
  {
    id: "arachide",
    emoji: "🥜",
    name: "Arachide décortiquée",
    price: 18500,
    origin: "Kaolack, Sénégal",
    packaging: "Sac de 50 kg",
  },
  {
    id: "mil",
    emoji: "🌿",
    name: "Mil de qualité",
    price: 15000,
    origin: "Saint-Louis, Sénégal",
    packaging: "Sac de 50 kg",
  },
  {
    id: "tomates",
    emoji: "🍅",
    name: "Tomates fraîches",
    price: 3500,
    origin: "Niayes, Sénégal",
    packaging: "Cagette de 25 kg",
  },
  {
    id: "oignons",
    emoji: "🧅",
    name: "Oignons violets",
    price: 8000,
    origin: "Niger",
    packaging: "Sac de 50 kg",
  },
  {
    id: "mangues",
    emoji: "🥭",
    name: "Mangues Kent",
    price: 4500,
    origin: "Casamance, Sénégal",
    packaging: "Cagette de 15 kg",
  },
  {
    id: "cafe",
    emoji: "☕",
    name: "Café robusta",
    price: 32000,
    origin: "Guinée",
    packaging: "Sac de 60 kg",
  },
];

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}
