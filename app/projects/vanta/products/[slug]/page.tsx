import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VantaProductDetail from "@/components/vanta-product-detail";
import { vantaProducts } from "@/lib/demo-project-data";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return vantaProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = vantaProducts.find((entry) => entry.slug === slug);

  if (!product) {
    return { title: "Product not found | VANTA demo" };
  }

  return {
    title: `${product.name} | VANTA demo`,
    description: `${product.description} Fictional product page by ARCFORM DIGITAL.`,
  };
}

export default async function VantaProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = vantaProducts.find((entry) => entry.slug === slug);

  if (!product) notFound();

  return <VantaProductDetail key={product.slug} product={product} />;
}
