"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { FaArrowRightLong } from "react-icons/fa6";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useProductStore } from "../store/useProductStore";

function CatalogCard({
  product,
  index,
  hovered,
  setHovered,
}: {
  product: { id: string; name: string; category: string; images: string[] };
  index: number;
  hovered: number | null;
  setHovered: React.Dispatch<React.SetStateAction<number | null>>;
}) {
  const isHovered = hovered === index;
  const img = isHovered && product.images[1] ? product.images[1] : product.images[0];

  return (
    <Link href={`/products/${product.id}`}>
      <motion.div
        onMouseEnter={() => setHovered(index)}
        onMouseLeave={() => setHovered(null)}
        className="flex flex-col cursor-pointer p-3 gap-4"
      >
        {/* image */}
        <div className="relative w-full h-[580px] overflow-hidden rounded-none">
          <AnimatePresence>
            {img && (
              <motion.img
                key={img}
                src={img}
                alt={product.name}
                className="absolute inset-0 w-full h-full rounded-none object-cover"
                initial={{ opacity: 0, filter: "blur(1px)" }}
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={{ opacity: 0, filter: "blur(1px)" }}
                transition={{ duration: 0.45, ease: "easeOut", delay: 0.05 }}
              />
            )}
          </AnimatePresence>
        </div>

        {/* text below card */}
        <div className="text-center px-2">
          <p className="text-[10px] uppercase tracking-[0.28em] text-primary/50 mb-1">
            {product.category}
          </p>
          <h3 className="display-font text-xl text-foreground leading-snug">
            {product.name}
          </h3>
        </div>
      </motion.div>
    </Link>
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
      <div className="px-5 py-14  lg:px-10">
        <p className="text-[10px] uppercase tracking-[0.28em] text-primary/60 ml-2">
          {subtitle}
        </p>
        <h2 className="display-font text-4xl md:text-5xl text-foreground">
          {title}
        </h2>
      </div>

      {/* 4-card grid — full width, no rounding */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* CTA */}
      <div className="flex justify-center py-4">
        <Link
          href="/products"
          className="group flex items-center gap-3 text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
        >
          <span className="uppercase tracking-[0.2em] text-[11px]">View all catalog</span>
          <motion.span
            className="flex items-center justify-center w-8 h-8 rounded-full border border-primary/20 text-primary"
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <FaArrowRightLong />
          </motion.span>
        </Link>
      </div>
    </section>
  );
}
