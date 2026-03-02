'use server';
/**
 * @fileOverview This file implements a Genkit flow that generates AI-powered
 * weekly insights and actionable recommendations for a Super Admin based on
 * multi-store performance data. It highlights priority areas and suggests
 * improvements for the entire franchise chain or specific stores.
 *
 * - adminAiActionCenter - A function that handles the generation of AI insights.
 * - AdminAiActionCenterInput - The input type for the adminAiActionCenter function.
 * - AdminAiActionCenterOutput - The return type for the adminAiActionCenter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminAiActionCenterInputSchema = z.object({
  timeframe: z
    .string()
    .describe(
      'The time period for which to generate insights (e.g., "last week", "last month").'
    ),
  storesData: z
    .array(
      z.object({
        storeId: z.string().describe('Unique identifier for the store.'),
        name: z.string().describe('Name of the store.'),
        currentRevenue: z.number().describe('Current period revenue for the store.'),
        revenueChangePercent: z
          .number()
          .optional()
          .describe(
            'Percentage change in revenue compared to the previous period (e.g., -12.5 for a 12.5% drop).'
          ),
        currentOrders: z.number().describe('Current period total orders for the store.'),
        ordersChangePercent: z
          .number()
          .optional()
          .describe(
            'Percentage change in orders compared to the previous period.'
          ),
        currentRating: z
          .number()
          .describe('Current average rating for the store (e.g., 4.3).'),
        ratingChange: z
          .number()
          .optional()
          .describe(
            'Change in average rating compared to the previous period (e.g., -0.2).'
          ),
        currentScore: z
          .number()
          .describe('Current health score for the store (0-100).'),
        scoreChange: z
          .number()
          .optional()
          .describe(
            'Change in health score compared to the previous period (e.g., -5).'
          ),
        recentReviewsSummary: z
          .string()
          .optional()
          .describe(
            'A summary of recent review comments for the store, highlighting key themes or sentiment.'
          ),
      })
    )
    .describe('An array containing performance data for all QSR franchise stores.'),
});
export type AdminAiActionCenterInput = z.infer<
  typeof AdminAiActionCenterInputSchema
>;

const AdminAiActionCenterOutputSchema = z
  .array(
    z.object({
      title: z.string().describe('A concise title for the insight or recommendation.'),
      explanation: z
        .string()
        .describe('A brief explanation of the underlying data or trend.'),
      suggestedAction: z
        .string()
        .describe('A clear, actionable recommendation.'),
      impactLevel: z
        .enum(['High', 'Medium', 'Low'])
        .describe('The estimated impact level of implementing the recommendation.'),
      storeId: z
        .string()
        .optional()
        .describe('The ID of the specific store this insight refers to, if applicable.'),
    })
  )
  .describe(
    'An array of AI-generated insights and actionable recommendations for the Super Admin.'
  );
export type AdminAiActionCenterOutput = z.infer<
  typeof AdminAiActionCenterOutputSchema
>;

export async function adminAiActionCenter(
  input: AdminAiActionCenterInput
): Promise<AdminAiActionCenterOutput> {
  return adminAiActionCenterFlow(input);
}

const adminAiActionCenterPrompt = ai.definePrompt({
  name: 'adminAiActionCenterPrompt',
  input: {schema: AdminAiActionCenterInputSchema},
  output: {schema: AdminAiActionCenterOutputSchema},
  prompt: `You are an expert QSR business advisor. Your goal is to analyze the provided performance data for multiple QSR franchise stores over the {{timeframe}} and generate actionable insights and recommendations for a Super Admin.\n\nAnalyze the following data for the QSR franchise chain:\n\n{{#each storesData}}\n---\nStore ID: {{storeId}}\nStore Name: {{name}}\nCurrent Revenue: ₹{{currentRevenue}} {{#if revenueChangePercent}} (Change: {{revenueChangePercent}}%){{/if}}\nCurrent Orders: {{currentOrders}} {{#if ordersChangePercent}} (Change: {{ordersChangePercent}}%){{/if}}\nCurrent Rating: {{currentRating}} {{#if ratingChange}} (Change: {{ratingChange}}){{/if}}\nCurrent Score: {{currentScore}} {{#if scoreChange}} (Change: {{scoreChange}}){{/if}}\nRecent Reviews Summary: {{#if recentReviewsSummary}}{{{recentReviewsSummary}}}{{#else}}No recent reviews summary available.{{/if}}\n---\n{{/each}}\n\nBased on this data, identify 3-5 priority insights and generate concise, actionable recommendations.\nFor each recommendation, provide:\n- A 'title' summarizing the insight (e.g., "Jaipur revenue dropped 12%").\n- An 'explanation' detailing the observation (e.g., "The Jaipur store experienced a significant revenue decline this week.").\n- A 'suggestedAction' outlining what the Admin or Franchise Owner should do (e.g., "Launch a targeted promotional campaign for Jaipur store this weekend.").\n- An 'impactLevel' (High, Medium, or Low) indicating the potential benefit.\n- Optionally, a 'storeId' if the recommendation is specific to a particular store.\n\nFocus on significant changes (both positive and negative), underperforming stores, high-performing stores (for best practice sharing), anomalies, and opportunities for improvement. Ensure recommendations are practical and directly address identified issues. The tone should be professional and advisory.`,
});

const adminAiActionCenterFlow = ai.defineFlow(
  {
    name: 'adminAiActionCenterFlow',
    inputSchema: AdminAiActionCenterInputSchema,
    outputSchema: AdminAiActionCenterOutputSchema,
  },
  async (input) => {
    const {output} = await adminAiActionCenterPrompt(input);
    return output!;
  }
);
