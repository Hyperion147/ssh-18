"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
        <motion.p
          className="mt-1.5 text-base font-semibold text-primary"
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

export default function CatalogSection() {
  const { products, isLoading } = useProductStore();
  const [hovered, setHovered] = useState<number | null>(null);

  const display = products.slice(0, 4);

  if (isLoading || display.length === 0) return null;

  return (
    <section id="catalog" className="w-full">
      {/* section header */}
      <div className="px-5 py-14 text-center lg:px-10">
        <p className="text-[10px] uppercase tracking-[0.28em] text-primary/60 mb-3">
          Our Collection
        </p>
        <h2 className="display-font text-4xl md:text-5xl text-foreground">
          Catalog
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
    </section>
  );
}
