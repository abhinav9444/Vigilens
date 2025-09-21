import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export default function NewsSkeleton() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-auto min-h-16 flex-col items-start justify-center gap-4 py-3 md:flex-row md:items-center">
           <div className="flex-shrink-0 flex items-center gap-2">
             <Skeleton className="h-6 w-6" />
             <Skeleton className="h-6 w-48" />
          </div>
          <div className="flex w-full flex-grow flex-wrap items-center justify-end gap-2">
            <Skeleton className="h-10 w-full sm:w-64" />
            <Skeleton className="h-10 flex-1 min-w-[150px] sm:flex-initial sm:w-auto" />
            <Skeleton className="h-10 flex-1 min-w-[150px] sm:flex-initial sm:w-auto" />
            <Skeleton className="h-10 flex-1 min-w-[150px] sm:flex-initial sm:w-auto" />
            <Skeleton className="h-10 flex-1 min-w-[150px] sm:flex-initial sm:w-auto" />
            <Skeleton className="h-10 flex-1 min-w-[150px] sm:flex-initial sm:w-auto" />
          </div>
        </div>
      </header>
      <main className="flex-1">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <Card key={i} className="flex flex-col overflow-hidden">
                <CardHeader>
                  <Skeleton className="h-5 w-4/5" />
                  <Skeleton className="h-4 w-1/2 mt-2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="aspect-video w-full mb-4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full mt-2" />
                  <Skeleton className="h-4 w-3/4 mt-2" />
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-9 w-36" />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
