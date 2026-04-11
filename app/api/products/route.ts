import { NextResponse } from 'next/server';
import { db } from '@/app/db';
import { products, productImages, siteConfig } from '@/app/db/schema';
import { eq } from 'drizzle-orm';

export const revalidate = 60; // ISR — revalidate every 60s

export async function GET() {
  try {
    const [rows, images, logoRow] = await Promise.all([
      db.select().from(products).orderBy(products.createdAt),
      db.select().from(productImages).orderBy(productImages.position),
      db.select().from(siteConfig).where(eq(siteConfig.key, 'logo')),
    ]);

    // Group images by productId
    const imageMap = images.reduce<Record<string, string[]>>((acc, img) => {
      if (!acc[img.productId]) acc[img.productId] = [];
      acc[img.productId].push(img.url);
      return acc;
    }, {});

    const result = rows.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description ?? '',
      price: Number(p.price),
      category: p.category,
      rating: Number(p.rating),
      stock: p.stock,
      isFeatured: p.isFeatured,
      createdAt: p.createdAt.toISOString(),
      images: imageMap[p.id] ?? [],
    }));

    return NextResponse.json({
      products: result,
      logo: logoRow[0]?.value ?? '',
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch products' },
      { status: 500 }
    );
  }
}
