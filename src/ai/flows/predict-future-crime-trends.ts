'use server';
/**
 * @fileOverview This file defines a Genkit flow for predicting future crime trends based on historical data.
 *
 * - predictFutureCrimeTrends - A function that takes historical crime data and returns a prediction of future trends.
 * - PredictFutureCrimeTrendsInput - The input type for the predictFutureCrimeTrends function.
 * - PredictFutureCrimeTrendsOutput - The return type for the predictFutureCrimeTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictFutureCrimeTrendsInputSchema = z.object({
  historicalData: z.string().describe('Historical crime data in CSV format.'),
});
export type PredictFutureCrimeTrendsInput = z.infer<typeof PredictFutureCrimeTrendsInputSchema>;

const PredictFutureCrimeTrendsOutputSchema = z.object({
  prediction: z.string().describe('A forecast of future crime trends.'),
  confidence: z.number().describe('A confidence score (0-1) for the prediction.'),
});
export type PredictFutureCrimeTrendsOutput = z.infer<typeof PredictFutureCrimeTrendsOutputSchema>;

export async function predictFutureCrimeTrends(input: PredictFutureCrimeTrendsInput): Promise<PredictFutureCrimeTrendsOutput> {
  return predictFutureCrimeTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictFutureCrimeTrendsPrompt',
  input: {schema: PredictFutureCrimeTrendsInputSchema},
  output: {schema: PredictFutureCrimeTrendsOutputSchema},
  prompt: `You are an expert in crime trend analysis. Analyze the following historical crime data and forecast potential future trends. Provide a confidence score (0-1) for your prediction.\n\nHistorical Data:\n{{historicalData}}`,
});

const predictFutureCrimeTrendsFlow = ai.defineFlow(
  {
    name: 'predictFutureCrimeTrendsFlow',
    inputSchema: PredictFutureCrimeTrendsInputSchema,
    outputSchema: PredictFutureCrimeTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
