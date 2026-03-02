'use server';
/**
 * @fileOverview A Genkit flow for generating an AI-powered summary of customer reviews for a franchise store.
 *
 * - franchiseAiReviewSummary - A function that processes customer reviews and returns a summary.
 * - FranchiseAiReviewSummaryInput - The input type for the franchiseAiReviewSummary function.
 * - FranchiseAiReviewSummaryOutput - The return type for the franchiseAiReviewSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FranchiseAiReviewSummaryInputSchema = z.object({
  reviews: z.array(z.object({
    comment: z.string().describe('The customer review comment.'),
    rating: z.number().min(1).max(5).describe('The rating given by the customer (1-5 stars).'),
  })).describe('An array of customer reviews for the store.'),
});
export type FranchiseAiReviewSummaryInput = z.infer<typeof FranchiseAiReviewSummaryInputSchema>;

const FranchiseAiReviewSummaryOutputSchema = z.object({
  overallSummary: z.string().describe('A concise AI-generated summary of all reviews.'),
  sentimentBreakdown: z.object({
    positive: z.number().int().describe('Number of positive reviews.'),
    neutral: z.number().int().describe('Number of neutral reviews.'),
    negative: z.number().int().describe('Number of negative reviews.'),
  }).describe('Breakdown of review sentiment.'),
  commonComplaints: z.array(z.string()).describe('A list of the most frequently mentioned complaints.'),
  mostPraisedKeywords: z.array(z.string()).describe('A list of keywords most frequently praised by customers.'),
});
export type FranchiseAiReviewSummaryOutput = z.infer<typeof FranchiseAiReviewSummaryOutputSchema>;

export async function franchiseAiReviewSummary(input: FranchiseAiReviewSummaryInput): Promise<FranchiseAiReviewSummaryOutput> {
  return franchiseAiReviewSummaryFlow(input);
}

const reviewSummaryPrompt = ai.definePrompt({
  name: 'reviewSummaryPrompt',
  input: {schema: FranchiseAiReviewSummaryInputSchema},
  output: {schema: FranchiseAiReviewSummaryOutputSchema},
  prompt: `You are an AI assistant specialized in analyzing customer feedback for restaurant franchises.\nYour task is to summarize a list of customer reviews, identify sentiment, common complaints, and praised keywords.\n\nBased on the following customer reviews, provide:\n1. An overall summary of the feedback.\n2. A sentiment breakdown (positive, neutral, negative counts).\n3. A list of the 3-5 most common complaints.\n4. A list of the 3-5 most praised keywords or phrases.\n\nReturn the output in JSON format.\n\nHere are the reviews:\n{{#each reviews}}\n  - Rating: {{this.rating}}\n  - Comment: "{{this.comment}}"\n{{/each}}`,
});

const franchiseAiReviewSummaryFlow = ai.defineFlow(
  {
    name: 'franchiseAiReviewSummaryFlow',
    inputSchema: FranchiseAiReviewSummaryInputSchema,
    outputSchema: FranchiseAiReviewSummaryOutputSchema,
  },
  async input => {
    const {output} = await reviewSummaryPrompt(input);
    return output!;
  }
);
