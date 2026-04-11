import HeroSection from "./components/heroSection";
import CatalogSection from "./components/CatalogSection";
import DualImageSection from "./components/DualImageSection";

export default async function Home() {
  return (
    <>
      <HeroSection />
      <CatalogSection />
      <DualImageSection />
    </>
  );
}
