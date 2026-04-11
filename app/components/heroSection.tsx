'use client';

import { motion } from 'motion/react';
import { CardContainer, CardBody, CardItem } from '@/components/ui/3d-card';
import { useProducts } from '../hooks/useProducts';

const DUMMY = {
  image: 'https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/01/product-001-1.webp',
  name: 'Kundan Choker',
  price: '₹4,200',
  tag: 'Signature Edit',
  description:
    'Hand-set kundan stones in 22k gold foil, finished with a silk thread closure. Each piece takes three days to craft.',
};

const LINES = [
  'Worn by queens,',
  'made for you.',
  'Every stone tells',
  'a story.',
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number,number,number,number], delay },
});

export default function HeroSection() {
  const { logo } = useProducts();

  // Slow down video playback
  const handleVideoLoad = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    e.currentTarget.playbackRate = 0.2; // 50% speed - adjust as needed
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-primary-dark select-none">
      {/* Video Background - More Visible */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          onLoadedMetadata={handleVideoLoad}
          className="w-full h-full object-cover opacity-60"
        >
          <source src="/heroVideo.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Lighter Gradient Overlay to Show Video */}
      <div className="absolute inset-0 bg-linear-to-b from-primary-dark/40 via-transparent to-primary-dark/60" />
      
      {/* Vignette Effect - Darkens Edges Only */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        {/* Logo */}
        {logo && (
          <div className="mb-10">
            <img
              src={logo}
              alt="Roshni Creations"
              className="h-44 w-44 md:h-56 md:w-56 object-contain drop-shadow-[0_8px_32px_rgba(0,0,0,0.8)] filter brightness-110"
            />
          </div>
        )}

        {/* Main Heading with Enhanced Visibility */}
        <h1 className="text-6xl md:text-7xl lg:text-9xl font-serif text-neutral-light mb-8 animate-fade-in tracking-tight">
          <span className="drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] [text-shadow:2px_2px_8px_rgb(0_0_0/80%)]">
            {theme.brand.name}
          </span>
        </h1>

        {/* Tagline with Strong Contrast */}
        <p className="text-xl md:text-2xl lg:text-3xl text-neutral-light max-w-4xl mb-14 leading-relaxed font-light tracking-wide">
          <span className="drop-shadow-[0_3px_15px_rgba(0,0,0,0.95)] [text-shadow:1px_1px_6px_rgb(0_0_0/90%)]">
            {theme.brand.tagline}
          </span>
        </p>

        {/* Enhanced CTA Buttons with Better Visibility */}
        <div className="flex flex-col sm:flex-row gap-5 md:gap-7">
          <button className="group relative bg-secondary-rose text-neutral-light px-10 md:px-12 py-5 rounded-xl hover:bg-secondary-peach transition-all duration-500 hover:scale-110 shadow-[0_8px_32px_rgba(0,0,0,0.6)] font-semibold text-lg overflow-hidden">
            <span className="relative z-10 drop-shadow-lg">Shop Collection</span>
            <div className="absolute inset-0 bg-linear-to-r from-secondary-peach to-secondary-rose opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
          <button className="group relative border-2 border-neutral-light text-neutral-light px-10 md:px-12 py-5 rounded-xl hover:bg-neutral-light hover:text-primary-maroon transition-all duration-500 hover:scale-110 shadow-[0_8px_32px_rgba(0,0,0,0.6)] font-semibold text-lg backdrop-blur-md bg-black/20">
            <span className="relative z-10 drop-shadow-lg">Explore More</span>
          </button>
        </div>
      </div>

      {/* Enhanced Decorative Elements */}
      <div className="absolute top-10 left-10 w-24 h-24 border-2 border-secondary-rose/40 rounded-full animate-pulse backdrop-blur-sm" />
      <div className="absolute top-32 left-32 w-16 h-16 border border-accent-gold/30 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-24 right-10 w-36 h-36 border-2 border-accent-gold/30 rounded-full animate-pulse backdrop-blur-sm" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-48 right-32 w-20 h-20 border border-secondary-peach/30 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
    </section>
  );
}
