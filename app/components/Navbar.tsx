"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useProductStore } from "../store/useProductStore";

type CategoryGroup = {
  title: string;
  items: {
    label: string;
    href: string;
    note: string;
  }[];
};

function categoryLabel(category: string) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function categoryAnchor() {
  return "#catalog";
}

const collectionGroups = (categories: string[]): CategoryGroup[] => {
  const primary = categories.slice(0, 2);
  const secondary = categories.slice(2);

  return [
    {
      title: "Signature Line",
      items: primary.map((category) => ({
        label: categoryLabel(category),
        href: categoryAnchor(),
        note: "Festive statement pieces",
      })),
    },
    {
      title: "Daily Keepsakes",
      items: secondary.map((category) => ({
        label: categoryLabel(category),
        href: categoryAnchor(),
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
};

export default function Navbar() {
  const { logo, products } = useProductStore();
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Extract unique categories and featured count from products
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(p => p.category))];
    return uniqueCategories;
  }, [products]);

  const featuredCount = useMemo(() => {
    return products.filter(p => p.isFeatured).length;
  }, [products]);

  // true when nav is in its "light" state (scrolled or menu open)
  const isLight = isScrolled || isCollectionsOpen || isMobileMenuOpen;

  const navLinks = useMemo(
    () => [
      { name: "Collections", href: "#catalog" },
      { name: "Featured", href: "#spotlight" },
      { name: "Catalog", href: "#catalog" },
      { name: "Story", href: "#story" },
    ],
    []
  );

  const groups = useMemo(() => collectionGroups(categories), [categories]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  const closeMenus = () => {
    setIsCollectionsOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isLight
            ? "border-b border-[rgba(106,63,37,0.12)] bg-[rgba(251,244,236,0.92)] backdrop-blur-xl"
            : "bg-[rgba(255,252,248,0.72)] backdrop-blur-md"
        }`}
        onMouseLeave={() => setIsCollectionsOpen(false)}
      >
        <div className="flex w-full items-center justify-between px-6 py-4 lg:px-12">
          <Link
            href="#home"
            className="relative z-50 flex items-center gap-3"
            onClick={closeMenus}
          >
            <div className="relative h-10 w-28 sm:h-12 sm:w-32">
              <Image
                src={logo}
                alt="Roshni Creations"
                fill
                sizes="128px"
                className="object-contain object-left"
              />
            </div>
            <div className="hidden sm:block">
              <p className={`display-font text-lg leading-none transition-colors duration-500 ${isLight ? "text-[var(--foreground)]" : "text-white"}`}>
                Roshni Creations
              </p>
              <p className={`mt-1 text-[10px] uppercase tracking-[0.28em] transition-colors duration-500 ${isLight ? "text-[rgba(47,33,27,0.52)]" : "text-white/55"}`}>
                Jewelry house
              </p>
            </div>
          </Link>

          <div className={`hidden items-center gap-8 rounded-full px-6 py-3 transition-all duration-500 md:flex ${
            isLight
              ? "border border-white/45 bg-white/55 shadow-[0_14px_40px_rgba(92,48,28,0.08)]"
              : "border border-white/20 bg-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
          }`}>
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li
                  key={link.name}
                  onMouseEnter={() => {
                    if (link.name === "Collections") {
                      setIsCollectionsOpen(true);
                    }
                  }}
                >
                  <Link
                    href={link.href}
                    className={`group relative text-sm font-semibold transition-colors duration-500 hover:text-[var(--wine)] ${
                      isLight ? "text-[var(--foreground)]" : "text-white hover:text-white/70"
                    }`}
                  >
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-3/4 ${isLight ? "bg-[var(--wine)]" : "bg-white"}`} />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="#catalog"
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-500 ${
                isLight
                  ? "bg-[var(--foreground)] text-amber-100 hover:bg-[var(--wine)]"
                  : "bg-white text-[var(--foreground)] hover:bg-white/85"
              }`}
            >
              Shop the edit
            </Link>
          </div>

          <button
            type="button"
            className={`relative z-50 flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 md:hidden ${
              isLight
                ? "border-white/45 bg-white/60 text-[var(--foreground)]"
                : "border-white/25 bg-white/15 text-white"
            }`}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            <div className="flex h-4 w-5 flex-col justify-between">
              <span
                className={`h-0.5 w-full bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full bg-current transition-all duration-300 ${
                  isMobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-[rgba(248,239,227,0.96)] px-6 pt-28 pb-10 transition-all duration-500 md:hidden ${
          isMobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto flex h-full max-w-md flex-col overflow-y-auto">
          <div className="rounded-[2rem] border border-white/50 bg-white/65 p-6 shadow-[0_24px_60px_rgba(92,48,28,0.12)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="display-font text-2xl text-[var(--foreground)]">
                  Browse the house
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.24em] text-[rgba(47,33,27,0.5)]">
                  {featuredCount} featured highlights
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCollectionsOpen((open) => !open)}
                className="rounded-full border border-[var(--border-soft)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--wine)]"
              >
                Collections
              </button>
            </div>

            <ul className="mt-8 flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={closeMenus}
                    className="flex items-center justify-between rounded-[1.25rem] border border-[var(--border-soft)] bg-[rgba(255,255,255,0.56)] px-5 py-4 text-lg font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--wine)]"
                  >
                    <span>{link.name}</span>
                    <span aria-hidden="true">+</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div
              className={`overflow-hidden transition-all duration-500 ${
                isCollectionsOpen ? "mt-6 max-h-[420px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="grid gap-3">
                {categories.map((category) => (
                  <Link
                    key={category}
                    href={categoryAnchor()}
                    onClick={closeMenus}
                    className="rounded-[1.25rem] bg-[rgba(165,106,42,0.08)] px-4 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--foreground)] transition-colors hover:text-[var(--wine)]"
                  >
                    {categoryLabel(category)}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="#catalog"
              onClick={closeMenus}
              className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--wine)]"
            >
              Explore the catalog
            </Link>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 top-0 z-40 hidden min-h-[28rem] overflow-hidden border-b border-[rgba(106,63,37,0.12)] bg-[rgba(248,239,227,0.95)] backdrop-blur-2xl transition-all duration-500 md:block ${
          isCollectionsOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
        onMouseEnter={() => setIsCollectionsOpen(true)}
        onMouseLeave={() => setIsCollectionsOpen(false)}
      >
        <div className="flex h-full w-full items-start justify-center px-6 pt-28 pb-12 lg:px-12">
          <div className="w-full">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_1.2fr_1.2fr_0.9fr]">
              {groups.map((group, index) => (
                <div
                  key={group.title}
                  className={index < groups.length - 1 ? "lg:border-r lg:border-[rgba(106,63,37,0.12)] lg:pr-8" : ""}
                >
                  <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--wine)]">
                    <span className="h-px w-8 bg-[var(--wine)]/40" />
                    {group.title}
                  </p>
                  <div className="flex flex-col gap-4">
                    {group.items.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="group flex items-start justify-between gap-4 text-[var(--foreground)]"
                      >
                        <div>
                          <p className="display-font text-2xl transition-colors group-hover:text-[var(--wine)]">
                            {item.label}
                          </p>
                          <p className="mt-1 text-sm text-[rgba(47,33,27,0.58)]">
                            {item.note}
                          </p>
                        </div>
                        <span className="translate-x-0 text-[var(--gold)] transition-transform duration-300 group-hover:translate-x-1">
                          -&gt;
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <div className="rounded-[2rem] bg-[linear-gradient(180deg,rgba(109,48,64,0.08),rgba(165,106,42,0.14))] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--wine)]">
                  Atelier note
                </p>
                <h3 className="display-font mt-4 text-3xl text-[var(--foreground)]">
                  New festive arrivals are ready to browse.
                </h3>
                <p className="mt-4 text-sm leading-7 text-[rgba(47,33,27,0.66)]">
                  Explore curated kundan chokers, layered necklaces, mangalsutras,
                  and embellished watches designed for gifting and celebration.
                </p>
                <Link
                  href="#catalog"
                  className="mt-6 inline-flex items-center rounded-full border border-[var(--border-soft)] bg-white/65 px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--wine)]"
                >
                  View all designs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
