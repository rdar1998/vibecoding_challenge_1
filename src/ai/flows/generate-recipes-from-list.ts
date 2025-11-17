'use server';

/**
 * @fileOverview Generates recipe ideas based on a list of grocery items.
 *
 * - generateRecipesFromList - A function that generates recipe ideas from a list of grocery items.
 * - GenerateRecipesFromListInput - The input type for the generateRecipesFromList function.
 * - GenerateRecipesFromListOutput - The return type for the generateRecipesFromList function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipesFromListInputSchema = z.object({
  items: z
    .array(z.string())
    .describe('A list of grocery items to generate recipes from.'),
});
export type GenerateRecipesFromListInput = z.infer<
  typeof GenerateRecipesFromListInputSchema
>;

const GenerateRecipesFromListOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe('A list of recipe ideas based on the grocery items.'),
});
export type GenerateRecipesFromListOutput = z.infer<
  typeof GenerateRecipesFromListOutputSchema
>;

export async function generateRecipesFromList(
  input: GenerateRecipesFromListInput
): Promise<GenerateRecipesFromListOutput> {
  return generateRecipesFromListFlow(input);
}

const generateRecipesPrompt = ai.definePrompt({
  name: 'generateRecipesPrompt',
  input: {schema: GenerateRecipesFromListInputSchema},
  output: {schema: GenerateRecipesFromListOutputSchema},
  prompt: `You are a recipe idea generator. Given a list of grocery items, you will generate a list of recipe ideas that use those items.

Grocery Items:
{{#each items}}- {{this}}\n{{/each}}`,
});

const generateRecipesFromListFlow = ai.defineFlow(
  {
    name: 'generateRecipesFromListFlow',
    inputSchema: GenerateRecipesFromListInputSchema,
    outputSchema: GenerateRecipesFromListOutputSchema,
  },
  async input => {
    const {output} = await generateRecipesPrompt(input);
    return output!;
  }
);
