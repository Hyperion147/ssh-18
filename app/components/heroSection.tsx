'use client';

import { motion } from 'motion/react';
import { CardContainer, CardBody, CardItem } from '@/components/ui/3d-card';
import { useProducts } from '../hooks/useProducts';

const DUMMY = {
  image: 'https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/01/product-001-1.webp',
  name: 'Kundan Choker',
  price: '₹4,200',
  tag: 'Signature Edit',
  description:
    'Hand-set kundan stones in 22k gold foil, finished with a silk thread closure. Each piece takes three days to craft.',
};

const LINES = [
  'Worn by queens,',
  'made for you.',
  'Every stone tells',
  'a story.',
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number,number,number,number], delay },
});

export default function HeroSection() {
  useProducts(); // trigger fetch

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-neutral-light">

      {/* subtle grain overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
          backgroundSize: '180px',
        }}
      />

      {/* warm radial glow */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full bg-secondary/20 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-accent/15 blur-[100px]" />
      </div>

      {/* main grid */}
      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-24 pb-16 lg:grid-cols-2 lg:gap-0 lg:px-12">

        {/* ── LEFT — copy ─────────────────────────────────────────── */}
        <div className="flex flex-col justify-center">

          {/* eyebrow */}
          <motion.p
            {...fade(0.1)}
            className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-primary/60"
          >
            <span className="h-px w-8 bg-primary/30" />
            New Festive Collection
          </motion.p>

          {/* funky italic lines */}
          <div className="mb-8 space-y-1 overflow-hidden">
            {LINES.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number,number,number,number], delay: 0.15 + i * 0.1 }}
                className={`leading-none tracking-tight text-foreground ${
                  i % 2 === 0
                    ? 'text-5xl lg:text-6xl xl:text-7xl font-bold'
                    : 'text-4xl lg:text-5xl xl:text-6xl italic text-primary/70'
                }`}
                style={{
                  fontFamily: i % 2 === 0
                    ? 'var(--font-playfair), serif'
                    : 'var(--font-cormorant), serif',
                  fontStyle: i % 2 !== 0 ? 'italic' : 'normal',
                  fontWeight: i % 2 === 0 ? 700 : 300,
                }}
              >
                {line}
              </motion.p>
            ))}
          </div>

          {/* description */}
          <motion.p
            {...fade(0.6)}
            className="mb-10 max-w-sm text-base leading-7 text-primary-dark/60"
          >
            Handcrafted jewellery rooted in tradition, designed for the modern woman.
            Each piece is a celebration of craft, culture, and quiet luxury.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fade(0.75)} className="flex flex-wrap items-center gap-4">
            <a
              href="#catalog"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-primary-burgundy hover:shadow-lg hover:-translate-y-0.5"
            >
              Shop the collection
            </a>
            <a
              href="#spotlight"
              className="flex items-center gap-2 text-sm font-semibold text-foreground/70 transition-colors hover:text-primary"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/15 bg-white/60">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current" aria-hidden>
                  <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              See spotlight
            </a>
          </motion.div>

          {/* stats row */}
          <motion.div
            {...fade(0.9)}
            className="mt-14 flex items-center gap-8 border-t border-primary/8 pt-8"
          >
            {[
              { value: '2,400+', label: 'Pieces crafted' },
              { value: '18 yrs', label: 'Of artisanship' },
              { value: '100%', label: 'Handmade' },
            ].map((s) => (
              <div key={s.label}>
                <p
                  className="text-2xl font-bold text-foreground"
                  style={{ fontFamily: 'var(--font-playfair), serif' }}
                >
                  {s.value}
                </p>
                <p className="mt-0.5 text-xs text-primary-dark/45 uppercase tracking-[0.18em]">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT — 3D card ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="flex items-center justify-center"
        >
          <CardContainer containerClassName="py-0">
            <CardBody className="relative h-[480px] w-[340px] rounded-3xl border border-primary/10 bg-white/70 shadow-xl backdrop-blur-sm">

              {/* image */}
              <CardItem translateZ={60} className="w-full">
                <div className="relative h-[300px] w-full overflow-hidden rounded-t-3xl">
                  <img
                    src={DUMMY.image}
                    alt={DUMMY.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  {/* tag badge */}
                  <CardItem
                    as="span"
                    translateZ={80}
                    className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur-sm"
                  >
                    {DUMMY.tag}
                  </CardItem>
                </div>
              </CardItem>

              {/* content */}
              <div className="flex flex-col gap-2 px-5 pt-4 pb-5">
                <CardItem translateZ={40} className="w-full flex items-start justify-between">
                  <p
                    className="text-xl font-semibold text-foreground"
                    style={{ fontFamily: 'var(--font-playfair), serif' }}
                  >
                    {DUMMY.name}
                  </p>
                  <p className="text-base font-bold text-primary">{DUMMY.price}</p>
                </CardItem>

                <CardItem translateZ={30} className="w-full">
                  <p className="text-xs leading-5 text-primary-dark/55">{DUMMY.description}</p>
                </CardItem>

                <CardItem translateZ={50} className="w-full mt-2">
                  <button className="w-full rounded-full bg-primary py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-burgundy">
                    Add to cart
                  </button>
                </CardItem>
              </div>

              {/* floating glow behind card */}
              <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-secondary/20 blur-2xl" />
            </CardBody>
          </CardContainer>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.28em] text-primary/40">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="h-8 w-px bg-linear-to-b from-primary/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
