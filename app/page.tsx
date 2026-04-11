import type { Metadata } from "next";
import { CatalogShowcase } from "@/app/showcase";
import HeroSection from "./components/heroSection";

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


export default async function Home() {


  return <HeroSection/>;
}
