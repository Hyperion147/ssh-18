"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useProductStore } from "../store/useProductStore";

function Panel({
  product,
  direction,
}: {
  product: { name: string; category: string; price: number; description: string; images: string[] };
  direction: "left" | "right";
}) {
  const [hovered, setHovered] = useState(false);

  // image slides toward its outer edge on hover
  const imageX = direction === "left" ? (hovered ? "-15%" : "0%") : (hovered ? "15%" : "0%");

  // text column is on the inner edge (right side of left panel, left side of right panel)
  const isTextRight = direction === "left";

  const imageCol = (
    <div className="relative flex-1 h-full overflow-hidden px-20 py-4 ">
      {product.images[0] && (
        <motion.img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
          animate={{
            x: imageX,
            filter: hovered ? "grayscale(0%)" : "grayscale(100%)",
          }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], filter: { delay: 0.2, duration: 0.4 } }}
        />
      )}
    </div>
  );

  const textCol = (
    <motion.div
      className="flex items-center justify-center w-[10%] h-full shrink-0"
      animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : (isTextRight ? 16 : -16) }}
      transition={{ duration: 0.35, delay: 0.18, ease: "easeOut" }}
    >
      <div
        className="flex flex-col items-center"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed", transform: isTextRight ? "none" : "rotate(180deg)" }}
      >
        <p className="text-[10px] uppercase tracking-[0.28em] text-primary/50">
          {product.category}
        </p>
        <h2 className="display-font text-2xl text-foreground leading-snug">
          {product.name}
        </h2>
      </div>
    </motion.div>
  );

  return (
    <div
      className="relative flex flex-1 h-full overflow-hidden cursor-pointer bg-background"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {isTextRight ? (
        <>
          {imageCol}
          {textCol}
        </>
      ) : (
        <>
          {textCol}
          {imageCol}
        </>
      )}
    </div>
  );
}

export default function DualImageSection() {
  const { products } = useProductStore();

  const picks = products.filter((p) => p.images[0]).slice(0, 2);
  if (picks.length < 2) return null;

  return (
    <section className="w-full">
      {/* Section Title */}
      <div className="mx-auto px-5 py-8 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[9px] lg:text-[10px] uppercase tracking-[0.3em] text-neutral-dark/50 mb-2">
            Featured Collection
          </p>
          <h2 className="display-font text-3xl lg:text-5xl text-primary-dark font-bold border-b-2 border-primary-dark inline-block pb-1 mb-4">
            Handpicked Selection
          </h2>
          <p className="text-neutral-dark/70 text-sm lg:text-base max-w-2xl">
            Discover our exquisite jewelry pieces
          </p>
        </motion.div>
      </div>

      {/* Mobile: Single Hero Image */}
      <div className="lg:hidden px-5 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative w-full h-[500px] overflow-hidden bg-neutral-gray/20"
        >
          <img
            src={picks[0].images[0]}
            alt={picks[0].name}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay Info */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/70 mb-1">
              {picks[0].category}
            </p>
            <h3 className="display-font text-2xl text-white leading-tight mb-2">
              {picks[0].name}
            </h3>
            <p className="text-lg font-bold text-white">
              ₹{picks[0].price.toLocaleString('en-IN')}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Desktop: Dual Image Panels */}
      <div className="hidden lg:flex w-full h-[90vh]">
        <Panel product={picks[0]} direction="left" />
        <Panel product={picks[1]} direction="right" />
      </div>
    </section>
  );
}
