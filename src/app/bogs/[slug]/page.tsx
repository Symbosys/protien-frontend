import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo-config";
import BlogDetail from "@/pages/BlogDetail";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildPageMetadata({
    title: "Nutrition & Fitness Article",
    description:
      "Read fitness, nutrition, and supplement articles on Fuel & Nutrients.",
    path: `/blog/${encodeURIComponent(slug)}`,
    noIndex: true,
    follow: true,
  });
}

export default function Page() {
  return <BlogDetail />;
}
