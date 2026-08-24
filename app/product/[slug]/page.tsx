import { notFound } from 'next/navigation';
import { getProductBySlug, getRelatedProducts, products } from '@/lib/data';
import { Product } from '@/lib/types';
import { ProductDetailClient } from './ProductDetailClient';

export function generateStaticParams() {
  return products.map((product: Product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };

  return {
    title: product.title,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.title,
      description: product.description.slice(0, 160),
      images: product.images,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product, 4);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
