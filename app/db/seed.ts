import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const LOGO = "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/refs/heads/main/assets/RoshniCreationsLogo.webp";

const data = [
  {
    id: "prod_001", name: "Premium Kundan Choker", price: 1800, category: "choker",
    rating: 4.5, stock: 12, is_featured: true, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/01/product-001-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/01/product-001-2.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/01/product-001-3.webp",
    ],
  },
  {
    id: "prod_002", name: "Premium Pink Beads Necklace", price: 450, category: "necklace",
    rating: 4.6, stock: 10, is_featured: false, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/02/product-002-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/02/product-002-2.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/02/product-002-3.webp",
    ],
  },
  {
    id: "prod_003", name: "Premium Green Beads Necklace", price: 350, category: "necklace",
    rating: 4.2, stock: 7, is_featured: false, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/03/product-003-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/03/product-003-2.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/03/product-003-3.webp",
    ],
  },
  {
    id: "prod_004", name: "Premium Moon Mangalsutra", price: 450, category: "mangalsutra",
    rating: 4.8, stock: 9, is_featured: true, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/04/product-004-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/04/product-004-2.webp",
    ],
  },
  {
    id: "prod_005", name: "Premium Bridal Watch", price: 1070, category: "watch",
    rating: 4.4, stock: 15, is_featured: false, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/05/product-005-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/05/product-005-2.webp",
    ],
  },
  {
    id: "prod_006", name: "Premium Black Bead Necklace", price: 970, category: "necklace",
    rating: 4.9, stock: 4, is_featured: true, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/06/product-006-1.webp",
    ],
  },
  {
    id: "prod_007", name: "Premium Kundan Mangalsutra", price: 890, category: "mangalsutra",
    rating: 4.8, stock: 6, is_featured: false, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/07/product-007-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/07/product-007-2.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/07/product-007-3.webp",
    ],
  },
  {
    id: "prod_008", name: "Premium Kundan Mangalsutra – Royal Edition", price: 990, category: "mangalsutra",
    rating: 4.7, stock: 8, is_featured: true, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/08/product-008-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/08/product-008-2.webp",
    ],
  },
  {
    id: "prod_009", name: "Brass Beaded Necklace", price: 1080, category: "necklace",
    rating: 4.9, stock: 16, is_featured: false, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/09/product-009-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/09/product-009-2.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/09/product-009-3.webp",
    ],
  },
  {
    id: "prod_010", name: "Grace Premium Necklace", price: 1080, category: "necklace",
    rating: 4.7, stock: 13, is_featured: false, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/10/product-010-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/10/product-010-2.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/10/product-010-3.webp",
    ],
  },
  {
    id: "prod_011", name: "Grace Premium Watch", price: 1099, category: "watch",
    rating: 4.8, stock: 19, is_featured: true, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/11/product-011-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/11/product-011-2.webp",
    ],
  },
  {
    id: "prod_012", name: "Rainbow Beads Premium Watch", price: 1099, category: "watch",
    rating: 4.7, stock: 20, is_featured: false, created_at: "2026-04-10",
    description: "Elegant handcrafted jewellery designed for timeless beauty and modern grace.",
    images: [
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/12/product-012-1.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/12/product-012-2.webp",
      "https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/main/assets/12/product-012-3.webp",
    ],
  },
];

async function seed() {
  console.log('Seeding...');

  // Logo
  const { error: logoErr } = await supabase
    .from('site_config')
    .upsert({ key: 'logo', value: LOGO }, { onConflict: 'key' });
  if (logoErr) throw logoErr;
  console.log('  ✓ logo');

  for (const item of data) {
    const { images, ...productData } = item;

    // Upsert product
    const { error: prodErr } = await supabase
      .from('products')
      .upsert(productData, { onConflict: 'id' });
    if (prodErr) throw prodErr;

    // Replace images
    await supabase.from('product_images').delete().eq('product_id', item.id);
    if (images.length > 0) {
      const { error: imgErr } = await supabase.from('product_images').insert(
        images.map((url, position) => ({ product_id: item.id, url, position }))
      );
      if (imgErr) throw imgErr;
    }

    console.log(`  ✓ ${item.name}`);
  }

  console.log('Done.');
  process.exit(0);
}

seed().catch((e) => { console.error(e); process.exit(1); });
