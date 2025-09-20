'use client';

import {
  Line,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import type { CrimeData } from '@/lib/data';
import { useMemo } from 'react';

type TrendChartProps = {
  data: CrimeData[];
};

const chartConfig = {
  crimes: {
    label: 'Crimes',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function TrendChart({ data }: TrendChartProps) {
  const chartData = useMemo(() => {
    const monthlyData = data.reduce((acc, crime) => {
      const month = new Date(crime.date).toLocaleString('default', { month: 'short', year: '2-digit' });
      if (!acc[month]) {
        acc[month] = { month, crimes: 0, date: new Date(crime.date) };
      }
      acc[month].crimes += 1;
      return acc;
    }, {} as Record<string, { month: string; crimes: number; date: Date }>);

    return Object.values(monthlyData).sort((a,b) => a.date.getTime() - b.date.getTime());
  }, [data]);

  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <LineChart
        data={chartData}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <YAxis />
        <Tooltip content={<ChartTooltipContent />} />
        <Line
          type="monotone"
          dataKey="crimes"
          stroke="var(--color-crimes)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  );
}
