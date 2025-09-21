'use client';

import { Search, MapPin } from 'lucide-react';
import { Icons } from '@/components/icons';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Dispatch, SetStateAction } from 'react';

type AppHeaderProps = {
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  filters: { category: string; source: string; country: string; region: string; city: string };
  setFilters: Dispatch<SetStateAction<{ category: string; source: string; country: string; region: string; city: string }>>;
  categories: string[];
  sources: string[];
  countries: string[];
  regions: string[];
};

export default function AppHeader({
  searchQuery,
  setSearchQuery,
  filters,
  setFilters,
  categories,
  sources,
  countries,
  regions,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-auto min-h-16 flex-col items-start justify-center gap-4 py-3 md:flex-row md:items-center">
        <div className="flex-shrink-0">
          <a href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-code">
              P.I.D.
            </span>
            <span className="hidden font-semibold lg:inline-block">
              Police Intelligence Dashboard
            </span>
          </a>
        </div>

        <div className="flex w-full flex-grow flex-wrap items-center justify-end gap-2">
          {/* Search Bar */}
          <div className="relative flex-grow sm:flex-grow-0 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search Intel..."
              className="pl-9 w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filters */}
          <Select
            value={filters.category}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, category: value === 'all' ? '' : value }))
            }
          >
            <SelectTrigger className="w-full flex-1 min-w-[150px] sm:w-auto sm:flex-initial">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={filters.source}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, source: value === 'all' ? '' : value }))
            }
          >
            <SelectTrigger className="w-full flex-1 min-w-[150px] sm:w-auto sm:flex-initial">
              <SelectValue placeholder="Source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              {sources.map((source) => (
                <SelectItem key={source} value={source}>
                  {source}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={filters.country}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, country: value === 'all' ? '' : value, region: '', city: '' }))
            }
          >
            <SelectTrigger className="w-full flex-1 min-w-[150px] sm:w-auto sm:flex-initial">
              <SelectValue placeholder="Country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              {countries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={filters.region}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, region: value === 'all' ? '' : value, city: '' }))
            }
            disabled={!filters.country}
          >
            <SelectTrigger className="w-full flex-1 min-w-[150px] sm:w-auto sm:flex-initial">
              <SelectValue placeholder="State/Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              {regions
                .filter(region => filters.country ? region in newsArticles.find(a => a.location.country === filters.country)!.location : true) 
                .map((region) => (
                <SelectItem key={region} value={region}>
                  {region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="relative w-full flex-1 min-w-[150px] sm:w-auto sm:flex-initial">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="City..."
              className="pl-9 w-full"
              value={filters.city}
              onChange={(e) => setFilters((prev) => ({ ...prev, city: e.target.value }))}
              disabled={!filters.region}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
