'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { recommendPerfume, type RecommendPerfumeInput, type RecommendPerfumeOutput } from '@/ai/flows/perfume-recommendation';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const recommendationSchema = z.object({
  preferences: z.string().min(10, { message: 'Please describe your preferences in a bit more detail (at least 10 characters).' }),
  purchaseHistory: z.string().optional(),
});

type RecommendationFormValues = z.infer<typeof recommendationSchema>;

export default function RecommendationForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendationResult, setRecommendationResult] = useState<RecommendPerfumeOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<RecommendationFormValues>({
    resolver: zodResolver(recommendationSchema),
    defaultValues: {
      preferences: '',
      purchaseHistory: '',
    },
  });

  const onSubmit: SubmitHandler<RecommendationFormValues> = async (data) => {
    setIsLoading(true);
    setRecommendationResult(null);
    try {
      const result = await recommendPerfume(data as RecommendPerfumeInput);
      setRecommendationResult(result);
      toast({
        title: "Recommendations Ready!",
        description: "We've found some scents you might love.",
      });
    } catch (error) {
      console.error('Error getting recommendations:', error);
      toast({
        title: "Error",
        description: "Sorry, we couldn't generate recommendations at this time. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center">
              <Wand2 className="mr-2 h-6 w-6 text-accent" />
              Personalized Scent Finder
            </CardTitle>
            <CardDescription>
              Tell us about your taste, and we&apos;ll suggest some fragrances.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="preferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold">Your Scent Preferences</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I like fresh, citrusy scents, not too sweet. Something for daytime wear..."
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="purchaseHistory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold">Perfumes You&apos;ve Liked (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Chanel No. 5, Dior Sauvage..."
                      rows={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Getting Recommendations...
                </>
              ) : (
                'Get My Recommendations'
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>

      {recommendationResult && (
        <section className="p-6 border-t">
          <h3 className="font-headline text-xl mb-4">Our Suggestions For You:</h3>
          <div className="prose prose-sm max-w-none bg-secondary p-4 rounded-md">
            {recommendationResult.recommendations.split('\n').map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        </section>
      )}
    </Card>
  );
}
