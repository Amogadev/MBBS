'use server';

/**
 * @fileOverview Cost estimation tool for MBBS in Bulgaria.
 *
 * - estimateTotalCost - A function that estimates the total cost of studying MBBS in Bulgaria.
 * - CostEstimationInput - The input type for the estimateTotalCost function.
 * - CostEstimationOutput - The return type for the estimateTotalCost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CostEstimationInputSchema = z.object({
  tuitionFees: z.number().describe('Annual tuition fees in EUR.'),
  accommodationCosts: z.number().describe('Estimated annual accommodation costs in EUR.'),
  livingCosts: z.number().describe('Estimated annual living costs in EUR.'),
  duration: z.number().describe('The duration of the MBBS program in years.'),
});
export type CostEstimationInput = z.infer<typeof CostEstimationInputSchema>;

const CostEstimationOutputSchema = z.object({
  totalCost: z
    .number()
    .describe('The estimated total cost for the entire MBBS program in EUR.'),
  details: z.string().describe('A breakdown of the estimated costs.'),
});
export type CostEstimationOutput = z.infer<typeof CostEstimationOutputSchema>;

export async function estimateTotalCost(input: CostEstimationInput): Promise<CostEstimationOutput> {
  return costEstimationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'costEstimationPrompt',
  input: {schema: CostEstimationInputSchema},
  output: {schema: CostEstimationOutputSchema},
  prompt: `You are a cost estimation expert for MBBS programs in Bulgaria.

  Based on the provided information, calculate the total cost of the MBBS program and provide a detailed breakdown.

  Tuition Fees: {{{tuitionFees}}} EUR per year
  Accommodation Costs: {{{accommodationCosts}}} EUR per year
  Living Costs: {{{livingCosts}}} EUR per year
  Duration: {{{duration}}} years

  Calculate the total cost by summing up the tuition, accommodation, and living costs for the entire duration of the program.
  Provide a concise breakdown of the costs, including annual and total figures.
  Ensure the final answer is in EUR.
  `,
});

const costEstimationFlow = ai.defineFlow(
  {
    name: 'costEstimationFlow',
    inputSchema: CostEstimationInputSchema,
    outputSchema: CostEstimationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
