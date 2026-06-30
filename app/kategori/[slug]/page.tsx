import { mockCategories, mockProducts } from "@/data/mock";
import CategoryContent from "./CategoryContent";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return mockCategories.map((cat) => ({
    slug: cat.slug,
  }));
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;

  // Find category detail
  const category = mockCategories.find((c) => c.slug === slug);
  if (!category) {
    notFound();
  }

  // Filter mock products by brand slug matching this category
  const initialProducts = mockProducts.filter((p) => p.brand === slug);

  return (
    <CategoryContent
      categorySlug={slug}
      categoryName={category.name}
      categoryIcon={category.icon}
      initialProducts={initialProducts}
    />
  );
}
