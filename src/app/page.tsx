
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ProductCard from "@/components/products/product-card";
import { getProductsByCategory, getUniqueScentProfiles, productCategories } from "@/lib/mock-data";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { unstable_noStore as noStore } from 'next/cache';

const heroSlides = [
  {
    imageUrl: "https://placehold.co/1200x600.png",
    imageHint: "elegant perfume display",
    altText: "Elegant display of shibel perfumes",
    title: "shibel",
    description: "Discover Your Signature Scent. Explore our curated collection of exquisite perfumes.",
    buttonText: "Explore Collection",
    buttonLink: "/products",
  },
  {
    imageUrl: "https://placehold.co/1200x600.png",
    imageHint: "fragrance ingredients",
    altText: "Natural ingredients used in perfumes",
    title: "Pure Ingredients, Pure Luxury",
    description: "Crafted from the finest botanicals and essences from around the world.",
    buttonText: "Learn More",
    buttonLink: "/about",
  },
  {
    imageUrl: "https://placehold.co/1200x600.png",
    imageHint: "luxury scent bottle",
    altText: "A luxurious perfume bottle",
    title: "New Arrivals",
    description: "Experience the latest additions to our exclusive fragrance line.",
    buttonText: "Shop New",
    buttonLink: "/products?sort=newest",
  },
];

const inspirationImages = [
  {
    src: "https://placehold.co/800x600.png",
    alt: "Perfume lifestyle image 1",
    hint: "perfume lifestyle",
    caption: "Elegance in Every Drop",
  },
  {
    src: "https://placehold.co/800x600.png",
    alt: "Perfume lifestyle image 2",
    hint: "scent bottle",
    caption: "Crafted for You",
  },
  {
    src: "https://placehold.co/800x600.png",
    alt: "Perfume lifestyle image 3",
    hint: "fragrance notes",
    caption: "A Symphony of Scents",
  },
];

export default async function HomePage() {
  noStore(); // Opt out of caching for this page as product data is dynamic
  const uniqueScentProfiles = await getUniqueScentProfiles(); // Now async

  return (
    <div className="space-y-16">
      {/* Hero Section Carousel */}
      <section className="w-full">
        <Carousel
          className="w-full rounded-lg overflow-hidden shadow-xl"
          opts={{
            loop: true,
          }}
        >
          <CarouselContent>
            {heroSlides.map((slide, index) => (
              <CarouselItem key={index} className="relative h-[60vh] min-h-[400px] md:h-[70vh]">
                <Image
                  src={slide.imageUrl}
                  alt={slide.altText}
                  fill
                  style={{objectFit:"cover"}}
                  quality={75}
                  className="opacity-40"
                  priority={index === 0}
                  data-ai-hint={slide.imageHint}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-t from-black/50 via-transparent to-transparent">
                  <div className="relative z-10 max-w-3xl">
                    <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-6 leading-tight shadow-md">
                      {slide.title}
                    </h1>
                    <p className="font-body text-xl md:text-2xl text-gray-200 mb-8 shadow-sm">
                      {slide.description}
                    </p>
                    <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-4">
                      <Link href={slide.buttonLink}>
                        {slide.buttonText} <ArrowRight className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white bg-black/30 hover:bg-black/50 border-none h-12 w-12" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white bg-black/30 hover:bg-black/50 border-none h-12 w-12" />
        </Carousel>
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

      {/* Featured Inspiration Section */}
      <section>
        <h2 className="font-headline text-4xl font-semibold text-center mb-10">Featured Inspiration</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {inspirationImages.map((img, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg aspect-w-4 aspect-h-3">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                style={{objectFit:"cover"}}
                className="transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={img.hint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10"></div>
              <div className="absolute bottom-0 left-0 p-4 md:p-6">
                <h3 className="font-headline text-xl md:text-2xl text-white font-semibold">{img.caption}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Separator className="my-12" />

      {/* Product Categories Sections */}
      {/* We need to iterate and await data for each category */}
      {await Promise.all(productCategories.map(async (category) => {
        const products = await getProductsByCategory(category.name, 3); // Now async
        if (products.length === 0) return null;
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
      }))}
    </div>
  );
}
