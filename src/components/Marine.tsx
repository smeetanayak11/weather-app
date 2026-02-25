import React, { useState } from 'react';
import { AlertCircle, ChevronLeft, ChevronRight, Waves } from 'lucide-react';
import { Marine } from '../services/weatherService';

interface MarineProps {
  data: Marine | null;
  isLoading: boolean;
  error: string | null;
}

export const MarineCard: React.FC<MarineProps> = ({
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
        <div className="grid grid-cols-1 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-32 bg-white/10 rounded-glass"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!data || !data.marine || data.marine.length === 0) {
    return (
      <div className="glass-lg rounded-glass p-6">
        <div className="flex items-center gap-3 text-yellow-400">
          <AlertCircle className="w-5 h-5" />
          <p>Marine data not available for this location</p>
        </div>
      </div>
    );
  }

  const marineData = data.marine;
  const currentData = marineData[selectedDay];
  const { location } = data;

  return (
    <div className="glass-lg rounded-glass p-8 animate-in">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Marine Weather</h2>
        <p className="text-white/60 text-sm">
          {location.name}, {location.country} • Coordinates:{' '}
          {location.lat.toFixed(2)}°, {location.lon.toFixed(2)}°
        </p>
      </div>

      {/* Day selector */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setSelectedDay(Math.max(0, selectedDay - 1))}
          disabled={selectedDay === 0}
          className="glass rounded-glass p-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20"
        >
          <ChevronLeft className="w-5 h-5 text-cyan-400" />
        </button>

        <div className="flex gap-2 flex-1 mx-4 overflow-x-auto">
          {marineData.map((day, index) => {
            const date = new Date(day.date);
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
            setSelectedDay(Math.min(marineData.length - 1, selectedDay + 1))
          }
          disabled={selectedDay === marineData.length - 1}
          className="glass rounded-glass p-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20"
        >
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
      </div>

      {/* Marine Data Table */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          Hourly Marine Data
        </h3>
        <div className="overflow-x-auto glass rounded-glass">
          <table className="w-full text-sm">
            <thead className="border-b border-white/20">
              <tr>
                <th className="text-left py-3 px-4 text-cyan-400">Time</th>
                <th className="text-left py-3 px-4 text-cyan-400">
                  <div className="flex items-center gap-2">
                    <Waves className="w-4 h-4" />
                    Wave Height
                  </div>
                </th>
                <th className="text-left py-3 px-4 text-cyan-400">
                  Wave Direction
                </th>
                <th className="text-left py-3 px-4 text-cyan-400">
                  Wind Speed
                </th>
                <th className="text-left py-3 px-4 text-cyan-400">
                  Wind Direction
                </th>
              </tr>
            </thead>
            <tbody>
              {currentData?.hour?.map((hour, index) => (
                <tr key={index} className="border-b border-white/10 hover:bg-white/5">
                  <td className="py-3 px-4 text-white/80">{hour.time}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🌊</span>
                      <span className="text-white font-semibold">
                        {hour.wave_height} m
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-white">
                    {hour.wave_direction}° ({hour.wave_direction_compass})
                  </td>
                  <td className="py-3 px-4 text-white font-semibold">
                    {hour.wind_speed} km/h
                  </td>
                  <td className="py-3 px-4 text-white">
                    {hour.wind_degree}° ({hour.wind_direction})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Max Wave Height</p>
          <p className="text-2xl font-bold text-white">
            {Math.max(...(currentData?.hour?.map((h) => h.wave_height) || [0]))}
            m
          </p>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Avg Wave Height</p>
          <p className="text-2xl font-bold text-white">
            {(
              (currentData?.hour?.reduce((sum, h) => sum + h.wave_height, 0) ||
                0) / (currentData?.hour?.length || 1)
            ).toFixed(1)}
            m
          </p>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Min Wave Height</p>
          <p className="text-2xl font-bold text-white">
            {Math.min(...(currentData?.hour?.map((h) => h.wave_height) || [0]))}
            m
          </p>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Max Wind Speed</p>
          <p className="text-2xl font-bold text-white">
            {Math.max(...(currentData?.hour?.map((h) => h.wind_speed) || [0]))}
            km/h
          </p>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Avg Wind Speed</p>
          <p className="text-2xl font-bold text-white">
            {Math.round(
              (currentData?.hour?.reduce((sum, h) => sum + h.wind_speed, 0) ||
                0) / (currentData?.hour?.length || 1)
            )}
            km/h
          </p>
        </div>
        <div className="glass rounded-glass p-4">
          <p className="text-white/60 text-sm mb-2">Dominant Wave Direction</p>
          <p className="text-lg font-bold text-white">
            {
              currentData?.hour?.[Math.floor(currentData.hour.length / 2)]
                ?.wave_direction_compass
            }
          </p>
        </div>
      </div>
    </div>
  );
};
