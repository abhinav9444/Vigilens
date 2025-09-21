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
    // Prevent hydration mismatch
    setIsClient(true);
  }, []);

  const filteredArticles = useMemo(() => {
    let articles = initialArticles;

    // Filter by category
    if (filters.category) {
      articles = articles.filter(article => article.category === filters.category);
    }
    // Filter by source
    if (filters.source) {
      articles = articles.filter(article => article.source === filters.source);
    }
    // Filter by location
    if (filters.country) {
      articles = articles.filter(article => article.location.country === filters.country);
      if (filters.region) {
        articles = articles.filter(article => article.location.region === filters.region);
        if (filters.city) {
          articles = articles.filter(article => article.location.city.toLowerCase().includes(filters.city.toLowerCase()));
        }
      }
    }
    
    // Filter by search query
    if (searchQuery.length > 1) {
       articles = articles.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.keywords.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return articles.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  }, [searchQuery, filters, initialArticles]);

  const visibleArticles = useMemo(() => {
    return filteredArticles.slice(0, visibleCount);
  }, [filteredArticles, visibleCount]);
  
  const uniqueRegions = useMemo(() => {
    if (!filters.country) return regions;
    const countryArticles = initialArticles.filter(a => a.location.country === filters.country);
    return [...new Set(countryArticles.map(a => a.location.region))].sort();
  }, [filters.country, initialArticles, regions]);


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
        regions={uniqueRegions}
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
              <h2 className="text-2xl font-semibold mb-2 font-code">No Intel Found</h2>
              <p className="text-muted-foreground">
                Adjust search parameters or filters.
              </p>
            </div>
          )}
          {visibleCount < filteredArticles.length && (
            <div className="text-center mt-8">
              <Button onClick={() => setVisibleCount(visibleCount + ARTICLES_PER_PAGE)}>
                Load More Intel
              </Button>
            </div>
          )}
        </div>
      </main>
      <footer className="py-6 md:px-8 md:py-0 border-t">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
            <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
              Copyright © {new Date().getFullYear()} Abhinav Kr Singh. For Official Use Only.
            </p>
        </div>
      </footer>
    </div>
  );
}
