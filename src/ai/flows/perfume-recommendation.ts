// PerfumeRecommendation story implementation
'use server';
/**
 * @fileOverview Personalized perfume recommendations based on user preferences or purchase history.
 *
 * - recommendPerfume - A function that provides perfume recommendations.
 * - RecommendPerfumeInput - The input type for the recommendPerfume function.
 * - RecommendPerfumeOutput - The return type for the recommendPerfume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendPerfumeInputSchema = z.object({
  preferences: z
    .string()
    .describe(
      'The user preferences for perfumes, including scent profiles, brands, or price range.'
    ),
  purchaseHistory: z
    .string()
    .optional()
    .describe('The user purchase history, can be empty if it is a new user.'),
});
export type RecommendPerfumeInput = z.infer<typeof RecommendPerfumeInputSchema>;

const RecommendPerfumeOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of perfume recommendations based on the user preferences.'),
});
export type RecommendPerfumeOutput = z.infer<typeof RecommendPerfumeOutputSchema>;

export async function recommendPerfume(input: RecommendPerfumeInput): Promise<RecommendPerfumeOutput> {
  return recommendPerfumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendPerfumePrompt',
  input: {schema: RecommendPerfumeInputSchema},
  output: {schema: RecommendPerfumeOutputSchema},
  prompt: `You are a perfume expert, and will provide perfume recommendations based on the user's stated preferences, or purchase history if available.\n\nPreferences: {{{preferences}}}\nPurchase History: {{{purchaseHistory}}} \n\nProvide a list of perfume recommendations that the user might enjoy.`, 
});

const recommendPerfumeFlow = ai.defineFlow(
  {
    name: 'recommendPerfumeFlow',
    inputSchema: RecommendPerfumeInputSchema,
    outputSchema: RecommendPerfumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
