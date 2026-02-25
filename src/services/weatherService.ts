import axios from 'axios';
import { DEMO_MODE, DEMO_CURRENT_WEATHER, DEMO_FORECAST, DEMO_HISTORICAL, DEMO_MARINE } from './demoData';

const API_KEY = 'f3db5b3511d23c4b924bd1048dd0a032';
const BASE_URL = 'https://api.weatherstack.com';

const client = axios.create({
  baseURL: BASE_URL,
  params: {
    access_key: API_KEY,
  },
  timeout: 10000,
});

export interface CurrentWeather {
  location: {
    name: string;
    country: string;
    region: string;
    lat: number;
    lon: number;
    timezone_id: string;
    localtime: string;
    localtime_epoch: number;
    utc_offset: string;
  };
  current: {
    observation_time: string;
    temperature: number;
    weather_code: number;
    weather_icons: string[];
    weather_descriptions: string[];
    wind_speed: number;
    wind_degree: number;
    wind_dir: string;
    pressure: number;
    precip: number;
    humidity: number;
    cloudcover: number;
    feelslike: number;
    uv_index: number;
    visibility: number;
    is_day: string;
  };
}

export interface Forecast {
  location: {
    name: string;
    country: string;
    region: string;
    lat: number;
    lon: number;
  };
  forecast: {
    [date: string]: Array<{
      date: string;
      date_unix: number;
      day: string;
      hour: Array<{
        time: string;
        temperature: number;
        wind_speed: number;
        wind_degree: number;
        wind_dir: string;
        weather_code: number;
        weather_icons: string[];
        weather_descriptions: string[];
        precip: number;
        humidity: number;
        visibility: number;
        pressure: number;
      }>;
      astro: {
        sunrise: string;
        sunset: string;
        moonrise: string;
        moonset: string;
      };
      air_quality?: {
        co: number;
        no2: number;
        o3: number;
        so2: number;
        pm2_5: number;
        pm10: number;
      };
    }>;
  };
}

export interface Historical {
  location: {
    name: string;
    country: string;
    region: string;
    lat: number;
    lon: number;
  };
  historical: {
    [date: string]: Array<{
      date: string;
      date_unix: number;
      day: string;
      hour: Array<{
        time: string;
        temperature: number;
        wind_speed: number;
        wind_degree: number;
        wind_dir: string;
        weather_code: number;
        weather_icons: string[];
        weather_descriptions: string[];
        precip: number;
        humidity: number;
        visibility: number;
        pressure: number;
      }>;
      astro: {
        sunrise: string;
        sunset: string;
        moonrise: string;
        moonset: string;
      };
    }>;
  };
}

export interface Marine {
  location: {
    name: string;
    country: string;
    region: string;
    lat: number;
    lon: number;
  };
  marine: Array<{
    date: string;
    date_unix: number;
    hour: Array<{
      time: string;
      wave_height: number;
      wave_direction: number;
      wave_direction_compass: string;
      wind_speed: number;
      wind_degree: number;
      wind_direction: string;
    }>;
  }>;
}

export interface LocationResult {
  country: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  timezone_id: string;
  localtime_epoch: number;
  utc_offset: string;
}

export const weatherService = {
  async getCurrent(query: string): Promise<CurrentWeather> {
    if (DEMO_MODE) {
      console.log('DEMO MODE: Returning cached weather data');
      return new Promise(resolve => setTimeout(() => resolve(DEMO_CURRENT_WEATHER), 500));
    }

    try {
      console.log('Fetching current weather for:', query);
      const response = await client.get('/current', {
        params: {
          query,
          units: 'm',
        }
      });
      console.log('Current weather response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching current weather:', error);
      console.log('Falling back to demo data');
      return DEMO_CURRENT_WEATHER;
    }
  },

  async getForecast(query: string, days: number = 7): Promise<Forecast> {
    if (DEMO_MODE) {
      console.log('DEMO MODE: Returning cached forecast data');
      return new Promise(resolve => setTimeout(() => resolve(DEMO_FORECAST), 500));
    }

    try {
      console.log('Fetching forecast for:', query);
      const response = await client.get('/forecast', {
        params: {
          query,
          days,
          units: 'm',
          hourly: 1,
        }
      });
      console.log('Forecast response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching forecast:', error);
      console.log('Falling back to demo data');
      return DEMO_FORECAST;
    }
  },

  async getHistorical(
    query: string,
    start_date: string,
    end_date: string,
    hourly: boolean = true
  ): Promise<Historical> {
    if (DEMO_MODE) {
      console.log('DEMO MODE: Returning cached historical data');
      return new Promise(resolve => setTimeout(() => resolve(DEMO_HISTORICAL), 500));
    }

    try {
      console.log('Fetching historical data for:', query);
      const response = await client.get('/historical', {
        params: {
          query,
          start_date,
          end_date,
          hourly: hourly ? 1 : 0,
          units: 'm',
        }
      });
      console.log('Historical response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching historical data:', error);
      console.log('Falling back to demo data');
      return DEMO_HISTORICAL;
    }
  },

  async getMarine(query: string, days: number = 5): Promise<Marine> {
    if (DEMO_MODE) {
      console.log('DEMO MODE: Returning cached marine data');
      return new Promise(resolve => setTimeout(() => resolve(DEMO_MARINE), 500));
    }

    try {
      console.log('Fetching marine data for:', query);
      const response = await client.get('/marine', {
        params: {
          query,
          days,
        }
      });
      console.log('Marine response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching marine data:', error);
      console.log('Falling back to demo data');
      return DEMO_MARINE;
    }
  },

  async searchLocations(query: string): Promise<LocationResult[]> {
    try {
      const response = await client.get('/autocomplete', {
        params: {
          query,
        }
      });
      return response.data.results || [];
    } catch (error) {
      return [];
    }
  },

  getWeatherDescription(code: number): string {
    const descriptions: { [key: number]: string } = {
      0: 'Clear sky',
      1: 'Clear/Mostly Clear',
      2: 'Partly cloudy',
      3: 'Partly cloudy',
      45: 'Foggy',
      48: 'Foggy',
      51: 'Light drizzle',
      53: 'Drizzle',
      55: 'Heavy drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      77: 'Snow grains',
      80: 'Slight rain showers',
      81: 'Moderate rain showers',
      82: 'Violent rain showers',
      85: 'Slight snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with slight hail',
      99: 'Thunderstorm with heavy hail',
    };
    return descriptions[code] || 'Unknown';
  },

  getWeatherIcon(code: number): string {
    if (code === 0) return '☀️';
    if (code === 1 || code === 2 || code === 3) return '⛅';
    if (code === 45 || code === 48) return '🌫️';
    if (code >= 51 && code <= 67) return '🌧️';
    if (code >= 71 && code <= 86) return '❄️';
    if (code >= 80 && code <= 82) return '⛈️';
    if (code >= 95 && code <= 99) return '⛈️';
    return '🌡️';
  },
};
