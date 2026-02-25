import React, { useState, useCallback } from 'react';
import {
  Cloud,
  Calendar,
  History,
  Waves,
  MapPin,
  AlertCircle,
} from 'lucide-react';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeather';
import { ForecastCard } from './components/Forecast';
import { HistoricalCard } from './components/Historical';
import { MarineCard } from './components/Marine';
import { LocationCard } from './components/Location';
import {
  weatherService,
  CurrentWeather,
  Forecast,
  Historical,
  Marine,
  LocationResult,
} from './services/weatherService';

type TabType = 'current' | 'forecast' | 'historical' | 'marine' | 'location';

const FORECAST_DAYS = 7;
const HISTORICAL_DAYS = 7;

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('current');
  const [currentLocation, setCurrentLocation] = useState<string>('London');

  // Data states
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather | null>(
    null
  );
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [historical, setHistorical] = useState<Historical | null>(null);
  const [marine, setMarine] = useState<Marine | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<LocationResult | null>(
    null
  );

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key in TabType]: string | null }>({
    current: null,
    forecast: null,
    historical: null,
    marine: null,
    location: null,
  });

  const updateError = useCallback((tab: TabType, error: string | null) => {
    setErrors((prev) => ({ ...prev, [tab]: error }));
  }, []);

  const fetchCurrentWeather = useCallback(
    async (query: string) => {
      setLoading(true);
      updateError('current', null);
      try {
        const data = await weatherService.getCurrent(query);
        setCurrentWeather(data);
        setSelectedLocation({
          name: data.location.name,
          region: data.location.region,
          country: data.location.country,
          lat: data.location.lat,
          lon: data.location.lon,
          timezone_id: data.location.timezone_id,
          localtime_epoch: data.location.localtime_epoch,
          utc_offset: data.location.utc_offset,
        });
        return true;
      } catch (error) {
        const errorMsg =
          error instanceof Error ? error.message : 'Failed to fetch weather data';
        updateError('current', errorMsg);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [updateError]
  );

  const fetchForecast = useCallback(async (query: string) => {
    updateError('forecast', null);
    try {
      const data = await weatherService.getForecast(query, FORECAST_DAYS);
      setForecast(data);
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : 'Failed to fetch forecast';
      updateError('forecast', errorMsg);
    }
  }, [updateError]);

  const fetchHistorical = useCallback(async (query: string) => {
    updateError('historical', null);
    try {
      const today = new Date();
      const startDate = new Date(today);
      startDate.setDate(today.getDate() - HISTORICAL_DAYS);

      const formatDate = (date: Date) => date.toISOString().split('T')[0];

      const data = await weatherService.getHistorical(
        query,
        formatDate(startDate),
        formatDate(today)
      );
      setHistorical(data);
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : 'Failed to fetch historical data';
      updateError('historical', errorMsg);
    }
  }, [updateError]);

  const fetchMarine = useCallback(async (query: string) => {
    updateError('marine', null);
    try {
      const data = await weatherService.getMarine(query, 5);
      setMarine(data);
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : 'Failed to fetch marine data';
      updateError('marine', errorMsg);
    }
  }, [updateError]);

  const handleSearch = useCallback(
    async (query: string) => {
      setCurrentLocation(query);
      // Only fetch current weather on search
      const success = await fetchCurrentWeather(query);

      if (success) {
        // Clear other data so they load on demand
        setForecast(null);
        setHistorical(null);
        setMarine(null);
        
        // Reset tabs to current
        setActiveTab('current');
      }
    },
    [fetchCurrentWeather]
  );

  const handleLocationSelect = useCallback(
    (location: LocationResult) => {
      const query = `${location.name}, ${location.country}`;
      handleSearch(query);
    },
    [handleSearch]
  );

  const handleTabChange = useCallback(
    async (tab: TabType) => {
      setActiveTab(tab);

      // Fetch data if not already loaded - with delay to avoid rate limiting
      if (tab === 'forecast' && !forecast) {
        setTimeout(() => fetchForecast(currentLocation), 500);
      } else if (tab === 'historical' && !historical) {
        setTimeout(() => fetchHistorical(currentLocation), 500);
      } else if (tab === 'marine' && !marine) {
        setTimeout(() => fetchMarine(currentLocation), 500);
      }
    },
    [currentLocation, forecast, historical, marine, fetchForecast, fetchHistorical, fetchMarine]
  );

  // Initial load
  React.useEffect(() => {
    console.log('App mounted, fetching initial weather for:', currentLocation);
    fetchCurrentWeather(currentLocation).catch((err) => {
      console.error('Initial weather fetch failed:', err);
      updateError('current', 'Failed to load initial weather data');
    });
  }, []);

  return (
    <div className="min-h-screen w-full">
      {/* Background blur effect */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-transparent to-slate-900/20"></div>
      </div>

      {/* Main container */}
      <div className="relative">
        {/* Header */}
        <div className="sticky top-0 z-40 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Logo and Title */}
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-200 mb-2">
                WeatherSync
              </h1>
              <p className="text-white/60 text-sm">
                Professional weather intelligence platform
              </p>
            </div>

            {/* Search Bar */}
            <SearchBar
              onSearch={handleSearch}
              onLocationSelect={handleLocationSelect}
              isLoading={loading}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2">
            {[
              {
                id: 'current' as TabType,
                label: 'Current',
                icon: Cloud,
              },
              {
                id: 'forecast' as TabType,
                label: 'Forecast',
                icon: Calendar,
              },
              {
                id: 'historical' as TabType,
                label: 'Historical',
                icon: History,
              },
              {
                id: 'marine' as TabType,
                label: 'Marine',
                icon: Waves,
              },
              {
                id: 'location' as TabType,
                label: 'Location',
                icon: MapPin,
              },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handleTabChange(id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-glass font-medium transition-all ${
                  activeTab === id
                    ? 'glass-lg bg-cyan-500/40 border-cyan-400/50 text-white'
                    : 'glass hover:bg-white/20 text-white/80 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          {/* Global Error Alert */}
          {Object.values(errors).some((e) => e) && (
            <div className="glass rounded-glass p-4 mb-6 flex items-start gap-3 border border-red-400/50 bg-red-500/10">
              <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-red-400 font-medium">Error occurred</p>
                <p className="text-red-300 text-sm mt-1">
                  {Object.values(errors).find((e) => e)}
                </p>
              </div>
            </div>
          )}

          {/* Loading indicator */}
          {loading && (
            <div className="glass rounded-glass p-4 mb-6 flex items-center gap-3">
              <div className="animate-spin">
                <Cloud className="w-5 h-5 text-cyan-400" />
              </div>
              <p className="text-cyan-300">Loading weather data...</p>
            </div>
          )}

          {/* Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content Area */}
            <div className="lg:col-span-2">
              {activeTab === 'current' && (
                <CurrentWeatherCard
                  data={currentWeather}
                  isLoading={loading || (!currentWeather && !errors.current)}
                  error={errors.current}
                />
              )}

              {activeTab === 'forecast' && (
                <ForecastCard
                  data={forecast}
                  isLoading={!forecast && !errors.forecast && loading}
                  error={errors.forecast}
                />
              )}

              {activeTab === 'historical' && (
                <HistoricalCard
                  data={historical}
                  isLoading={!historical && !errors.historical && loading}
                  error={errors.historical}
                />
              )}

              {activeTab === 'marine' && (
                <MarineCard
                  data={marine}
                  isLoading={!marine && !errors.marine && loading}
                  error={errors.marine}
                />
              )}

              {activeTab === 'location' && (
                <LocationCard
                  location={selectedLocation}
                  isLoading={loading}
                  error={errors.location}
                />
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <LocationCard location={selectedLocation} />

              {/* Quick Info Card */}
              <div className="glass rounded-glass p-6 mt-6 animate-in">
                <h3 className="text-sm font-semibold text-cyan-400 mb-4 uppercase">
                  About WeatherSync
                </h3>
                <p className="text-white/70 text-xs leading-relaxed mb-4">
                  Get real-time and historical weather data, 7-day forecasts,
                  marine conditions, and detailed location information powered by
                  Weatherstack API.
                </p>
                <div className="space-y-2 text-xs">
                  <p className="flex items-center gap-2 text-white/60">
                    <span className="text-cyan-400">✓</span>
                    Real-time data
                  </p>
                  <p className="flex items-center gap-2 text-white/60">
                    <span className="text-cyan-400">✓</span>
                    7-day forecasts
                  </p>
                  <p className="flex items-center gap-2 text-white/60">
                    <span className="text-cyan-400">✓</span>
                    Historical analysis
                  </p>
                  <p className="flex items-center gap-2 text-white/60">
                    <span className="text-cyan-400">✓</span>
                    Marine weather
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-white/50 text-sm text-center">
              © 2026 WeatherSync. Powered by Weatherstack API. All rights
              reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
