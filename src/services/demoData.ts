import { CurrentWeather, Forecast, Historical, Marine } from './weatherService';

export const DEMO_MODE = true; // Set to false to use real API

export const DEMO_CURRENT_WEATHER: CurrentWeather = {
  location: {
    name: 'London',
    country: 'United Kingdom',
    region: 'England',
    lat: 51.51,
    lon: -0.13,
    timezone_id: 'Europe/London',
    localtime: '2026-02-25 16:50',
    localtime_epoch: 1740497400,
    utc_offset: '+0000',
  },
  current: {
    observation_time: '2026-02-25 04:50 PM',
    temperature: 12,
    weather_code: 122,
    weather_icons: ['https://assets.weatherstack.com/images/wsymbols01_png_64/wsymbol_0004_black_low_clouds.png'],
    weather_descriptions: ['Overcast'],
    wind_speed: 18,
    wind_degree: 230,
    wind_dir: 'SW',
    pressure: 1013,
    precip: 0.3,
    humidity: 72,
    cloudcover: 95,
    feelslike: 9,
    uv_index: 1,
    visibility: 10,
    is_day: 'yes',
  },
};

export const DEMO_FORECAST: Forecast = {
  location: {
    name: 'London',
    country: 'United Kingdom',
    region: 'England',
    lat: 51.51,
    lon: -0.13,
  },
  forecast: {
    '2026-02-25': [
      {
        date: '2026-02-25',
        date_unix: 1740480000,
        day: 'Wednesday',
        hour: Array.from({ length: 12 }, (_, i) => ({
          time: `2026-02-25 ${String(i * 2).padStart(2, '0')}:00`,
          temperature: 12 - Math.floor(Math.random() * 4),
          wind_speed: 15 + Math.floor(Math.random() * 8),
          wind_degree: 220 + Math.floor(Math.random() * 40),
          wind_dir: 'SW',
          weather_code: 122,
          weather_icons: ['https://assets.weatherstack.com/images/wsymbols01_png_64/wsymbol_0004_black_low_clouds.png'],
          weather_descriptions: ['Overcast'],
          precip: Math.random() * 0.5,
          humidity: 70 + Math.floor(Math.random() * 15),
          visibility: 9 + Math.floor(Math.random() * 2),
          pressure: 1012 + Math.floor(Math.random() * 4),
        })),
        astro: {
          sunrise: '07:15 AM',
          sunset: '05:45 PM',
          moonrise: '02:15 PM',
          moonset: '11:30 PM',
        },
      },
    ],
    '2026-02-26': [
      {
        date: '2026-02-26',
        date_unix: 1740566400,
        day: 'Thursday',
        hour: Array.from({ length: 12 }, (_, i) => ({
          time: `2026-02-26 ${String(i * 2).padStart(2, '0')}:00`,
          temperature: 14 - Math.floor(Math.random() * 5),
          wind_speed: 12 + Math.floor(Math.random() * 6),
          wind_degree: 210 + Math.floor(Math.random() * 50),
          wind_dir: 'SW',
          weather_code: 80,
          weather_icons: ['https://assets.weatherstack.com/images/wsymbols01_png_64/wsymbol_0001_sunny.png'],
          weather_descriptions: ['Partly Cloudy'],
          precip: Math.random() * 0.3,
          humidity: 65 + Math.floor(Math.random() * 15),
          visibility: 10,
          pressure: 1015 + Math.floor(Math.random() * 3),
        })),
        astro: {
          sunrise: '07:13 AM',
          sunset: '05:47 PM',
          moonrise: '03:20 PM',
          moonset: '12:15 AM',
        },
      },
    ],
  },
};

export const DEMO_HISTORICAL: Historical = {
  location: {
    name: 'London',
    country: 'United Kingdom',
    region: 'England',
    lat: 51.51,
    lon: -0.13,
  },
  historical: {
    '2026-02-23': [
      {
        date: '2026-02-23',
        date_unix: 1740307200,
        day: 'Monday',
        hour: Array.from({ length: 24 }, (_, i) => ({
          time: `2026-02-23 ${String(i).padStart(2, '0')}:00`,
          temperature: 11 - Math.floor(Math.random() * 4),
          wind_speed: 16 + Math.floor(Math.random() * 8),
          wind_degree: 225 + Math.floor(Math.random() * 40),
          wind_dir: 'SW',
          weather_code: 122,
          weather_icons: ['https://assets.weatherstack.com/images/wsymbols01_png_64/wsymbol_0004_black_low_clouds.png'],
          weather_descriptions: ['Overcast'],
          precip: Math.random() * 0.8,
          humidity: 68 + Math.floor(Math.random() * 18),
          visibility: 8 + Math.floor(Math.random() * 3),
          pressure: 1011 + Math.floor(Math.random() * 5),
        })),
        astro: {
          sunrise: '07:19 AM',
          sunset: '05:41 PM',
          moonrise: '12:30 PM',
          moonset: '10:00 PM',
        },
      },
    ],
  },
};

export const DEMO_MARINE: Marine = {
  location: {
    name: 'London (Coastal)',
    country: 'United Kingdom',
    region: 'England',
    lat: 51.51,
    lon: -0.13,
  },
  marine: [
    {
      date: '2026-02-25',
      date_unix: 1740480000,
      hour: Array.from({ length: 24 }, (_, i) => ({
        time: `2026-02-25 ${String(i).padStart(2, '0')}:00`,
        wave_height: 2.5 + Math.random() * 1.5,
        wave_direction: 220 + Math.floor(Math.random() * 60),
        wave_direction_compass: 'SW',
        wind_speed: 18 + Math.floor(Math.random() * 8),
        wind_degree: 230 + Math.floor(Math.random() * 40),
        wind_direction: 'SW',
      })),
    },
    {
      date: '2026-02-26',
      date_unix: 1740566400,
      hour: Array.from({ length: 24 }, (_, i) => ({
        time: `2026-02-26 ${String(i).padStart(2, '0')}:00`,
        wave_height: 2.0 + Math.random() * 1.2,
        wave_direction: 210 + Math.floor(Math.random() * 70),
        wave_direction_compass: 'SW',
        wind_speed: 15 + Math.floor(Math.random() * 6),
        wind_degree: 220 + Math.floor(Math.random() * 50),
        wind_direction: 'SW',
      })),
    },
  ],
};
