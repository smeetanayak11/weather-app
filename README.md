# WeatherSync - Professional Weather Intelligence Platform

A modern, glassmorphic SaaS weather application built with React, TypeScript, and Tailwind CSS. Powered by the Weatherstack API.

## Features

- **Real-Time Weather**: Get current weather conditions for any location worldwide
- **Weather Forecasts**: 7-day detailed weather forecasts with hourly breakdowns
- **Historical Data**: Access historical weather data for analysis and comparison
- **Marine Weather**: Specialized maritime weather data including wave heights and wind conditions
- **Location Intelligence**: Detailed location information including coordinates, timezone, and geographic data
- **Advanced Search**: Autocomplete location search supporting cities, regions, IPs, and zip codes
- **Glassmorphic Design**: Modern UI with frosted glass effects and smooth animations
- **Responsive Layout**: Fully responsive design that works on all devices

## Tech Stack

- **Frontend**: React 18.3
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **API**: Weatherstack API

## Project Structure

```
src/
├── App.tsx                 # Main application component
├── main.tsx               # React entry point
├── index.css              # Global styles and glassmorphism effects
├── components/
│   ├── SearchBar.tsx      # Location search with autocomplete
│   ├── CurrentWeather.tsx # Real-time weather display
│   ├── Forecast.tsx       # 7-day weather forecast
│   ├── Historical.tsx     # Historical weather data
│   ├── Marine.tsx         # Marine weather data
│   └── Location.tsx       # Location information card
└── services/
    └── weatherService.ts  # Weatherstack API integration
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. The API key is already configured in `src/services/weatherService.ts`

### Development

Start the development server:

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

Production files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## API Integration

The app uses the [Weatherstack API](https://weatherstack.com) with the following endpoints:

- **Current Weather**: `/current` - Real-time weather data
- **Forecast**: `/forecast` - Up to 14-day weather forecasts
- **Historical**: `/historical` - Historical weather data
- **Marine**: `/marine` - Marine weather data by coordinates
- **Locations**: `/autocomplete` - Location search and autocomplete

### API Key

The API key is configured in `src/services/weatherService.ts`. To use your own key, update the `API_KEY` constant.

## Design Features

### Glassmorphism
The app uses a glassmorphic design pattern featuring:
- Frosted glass background effects (backdrop blur)
- Semi-transparent cards with white overlays
- Smooth gradients and transitions
- Professional color scheme (slate blues and cyans)

### Color Palette
- **Primary**: Slate dark grays (#0f172a to #334155)
- **Accent**: Professional cyan (#06b6d4)
- **Background**: Gradient dark to slate blue
- **Text**: White/light gray

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface
- Optimized scrolling for all screen sizes

## Component Details

### SearchBar
- Location autocomplete functionality
- Supports cities, regions, IPs, and zip codes
- Real-time search suggestions
- Smooth animations

### CurrentWeather
- Large temperature display
- Detailed weather metrics (wind, humidity, pressure, etc.)
- UV index with visual indicator
- Weather conditions and descriptions
- Day/night indicator

### Forecast
- 7-day forecast view
- Hourly breakdown with 12-hour display
- Astronomy data (sunrise, sunset, moonrise, moonset)
- Daily summary statistics
- Day selector for detailed viewing

### Historical
- Historical weather data table
- Hourly historical breakdown
- Daily statistics and comparisons
- Date range navigation

### Marine
- Wave height and direction
- Wind speed and direction for marine conditions
- Statistics and trends
- Date range navigation

### Location
- Full location details
- Timezone information
- Geographic coordinates
- Google Maps integration

## Environment Variables

The application uses a single API key configured in `weatherService.ts`. No `.env` file setup is required.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Lazy loading of data for each tab
- Memoized callbacks to prevent unnecessary re-renders
- Efficient state management
- Optimized CSS with Tailwind's PurgeCSS
- Clean component bundling with Vite

## Known Limitations

- Marine data may not be available for inland locations
- Some premium features require a Professional or higher tier Weatherstack subscription
- Free tier may have rate limiting on API calls

## Future Enhancements

- Weather alerts and notifications
- Multiple location comparison
- Custom dashboard with widgets
- Weather charts and graphs
- Save favorite locations
- Dark/light theme toggle
- Offline support with service workers
- Mobile app version

## License

This project is open source and available under the MIT License.

## Support

For issues or questions about the Weatherstack API, visit:
- [Weatherstack Documentation](https://docs.apilayer.com/weatherstack)
- [Weatherstack Support](https://weatherstack.com/contact)

## Credits

Built with ❤️ using modern web technologies and the Weatherstack API.

---

**Version**: 1.0.0  
**Last Updated**: February 25, 2026
