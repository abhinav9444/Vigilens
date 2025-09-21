'use server';

/**
 * @fileOverview Assesses news articles for potential threats using AI.
 *
 * - assessNewsArticleThreat - A function that assesses a news article for threats.
 * - AssessNewsArticleThreatInput - The input type for the assessNewsArticleThreat function.
 * - AssessNewsArticleThreatOutput - The return type for the assessNewsArticleThreat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessNewsArticleThreatInputSchema = z.object({
  title: z.string().describe('The title of the news article.'),
  content: z.string().describe('The full text content of the news article.'),
  source: z.string().describe('The source of the news article (e.g., CNN, BBC).'),
  keywords: z.string().describe('Keywords associated with the news article.'),
});
export type AssessNewsArticleThreatInput = z.infer<typeof AssessNewsArticleThreatInputSchema>;

const ThreatLevels = z.enum(['Low', 'Medium', 'High', 'Critical']);
const ThreatTypes = z.enum([
    'Public Safety', 
    'National Security', 
    'Cyber Threat',
    'Political Unrest',
    'Disinformation',
    'Financial Crime',
    'Infrastructure',
    'Other'
]);

const AssessNewsArticleThreatOutputSchema = z.object({
  isThreat: z.boolean().describe('Whether the news article contains a potential threat.'),
  severity: ThreatLevels.optional().describe('The severity level of the threat.'),
  threatType: ThreatTypes.optional().describe('The type of threat identified.'),
  analysis: z.string().describe('A concise analysis of the potential threat, including key entities and reasoning.'),
});
export type AssessNewsArticleThreatOutput = z.infer<typeof AssessNewsArticleThreatOutputSchema>;

export async function assessNewsArticleThreat(
  input: AssessNewsArticleThreatInput
): Promise<AssessNewsArticleThreatOutput> {
  return assessNewsArticleThreatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessNewsArticleThreatPrompt',
  input: {schema: AssessNewsArticleThreatInputSchema},
  output: {schema: AssessNewsArticleThreatOutputSchema},
  prompt: `You are a highly-trained intelligence analyst for a law enforcement agency. Your mission is to analyze news articles and identify potential threats to public safety, national security, and civil order.

  Analyze the following news article:
  Title: {{{title}}}
  Source: {{{source}}}
  Keywords: {{{keywords}}}
  Content: {{{content}}}

  Your analysis must determine if the article describes a credible threat. 
  - If a threat exists, set 'isThreat' to true.
  - Classify the threat's 'severity' using one of the following levels: Low, Medium, High, Critical.
  - Categorize the 'threatType' using one of the following: Public Safety, National Security, Cyber Threat, Political Unrest, Disinformation, Financial Crime, Infrastructure, Other.
  - Provide a brief, professional 'analysis' summarizing the threat, the key actors or entities involved, and your reasoning for the classification.
  
  If no credible threat is identified, set 'isThreat' to false and provide a brief explanation in the 'analysis' field. Base your entire assessment strictly on the provided text. Do not infer information not present in the article.`,
});

const assessNewsArticleThreatFlow = ai.defineFlow(
  {
    name: 'assessNewsArticleThreatFlow',
    inputSchema: AssessNewsArticleThreatInputSchema,
    outputSchema: AssessNewsArticleThreatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
