'use server';

/**
 * @fileOverview A flow that uses AI to improve a user-provided poem.
 *
 * - improvePoem - A function that takes a poem as input and returns an improved version.
 * - ImprovePoemInput - The input type for the improvePoem function.
 * - ImprovePoemOutput - The return type for the improvePoem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImprovePoemInputSchema = z.string().describe('The poem to improve.');
export type ImprovePoemInput = z.infer<typeof ImprovePoemInputSchema>;

const ImprovePoemOutputSchema = z.string().describe('The improved poem.');
export type ImprovePoemOutput = z.infer<typeof ImprovePoemOutputSchema>;

export async function improvePoem(poem: ImprovePoemInput): Promise<ImprovePoemOutput> {
  return improvePoemFlow(poem);
}

const improvePoemPrompt = ai.definePrompt({
  name: 'improvePoemPrompt',
  input: {schema: ImprovePoemInputSchema},
  output: {schema: ImprovePoemOutputSchema},
  prompt: `You are a world-class poet. Please review the following poem and improve it. Focus on making the poem more evocative, and more emotionally resonant. Maintain the original poem's theme and tone.

Original Poem:
{{{poem}}}`,
});

const improvePoemFlow = ai.defineFlow(
  {
    name: 'improvePoemFlow',
    inputSchema: ImprovePoemInputSchema,
    outputSchema: ImprovePoemOutputSchema,
    config: {
      retries: 3,
    },
  },
  async poem => {
    const {output} = await improvePoemPrompt(poem);
    return output!;
  }
);
