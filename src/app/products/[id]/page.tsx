
import { getProductById, getAllProducts } from '@/lib/mock-data'; // getAllProducts will be used for generateStaticParams
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import StarRating from '@/components/products/star-rating';
import ReviewCard from '@/components/products/review-card';
import { ShoppingBag, ChevronLeft, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface ProductDetailPageProps {
  params: { id: string };
}

// This function fetches all product IDs at build time for static generation
export async function generateStaticParams() {
  // Fetch all products from Firestore
  const products = await getAllProducts(); 
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = await getProductById(params.id);

  if (!product) {
    return (
      <div className="container mx-auto py-10 px-4 text-center">
        <Alert variant="destructive" className="max-w-md mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>产品未找到</AlertTitle>
            <AlertDescription>
                抱歉，我们无法找到您请求的产品。它可能已被删除或ID无效。
                <Button variant="link" asChild className="mt-2">
                    <Link href="/products">返回产品列表</Link>
                </Button>
            </AlertDescription>
        </Alert>
      </div>
    );
  }

  const averageRating = product.reviews && product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

  return (
    <div className="space-y-12">
      <Button variant="outline" asChild className="mb-6">
        <Link href="/products">
          <ChevronLeft className="mr-2 h-4 w-4" /> Back to Products
        </Link>
      </Button>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Product Image */}
        <Card className="overflow-hidden shadow-xl">
          <div className="aspect-[4/5] relative w-full">
            <Image
              src={product.imageUrl || 'https://placehold.co/600x800.png?text=Image+Not+Available'}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
              data-ai-hint={product.imageHint || "perfume bottle"}
            />
          </div>
        </Card>

        {/* Product Info */}
        <div className="space-y-6">
          <header>
            <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-1">{product.brand}</p>
            <h1 className="font-headline text-5xl font-bold mb-2">{product.name}</h1>
            {product.reviews && product.reviews.length > 0 && (
              <div className="flex items-center gap-2 mb-3">
                <StarRating rating={averageRating} />
                <span className="text-sm text-muted-foreground">({product.reviews.length} reviews)</span>
              </div>
            )}
            <div className="flex flex-wrap gap-2 mb-4">
              {product.scentProfile?.map(profile => (
                <Badge key={profile} variant="secondary">{profile}</Badge>
              ))}
            </div>
            <p className="text-3xl font-semibold text-accent">${product.price.toFixed(2)}</p>
          </header>

          <p className="text-lg leading-relaxed">{product.longDescription || product.description}</p>

          <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={product.stock === 0 || !product.isActive}>
            <ShoppingBag className="mr-2 h-5 w-5" /> 
            {product.stock === 0 ? '缺货' : !product.isActive ? '暂不可用' : 'Add to Cart'}
          </Button>
          
          {!product.isActive && (
            <p className="text-sm text-destructive text-center font-medium">此产品当前不可用。</p>
          )}
          {product.isActive && product.stock < 10 && product.stock > 0 && (
             <p className="text-sm text-destructive text-center">仅剩 {product.stock} 件库存!</p>
          )}
           {product.isActive && product.stock === 0 && (
             <p className="text-sm text-destructive text-center">已售罄</p>
          )}

        </div>
      </div>

      <Separator />

      {/* Scent Notes & Ingredients */}
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Scent Pyramid</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {product.topNotes && product.topNotes.length > 0 && (
              <div>
                <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Top Notes</h4>
                <p>{product.topNotes.join(', ')}</p>
              </div>
            )}
            {product.heartNotes && product.heartNotes.length > 0 && (
              <div>
                <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Heart Notes</h4>
                <p>{product.heartNotes.join(', ')}</p>
              </div>
            )}
            {product.baseNotes && product.baseNotes.length > 0 && (
              <div>
                <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Base Notes</h4>
                <p>{product.baseNotes.join(', ')}</p>
              </div>
            )}
             {(!product.topNotes || product.topNotes.length === 0) && 
              (!product.heartNotes || product.heartNotes.length === 0) && 
              (!product.baseNotes || product.baseNotes.length === 0) && (
                <p className="text-muted-foreground text-sm">香调信息不可用。</p>
             )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Ingredients</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {product.ingredients && product.ingredients.length > 0 ? product.ingredients.join(', ') : '成分信息不可用。'}
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Separator />

      {/* Customer Reviews Section */}
      <section>
        <h2 className="font-headline text-3xl font-semibold mb-6">Customer Reviews</h2>
        {product.reviews && product.reviews.length > 0 ? (
          <div className="space-y-6">
            {product.reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">此产品暂无评论。</p>
        )}
        {/* Add Review Form (mock) can be placed here */}
      </section>
    </div>
  );
}
