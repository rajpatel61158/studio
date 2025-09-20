'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import type { CrimeData } from '@/lib/data';
import { useMemo } from 'react';

type CrimeTypeChartProps = {
  data: CrimeData[];
};

const chartConfig = {
  count: {
    label: 'Count',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function CrimeTypeChart({ data }: CrimeTypeChartProps) {
  const chartData = useMemo(() => {
    const crimeTypeCounts = data.reduce((acc, crime) => {
      acc[crime.type] = (acc[crime.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(crimeTypeCounts)
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => b.count - a.count);
  }, [data]);

  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 10 }}>
        <CartesianGrid horizontal={false} />
        <YAxis
          dataKey="type"
          type="category"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={80}
        />
        <XAxis type="number" hide />
        <Tooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="count" fill="var(--color-count)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
