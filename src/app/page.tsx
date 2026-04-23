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
    imageUrl: "https://picsum.photos/seed/shibel-hero1/1200/600",
    imageHint: "elegant perfume display",
    altText: "Exhibición elegante de perfumes shibel",
    title: "shibel",
    description: "Descubre tu fragancia insignia. Explora nuestra colección curada de perfumes exquisitos.",
    buttonText: "Explorar Colección",
    buttonLink: "/products",
  },
  {
    imageUrl: "https://picsum.photos/seed/shibel-hero2/1200/600",
    imageHint: "fragrance ingredients",
    altText: "Ingredientes naturales utilizados en perfumes",
    title: "Ingredientes Puros, Lujo Puro",
    description: "Elaborados con los mejores botánicos y esencias de todo el mundo.",
    buttonText: "Saber más",
    buttonLink: "/about",
  },
  {
    imageUrl: "https://picsum.photos/seed/shibel-hero3/1200/600",
    imageHint: "luxury scent bottle",
    altText: "Una lujosa botella de perfume",
    title: "Nuevas Llegadas",
    description: "Experimenta las últimas adiciones a nuestra exclusiva línea de fragancias.",
    buttonText: "Comprar Novedades",
    buttonLink: "/products?sort=newest",
  },
];

const inspirationImages = [
  {
    src: "https://picsum.photos/seed/shibel-insp1/800/600",
    alt: "Imagen de estilo de vida de perfume 1",
    hint: "perfume lifestyle",
    caption: "Elegancia en Cada Gota",
  },
  {
    src: "https://picsum.photos/seed/shibel-insp2/800/600",
    alt: "Imagen de estilo de vida de perfume 2",
    hint: "scent bottle",
    caption: "Creado para Ti",
  },
  {
    src: "https://picsum.photos/seed/shibel-insp3/800/600",
    alt: "Imagen de estilo de vida de perfume 3",
    hint: "fragrance notes",
    caption: "Una Sinfonía de Aromas",
  },
];

export default async function HomePage() {
  noStore(); 
  const uniqueScentProfiles = await getUniqueScentProfiles(); 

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
        <h2 className="font-headline text-4xl font-semibold text-center mb-10">Explora Nuestros Aromas</h2>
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
        <h2 className="font-headline text-4xl font-semibold text-center mb-10">Inspiración Destacada</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {inspirationImages.map((img, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg aspect-w-4 aspect-h-3 h-[400px]">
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
      {await Promise.all(productCategories.map(async (category) => {
        const products = await getProductsByCategory(category.name, 3);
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
                  Ver todo en {category.name} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>
        );
      }))}
    </div>
  );
}
