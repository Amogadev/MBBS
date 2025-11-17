'use server';

import { estimateTotalCost, type CostEstimationInput, type CostEstimationOutput } from '@/ai/flows/cost-estimation-tool';

export async function getCostEstimation(input: CostEstimationInput): Promise<CostEstimationOutput> {
  try {
    const output = await estimateTotalCost(input);
    return output;
  } catch (error) {
    console.error('Error in getCostEstimation:', error);
    throw new Error('An error occurred while estimating the cost.');
  }
}
