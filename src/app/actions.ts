'use server';

import { predictFutureCrimeTrends } from '@/ai/flows/predict-future-crime-trends';
import type { CrimeData } from '@/lib/data';

export async function getPrediction(data: CrimeData[]) {
  const historicalDataCSV =
    'date,type,location\n' +
    data.map((d) => `${d.date},${d.type},${d.location}`).join('\n');
  return await predictFutureCrimeTrends({ historicalData: historicalDataCSV });
}
