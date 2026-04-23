import { Button } from "@/components/ui/button";
import Link from "next/link";
import ProductCard from "@/components/products/product-card";
import { getAllProducts, getUniqueScentProfiles, productCategories } from "@/lib/mock-data";
import Image from "next/image";
import { ArrowRight, ShoppingBag } from "lucide-react";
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
  const allProducts = await getAllProducts();
  // Mostrar 18 productos (3 columnas x 6 filas)
  const featuredProducts = allProducts.filter(p => p.isActive).slice(0, 18);

  return (
    <div className="space-y-20">
      {/* Hero Section Carousel */}
      <section className="w-full">
        <Carousel
          className="w-full rounded-2xl overflow-hidden shadow-2xl"
          opts={{
            loop: true,
          }}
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

      {/* Main Collection Section: 3 Columns, 6 Rows (18 Products) */}
      <section className="container mx-auto px-4">
        <header className="text-center mb-16 space-y-4">
          <h2 className="font-headline text-5xl font-bold">Nuestra Colección Exclusiva</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explora nuestra selección completa de fragancias artesanales. Cada frasco cuenta una historia única.
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </header>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-secondary/20 rounded-3xl border-2 border-dashed">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground opacity-50 mb-4" />
            <p className="text-xl text-muted-foreground">Aún no hay productos en la colección.</p>
            <Button asChild variant="link" className="mt-4">
              <Link href="/admin888">Ir al panel para añadir productos</Link>
            </Button>
          </div>
        )}

        <div className="text-center mt-16">
          <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-6 text-lg rounded-full transition-all">
            <Link href="/products">
              Ver Todo el Catálogo <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Separator className="opacity-50" />

      {/* Browse by Scent Profile Section */}
      <section className="bg-secondary/30 py-16 rounded-[3rem]">
        <h2 className="font-headline text-4xl font-semibold text-center mb-12">Encuentra tu Perfil Olfativo</h2>
        <div className="flex flex-wrap justify-center gap-4 px-4">
          {uniqueScentProfiles.map((profile) => (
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
        <h2 className="font-headline text-4xl font-semibold text-center mb-12">Arte y Aroma</h2>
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
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">Descubre la esencia de shibel</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mini Category Previews */}
      <section className="pb-16">
        <h2 className="font-headline text-4xl font-semibold text-center mb-16 underline decoration-accent decoration-4 underline-offset-8">Categorías Destacadas</h2>
        <div className="space-y-20">
          {await Promise.all(productCategories.map(async (category) => {
            // Mostrar solo 3 por categoría aquí para mantener la jerarquía
            const categoryProducts = allProducts
              .filter(p => p.isActive && p.scentProfile.some(profile => category.profiles.includes(profile)))
              .slice(0, 3);

            if (categoryProducts.length === 0) return null;
            return (
              <div key={category.name} className="space-y-8">
                <div className="flex items-center justify-between border-b border-primary/10 pb-4">
                   <h3 className="font-headline text-3xl font-bold italic">{category.name}</h3>
                   <Button asChild variant="ghost" className="text-accent hover:text-accent/80 font-bold uppercase tracking-wider text-xs">
                    <Link href={`/products?filter_category=${encodeURIComponent(category.name)}`}>
                      Ver todo <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {categoryProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            );
          }))}
        </div>
      </section>
    </div>
  );
}
