'use client';

import { motion } from 'motion/react';
import { useProducts } from '../hooks/useProducts';
import { theme } from '../config/theme';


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
          <source src="/heroVideo.webm" type="video/mp4" />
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

        {/* Main Heading */}
        <h1 className="text-6xl md:text-7xl lg:text-9xl font-serif text-neutral-light mb-8 tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
          {theme.brand.name}
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl lg:text-3xl text-neutral-light max-w-4xl mb-14 leading-relaxed font-light tracking-wide drop-shadow-[0_3px_15px_rgba(0,0,0,0.95)]">
          {theme.brand.tagline}
        </p>
      </div>

    
    </section>
  );
}
