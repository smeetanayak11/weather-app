import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Clock } from 'lucide-react';
import { weatherService, LocationResult } from '../services/weatherService';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onLocationSelect?: (location: LocationResult) => void;
  isLoading?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  onLocationSelect,
  isLoading = false,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<LocationResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
    }
  };

  const handleInputChange = async (value: string) => {
    setQuery(value);

    if (value.length > 2) {
      setSearchLoading(true);
      try {
        const results = await weatherService.searchLocations(value);
        setSuggestions(results);
        setShowSuggestions(true);
      } catch (error) {
        setSuggestions([]);
      } finally {
        setSearchLoading(false);
      }
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSelectLocation = (location: LocationResult) => {
    setQuery(`${location.name}, ${location.country}`);
    setShowSuggestions(false);
    if (onLocationSelect) {
      onLocationSelect(location);
    } else {
      onSearch(`${location.name}, ${location.country}`);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSearch} className="relative">
        <div className="glass rounded-glass p-4 flex items-center gap-3 focus-within:ring-2 focus-within:ring-cyan-500/50">
          <Search className="w-5 h-5 text-cyan-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search city, region, IP..."
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={() => query.length > 2 && setShowSuggestions(true)}
            disabled={isLoading}
            className="flex-1 bg-transparent text-white placeholder-white/50 text-sm focus:outline-none disabled:opacity-50"
          />
          {searchLoading && (
            <div className="animate-spin">
              <Clock className="w-5 h-5 text-cyan-400" />
            </div>
          )}
          <button
            type="submit"
            disabled={!query.trim() || isLoading}
            className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white rounded-glass font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Search
          </button>
        </div>

        {/* Suggestions dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div
            ref={suggestionsRef}
            className="absolute top-full left-0 right-0 mt-2 glass rounded-glass overflow-hidden z-50 animate-in max-h-96 overflow-y-auto"
          >
            {suggestions.map((location, index) => (
              <button
                key={index}
                onClick={() => handleSelectLocation(location)}
                className="w-full px-4 py-3 text-left hover:bg-white/10 transition-colors border-b border-white/10 last:border-b-0 flex items-center gap-3 group"
              >
                <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0 group-hover:translate-x-1" />
                <div>
                  <div className="text-white font-medium text-sm">
                    {location.name}
                  </div>
                  <div className="text-white/60 text-xs">
                    {location.region && `${location.region}, `}
                    {location.country}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
};
