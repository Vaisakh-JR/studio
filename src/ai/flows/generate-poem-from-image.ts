'use server';
/**
 * @fileOverview This file defines a Genkit flow that generates a poem based on an uploaded image.
 *
 * It includes:
 * - generatePoemFromImage: An asynchronous function that takes an image data URI as input and returns a poem.
 * - GeneratePoemFromImageInput: The input type for the generatePoemFromImage function.
 * - GeneratePoemFromImageOutput: The output type for the generatePoemFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePoemFromImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo to generate a poem from, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});

export type GeneratePoemFromImageInput = z.infer<
  typeof GeneratePoemFromImageInputSchema
>;

const GeneratePoemFromImageOutputSchema = z.object({
  poem: z.string().describe('A poem generated from the image.'),
});

export type GeneratePoemFromImageOutput = z.infer<
  typeof GeneratePoemFromImageOutputSchema
>;

export async function generatePoemFromImage(
  input: GeneratePoemFromImageInput
): Promise<GeneratePoemFromImageOutput> {
  return generatePoemFromImageFlow(input);
}

const poemPrompt = ai.definePrompt({
  name: 'poemPrompt',
  input: {schema: GeneratePoemFromImageInputSchema},
  output: {schema: GeneratePoemFromImageOutputSchema},
  prompt: `You are a poet skilled at writing poems based on images.

  Write a poem inspired by the following image:

  {{media url=photoDataUri}}
  `,
});

const generatePoemFromImageFlow = ai.defineFlow(
  {
    name: 'generatePoemFromImageFlow',
    inputSchema: GeneratePoemFromImageInputSchema,
    outputSchema: GeneratePoemFromImageOutputSchema,
    config: {
      retries: 3,
    },
  },
  async input => {
    const {output} = await poemPrompt(input);
    return output!;
  }
);
