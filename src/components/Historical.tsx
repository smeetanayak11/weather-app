import React, { useState } from 'react';
import { AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Historical } from '../services/weatherService';

interface HistoricalProps {
  data: Historical | null;
  isLoading: boolean;
  error: string | null;
}

export const HistoricalCard: React.FC<HistoricalProps> = ({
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-48 bg-white/10 rounded-glass"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!data || !data.historical) return null;

  const historicalDays = Object.entries(data.historical);

  if (historicalDays.length === 0) return null;

  const [, dayData] = historicalDays[selectedDay];
  const { location } = data;

  const getTimeRangeData = (hours: any[]) => {
    return {
      maxTemp: Math.max(...hours.map((h) => h.temperature)),
      minTemp: Math.min(...hours.map((h) => h.temperature)),
      avgTemp: Math.round(
        hours.reduce((sum, h) => sum + h.temperature, 0) / hours.length
      ),
      avgHumidity: Math.round(
        hours.reduce((sum, h) => sum + h.humidity, 0) / hours.length
      ),
      totalPrecip: hours.reduce((sum, h) => sum + h.precip, 0),
      avgWindSpeed: Math.round(
        hours.reduce((sum, h) => sum + h.wind_speed, 0) / hours.length
      ),
      avgVisibility: Math.round(
        hours.reduce((sum, h) => sum + h.visibility, 0) / hours.length
      ),
      avgPressure: Math.round(
        hours.reduce((sum, h) => sum + h.pressure, 0) / hours.length
      ),
    };
  };

  const currentDayData = getTimeRangeData(dayData[0]?.hour || []);

  return (
    <div className="glass-lg rounded-glass p-8 animate-in">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">
          Historical Weather Data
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
          {historicalDays.map((day, index) => {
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
            setSelectedDay(
              Math.min(historicalDays.length - 1, selectedDay + 1)
            )
          }
          disabled={selectedDay === historicalDays.length - 1}
          className="glass rounded-glass p-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20"
        >
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
      </div>

      {/* Daily Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Max Temperature</p>
          <p className="text-3xl font-bold text-white">
            {currentDayData.maxTemp}°C
          </p>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Min Temperature</p>
          <p className="text-3xl font-bold text-white">
            {currentDayData.minTemp}°C
          </p>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Avg Temperature</p>
          <p className="text-3xl font-bold text-white">
            {currentDayData.avgTemp}°C
          </p>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Precipitation</p>
          <p className="text-3xl font-bold text-white">
            {currentDayData.totalPrecip.toFixed(1)} mm
          </p>
        </div>
      </div>

      {/* Additional metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Avg Humidity</p>
          <p className="text-2xl font-bold text-white">
            {currentDayData.avgHumidity}%
          </p>
          <div className="w-full bg-white/10 rounded-full h-2 mt-2">
            <div
              className="bg-cyan-400 h-2 rounded-full"
              style={{ width: `${currentDayData.avgHumidity}%` }}
            ></div>
          </div>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Avg Wind Speed</p>
          <p className="text-2xl font-bold text-white">
            {currentDayData.avgWindSpeed} km/h
          </p>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Avg Visibility</p>
          <p className="text-2xl font-bold text-white">
            {currentDayData.avgVisibility} km
          </p>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Avg Pressure</p>
          <p className="text-2xl font-bold text-white">
            {currentDayData.avgPressure} mb
          </p>
        </div>
      </div>

      {/* Hourly data */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          Hourly Historical Data
        </h3>
        <div className="overflow-x-auto glass rounded-glass">
          <table className="w-full text-sm">
            <thead className="border-b border-white/20">
              <tr>
                <th className="text-left py-3 px-4 text-cyan-400">Time</th>
                <th className="text-left py-3 px-4 text-cyan-400">Temp</th>
                <th className="text-left py-3 px-4 text-cyan-400">Weather</th>
                <th className="text-left py-3 px-4 text-cyan-400">Wind</th>
                <th className="text-left py-3 px-4 text-cyan-400">Humidity</th>
                <th className="text-left py-3 px-4 text-cyan-400">Pressure</th>
                <th className="text-left py-3 px-4 text-cyan-400">Visibility</th>
              </tr>
            </thead>
            <tbody>
              {dayData[0]?.hour?.map((hour, index) => (
                <tr key={index} className="border-b border-white/10 hover:bg-white/5">
                  <td className="py-3 px-4 text-white/80">{hour.time}</td>
                  <td className="py-3 px-4 text-white font-semibold">
                    {hour.temperature}°C
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span>{hour.weather_icons?.[0] || '🌡️'}</span>
                      <span className="text-white/70 text-xs">
                        {hour.weather_descriptions?.[0] || 'N/A'}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-white/80">
                    {hour.wind_speed} km/h
                  </td>
                  <td className="py-3 px-4 text-white/80">{hour.humidity}%</td>
                  <td className="py-3 px-4 text-white/80">{hour.pressure} mb</td>
                  <td className="py-3 px-4 text-white/80">
                    {hour.visibility} km
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
