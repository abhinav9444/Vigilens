'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { NewsArticle } from '@/lib/news-data';
import type { AssessNewsArticleThreatOutput } from '@/ai/flows/assess-news-article-threat';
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
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getThreatAssessment } from '@/app/actions';
import { formatDistanceToNow } from 'date-fns';
import { Loader2, ShieldAlert, AlertTriangle, Siren, CheckCircle, ShieldQuestion } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type NewsCardProps = {
  article: NewsArticle;
};

export default function NewsCard({ article }: NewsCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [assessment, setAssessment] = useState<AssessNewsArticleThreatOutput | null>(null);
  const { toast } = useToast();

  const handleAssessThreat = async () => {
    setIsLoading(true);
    setAssessment(null);
    try {
      const result = await getThreatAssessment({
        title: article.title,
        content: article.content,
        source: article.source,
        keywords: article.keywords,
      });
      setAssessment(result);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Assessment Failed',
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

  const getSeverityStyling = (severity?: 'Low' | 'Medium' | 'High' | 'Critical') => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-500 text-white border-red-600';
      case 'High':
        return 'bg-orange-500 text-white border-orange-600';
      case 'Medium':
        return 'bg-yellow-500 text-black border-yellow-600';
      case 'Low':
        return 'bg-blue-500 text-white border-blue-600';
      default:
        return 'bg-gray-500 text-white border-gray-600';
    }
  };

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:border-primary">
      <CardHeader>
        <CardTitle className="font-code text-lg leading-tight">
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
        <p className="text-xs text-muted-foreground font-code">{formattedDate}</p>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              onClick={handleAssessThreat}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <ShieldAlert className="mr-2 h-4 w-4 text-primary" />
              )}
              Assess Threat
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-96">
            <div className="grid gap-4">
              <h4 className="font-medium leading-none font-code">AI Threat Assessment</h4>
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <p className="text-sm text-muted-foreground">Analyzing intel...</p>
                </div>
              ) : assessment ? (
                <Alert
                  className={cn(
                    assessment.isThreat && 'border-accent'
                  )}
                >
                  {assessment.isThreat ? (
                     <Siren className="h-4 w-4 text-accent" />
                  ) : (
                     <CheckCircle className="h-4 w-4" />
                  )}
                  <AlertTitle className={cn("font-code", assessment.isThreat && "text-accent")}>
                    {assessment.isThreat ? 'Threat Detected' : 'No Threat Detected'}
                  </AlertTitle>
                  {assessment.isThreat && assessment.severity && (
                    <div className="flex items-center gap-2 mt-2 mb-2">
                      <Badge className={cn(getSeverityStyling(assessment.severity))}>
                        Severity: {assessment.severity}
                      </Badge>
                      {assessment.threatType && <Badge variant="secondary">{assessment.threatType}</Badge>}
                    </div>
                  )}
                  <AlertDescription className="font-code text-xs">{assessment.analysis}</AlertDescription>
                </Alert>
              ) : (
                <div className="flex items-center space-x-2 text-muted-foreground">
                    <ShieldQuestion className="h-4 w-4" />
                    <p className="text-sm">Click button to run threat assessment.</p>
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </CardFooter>
    </Card>
  );
}
