'use client';

import { useState } from 'react';
import { Wand2, Zap, BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PredictFutureCrimeTrendsOutput } from '@/ai/flows/predict-future-crime-trends';
import type { CrimeData } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { getPrediction } from '@/app/actions';

type PredictiveAnalysisProps = {
  data: CrimeData[];
};

const DATA_THRESHOLD = 50;

export function PredictiveAnalysis({ data }: PredictiveAnalysisProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictFutureCrimeTrendsOutput | null>(null);
  const { toast } = useToast();
  const hasEnoughData = data.length >= DATA_THRESHOLD;

  const handlePredict = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const predictionResult = await getPrediction(data);
      setResult(predictionResult);
    } catch (error) {
      console.error('Prediction failed:', error);
      toast({
        variant: 'destructive',
        title: 'Prediction Failed',
        description: 'Could not generate a forecast. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const confidenceColor = (score: number) => {
    if (score > 0.75) return 'bg-green-500';
    if (score > 0.5) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="flex flex-col justify-between h-full min-h-[300px]">
      <div>
        <div className="flex items-start gap-4">
            <div className="p-2 bg-primary/10 rounded-full">
                <BrainCircuit className="w-6 h-6 text-primary" />
            </div>
            <div>
                <p className="text-muted-foreground">
                Utilize our AI to forecast potential future crime trends based on the available historical data.
                </p>
                {!hasEnoughData && (
                  <Badge variant="destructive" className="mt-2">
                    Insufficient Data for Prediction (Need {DATA_THRESHOLD}+ records)
                  </Badge>
                )}
            </div>
        </div>
        
        {isLoading && (
          <div className="mt-4 space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        )}

        {result && !isLoading && (
          <div className="mt-4 space-y-4 text-sm">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold">Prediction Confidence:</h4>
              <Badge className={confidenceColor(result.confidence)}>
                {Math.round(result.confidence * 100)}%
              </Badge>
            </div>
            <p className="leading-relaxed">{result.prediction}</p>
          </div>
        )}
      </div>

      <Button onClick={handlePredict} disabled={isLoading || !hasEnoughData} className="w-full mt-4 bg-accent hover:bg-accent/90">
        {isLoading ? (
          <>
            <Zap className="mr-2 h-4 w-4 animate-spin" />
            Generating Forecast...
          </>
        ) : (
          <>
            <Wand2 className="mr-2 h-4 w-4" />
            Forecast Future Trends
          </>
        )}
      </Button>
    </div>
  );
}
