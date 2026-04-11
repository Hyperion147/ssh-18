import HeroSection from "./components/heroSection";
import CatalogSection from "./components/CatalogSection";
import DualImageSection from "./components/DualImageSection";

export default async function Home() {
  return (
    <div className="flex flex-col gap-4">
      <HeroSection />
      <CatalogSection 
        title="New Arrivals"
        subtitle="Latest Collection"
        startIndex={0}
        count={4}
      />
      <DualImageSection />
      <CatalogSection 
        title="Bestsellers"
        subtitle="Customer Favorites"
        startIndex={4}
        count={4}
      />
    </div>
  );
}
