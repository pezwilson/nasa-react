# NASA Frontend

A React-based web application for visualizing NASA Near Earth Object (NEO) data. Select a date range to fetch and display asteroid information including size, distance from Earth, and velocity.

## Features

- Date range picker for selecting start and end dates
- Fetches real-time asteroid data from NASA API backend
- Sortable table columns (size, distance, velocity)
- Responsive design with TailwindCSS
- Type-safe implementation with TypeScript
- Modern UI components with shadcn/ui design system

## Prerequisites

- Node.js v20.16.0 or higher
- npm
- NASA API backend running on `localhost:3000` (see [nasa-api](../nasa-api))

## Installation

1. Clone the repository

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Building for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start Vite development server with HMR
- `npm run build` - Build for production (TypeScript compilation + Vite build)
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint on source files
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting without modifying files

## Usage

1. Ensure the NASA API backend is running on `http://localhost:3000`
2. Open the app in your browser at `http://localhost:5173`
3. Select a start date and end date using the date picker
4. Click "Fetch Asteroids" to retrieve data
5. View results in the table
6. Click column headers to sort by Size, Distance, or Velocity

## Project Structure

```
nasa-frontend/
├── src/
│   ├── components/
│   │   └── ui/           # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── calendar.tsx
│   │       └── popover.tsx
│   ├── lib/
│   │   └── utils.ts      # Utility functions (cn helper)
│   ├── App.tsx           # Main application component
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles and Tailwind imports
├── public/               # Static assets
├── index.html            # HTML template
├── package.json
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.js    # TailwindCSS configuration
├── postcss.config.js     # PostCSS configuration
└── vite.config.ts        # Vite configuration
```

## API Integration

The app expects the backend API to be available at `http://localhost:3000/api/nasa` with the following:

**Request:**
- Method: GET
- Query Parameters:
  - `start_date` (YYYY-MM-DD format)
  - `end_date` (YYYY-MM-DD format)

**Response:**
```json
{
  "start_date": "2024-01-01",
  "end_date": "2024-01-07",
  "count": 15,
  "asteroids": [
    {
      "name": "456051 (2006 AW)",
      "average_size": 0.746,
      "closeness_to_earth_km": 25524830.7,
      "relative_velocity_kmh": 49054.69
    }
  ]
}
```

## Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - Component design system
- **React Day Picker** - Date range selection
- **date-fns** - Date formatting
- **Lucide React** - Icon library
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Troubleshooting

**CORS Errors:**
Ensure your backend API has CORS enabled for `http://localhost:5173`. The backend should have `@fastify/cors` installed and configured.

**Date Picker Not Working:**
Make sure all dependencies are installed, particularly `react-day-picker` and `date-fns`.

**Styles Not Loading:**
Verify that `src/index.css` is imported in `src/main.tsx` and that TailwindCSS is properly configured.

**API Connection Failed:**
Check that the NASA API backend is running on port 3000 and accessible at `http://localhost:3000/api/nasa`.

## License

MIT