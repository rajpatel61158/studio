'use client';

import type { Dispatch, SetStateAction } from 'react';
import { MapPin } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { DataUpload } from '@/components/dashboard/data-upload';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { locations } from '@/lib/data';

type AppSidebarContentProps = {
  location: string;
  setLocation: Dispatch<SetStateAction<string>>;
};

export function AppSidebarContent({ location, setLocation }: AppSidebarContentProps) {
  return (
    <Sidebar>
      <SidebarHeader>
        <DataUpload />
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Filters</SidebarGroupLabel>
          <div className="px-2">
            <label htmlFor="location-filter" className="mb-2 block text-sm font-medium text-foreground/70">
              Location
            </label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger id="location-filter" className="w-full">
                <SelectValue placeholder="Select Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Locations</SelectItem>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
