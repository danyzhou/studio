
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ProductCard from "@/components/products/product-card";
import { getProductsByCategory, getUniqueScentProfiles, productCategories } from "@/lib/mock-data";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  const uniqueScentProfiles = getUniqueScentProfiles();

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] rounded-lg overflow-hidden shadow-xl flex items-center justify-center text-center p-8 bg-gradient-to-br from-primary to-secondary">
        <Image 
          src="https://placehold.co/1200x600.png" 
          alt="Abstract perfume background"
          layout="fill"
          objectFit="cover"
          quality={75}
          className="opacity-30"
          data-ai-hint="abstract perfume"
        />
        <div className="relative z-10">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-accent-foreground mb-6 leading-tight">
            Scent Boutique
          </h1>
          <p className="font-body text-xl md:text-2xl text-primary-foreground mb-8 max-w-2xl mx-auto">
            Discover Your Signature Scent. Explore our curated collection of exquisite perfumes.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/products">Explore Collection <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </section>

      {/* Browse by Scent Profile Section */}
      <section>
        <h2 className="font-headline text-4xl font-semibold text-center mb-10">Explore Our Scents</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {uniqueScentProfiles.map((profile) => (
            <Button key={profile} variant="outline" size="lg" asChild className="border-primary text-primary hover:bg-primary/10 hover:text-primary-focus">
              <Link href={`/products?filter_scentProfile=${encodeURIComponent(profile)}`}>
                {profile}
              </Link>
            </Button>
          ))}
        </div>
      </section>

      <Separator className="my-12" />

      {/* Product Categories Sections */}
      {productCategories.map((category) => {
        const products = getProductsByCategory(category.name, 3);
        if (products.length === 0) return null; // Don't render empty categories
        return (
          <section key={category.name}>
            <h2 className="font-headline text-4xl font-semibold text-center mb-10">{category.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="outline">
                <Link href={`/products?filter_category=${encodeURIComponent(category.name)}`}>
                  View All {category.name} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>
        );
      })}
    </div>
  );
}
