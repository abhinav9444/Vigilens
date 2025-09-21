'use server';

import {
  rankNewsArticleImportance,
  RankNewsArticleImportanceInput,
  RankNewsArticleImportanceOutput,
} from '@/ai/flows/rank-news-article-importance';

export async function getImportance(
  input: RankNewsArticleImportanceInput
): Promise<RankNewsArticleImportanceOutput> {
  try {
    const result = await rankNewsArticleImportance(input);
    return result;
  } catch (error) {
    console.error('Error ranking article importance:', error);
    throw new Error('Failed to rank article importance. Please try again.');
  }
}
