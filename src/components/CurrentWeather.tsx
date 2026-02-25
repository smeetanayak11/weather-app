import React from 'react';
import { Cloud, Wind, Droplets, Gauge, AlertCircle } from 'lucide-react';
import { CurrentWeather } from '../services/weatherService';

interface CurrentWeatherProps {
  data: CurrentWeather | null;
  isLoading: boolean;
  error: string | null;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherProps> = ({
  data,
  isLoading,
  error,
}) => {
  if (error) {
    return (
      <div className="glass rounded-glass p-6 animate-in">
        <div className="flex items-center gap-3 text-red-400">
          <AlertCircle className="w-5 h-5" />
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="glass rounded-glass p-6 animate-pulse">
        <div className="h-32 bg-white/10 rounded-glass mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-white/10 rounded w-3/4"></div>
          <div className="h-4 bg-white/10 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { location, current } = data;
  const weatherIcon = current.weather_icons?.[0] || '🌡️';

  return (
    <div className="glass-lg rounded-glass p-8 animate-in">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">{location.name}</h2>
        <p className="text-white/60 text-sm">
          {location.region && `${location.region}, `}
          {location.country}
        </p>
        <p className="text-cyan-400 text-xs mt-1 font-medium">
          {current.observation_time}
        </p>
      </div>

      {/* Main weather display */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Temperature section */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-7xl font-bold text-white mb-2">
              {current.temperature}°C
            </div>
            <p className="text-white/80 text-lg">
              {current.weather_descriptions?.[0] || 'No description'}
            </p>
            <p className="text-cyan-400 text-sm mt-2">
              Feels like {current.feelslike}°C
            </p>
          </div>
          <div className="text-8xl">{weatherIcon}</div>
        </div>

        {/* UV Index and Visibility */}
        <div className="glass rounded-glass p-6 space-y-4">
          <div>
            <p className="text-white/60 text-sm mb-2">UV Index</p>
            <p className="text-3xl font-bold text-white">{current.uv_index}</p>
            <div className="w-full bg-white/10 rounded-full h-2 mt-2">
              <div
                className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full"
                style={{
                  width: `${Math.min((current.uv_index / 11) * 100, 100)}%`,
                }}
              ></div>
            </div>
          </div>
          <div>
            <p className="text-white/60 text-sm mb-1">Visibility</p>
            <p className="text-2xl font-semibold text-white">
              {current.visibility} km
            </p>
          </div>
        </div>
      </div>

      {/* Detailed metrics grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Wind */}
        <div className="glass rounded-glass p-4">
          <div className="flex items-center gap-2 mb-3">
            <Wind className="w-5 h-5 text-cyan-400" />
            <p className="text-white/60 text-sm">Wind</p>
          </div>
          <p className="text-2xl font-bold text-white mb-1">
            {current.wind_speed} km/h
          </p>
          <p className="text-white/70 text-xs">
            {current.wind_dir} ({current.wind_degree}°)
          </p>
        </div>

        {/* Humidity */}
        <div className="glass rounded-glass p-4">
          <div className="flex items-center gap-2 mb-3">
            <Droplets className="w-5 h-5 text-cyan-400" />
            <p className="text-white/60 text-sm">Humidity</p>
          </div>
          <p className="text-2xl font-bold text-white mb-1">
            {current.humidity}%
          </p>
          <div className="w-full bg-white/10 rounded-full h-2 mt-2">
            <div
              className="bg-cyan-400 h-2 rounded-full"
              style={{ width: `${current.humidity}%` }}
            ></div>
          </div>
        </div>

        {/* Pressure */}
        <div className="glass rounded-glass p-4">
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="w-5 h-5 text-cyan-400" />
            <p className="text-white/60 text-sm">Pressure</p>
          </div>
          <p className="text-2xl font-bold text-white">
            {current.pressure} mb
          </p>
        </div>

        {/* Cloud Cover */}
        <div className="glass rounded-glass p-4">
          <div className="flex items-center gap-2 mb-3">
            <Cloud className="w-5 h-5 text-cyan-400" />
            <p className="text-white/60 text-sm">Cloud Cover</p>
          </div>
          <p className="text-2xl font-bold text-white">{current.cloudcover}%</p>
        </div>

        {/* Precipitation */}
        <div className="glass rounded-glass p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🌧️</span>
            <p className="text-white/60 text-sm">Precipitation</p>
          </div>
          <p className="text-2xl font-bold text-white">{current.precip} mm</p>
        </div>

        {/* Day/Night */}
        <div className="glass rounded-glass p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">
              {current.is_day === 'yes' ? '☀️' : '🌙'}
            </span>
            <p className="text-white/60 text-sm">Time of Day</p>
          </div>
          <p className="text-lg font-bold text-white">
            {current.is_day === 'yes' ? 'Day' : 'Night'}
          </p>
        </div>

        {/* Timezone */}
        <div className="glass rounded-glass p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🕐</span>
            <p className="text-white/60 text-sm">Timezone</p>
          </div>
          <p className="text-sm font-semibold text-white truncate">
            {location.timezone_id}
          </p>
        </div>

        {/* Coordinates */}
        <div className="glass rounded-glass p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">📍</span>
            <p className="text-white/60 text-sm">Coordinates</p>
          </div>
          <p className="text-xs font-mono text-white">
            {location.lat.toFixed(2)}°, {location.lon.toFixed(2)}°
          </p>
        </div>
      </div>
    </div>
  );
};
