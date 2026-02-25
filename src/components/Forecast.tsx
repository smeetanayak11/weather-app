import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';
import { Forecast } from '../services/weatherService';

interface ForecastProps {
  data: Forecast | null;
  isLoading: boolean;
  error: string | null;
}

export const ForecastCard: React.FC<ForecastProps> = ({
  data,
  isLoading,
  error,
}) => {
  const [selectedDay, setSelectedDay] = useState(0);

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
        <div className="h-8 bg-white/10 rounded-glass mb-4 w-40"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-white/10 rounded-glass"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!data || !data.forecast) return null;

  const forecastDays = Object.entries(data.forecast);

  if (forecastDays.length === 0) return null;

  const [_currentDate, dayData] = forecastDays[selectedDay];
  const { location } = data;

  return (
    <div className="glass-lg rounded-glass p-8 animate-in">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">
          Weather Forecast
        </h2>
        <p className="text-white/60 text-sm">
          {location.name}, {location.country}
        </p>
      </div>

      {/* Day selector */}
      <div className="flex items-center justify-between mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedDay(Math.max(0, selectedDay - 1))}
          disabled={selectedDay === 0}
          className="glass rounded-glass p-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20"
        >
          <ChevronLeft className="w-5 h-5 text-cyan-400" />
        </button>

        <div className="flex gap-2 flex-1 mx-4 overflow-x-auto">
          {forecastDays.map((day, index) => {
            const date = new Date(day[0]);
            const dayName = date.toLocaleDateString('en-US', {
              weekday: 'short',
            });
            const dayDate = date.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
            });

            return (
              <button
                key={index}
                onClick={() => setSelectedDay(index)}
                className={`glass rounded-glass px-4 py-3 whitespace-nowrap transition-all ${
                  selectedDay === index
                    ? 'bg-cyan-500/40 border-cyan-400/50'
                    : 'hover:bg-white/20'
                }`}
              >
                <div className="text-sm font-semibold text-white">{dayName}</div>
                <div className="text-xs text-cyan-300">{dayDate}</div>
              </button>
            );
          })}
        </div>

        <button
          onClick={() =>
            setSelectedDay(Math.min(forecastDays.length - 1, selectedDay + 1))
          }
          disabled={selectedDay === forecastDays.length - 1}
          className="glass rounded-glass p-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20"
        >
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
      </div>

      {/* Hourly forecast */}
      <div className="grid grid-cols-1 gap-4">
        <h3 className="text-lg font-semibold text-white mt-4">Hourly Forecast</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 overflow-x-auto pb-2">
          {dayData[0]?.hour?.slice(0, 12).map((hour, index) => (
            <div
              key={index}
              className="glass rounded-glass p-4 text-center hover:bg-white/20 transition-all"
            >
              <div className="text-xs font-semibold text-cyan-300 mb-2">
                {hour.time.split(' ')[1]}
              </div>
              <div className="text-2xl mb-2 text-center">
                {hour.weather_icons?.[0] || '🌡️'}
              </div>
              <div className="text-lg font-bold text-white">
                {hour.temperature}°C
              </div>
              <div className="text-xs text-white/60 mt-1">
                {hour.weather_descriptions?.[0] || 'N/A'}
              </div>
              <div className="flex items-center justify-center gap-1 mt-2 text-xs text-cyan-300">
                <span>💧</span>
                <span>{hour.humidity}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Astronomy data */}
      {dayData[0]?.astro && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="glass rounded-glass p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🌅</span>
              <p className="text-white/60 text-sm">Sunrise</p>
            </div>
            <p className="text-lg font-semibold text-white">
              {dayData[0].astro.sunrise}
            </p>
          </div>
          <div className="glass rounded-glass p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🌇</span>
              <p className="text-white/60 text-sm">Sunset</p>
            </div>
            <p className="text-lg font-semibold text-white">
              {dayData[0].astro.sunset}
            </p>
          </div>
          <div className="glass rounded-glass p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🌙</span>
              <p className="text-white/60 text-sm">Moonrise</p>
            </div>
            <p className="text-lg font-semibold text-white">
              {dayData[0].astro.moonrise}
            </p>
          </div>
          <div className="glass rounded-glass p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🌕</span>
              <p className="text-white/60 text-sm">Moonset</p>
            </div>
            <p className="text-lg font-semibold text-white">
              {dayData[0].astro.moonset}
            </p>
          </div>
        </div>
      )}

      {/* Daily summary */}
      <div className="glass rounded-glass p-6 mt-6">
        <h4 className="text-sm font-semibold text-cyan-400 mb-3">
          Daily Summary
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div>
            <p className="text-white/60 text-xs mb-1">Max Temperature</p>
            <p className="text-xl font-bold text-white">
              {Math.max(
                ...(dayData[0]?.hour?.map((h) => h.temperature) || [0])
              )}
              °C
            </p>
          </div>
          <div>
            <p className="text-white/60 text-xs mb-1">Min Temperature</p>
            <p className="text-xl font-bold text-white">
              {Math.min(
                ...(dayData[0]?.hour?.map((h) => h.temperature) || [0])
              )}
              °C
            </p>
          </div>
          <div>
            <p className="text-white/60 text-xs mb-1">Avg Humidity</p>
            <p className="text-xl font-bold text-white">
              {Math.round(
                (dayData[0]?.hour?.reduce((sum, h) => sum + h.humidity, 0) ||
                  0) / (dayData[0]?.hour?.length || 1)
              )}
              %
            </p>
          </div>
          <div>
            <p className="text-white/60 text-xs mb-1">Total Precipitation</p>
            <p className="text-xl font-bold text-white">
              {(
                dayData[0]?.hour?.reduce((sum, h) => sum + h.precip, 0) || 0
              ).toFixed(1)}
              mm
            </p>
          </div>
          <div>
            <p className="text-white/60 text-xs mb-1">Avg Wind Speed</p>
            <p className="text-xl font-bold text-white">
              {Math.round(
                (dayData[0]?.hour?.reduce((sum, h) => sum + h.wind_speed, 0) ||
                  0) / (dayData[0]?.hour?.length || 1)
              )}
              km/h
            </p>
          </div>
          <div>
            <p className="text-white/60 text-xs mb-1">Avg Visibility</p>
            <p className="text-xl font-bold text-white">
              {Math.round(
                (dayData[0]?.hour?.reduce((sum, h) => sum + h.visibility, 0) ||
                  0) / (dayData[0]?.hour?.length || 1)
              )}
              km
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
