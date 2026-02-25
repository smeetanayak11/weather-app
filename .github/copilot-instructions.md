# WeatherSync - Professional Weather Intelligence Platform

## Project Overview
A modern glassmorphic SaaS weather application built with React, TypeScript, Vite, and Tailwind CSS. Powered by Weatherstack API.

## Architecture

### Tech Stack
- **Frontend Framework**: React 18.3 with TypeScript
- **Build Tool**: Vite 5.4
- **Styling**: Tailwind CSS with custom glassmorphism utilities
- **HTTP Client**: Axios
- **UI Icons**: Lucide React
- **API**: Weatherstack REST API

### Project Structure
```
src/
├── App.tsx                    # Main app with state management and tab routing
├── main.tsx                   # React DOM render point
├── index.css                  # Global styles and glassmorphism effects
├── components/
│   ├── SearchBar.tsx         # Location autocomplete search
│   ├── CurrentWeather.tsx    # Real-time weather display with 8 metric cards
│   ├── Forecast.tsx          # 7-day forecast with hourly breakdown
│   ├── Historical.tsx        # Historical data with date range navigation
│   ├── Marine.tsx            # Marine weather with wave/wind data
│   └── Location.tsx          # Location info sidebar
└── services/
    └── weatherService.ts     # Weatherstack API integration & type definitions
```

## Key Features

### Data & API
- Real-time weather via `/current` endpoint
- 7-day forecasts via `/forecast` endpoint
- Historical weather via `/historical` endpoint (past 7 days)
- Marine data via `/marine` endpoint (wave height, wind)
- Location autocomplete via `/autocomplete` endpoint

### UI Components
- **SearchBar**: Autocomplete location search with suggestions
- **CurrentWeather**: Temperature, weather description, 8 detailed metrics with visual indicators
- **Forecast**: Day selector, hourly breakdown (12 hours), astronomy data, daily summary
- **Historical**: Historical data table, daily statistics, date navigation
- **Marine**: Wave/wind data table, statistics for 5-day period
- **Location**: Sidebar with location details and Google Maps link

### Design Pattern
- **Glassmorphism**: Frosted glass effects with backdrop blur, semi-transparent cards
- **Color Scheme**: Dark slate background (0f172a-334155) with cyan accents (06b6d4)
- **Responsive**: Mobile-first, adapts to tablets and desktops
- **Animations**: Smooth transitions, fade-in effects on load

## API Integration
- **Base URL**: `http://api.weatherstack.com`
- **API Key**: `f3db5b3511d23c4b924bd1048dd0a032` (configured in weatherService.ts)
- **Authentication**: Query parameter `access_key`
- **Units**: Metric (Celsius, km/h, mm, mb)
- **Rate Limiting**: Check Weatherstack documentation for tier limits

## Development

### Setup Commands
```bash
npm install              # Install dependencies
npm run dev             # Start dev server (http://localhost:5173)
npm run build           # Build for production
npm run preview         # Preview production build
```

### File Edits & Extensions
- Use TypeScript for type safety
- Import React components using relative paths
- Use Tailwind classes for styling (avoid raw CSS)
- Extend theme config in tailwind.config.js
- Add new weather data fetch functions in weatherService.ts

### Common Tasks

**Adding a new weather metric to CurrentWeather:**
1. Update type definition in weatherService.ts
2. Add new glass card in CurrentWeather.tsx grid
3. Add calculation/formatting logic if needed
4. Test with real API response

**Creating new API endpoint integration:**
1. Add async function in weatherService.ts
2. Define TypeScript interface for response
3. Add error handling with try-catch
4. Create UI component to display data
5. Fetch data in App.tsx with loading/error states

**Styling components:**
- Use glass/glass-lg classes for frosted effects
- Use cyan-400/500 for interactive elements
- Use white/60 for secondary text
- Apply responsive classes: sm:, md:, lg:
- Test glassmorphism on dark backgrounds

## Error Handling
- API errors show in red alert boxes
- Each tab tracks separate error state
- Network errors caught and displayed to user
- Missing data gracefully handled with placeholders

## Performance Optimization
- Lazy loading: Additional data fetched only when tabs are opened
- Memoized callbacks prevent unnecessary re-renders
- Tailwind CSS purges unused styles in production
- Vite's fast refresh for development

## TypeScript Configuration
- Target: ES2020
- Module: ESNext with bundler resolution
- Strict mode enabled
- No unused variables/parameters allowed
- JSX: react-jsx

## Testing
- Manual testing via browser at localhost:5173
- Check browser console for error messages
- Use Weatherstack API docs to validate response formats
- Test location autocomplete with different location types

## Deployment
- Build with `npm run build`
- Output in `dist/` directory
- Configure API key for production environment
- Ensure HTTPS for Weatherstack API calls if required by tier
- Consider caching strategy for API responses

## Known Limitations
- Marine data only available for coastal coordinates
- Free tier may have API call rate limits
- Some historical data requires Professional tier
- Autocomplete relies on Weatherstack's location database

## Future Enhancements
- Save favorite locations to localStorage
- Add weather alerts/notifications
- Compare weather between multiple locations
- Download weather data as CSV/PDF
- Dark/light theme toggle
- Service worker for offline support
