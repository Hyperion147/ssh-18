"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useProductStore } from "../store/useProductStore";
import { useAuth } from "../hooks/useAuth";
import { useCartStore } from "../store/useCartStore";
import { FaArrowRight } from "react-icons/fa6";
import CartSheet from "./CartSheet";

type CategoryGroup = {
  title: string;
  items: { label: string; href: string; note: string }[];
};

function categoryLabel(c: string) {
  return c.charAt(0).toUpperCase() + c.slice(1);
}

const collectionGroups = (categories: string[], isHome: boolean): CategoryGroup[] => {
  const h = (hash: string) => isHome ? `#${hash}` : `/#${hash}`;
  return [
    {
      title: "Signature Line",
      items: categories.slice(0, 2).map((c) => ({
        label: categoryLabel(c),
        href: `/products?category=${c}`,
        note: "Festive statement pieces",
      })),
    },
    {
      title: "Daily Keepsakes",
      items: categories.slice(2).map((c) => ({
        label: categoryLabel(c),
        href: `/products?category=${c}`,
        note: "Easy gifting and repeat wear",
      })),
    },
    {
      title: "Quick Links",
      items: [
        { label: "All Designs", href: "/products", note: "Browse every piece" },
        { label: "Spotlight", href: h("spotlight"), note: "View the selected product" },
        { label: "Featured", href: h("catalog"), note: "Curated favourites" },
      ],
    },
  ];
};

const NAV_LINKS = [
  { name: "Collections", hash: "catalog" },
  { name: "Featured", hash: "spotlight" },
  { name: "Catalog", hash: "catalog" },
  { name: "Shop", href: "/products" },
];

/** Returns the correct href depending on whether we're already on the homepage */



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
  const cartCount = useCartStore((s) => s.totalCount());
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products]
  );

  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  // After navigating to "/" from another page, scroll to the stored hash
  useEffect(() => {
    if (!isHome) return;
    const hash = sessionStorage.getItem("scrollTo");
    if (!hash) return;
    sessionStorage.removeItem("scrollTo");
    // Wait for page content to render
    const id = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 120);
    return () => clearTimeout(id);
  }, [isHome]);

  /** On homepage: smooth-scroll. On other pages: navigate then scroll. */
  const handleHashClick = useCallback(
    (e: React.MouseEvent, hash: string) => {
      closeMenus();
      if (isHome) {
        e.preventDefault();
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      } else {
        e.preventDefault();
        sessionStorage.setItem("scrollTo", hash);
        router.push("/");
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isHome, router]
  );
  const isScrolledAway = !isHome || isScrolled || isCollectionsOpen;
  const groups = useMemo(() => collectionGroups(categories, isHome), [categories, isHome]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  const closeMenus = () => {
    setIsCollectionsOpen(false);
    setIsMobileMenuOpen(false);
  };

  // icons always solid white bg
  const iconBtn =
    "relative flex h-9 w-9 items-center justify-center rounded-full border border-primary/12 bg-white text-foreground shadow-sm transition-all duration-200 hover:bg-neutral-light hover:border-primary/20 hover:shadow-md";

  return (
    <>
      {/* ── Bar ─────────────────────────────────────────────────────────── */}
      <motion.nav
        className="fixed inset-x-0 top-0 z-50"
        onMouseLeave={() => setIsCollectionsOpen(false)}
      >
        {/* animated backdrop — transparent idle, solid on scroll */}
        <motion.div
          className="absolute inset-0 border-b"
          animate={{
            backgroundColor: isScrolledAway ? "rgba(250,248,246,1)" : "rgba(255,255,255,0)",
            backdropFilter: isScrolledAway ? "blur(12px)" : "blur(0px)",
            borderColor: isScrolledAway ? "rgba(92,46,46,0.08)" : "transparent",
          }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />

        <div className="relative flex w-full items-center justify-between px-5 py-3 lg:px-10">

          {/* Logo */}
          <Link
            href={isHome ? "/" : "/"}
            className="flex items-center gap-2.5 z-10"
            onClick={(e) => { closeMenus(); if (isHome) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } }}
          >
            <motion.div className="relative h-9 w-24 sm:h-10 sm:w-12">
              {logo ? (
                <Image src={logo} alt="Roshni Creations" fill sizes="112px" className="object-contain object-left" />
              ) : null}
            </motion.div>
            <div className="hidden sm:block">
              <motion.p
                className="display-font text-[15px] leading-none"
                animate={{ color: isScrolledAway ? "var(--primary-dark-brown)" : "#ffffff" }}
                transition={{ duration: 0.35 }}
              >
                Roshni Creations
              </motion.p>
              <motion.p
                className="mt-0.5 text-[9px] uppercase tracking-[0.26em]"
                animate={{ color: isScrolledAway ? "rgba(74,36,36,0.48)" : "rgba(255,255,255,0.7)" }}
                transition={{ duration: 0.35 }}
              >
                Jewelry house
              </motion.p>
            </div>
          </Link>

          {/* Desktop centre pill */}
          

          {/* Right — icons + CTA (desktop) */}
          <div className="hidden md:flex items-center gap-2">
            <motion.div
            className="flex items-center gap-1 rounded-full px-2 py-1.5"
            animate={{
              backgroundColor: isScrolledAway ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.12)",
              boxShadow: isScrolledAway ? "0 2px 20px rgba(92,46,46,0.08), inset 0 1px 0 rgba(255,255,255,0.8)" : "none",
              borderColor: isScrolledAway ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.15)",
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
                <a
                  href={link.href ?? `#${link.hash}`}
                  onClick={(e) => {
                    if (link.href) return; // let Next.js handle full navigation
                    if (link.name === "Collections") return;
                    handleHashClick(e, link.hash!);
                  }}
                  className="group flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 cursor-pointer"
                >
                  <motion.span
                    animate={{ color: isScrolledAway ? "var(--primary-dark-brown)" : "#ffffff" }}
                    transition={{ duration: 0.3 }}
                  >
                    {link.name}
                  </motion.span>
                  {link.name === "Collections" && (
                    <motion.span
                      animate={{
                        color: isScrolledAway ? "rgba(74,36,36,0.5)" : "rgba(255,255,255,0.5)",
                        rotate: isCollectionsOpen ? 180 : 0,
                      }}
                      transition={{ duration: 0.25 }}
                    >
                      <ChevronDown className="h-3 w-3" />
                    </motion.span>
                  )}
                </a>
              </div>
            ))}
          </motion.div>
            {/* Profile */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              {isAuthenticated ? (
                <Link
                  href="/profile"
                  aria-label="Account"
                  className={iconBtn}
                >
                  <ProfileIcon className="h-4 w-4" />
                </Link>
              ) : (
                <Link
                  href="/login"
                  aria-label="Login"
                  className={iconBtn}
                >
                  <ProfileIcon className="h-4 w-4" />
                </Link>
              )}
            </motion.div>

            {/* Cart */}
            <motion.button
              type="button"
              aria-label="Cart"
              className={iconBtn}
              onClick={() => setIsCartOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <CartIcon className="h-4 w-4" />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </motion.button>
          </div>

          {/* Mobile right — cart + hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <motion.button
              type="button"
              aria-label="Cart"
              className={iconBtn}
              onClick={() => setIsCartOpen(true)}
              whileTap={{ scale: 0.92 }}
            >
              <CartIcon className="h-4 w-4" />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </motion.button>

            <motion.button
              type="button"
              aria-label="Toggle menu"
              className={iconBtn}
              onClick={() => setIsMobileMenuOpen((o) => !o)}
              whileTap={{ scale: 0.92 }}
            >
              <div className="flex h-3.5 w-4 flex-col justify-between">
                <motion.span
                  className="h-px w-full bg-primary-dark origin-center"
                  animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                />
                <motion.span
                  className="h-px w-full bg-primary-dark"
                  animate={isMobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="h-px w-full bg-primary-dark origin-center"
                  animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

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
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={(e) => {
                            closeMenus();
                            // Only intercept hash links; let /products links navigate normally
                            if (item.href.includes('#')) {
                              handleHashClick(e, item.href.replace(/^\/?#/, ""));
                            }
                          }}
                          className="group flex items-start justify-between gap-3 text-foreground cursor-pointer"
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
                        </a>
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
                    href="/products"
                    onClick={closeMenus}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-primary/14 bg-white/70 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:text-primary cursor-pointer"
                  >
                    View all designs <span aria-hidden>→</span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mobile menu ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* backdrop */}
            <motion.div
              className="fixed inset-0 z-30 bg-primary-dark/30 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenus}
            />

            {/* panel */}
            <motion.div
              className="fixed inset-x-0 top-0 z-40 md:hidden"
              style={{ backgroundColor: "rgba(250,248,246,0.98)", backdropFilter: "blur(20px)" }}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* top bar — logo + close */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-primary/8">
                <Link href="/" onClick={closeMenus} className="flex items-center gap-2.5">
                  <div className="relative h-9 w-24">
                    {logo && <Image src={logo} alt="Roshni Creations" fill sizes="96px" className="object-contain object-left" />}
                  </div>
                </Link>
                <button
                  onClick={closeMenus}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/12 bg-white text-primary-dark"
                  aria-label="Close menu"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* nav links */}
              <div className="px-5 py-6 space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href ?? `#${link.hash}`}
                    onClick={(e) => {
                      if (link.href) return;
                      handleHashClick(e, link.hash!);
                    }}
                    className="flex items-center justify-between py-3.5 border-b border-primary/6 cursor-pointer"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.05 }}
                  >
                    <span className="display-font text-2xl text-primary-dark">{link.name}</span>
                    <span className="text-primary/40 text-lg">
                      <FaArrowRight />
                    </span>
                  </motion.a>
                ))}
              </div>

              {/* bottom actions */}
              <motion.div
                className="px-5 pb-8 pt-2 flex flex-col gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
              >
                {isAuthenticated ? (
                  <Link
                    href="/profile"
                    onClick={closeMenus}
                    className="flex items-center gap-3 py-3 px-4 rounded-md border border-primary/12 bg-white text-primary-dark text-sm font-medium"
                  >
                    <ProfileIcon className="h-4 w-4" />
                    My Account
                  </Link>
                ) : (
                  <Link
                    href="/login"
                    onClick={closeMenus}
                    className="flex items-center justify-center gap-2 py-3 px-4 bg-primary-dark text-white text-sm font-bold tracking-widest"
                  >
                    SIGN IN
                  </Link>
                )}
                <button
                  onClick={() => { closeMenus(); setIsCartOpen(true); }}
                  className="flex items-center gap-3 py-3 px-4 rounded-md border border-primary/12 bg-white text-primary-dark text-sm font-medium"
                >
                  <CartIcon className="h-4 w-4" />
                  Cart
                  {mounted && cartCount > 0 && (
                    <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
                      {cartCount}
                    </span>
                  )}
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Sheet */}
      <CartSheet isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}