"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useProductStore } from "../store/useProductStore";

function CatalogCard({
  product,
  index,
  hovered,
  setHovered,
}: {
  product: { name: string; category: string; price: number; images: string[] };
  index: number;
  hovered: number | null;
  setHovered: React.Dispatch<React.SetStateAction<number | null>>;
}) {
  const isHovered = hovered === index;
  const img = isHovered && product.images[1] ? product.images[1] : product.images[0];

  return (
    <motion.div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      className="flex flex-col cursor-pointer gap-3 lg:gap-4 lg:p-3"
    >
      {/* image */}
      <div className="relative w-full h-[420px] lg:h-[580px] overflow-hidden bg-neutral-gray/20">
        <AnimatePresence>
          {img && (
            <motion.img
              key={img}
              src={img}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, filter: "blur(1px)" }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              exit={{ opacity: 0, filter: "blur(1px)" }}
              transition={{ duration: 0.45, ease: "easeOut", delay: 0.05 }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* text below card */}
      <div className="text-left lg:text-center px-0 lg:px-2">
        <p className="text-[9px] lg:text-[10px] uppercase tracking-[0.28em] text-primary/50 mb-1">
          {product.category}
        </p>
        <h3 className="display-font text-base lg:text-xl text-foreground leading-snug">
          {product.name}
        </h3>
        <motion.p
          className="mt-1 lg:mt-1.5 text-sm lg:text-base font-semibold text-primary"
          animate={isHovered
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 4 }
          }
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          ₹{product.price.toLocaleString()}
        </motion.p>
      </div>
    </motion.div>
  );
}

export default function CatalogSection({ 
  title = "Catalog",
  subtitle = "Our Collection",
  startIndex = 0,
  count = 4 
}: {
  title?: string;
  subtitle?: string;
  startIndex?: number;
  count?: number;
}) {
  const { products, isLoading } = useProductStore();
  const [hovered, setHovered] = useState<number | null>(null);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  const display = products.slice(startIndex, startIndex + count);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -280, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 280, behavior: 'smooth' });
    }
  };

  if (isLoading || display.length === 0) return null;

  return (
    <section id="catalog" className="w-full">
      {/* section header */}
      <div className="px-5 py-8 lg:py-14 lg:px-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[9px] lg:text-[10px] uppercase tracking-[0.3em] text-neutral-dark/50 mb-2">
              {subtitle}
            </p>
            <h2 className="display-font text-3xl lg:text-5xl text-primary-dark font-bold border-b-2 border-primary-dark inline-block pb-1">
              {title}
            </h2>
          </div>
          
          {/* Mobile scroll arrows */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={scrollLeft}
              aria-label="Scroll left"
              className="p-2 text-neutral-dark/40 hover:text-primary-dark transition-colors"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={2} />
            </button>
            <button
              onClick={scrollRight}
              aria-label="Scroll right"
              className="p-2 text-neutral-dark hover:text-primary-dark transition-colors"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal scroll on mobile, grid on desktop */}
      <div className="lg:grid lg:grid-cols-4 lg:gap-0">
        {/* Mobile: Horizontal scroll */}
        <div 
          ref={scrollContainerRef}
          className="flex lg:hidden overflow-x-auto gap-4 px-5 pb-6 snap-x snap-mandatory hide-scrollbar"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {display.map((product, index) => (
            <div key={product.name} className="flex-shrink-0 w-64 snap-start">
              <CatalogCard
                product={product}
                index={index}
                hovered={hovered}
                setHovered={setHovered}
              />
            </div>
          ))}
        </div>
        
        {/* Desktop: Grid */}
        <div className="hidden lg:contents">
          {display.map((product, index) => (
            <CatalogCard
              key={product.name}
              product={product}
              index={index}
              hovered={hovered}
              setHovered={setHovered}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
