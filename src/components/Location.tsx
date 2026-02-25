import React from 'react';
import { MapPin, Globe, Clock, AlertCircle } from 'lucide-react';

interface LocationInfo {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  timezone_id: string;
  utc_offset: string;
}

interface LocationCardProps {
  location: LocationInfo | null;
  isLoading?: boolean;
  error?: string | null;
}

export const LocationCard: React.FC<LocationCardProps> = ({
  location,
  isLoading = false,
  error = null,
}) => {
  if (error) {
    return (
      <div className="glass-lg rounded-glass p-6 animate-in">
        <div className="flex items-center gap-3 text-red-400">
          <AlertCircle className="w-5 h-5" />
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="glass-lg rounded-glass p-6 animate-pulse">
        <div className="h-6 bg-white/10 rounded w-3/4 mb-4"></div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-4 bg-white/10 rounded w-1/2"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!location) return null;

  return (
    <div className="glass rounded-glass p-6 animate-in">
      <h3 className="text-lg font-semibold text-white mb-4">Location Details</h3>

      <div className="space-y-3">
        {/* City and Region */}
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
          <div>
            <p className="text-white/60 text-sm">Location</p>
            <p className="text-white font-medium">
              {location.name}
              {location.region && `, ${location.region}`}
            </p>
            <p className="text-cyan-300 text-sm">{location.country}</p>
          </div>
        </div>

        {/* Coordinates */}
        <div className="flex items-start gap-3">
          <Globe className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
          <div>
            <p className="text-white/60 text-sm">Coordinates</p>
            <p className="text-white font-mono text-sm">
              {location.lat.toFixed(6)}° N
            </p>
            <p className="text-white font-mono text-sm">
              {location.lon.toFixed(6)}° E
            </p>
          </div>
        </div>

        {/* Timezone */}
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
          <div>
            <p className="text-white/60 text-sm">Timezone</p>
            <p className="text-white font-medium">{location.timezone_id}</p>
            <p className="text-cyan-300 text-sm">UTC {location.utc_offset}</p>
          </div>
        </div>

        {/* Map Link */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <a
            href={`https://maps.google.com/?q=${location.lat},${location.lon}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-glass text-sm font-medium transition-all"
          >
            <Globe className="w-4 h-4" />
            View on Map
          </a>
        </div>
      </div>
    </div>
  );
};
