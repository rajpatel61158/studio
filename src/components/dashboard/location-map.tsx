'use client'

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { CrimeData } from '@/lib/data';

type LocationMapProps = {
  data: CrimeData[];
};

export function LocationMap({ data }: LocationMapProps) {
    const mapImage = PlaceHolderImages.find(img => img.id === 'map-image');

    const markers = [
        { top: '25%', left: '50%' },
        { top: '60%', left: '30%' },
        { top: '45%', left: '75%' },
        { top: '70%', left: '60%' },
        { top: '15%', left: '20%' },
    ];

    return (
        <div className="relative w-full h-[300px] rounded-lg overflow-hidden border">
            {mapImage && (
                <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    fill
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={mapImage.imageHint}
                />
            )}
            <div className="absolute inset-0 bg-primary/20" />

            {markers.slice(0, data.length > 0 ? 5 : 0).map((marker, index) => (
                <div
                    key={index}
                    className="absolute w-3 h-3 bg-red-500 rounded-full border-2 border-white transform -translate-x-1/2 -translate-y-1/2 shadow-lg animate-pulse"
                    style={{ top: marker.top, left: marker.left }}
                >
                     <span className="sr-only">Crime Hotspot</span>
                </div>
            ))}
        </div>
    );
}
