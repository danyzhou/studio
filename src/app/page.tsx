'use client';

import { Button } from "@/components/ui/button";
import Link from "next/link";
import ProductCard from "@/components/products/product-card";
import { getAllProducts, getUniqueScentProfiles, productCategories, type Product } from "@/lib/mock-data";
import Image from "next/image";
import { ArrowRight, ShoppingBag, Loader2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { useEffect, useState } from "react";

export default function HomePage() {
  const { language } = useLanguage();
  const t = translations[language];
  
  const [products, setProducts] = useState<Product[]>([]);
  const [profiles, setProfiles] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const allProducts = await getAllProducts();
      const uniqueProfiles = await getUniqueScentProfiles();
      setProducts(allProducts.filter(p => p.isActive).slice(0, 18));
      setProfiles(uniqueProfiles);
      setIsLoading(false);
    }
    fetchData();
  }, []);

  const heroSlides = [
    {
      imageUrl: "https://picsum.photos/seed/shibel-hero1/1200/600",
      imageHint: "elegant perfume display",
      altText: t.hero.title1,
      title: t.hero.title1,
      description: t.hero.desc1,
      buttonText: t.hero.btn1,
      buttonLink: "/products",
    },
    {
      imageUrl: "https://picsum.photos/seed/shibel-hero2/1200/600",
      imageHint: "fragrance ingredients",
      altText: t.hero.title2,
      title: t.hero.title2,
      description: t.hero.desc2,
      buttonText: t.hero.btn2,
      buttonLink: "/about",
    },
    {
      imageUrl: "https://picsum.photos/seed/shibel-hero3/1200/600",
      imageHint: "luxury scent bottle",
      altText: t.hero.title3,
      title: t.hero.title3,
      description: t.hero.desc3,
      buttonText: t.hero.btn3,
      buttonLink: "/products?sort=newest",
    },
  ];

  const inspirationImages = [
    {
      src: "https://picsum.photos/seed/shibel-insp1/800/600",
      alt: "Inspiration 1",
      hint: "perfume lifestyle",
      caption: t.sections.artAroma,
    },
    {
      src: "https://picsum.photos/seed/shibel-insp2/800/600",
      alt: "Inspiration 2",
      hint: "scent bottle",
      caption: t.sections.scentProfile,
    },
    {
      src: "https://picsum.photos/seed/shibel-insp3/800/600",
      alt: "Inspiration 3",
      hint: "fragrance notes",
      caption: t.sections.artAroma,
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-20">
      {/* Hero Section Carousel */}
      <section className="w-full">
        <Carousel
          className="w-full rounded-2xl overflow-hidden shadow-2xl"
          opts={{ loop: true }}
        >
          <CarouselContent>
            {heroSlides.map((slide, index) => (
              <CarouselItem key={index} className="relative h-[65vh] min-h-[450px] md:h-[75vh]">
                <Image
                  src={slide.imageUrl}
                  alt={slide.altText}
                  fill
                  style={{objectFit:"cover"}}
                  quality={85}
                  className="opacity-50"
                  priority={index === 0}
                  data-ai-hint={slide.imageHint}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                  <div className="relative z-10 max-w-3xl">
                    <h1 className="font-headline text-6xl md:text-8xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                      {slide.title}
                    </h1>
                    <p className="font-body text-xl md:text-2xl text-gray-100 mb-10 max-w-2xl mx-auto drop-shadow-md">
                      {slide.description}
                    </p>
                    <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-xl px-10 py-7 rounded-full transition-all hover:scale-105 shadow-xl">
                      <Link href={slide.buttonLink}>
                        {slide.buttonText} <ArrowRight className="ml-2 h-6 w-6" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-6 top-1/2 -translate-y-1/2 z-20 text-white bg-black/20 hover:bg-black/40 border-none h-14 w-14 backdrop-blur-sm" />
          <CarouselNext className="absolute right-6 top-1/2 -translate-y-1/2 z-20 text-white bg-black/20 hover:bg-black/40 border-none h-14 w-14 backdrop-blur-sm" />
        </Carousel>
      </section>

      {/* Main Collection Section */}
      <section className="container mx-auto px-4">
        <header className="text-center mb-16 space-y-4">
          <h2 className="font-headline text-5xl font-bold">{t.sections.collection}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t.sections.collectionDesc}
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </header>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-secondary/20 rounded-3xl border-2 border-dashed">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground opacity-50 mb-4" />
            <p className="text-xl text-muted-foreground">No products available yet.</p>
          </div>
        )}

        <div className="text-center mt-16">
          <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-6 text-lg rounded-full transition-all">
            <Link href="/products">
              {t.sections.viewAll} <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Separator className="opacity-50" />

      {/* Scent Profile Section */}
      <section className="bg-secondary/30 py-16 rounded-[3rem]">
        <h2 className="font-headline text-4xl font-semibold text-center mb-12">{t.sections.scentProfile}</h2>
        <div className="flex flex-wrap justify-center gap-4 px-4">
          {profiles.map((profile) => (
            <Button key={profile} variant="ghost" size="lg" asChild className="bg-background border border-primary/20 text-primary hover:bg-primary hover:text-white transition-all shadow-sm hover:shadow-md px-8 py-6 rounded-xl">
              <Link href={`/products?filter_scentProfile=${encodeURIComponent(profile)}`}>
                {profile}
              </Link>
            </Button>
          ))}
        </div>
      </section>

      {/* Featured Inspiration Section */}
      <section>
        <h2 className="font-headline text-4xl font-semibold text-center mb-12">{t.sections.artAroma}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {inspirationImages.map((img, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl shadow-xl aspect-[4/5] md:aspect-[3/4]">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                style={{objectFit:"cover"}}
                className="transition-transform duration-700 group-hover:scale-110"
                data-ai-hint={img.hint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <h3 className="font-headline text-2xl md:text-3xl text-white font-bold mb-2">{img.caption}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mini Category Previews */}
      <section className="pb-16">
        <h2 className="font-headline text-4xl font-semibold text-center mb-16 underline decoration-accent decoration-4 underline-offset-8">{t.sections.featuredCats}</h2>
        <div className="space-y-20">
          {productCategories.map((category) => {
            const categoryProducts = products
              .filter(p => p.scentProfile.some(profile => category.profiles.includes(profile)))
              .slice(0, 3);

            if (categoryProducts.length === 0) return null;
            return (
              <div key={category.name} className="space-y-8">
                <div className="flex items-center justify-between border-b border-primary/10 pb-4">
                   <h3 className="font-headline text-3xl font-bold italic">{category.name}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {categoryProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
