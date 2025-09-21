'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { NewsArticle } from '@/lib/news-data';
import type { RankNewsArticleImportanceOutput } from '@/ai/flows/rank-news-article-importance';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getImportance } from '@/app/actions';
import { formatDistanceToNow } from 'date-fns';
import { Loader2, Sparkles, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type NewsCardProps = {
  article: NewsArticle;
};

export default function NewsCard({ article }: NewsCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [ranking, setRanking] = useState<RankNewsArticleImportanceOutput | null>(null);
  const { toast } = useToast();

  const handleRankImportance = async () => {
    setIsLoading(true);
    setRanking(null);
    try {
      const result = await getImportance({
        title: article.title,
        content: article.content,
        source: article.source,
        keywords: article.keywords,
      });
      setRanking(result);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Ranking Failed',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formattedDate = formatDistanceToNow(new Date(article.timestamp), {
    addSuffix: true,
  });

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-lg leading-tight">
          {article.title}
        </CardTitle>
        <CardDescription>
          {article.source} &middot; by {article.author}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="relative aspect-video w-full mb-4">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover rounded-md"
            data-ai-hint={article.imageHint}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {article.content}
        </p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <p className="text-xs text-muted-foreground">{formattedDate}</p>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRankImportance}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4 text-accent" />
              )}
              Rank Importance
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="grid gap-4">
                <h4 className="font-medium leading-none font-headline">AI Importance Ranking</h4>
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <p className="text-sm text-muted-foreground">Analyzing...</p>
                </div>
              ) : ranking ? (
                <Alert
                  className={cn(
                    ranking.isImportant && 'bg-accent/20 border-accent'
                  )}
                >
                  {ranking.isImportant ? (
                     <CheckCircle className="h-4 w-4 text-accent" />
                  ) : (
                     <XCircle className="h-4 w-4" />
                  )}
                  <AlertTitle className={cn("font-headline", ranking.isImportant && "text-accent")}>
                    {ranking.isImportant ? 'Important' : 'Not Important'}
                  </AlertTitle>
                  <AlertDescription>{ranking.reason}</AlertDescription>
                </Alert>
              ) : (
                <div className="flex items-center space-x-2 text-muted-foreground">
                    <AlertTriangle className="h-4 w-4" />
                    <p className="text-sm">Click the button to rank.</p>
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </CardFooter>
    </Card>
  );
}
