"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useProductStore } from "../store/useProductStore";

function Panel({
  product,
  direction,
}: {
  product: { id: string; name: string; category: string; price: number; description: string; images: string[] };
  direction: "left" | "right";
}) {
  const [hovered, setHovered] = useState(false);

  const imageX = direction === "left" ? (hovered ? "-15%" : "0%") : (hovered ? "15%" : "0%");
  const isTextRight = direction === "left";

  const imageCol = (
    <div className="relative flex-1 h-full overflow-hidden px-20 py-4">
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
    <Link href={`/products/${product.id}`} className="relative flex flex-1 h-full overflow-hidden cursor-pointer bg-background">
      <div
        className="relative flex w-full h-full"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {isTextRight ? <>{imageCol}{textCol}</> : <>{textCol}{imageCol}</>}
      </div>
    </Link>
  );
}

function MobileCard({
  product,
  index,
}: {
  product: { id: string; name: string; category: string; price: number; images: string[] };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/products/${product.id}`} className="block group">
        <div className="relative w-full aspect-3/4 overflow-hidden">
          {product.images[0] && (
            <motion.img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </div>
        <div className="pt-4 pb-2 px-1">
          <p className="text-[10px] uppercase tracking-[0.28em] text-primary/50 mb-1">
            {product.category}
          </p>
          <h3 className="display-font text-xl text-foreground">{product.name}</h3>
          <p className="mt-1 text-sm font-bold text-primary-dark">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export default function DualImageSection() {
  const { products } = useProductStore();
  const picks = products.filter((p) => p.images[0]).slice(0, 2);
  if (picks.length < 2) return null;

  return (
    <section className="w-full" id="spotlight">
      {/* Header */}
      <div className="px-5 py-14 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[10px] uppercase tracking-[0.28em] text-primary/60 ml-2 mb-1">
            Spotlight
          </p>
          <h2 className="display-font text-4xl md:text-5xl lg:text-6xl text-primary-dark">
            Featured Collection
          </p>
          <h2 className="display-font text-3xl lg:text-5xl text-primary-dark font-bold border-b-2 border-primary-dark inline-block pb-1 mb-4">
            Handpicked Selection
          </h2>
          <p className="mt-2 text-neutral-dark/70 text-base max-w-2xl">
            Discover our handpicked selection of exquisite jewelry pieces
          </p>
        </motion.div>
      </div>

      {/* Desktop — cinematic dual panel */}
      <div className="hidden md:flex w-full h-[90vh]">
        {picks.map((p, i) => (
          <Panel key={p.id} product={p} direction={i === 0 ? "left" : "right"} />
        ))}
      </div>

      {/* Mobile — stacked cards */}
      <div className="grid grid-cols-2 gap-4 px-5 pb-10 md:hidden">
        {picks.map((p, i) => (
          <MobileCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
