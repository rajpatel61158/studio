'use client';

import { useState } from 'react';
import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { AppSidebarContent } from '@/components/layout/sidebar-content';
import { StatsCards } from './stats-cards';
import { TrendChart } from './trend-chart';
import { CrimeTypeChart } from './crime-type-chart';
import { PredictiveAnalysis } from './predictive-analysis';
import { LocationMap } from './location-map';
import { mockCrimeData, CrimeData } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function TrendWatchDashboard() {
  const [location, setLocation] = useState('All');

  const filteredData = location === 'All' 
    ? mockCrimeData 
    : mockCrimeData.filter(d => d.location === location);

  return (
    <SidebarProvider>
      <AppSidebarContent location={location} setLocation={setLocation} />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <StatsCards data={filteredData} />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-4">
                  <CardHeader>
                    <CardTitle>Crime Trends Over Time</CardTitle>
                  </CardHeader>
                  <CardContent className="pl-2">
                    <TrendChart data={filteredData} />
                  </CardContent>
              </Card>
              <Card className="col-span-4 lg:col-span-3">
                  <CardHeader>
                    <CardTitle>Crimes by Type</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CrimeTypeChart data={filteredData} />
                  </CardContent>
              </Card>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                  <CardHeader>
                    <CardTitle>Crime Hotspots</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <LocationMap data={filteredData} />
                  </CardContent>
                </Card>
                <Card className="col-span-4 lg:col-span-3">
                  <CardHeader>
                    <CardTitle>Predictive Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <PredictiveAnalysis data={mockCrimeData} />
                  </CardContent>
                </Card>
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
