import { useMemo } from "react";
import { HeroSection } from "../../components/home/HeroSection";
import { BestSellingProducts } from "../../components/home/BestSellingProducts";
import { CategoriesSection } from "../../components/home/CategoriesSection";
import { FeaturedProducts } from "../../components/home/FeaturedProducts";
import { AllProductsSection } from "../../components/home/AllProductsSection";
import { PromotionalBanner } from "../../components/home/PromotionalBanner";
import { NewArrivals } from "../../components/home/NewArrivals";
import { BundlesSection } from "../../components/home/BundlesSection";
import { TestimonialsSection } from "../../components/home/TestimonialsSection";
import { StorySection } from "../../components/home/StorySection";
import { NewsletterSection } from "../../components/home/NewsletterSection";
export function HomePage({ ctx }) {
  const bundles = useMemo(
    () =>
      ctx.store.products.filter(
        (product) =>
          product.variants[0].parts.length && product.badge !== "Seasonal",
      ),
    [ctx.store.products],
  );
  return (
    <main className="flex-1 flex flex-col">
      <HeroSection store={ctx.store} hasBundles={bundles.length > 0} />
      <BestSellingProducts ctx={ctx} />
      <CategoriesSection ctx={ctx} />
      <FeaturedProducts ctx={ctx} />
      <AllProductsSection ctx={ctx} />
      <PromotionalBanner ctx={ctx} />
      <NewArrivals ctx={ctx} />
      {bundles.length > 0 && <BundlesSection ctx={ctx} products={bundles} />}
      <TestimonialsSection ctx={ctx} />
      <StorySection />
      <NewsletterSection ctx={ctx} />
    </main>
  );
}
