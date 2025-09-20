import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, MapPin, AlertTriangle } from 'lucide-react';
import type { CrimeData } from '@/lib/data';

type StatsCardsProps = {
  data: CrimeData[];
};

export function StatsCards({ data }: StatsCardsProps) {
  const totalCrimes = data.length;

  const crimeTypeCounts = data.reduce((acc, crime) => {
    acc[crime.type] = (acc[crime.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostCommonCrime = Object.entries(crimeTypeCounts).reduce(
    (a, b) => (b[1] > a[1] ? b : a),
    ['N/A', 0]
  )[0];

  const locationCounts = data.reduce((acc, crime) => {
    acc[crime.location] = (acc[crime.location] || 0) + 1;
    return acc;
    }, {} as Record<string, number>);

  const highestRiskLocation = Object.entries(locationCounts).reduce(
    (a, b) => (b[1] > a[1] ? b : a),
    ['N/A', 0]
  )[0];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Incidents</CardTitle>
          <Shield className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalCrimes}</div>
          <p className="text-xs text-muted-foreground">in selected period/location</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Most Frequent Crime</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{mostCommonCrime}</div>
          <p className="text-xs text-muted-foreground">
            {crimeTypeCounts[mostCommonCrime] || 0} incidents
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">High-Risk Location</CardTitle>
          <MapPin className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{highestRiskLocation}</div>
          <p className="text-xs text-muted-foreground">
            Highest incident count
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
