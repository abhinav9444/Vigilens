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
      <div className="container flex h-auto min-h-16 flex-wrap items-center gap-y-4 py-3">
        <div className="mr-4 hidden md:flex">
          <a href="/" className="mr-6 flex items-center space-x-2">
            <Icons.logo className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-code">
              P.I.D.
            </span>
            <span className="hidden font-semibold sm:inline-block">
              Police Intelligence Dashboard
            </span>
          </a>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search Intel..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Select
              value={filters.category}
              onValueChange={(value) =>
                setFilters((prev) => ({ ...prev, category: value === 'all' ? '' : value }))
              }
            >
              <SelectTrigger className="w-[150px]">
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
              <SelectTrigger className="w-[150px]">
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
          </div>
        </div>
        <div className="w-full flex-1 md:w-auto md:flex-none">
          <div className="flex items-center space-x-2">
            <Select
              value={filters.country}
              onValueChange={(value) =>
                setFilters((prev) => ({ ...prev, country: value === 'all' ? '' : value }))
              }
            >
              <SelectTrigger className="w-[150px]">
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
                setFilters((prev) => ({ ...prev, region: value === 'all' ? '' : value }))
              }
            >
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="State/Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {regions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="City..."
                className="pl-9 w-[150px]"
                value={filters.city}
                onChange={(e) => setFilters((prev) => ({ ...prev, city: e.target.value }))}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
