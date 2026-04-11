import type { Metadata } from "next";
import { CatalogShowcase } from "@/app/showcase";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  rating: number;
  stock: number;
  isFeatured: boolean;
  createdAt: string;
};

type ProductsResponse = {
  products: Product[];
  logo: string;
};

const PRODUCTS_URL =
  "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/refs/heads/main/products.json";

export const metadata: Metadata = {
  title: "Roshni Creations",
  description:
    "A motion-rich jewelry showcase for Roshni Creations featuring chokers, necklaces, mangalsutras, and watches.",
};

async function getProducts(): Promise<ProductsResponse> {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error("Failed to load the Roshni Creations catalog.");
  }

  return response.json();
}

export default async function Home() {
  const catalog = await getProducts();

  return <CatalogShowcase {...catalog} />;
}
