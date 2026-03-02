'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized AI action recommendations for a franchise owner.
 *
 * - franchiseAiRecommendations - A function that provides AI-generated recommendations based on store performance data.
 * - FranchiseAiRecommendationsInput - The input type for the franchiseAiRecommendations function.
 * - FranchiseAiRecommendationsOutput - The return type for the franchiseAiRecommendations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema for the flow
const FranchiseAiRecommendationsInputSchema = z.object({
  storeName: z.string().describe("The name of the franchise store."),
  currentRevenue: z.number().describe("The current weekly revenue of the store."),
  revenueGrowthPercentage: z.number().describe("The percentage change in revenue compared to the last week (e.g., 0.1 for 10% growth, -0.05 for 5% decrease)."),
  currentOrders: z.number().describe("The current weekly number of orders for the store."),
  averageRating: z.number().min(0).max(5).describe("The average customer rating for the store (0-5)."),
  healthScore: z.number().min(0).max(100).describe("The calculated health score for the store (0-100)."),
  sentimentSummary: z.string().describe("A concise AI-generated summary of customer review sentiment."),
  commonComplaints: z.array(z.string()).describe("A list of common complaints identified from customer reviews."),
  commonPraises: z.array(z.string()).describe("A list of common praises identified from customer reviews."),
});
export type FranchiseAiRecommendationsInput = z.infer<typeof FranchiseAiRecommendationsInputSchema>;

// Output Schema
const RecommendationSchema = z.object({
  title: z.string().describe("A concise title for the recommendation."),
  description: z.string().describe("A short explanation or detailed action plan for the recommendation."),
  impactLevel: z.enum(['High', 'Medium', 'Low']).describe("The estimated impact level of implementing this recommendation."),
});

const FranchiseAiRecommendationsOutputSchema = z.object({
  recommendations: z.array(RecommendationSchema).describe("A list of personalized action recommendations for the franchise owner."),
});
export type FranchiseAiRecommendationsOutput = z.infer<typeof FranchiseAiRecommendationsOutputSchema>;

// Helper to format percentage
function formatPercentage(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${(value * 100).toFixed(0)}%`;
}

// Input Schema for the prompt (includes formatted fields for templating)
const FranchiseAiRecommendationsPromptInputSchema = FranchiseAiRecommendationsInputSchema.extend({
  formatRevenueGrowth: z.string().describe("Formatted revenue growth percentage string for display."),
});
type FranchiseAiRecommendationsPromptInput = z.infer<typeof FranchiseAiRecommendationsPromptInputSchema>;


// Define the Genkit Prompt
const franchiseAiRecommendationsPrompt = ai.definePrompt({
  name: 'franchiseAiRecommendationsPrompt',
  input: { schema: FranchiseAiRecommendationsPromptInputSchema }, // Use the extended schema here
  output: { schema: FranchiseAiRecommendationsOutputSchema },
  prompt: `You are an AI business advisor for a QSR franchise owner. Your goal is to provide specific, actionable recommendations to improve their store's performance based on the provided data. Focus on practical advice that directly addresses strengths and weaknesses, aiming to improve revenue, customer satisfaction, and operational efficiency.\n\nHere's the current performance data for the '{{{storeName}}}' store:\n- Current Weekly Revenue: ₹{{{currentRevenue}}}\n- Revenue Growth (vs. last week): {{{formatRevenueGrowth}}}\n- Current Weekly Orders: {{{currentOrders}}}\n- Average Customer Rating: {{{averageRating}}} / 5\n- Store Health Score: {{{healthScore}}} / 100\n\nCustomer Feedback Overview:\n{{{sentimentSummary}}}\n\nIdentified Common Complaints:\n{{#if commonComplaints}}\n{{#each commonComplaints}}- {{{this}}}\n{{/each}}\n{{else}}No specific common complaints identified.\n{{/if}}\n\nIdentified Common Praises:\n{{#if commonPraises}}\n{{#each commonPraises}}- {{{this}}}\n{{/each}}\n{{else}}No specific common praises identified.\n{{/if}}\n\nBased on this comprehensive information, generate 3 to 5 personalized and actionable recommendations for the franchise owner. Each recommendation should include a clear title, a concise description explaining the action and its purpose, and an estimated impact level (High, Medium, or Low).\n\nEnsure the recommendations are easy for a non-technical restaurant owner to understand and implement.\n\nRespond only with a JSON object conforming to the FranchiseAiRecommendationsOutputSchema, do not include any other text or formatting outside the JSON.`
});

// Define the Genkit Flow
const franchiseAiRecommendationsFlow = ai.defineFlow(
  {
    name: 'franchiseAiRecommendationsFlow',
    inputSchema: FranchiseAiRecommendationsInputSchema,
    outputSchema: FranchiseAiRecommendationsOutputSchema,
  },
  async (input) => {
    // Format the revenue growth percentage before passing to the prompt
    const promptInput: FranchiseAiRecommendationsPromptInput = {
      ...input,
      formatRevenueGrowth: formatPercentage(input.revenueGrowthPercentage),
    };

    const { output } = await franchiseAiRecommendationsPrompt(promptInput);
    if (!output) {
      throw new Error('Failed to generate recommendations from the AI model.');
    }
    return output;
  }
);

// Exported wrapper function
export async function franchiseAiRecommendations(input: FranchiseAiRecommendationsInput): Promise<FranchiseAiRecommendationsOutput> {
  return franchiseAiRecommendationsFlow(input);
}
