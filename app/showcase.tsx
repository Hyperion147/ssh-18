"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { startTransition, useDeferredValue, useMemo, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  rating: number;
  stock: number;
  isFeatured: boolean;
  createdAt: string;
};

type CatalogShowcaseProps = {
  products: Product[];
  logo: string;
};

const container = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function categoryLabel(category: string) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export function CatalogShowcase({ products, logo }: CatalogShowcaseProps) {
  const categories = ["all", ...new Set(products.map((product) => product.category))];
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedProductId, setSelectedProductId] = useState(
    products.find((product) => product.isFeatured)?.id ?? products[0]?.id ?? ""
  );
  const deferredSearch = useDeferredValue(search);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(deferredSearch.toLowerCase()) ||
        product.category.toLowerCase().includes(deferredSearch.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, deferredSearch, products]);

  const featuredProducts = products.filter((product) => product.isFeatured);
  const selectedProduct =
    products.find((product) => product.id === selectedProductId) ??
    filteredProducts[0] ??
    products[0];

  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const averagePrice = Math.round(
    products.reduce((sum, product) => sum + product.price, 0) / products.length
  );

  return (
    <main className="relative overflow-hidden">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
        <motion.section
          className="glass-panel shine-border relative overflow-hidden rounded-[2rem] px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <div className="absolute -top-16 right-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,_rgba(165,106,42,0.28),_transparent_66%)] blur-2xl" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[radial-gradient(circle,_rgba(109,48,64,0.22),_transparent_68%)] blur-2xl" />

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <motion.div className="relative z-10 space-y-8" variants={item}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[var(--border-soft)] bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--wine)]">
                  Handcrafted elegance
                </span>
                <span className="rounded-full bg-[rgba(165,106,42,0.1)] px-4 py-2 text-sm text-[var(--gold)]">
                  12 curated designs
                </span>
              </div>

              <div className="space-y-4">
                <div className="relative h-16 w-44 sm:h-20 sm:w-52">
                  <Image
                    src={logo}
                    alt="Roshni Creations"
                    fill
                    sizes="208px"
                    className="object-contain object-left"
                    preload
                  />
                </div>
                <h1 className="display-font max-w-3xl text-5xl leading-none font-semibold tracking-tight text-[var(--foreground)] text-balance sm:text-6xl lg:text-7xl">
                  Jewellery that feels festive, heirloom-worthy, and ready to wear.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[rgba(47,33,27,0.78)] sm:text-lg">
                  The catalog blends premium kundan chokers, statement necklaces,
                  mangalsutras, and embellished watches into one warm, modern
                  storefront crafted for browsing and conversion.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Featured", value: `${featuredProducts.length} signature picks` },
                  { label: "Average ticket", value: formatPrice(averagePrice) },
                  { label: "Ready stock", value: `${totalStock}+ units` },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    className="rounded-[1.5rem] border border-white/55 bg-white/65 p-4"
                    variants={item}
                  >
                    <p className="text-xs uppercase tracking-[0.24em] text-[rgba(47,33,27,0.46)]">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-lg font-semibold text-[var(--foreground)]">
                      {stat.value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative z-10 grid gap-4 sm:grid-cols-2"
              variants={item}
            >
              {featuredProducts.slice(0, 4).map((product, index) => (
                <motion.button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedProductId(product.id)}
                  className={`shine-border group relative overflow-hidden rounded-[1.75rem] text-left ${
                    index === 0 ? "sm:col-span-2" : ""
                  }`}
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className={`relative ${
                      index === 0 ? "h-72 sm:h-80" : "h-56"
                    } w-full`}
                  >
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes={index === 0 ? "(max-width: 640px) 100vw, 50vw" : "33vw"}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(30,18,15,0.78)] via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="mb-2 text-xs uppercase tracking-[0.28em] text-white/70">
                        {index === 0 ? "Hero featured" : "Editors' pick"}
                      </p>
                      <p className="display-font text-2xl">{product.name}</p>
                      <div className="mt-3 flex items-center justify-between text-sm text-white/85">
                        <span>{formatPrice(product.price)}</span>
                        <span>{product.rating.toFixed(1)} / 5</span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.aside
            className="glass-panel shine-border rounded-[2rem] p-5 sm:p-6"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[rgba(47,33,27,0.46)]">
                  Signature focus
                </p>
                <h2 className="display-font mt-2 text-3xl text-balance">
                  Spotlight product
                </h2>
              </div>
              <div className="rounded-full bg-white/70 px-3 py-2 text-sm font-semibold text-[var(--gold)]">
                {selectedProduct.category}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProduct.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.35 }}
                className="space-y-5"
              >
                <div className="shine-border relative h-80 overflow-hidden rounded-[1.75rem] bg-white/55 sm:h-[26rem]">
                  <Image
                    src={selectedProduct.images[0]}
                    alt={selectedProduct.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover"
                  />
                  <div className="float-slow absolute right-4 top-4 rounded-full bg-white/82 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--wine)]">
                    {selectedProduct.stock <= 6 ? "Low stock" : "In studio"}
                  </div>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-1">
                  {selectedProduct.images.map((image, index) => (
                    <div
                      key={`${selectedProduct.id}-${image}`}
                      className="relative h-24 min-w-20 overflow-hidden rounded-2xl border border-white/50 bg-white/55"
                    >
                      <Image
                        src={image}
                        alt={`${selectedProduct.name} view ${index + 1}`}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <h3 className="display-font text-3xl text-balance">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-sm leading-7 text-[rgba(47,33,27,0.72)]">
                    {selectedProduct.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Price", value: formatPrice(selectedProduct.price) },
                    { label: "Rating", value: `${selectedProduct.rating.toFixed(1)} / 5` },
                    { label: "Stock", value: `${selectedProduct.stock} available` },
                    {
                      label: "Added",
                      value: new Date(selectedProduct.createdAt).toLocaleDateString(
                        "en-IN",
                        { day: "numeric", month: "short", year: "numeric" }
                      ),
                    },
                  ].map((detail) => (
                    <div
                      key={detail.label}
                      className="rounded-[1.25rem] border border-white/55 bg-white/60 p-4"
                    >
                      <p className="text-xs uppercase tracking-[0.24em] text-[rgba(47,33,27,0.46)]">
                        {detail.label}
                      </p>
                      <p className="mt-2 font-semibold text-[var(--foreground)]">
                        {detail.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.aside>

          <motion.section
            className="glass-panel shine-border rounded-[2rem] p-5 sm:p-6"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col gap-5 border-b border-[var(--border-soft)] pb-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[rgba(47,33,27,0.46)]">
                    Browse the line
                  </p>
                  <h2 className="display-font mt-2 text-3xl text-balance">
                    Find the right piece for every celebration
                  </h2>
                </div>
                <label className="block w-full md:max-w-xs">
                  <span className="sr-only">Search products</span>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search necklaces, watches..."
                    className="w-full rounded-full border border-[var(--border-soft)] bg-white/70 px-5 py-3 text-sm outline-none ring-0 placeholder:text-[rgba(47,33,27,0.45)]"
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-3">
                {categories.map((category) => {
                  const isActive = category === activeCategory;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() =>
                        startTransition(() => {
                          setActiveCategory(category);
                        })
                      }
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                        isActive
                          ? "bg-[var(--foreground)] text-white"
                          : "border border-[var(--border-soft)] bg-white/60 text-[var(--foreground)]"
                      }`}
                    >
                      {category === "all" ? "All pieces" : categoryLabel(category)}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
              layout
            >
              <AnimatePresence>
                {filteredProducts.map((product, index) => (
                  <motion.button
                    key={product.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.25, delay: index * 0.03 }}
                    onClick={() => setSelectedProductId(product.id)}
                    className={`group overflow-hidden rounded-[1.75rem] border text-left transition ${
                      selectedProduct.id === product.id
                        ? "border-[rgba(165,106,42,0.42)] bg-white shadow-[0_20px_50px_rgba(92,48,28,0.16)]"
                        : "border-white/45 bg-white/58"
                    }`}
                    whileHover={{ y: -6 }}
                  >
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 40vw, 28vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                        <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--wine)]">
                          {categoryLabel(product.category)}
                        </span>
                        {product.isFeatured ? (
                          <span className="rounded-full bg-[var(--wine)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                            Featured
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="space-y-3 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="display-font text-2xl leading-tight text-balance">
                          {product.name}
                        </h3>
                        <p className="text-right text-lg font-semibold text-[var(--gold)]">
                          {formatPrice(product.price)}
                        </p>
                      </div>

                      <p className="line-clamp-2 text-sm leading-6 text-[rgba(47,33,27,0.68)]">
                        {product.description}
                      </p>

                      <div className="flex items-center justify-between text-sm text-[rgba(47,33,27,0.72)]">
                        <span>{product.rating.toFixed(1)} stars</span>
                        <span>{product.stock} in stock</span>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProducts.length === 0 ? (
              <div className="mt-6 rounded-[1.5rem] border border-dashed border-[var(--border-soft)] bg-white/45 px-5 py-10 text-center">
                <p className="display-font text-2xl">No match yet</p>
                <p className="mt-2 text-sm text-[rgba(47,33,27,0.64)]">
                  Try another keyword or jump back to all pieces.
                </p>
              </div>
            ) : null}
          </motion.section>
        </section>
      </div>
    </main>
  );
}
