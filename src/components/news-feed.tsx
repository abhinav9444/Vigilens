'use client';

import { useState, useMemo, useEffect } from 'react';
import type { NewsArticle } from '@/lib/news-data';
import NewsCard from './news-card';
import AppHeader from './app-header';
import { Button } from './ui/button';
import NewsSkeleton from './news-skeleton';

type NewsFeedProps = {
  initialArticles: NewsArticle[];
  categories: string[];
  sources: string[];
  countries: string[];
  regions: string[];
};

const ARTICLES_PER_PAGE = 9;

export default function NewsFeed({
  initialArticles,
  categories,
  sources,
  countries,
  regions,
}: NewsFeedProps) {
  const [isClient, setIsClient] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ category: '', source: '', country: '', region: '', city: '' });
  const [visibleCount, setVisibleCount] = useState(ARTICLES_PER_PAGE);

  useEffect(() => {
    // Simulate initial loading and prevent hydration mismatch
    const timer = setTimeout(() => setIsClient(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const filteredArticles = useMemo(() => {
    return initialArticles
      .filter((article) => {
        const searchMatch =
          searchQuery.length < 2
            ? true
            : article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
              article.keywords.toLowerCase().includes(searchQuery.toLowerCase());
        
        const categoryMatch = filters.category
          ? article.category === filters.category
          : true;
        
        const sourceMatch = filters.source
          ? article.source === filters.source
          : true;

        const countryMatch = filters.country
          ? article.location.country === filters.country
          : true;

        const regionMatch = filters.region
          ? article.location.region === filters.region
          : true;
        
        const cityMatch = filters.city
          ? article.location.city.toLowerCase().includes(filters.city.toLowerCase())
          : true;

        return searchMatch && categoryMatch && sourceMatch && countryMatch && regionMatch && cityMatch;
      });
  }, [searchQuery, filters, initialArticles]);

  const visibleArticles = useMemo(() => {
    return filteredArticles.slice(0, visibleCount);
  }, [filteredArticles, visibleCount]);

  if (!isClient) {
    return <NewsSkeleton />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filters={filters}
        setFilters={setFilters}
        categories={categories}
        sources={sources}
        countries={countries}
        regions={regions}
      />
      <main className="flex-1">
        <div className="container py-8">
          {visibleArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleArticles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h2 className="text-2xl font-semibold mb-2 font-headline">No Articles Found</h2>
              <p className="text-muted-foreground">
                Try adjusting your search or filters.
              </p>
            </div>
          )}
          {visibleCount < filteredArticles.length && (
            <div className="text-center mt-8">
              <Button onClick={() => setVisibleCount(visibleCount + ARTICLES_PER_PAGE)}>
                Load More Articles
              </Button>
            </div>
          )}
        </div>
      </main>
      <footer className="py-6 md:px-8 md:py-0 border-t">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
            <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
                Built by NewsBeat Intel. The source code is not available.
            </p>
        </div>
      </footer>
    </div>
  );
}
