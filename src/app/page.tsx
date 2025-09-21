import { newsArticles, NewsArticle } from '@/lib/news-data';
import NewsFeed from '@/components/news-feed';

export default async function Home() {
  const articles: NewsArticle[] = newsArticles;
  const categories = [...new Set(articles.map((a) => a.category))].sort();
  const sources = [...new Set(articles.map((a) => a.source))].sort();
  const countries = [...new Set(articles.map((a) => a.location.country))].sort();
  const regions = [...new Set(articles.map((a) => a.location.region))].sort();

  return (
    <NewsFeed
      initialArticles={articles}
      categories={categories}
      sources={sources}
      countries={countries}
      regions={regions}
    />
  );
}
