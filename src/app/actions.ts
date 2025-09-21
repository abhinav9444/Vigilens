'use server';

import {
  rankNewsArticleImportance,
  RankNewsArticleImportanceInput,
  RankNewsArticleImportanceOutput,
} from '@/ai/flows/rank-news-article-importance';
import {
  assessNewsArticleThreat,
  AssessNewsArticleThreatInput,
  AssessNewsArticleThreatOutput,
} from '@/ai/flows/assess-news-article-threat';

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

export async function getThreatAssessment(
  input: AssessNewsArticleThreatInput
): Promise<AssessNewsArticleThreatOutput> {
  try {
    const result = await assessNewsArticleThreat(input);
    return result;
  } catch (error) {
    console.error('Error assessing article threat:', error);
    throw new Error('Failed to assess article threat. Please try again.');
  }
}
