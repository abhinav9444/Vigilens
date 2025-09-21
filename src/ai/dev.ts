import { config } from 'dotenv';
config();

import '@/ai/flows/rank-news-article-importance.ts';
import '@/ai/flows/assess-news-article-threat.ts';
