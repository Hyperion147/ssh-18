"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useProductStore } from "../store/useProductStore";
import { useAuth } from "../hooks/useAuth";
import CartSheet from "./CartSheet";

type CategoryGroup = {
  title: string;
  items: { label: string; href: string; note: string }[];
};

function categoryLabel(c: string) {
  return c.charAt(0).toUpperCase() + c.slice(1);
}

const collectionGroups = (categories: string[]): CategoryGroup[] => [
  {
    title: "Signature Line",
    items: categories.slice(0, 2).map((c) => ({
      label: categoryLabel(c),
      href: "#catalog",
      note: "Festive statement pieces",
    })),
  },
  {
    title: "Daily Keepsakes",
    items: categories.slice(2).map((c) => ({
      label: categoryLabel(c),
      href: "#catalog",
      note: "Easy gifting and repeat wear",
    })),
  },
  {
    title: "Quick Links",
    items: [
      { label: "Hero Edit", href: "#home", note: "Start with the marquee look" },
      { label: "Spotlight", href: "#spotlight", note: "View the selected product" },
      { label: "Full Catalog", href: "#catalog", note: "Browse all available designs" },
    ],
  },
];

const NAV_LINKS = [
  { name: "Collections", href: "#catalog" },
  { name: "Featured", href: "#spotlight" },
  { name: "Catalog", href: "#catalog" },
  { name: "Story", href: "#story" },
];

// ── Icons ──────────────────────────────────────────────────────────────────
function CartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function ProfileIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}

// ── Component ──────────────────────────────────────────────────────────────
export default function Navbar() {
  const { logo, products } = useProductStore();
  const { isAuthenticated } = useAuth();
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartCount] = useState(0); // placeholder — wire to real cart state later

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products]
  );
  const featuredCount = useMemo(
    () => products.filter((p) => p.isFeatured).length,
    [products]
  );

  const isLight = isScrolled || isCollectionsOpen || isMobileMenuOpen;
  const groups = useMemo(() => collectionGroups(categories), [categories]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  const closeMenus = () => {
    setIsCollectionsOpen(false);
    setIsMobileMenuOpen(false);
  };

  // shared icon-button style
  const iconBtn = (light: boolean) =>
    `relative flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
      light
        ? "border-primary/12 bg-white/60 text-foreground hover:bg-white hover:border-primary/20"
        : "border-white/20 bg-white/10 text-white hover:bg-white/20"
    }`;

  return (
    <>
      {/* ── Bar ─────────────────────────────────────────────────────────── */}
      <motion.nav
        className="fixed inset-x-0 top-0 z-50"
        onMouseLeave={() => setIsCollectionsOpen(false)}
      >
        {/* animated backdrop */}
        <motion.div
          className="absolute inset-0 border-b"
          animate={{
            backgroundColor: isLight ? "rgba(250,248,246,0.94)" : "rgba(255,255,255,0.04)",
            backdropFilter: isLight ? "blur(20px) saturate(1.6)" : "blur(10px)",
            borderColor: isLight ? "rgba(92,46,46,0.1)" : "transparent",
          }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />

        <div className="relative flex w-full items-center justify-between px-5 py-3 lg:px-10">

          {/* Logo */}
          <Link href="#home" className="flex items-center gap-2.5 z-10" onClick={closeMenus}>
            <motion.div className="relative h-9 w-24 sm:h-10 sm:w-28">
              <Image src={logo} alt="Roshni Creations" fill sizes="112px" className="object-contain object-left" />
            </motion.div>
            <div className="hidden sm:block">
              <motion.p
                className="display-font text-[15px] leading-none"
                animate={{ color: isLight ? "var(--primary-dark-brown)" : "#ffffff" }}
                transition={{ duration: 0.35 }}
              >
                Roshni Creations
              </motion.p>
              <motion.p
                className="mt-0.5 text-[9px] uppercase tracking-[0.26em]"
                animate={{ color: isLight ? "rgba(74,36,36,0.48)" : "rgba(255,255,255,0.5)" }}
                transition={{ duration: 0.35 }}
              >
                Jewelry house
              </motion.p>
            </div>
          </Link>

          {/* Desktop centre pill */}
          <motion.div
            className="hidden md:flex items-center gap-1 rounded-full px-2 py-1.5"
            animate={{
              backgroundColor: isLight ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.08)",
              boxShadow: isLight ? "0 2px 20px rgba(92,46,46,0.08), inset 0 1px 0 rgba(255,255,255,0.8)" : "none",
              borderColor: isLight ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.15)",
            }}
            style={{ border: "1px solid transparent" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {NAV_LINKS.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.name === "Collections" && setIsCollectionsOpen(true)}
              >
                <Link
                  href={link.href}
                  onClick={link.name !== "Collections" ? closeMenus : undefined}
                  className="group flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200"
                >
                  <motion.span
                    animate={{ color: isLight ? "var(--primary-dark-brown)" : "#ffffff" }}
                    transition={{ duration: 0.3 }}
                  >
                    {link.name}
                  </motion.span>
                  {link.name === "Collections" && (
                    <motion.span
                      animate={{
                        color: isLight ? "rgba(74,36,36,0.5)" : "rgba(255,255,255,0.5)",
                        rotate: isCollectionsOpen ? 180 : 0,
                      }}
                      transition={{ duration: 0.25 }}
                    >
                      <ChevronDown className="h-3 w-3" />
                    </motion.span>
                  )}
                </Link>
              </div>
            ))}
          </motion.div>

          {/* Desktop right — icons + CTA */}
          <div className="hidden md:flex items-center gap-2">
            {/* Profile */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              {isAuthenticated ? (
                <Link
                  href="/profile"
                  aria-label="Account"
                  className={iconBtn(isLight)}
                >
                  <ProfileIcon className="h-4 w-4" />
                </Link>
              ) : (
                <Link
                  href="/login"
                  aria-label="Login"
                  className={iconBtn(isLight)}
                >
                  <ProfileIcon className="h-4 w-4" />
                </Link>
              )}
            </motion.div>

            {/* Cart */}
            <motion.button
              type="button"
              aria-label="Cart"
              className={iconBtn(isLight)}
              onClick={() => setIsCartOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <CartIcon className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </motion.button>

            {/* CTA */}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="#catalog"
                className={`ml-1 rounded-full px-4 py-2 text-sm font-semibold text-white transition-all duration-300 ${
                  isLight
                    ? "bg-primary hover:bg-primary-burgundy shadow-sm"
                    : "bg-white/15 border border-white/25 hover:bg-white/25"
                }`}
              >
                Shop the edit
              </Link>
            </motion.div>
          </div>

          {/* Mobile right — cart + hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <motion.button
              type="button"
              aria-label="Cart"
              className={iconBtn(isLight)}
              onClick={() => setIsCartOpen(true)}
              whileTap={{ scale: 0.92 }}
            >
              <CartIcon className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </motion.button>

            <motion.button
              type="button"
              aria-label="Toggle menu"
              className={iconBtn(isLight) + " w-9! h-9!"}
              onClick={() => setIsMobileMenuOpen((o) => !o)}
              whileTap={{ scale: 0.92 }}
            >
              <div className="flex h-3.5 w-4 flex-col justify-between">
                <motion.span
                  className="h-px w-full bg-current origin-center"
                  animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                />
                <motion.span
                  className="h-px w-full bg-current"
                  animate={isMobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="h-px w-full bg-current origin-center"
                  animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile menu ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col px-4 pt-20 pb-6 md:hidden overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ backgroundColor: "rgba(245,241,237,0.97)", backdropFilter: "blur(24px)" }}
          >
            <motion.div
              className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-xl"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {/* header */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="display-font text-xl text-foreground">Browse the house</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-primary-dark/45">
                    {featuredCount} featured highlights
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {isAuthenticated ? (
                    <Link
                      href="/profile"
                      aria-label="Account"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/12 bg-white/60 text-foreground"
                    >
                      <ProfileIcon className="h-4 w-4" />
                    </Link>
                  ) : (
                    <Link
                      href="/login"
                      aria-label="Login"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/12 bg-white/60 text-foreground"
                    >
                      <ProfileIcon className="h-4 w-4" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsCollectionsOpen((o) => !o)}
                    className="rounded-full border border-primary/16 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary"
                  >
                    Collections
                  </button>
                </div>
              </div>

              {/* nav links */}
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.name}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.04, duration: 0.22 }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenus}
                      className="flex items-center justify-between rounded-2xl border border-primary/10 bg-white/50 px-4 py-3 text-base font-semibold text-foreground transition-colors hover:text-primary"
                    >
                      <span>{link.name}</span>
                      <span className="text-primary/30 text-sm" aria-hidden>→</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              {/* collections accordion */}
              <AnimatePresence>
                {isCollectionsOpen && (
                  <motion.div
                    key="mobile-cats"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {categories.map((cat) => (
                        <Link
                          key={cat}
                          href="#catalog"
                          onClick={closeMenus}
                          className="rounded-xl bg-accent/8 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary text-center"
                        >
                          {categoryLabel(cat)}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Link
                href="#catalog"
                onClick={closeMenus}
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-burgundy"
              >
                Shop the edit
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Desktop collections mega-menu ───────────────────────────────── */}
      <AnimatePresence>
        {isCollectionsOpen && (
          <motion.div
            key="mega-menu"
            className="fixed inset-x-0 top-0 z-40 hidden overflow-hidden border-b border-primary/10 md:block"
            style={{ backgroundColor: "rgba(248,244,240,0.97)", backdropFilter: "blur(24px)" }}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onMouseEnter={() => setIsCollectionsOpen(true)}
            onMouseLeave={() => setIsCollectionsOpen(false)}
          >
            <div className="mx-auto w-full max-w-7xl px-10 pt-24 pb-10">
              <div className="grid gap-8 lg:grid-cols-[1fr_1fr_1fr_0.85fr]">
                {groups.map((group, i) => (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.22 }}
                    className={i < groups.length - 1 ? "border-r border-primary/8 pr-8" : ""}
                  >
                    <p className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
                      <span className="h-px w-5 bg-primary/35" />
                      {group.title}
                    </p>
                    <div className="flex flex-col gap-3">
                      {group.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeMenus}
                          className="group flex items-start justify-between gap-3 text-foreground"
                        >
                          <div>
                            <p className="display-font text-xl transition-colors group-hover:text-primary">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-xs text-primary-dark/50">{item.note}</p>
                          </div>
                          <motion.span
                            className="mt-1 text-accent text-sm"
                            whileHover={{ x: 3 }}
                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                          >
                            →
                          </motion.span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {/* promo card */}
                <motion.div
                  className="rounded-3xl bg-linear-to-b from-primary-burgundy/8 to-accent/12 p-5"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.22 }}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
                    Atelier note
                  </p>
                  <h3 className="display-font mt-3 text-2xl text-foreground leading-snug">
                    New festive arrivals ready to browse.
                  </h3>
                  <p className="mt-2.5 text-xs leading-5 text-primary-dark/55">
                    Curated kundan chokers, layered necklaces, mangalsutras, and
                    embellished watches for gifting and celebration.
                  </p>
                  <Link
                    href="#catalog"
                    onClick={closeMenus}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-primary/14 bg-white/70 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    View all designs <span aria-hidden>→</span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Sheet */}
      <CartSheet isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
