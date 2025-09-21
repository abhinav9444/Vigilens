'use server';

/**
 * @fileOverview Ranks news articles based on importance using AI.
 *
 * - rankNewsArticleImportance - A function that ranks a news article by importance.
 * - RankNewsArticleImportanceInput - The input type for the rankNewsArticleImportance function.
 * - RankNewsArticleImportanceOutput - The return type for the rankNewsArticleImportance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RankNewsArticleImportanceInputSchema = z.object({
  title: z.string().describe('The title of the news article.'),
  content: z.string().describe('The full text content of the news article.'),
  source: z.string().describe('The source of the news article (e.g., CNN, BBC).'),
  keywords: z.string().describe('Keywords associated with the news article.'),
});
export type RankNewsArticleImportanceInput = z.infer<typeof RankNewsArticleImportanceInputSchema>;

const RankNewsArticleImportanceOutputSchema = z.object({
  isImportant: z.boolean().describe('Whether the news article is important or not.'),
  reason: z.string().describe('The reason why the news article is considered important or not.'),
});
export type RankNewsArticleImportanceOutput = z.infer<typeof RankNewsArticleImportanceOutputSchema>;

export async function rankNewsArticleImportance(
  input: RankNewsArticleImportanceInput
): Promise<RankNewsArticleImportanceOutput> {
  return rankNewsArticleImportanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'rankNewsArticleImportancePrompt',
  input: {schema: RankNewsArticleImportanceInputSchema},
  output: {schema: RankNewsArticleImportanceOutputSchema},
  prompt: `You are an AI assistant that ranks news articles based on their importance.\n\n  Given the following news article information, determine if the article is important and provide a reason for your decision.\n\n  Title: {{{title}}}\n  Content: {{{content}}}\n  Source: {{{source}}}\n  Keywords: {{{keywords}}}\n\n  Consider factors such as:\n  - Relevance to current events\n  - Potential impact on society\n  - Credibility of the source\n  - Frequency of mentions in other news sources\n  - Sentiment expressed in the article\n\n  Output in JSON format: { \"isImportant\": true/false, \"reason\": \"explanation here\" }`,
});

const rankNewsArticleImportanceFlow = ai.defineFlow(
  {
    name: 'rankNewsArticleImportanceFlow',
    inputSchema: RankNewsArticleImportanceInputSchema,
    outputSchema: RankNewsArticleImportanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
