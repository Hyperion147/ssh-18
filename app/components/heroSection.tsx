'use client';

import { useProducts } from '../hooks/useProducts';
import { theme } from '../config/theme';

export default function HeroSection() {
  const { logo } = useProducts();

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/hero-video.mp4"
            type="video/mp4"
          />
          {/* Fallback image if video doesn't load */}
          <img
            src="https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/01/product-001-1.webp"
            alt="Roshni Creations"
            className="w-full h-full object-cover"
          />
        </video>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/60 via-primary-maroon/40 to-primary-dark/70" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        {/* Logo */}
        {logo && (
          <div className="mb-8 animate-float-slow">
            <img
              src={logo}
              alt="Roshni Creations"
              className="h-40 w-40 md:h-48 md:w-48 object-contain drop-shadow-2xl"
            />
          </div>
        )}

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-neutral-light mb-6 drop-shadow-lg animate-fade-in">
          {theme.brand.name}
        </h1>

        {/* Tagline */}
        <p className="text-lg md:text-xl lg:text-2xl text-neutral-light max-w-3xl mb-12 drop-shadow-md leading-relaxed">
          {theme.brand.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
          <button className="bg-secondary-rose text-neutral-light px-8 md:px-10 py-4 rounded-lg hover:bg-secondary-peach transition-all duration-300 hover:scale-105 shadow-xl font-medium text-lg">
            Shop Collection
          </button>
          <button className="border-2 border-neutral-light text-neutral-light px-8 md:px-10 py-4 rounded-lg hover:bg-neutral-light hover:text-primary-maroon transition-all duration-300 hover:scale-105 shadow-xl font-medium text-lg backdrop-blur-sm">
            Explore More
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <span className="text-neutral-light text-sm tracking-wider">Scroll Down</span>
            <svg
              className="w-6 h-6 text-neutral-light"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border-2 border-secondary-rose/30 rounded-full animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 border-2 border-accent-gold/20 rounded-full animate-pulse delay-1000" />
    </section>
  );
}
