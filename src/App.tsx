import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Loader2, ArrowUpDown } from 'lucide-react';
import type { DateRange } from 'react-day-picker';
import { cn } from './lib/utils';
import { Button } from './components/ui/button';
import { Calendar } from './components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './components/ui/popover';

interface Asteroid {
  name: string;
  average_size: number;
  closeness_to_earth_km: number;
  relative_velocity_kmh: number;
}

interface ApiResponse {
  start_date: string;
  end_date: string;
  count: number;
  asteroids: Asteroid[];
}

type SortField = 'size' | 'distance' | 'velocity' | null;
type SortDirection = 'asc' | 'desc';

function App() {
  const [date, setDate] = useState<DateRange | undefined>();
  const [asteroids, setAsteroids] = useState<Asteroid[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const fetchAsteroids = async () => {
    if (!date?.from || !date?.to) {
      setError('Please select both start and end dates');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const startDate = format(date.from, 'yyyy-MM-dd');
      const endDate = format(date.to, 'yyyy-MM-dd');

      const response = await fetch(
        `http://localhost:3000/api/nasa?start_date=${startDate}&end_date=${endDate}`
      );

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      const data: ApiResponse = await response.json();
      setAsteroids(data.asteroids);
      setSortField(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch asteroid data');
      setAsteroids([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortedAsteroids = () => {
    if (!sortField) return asteroids;

    const sorted = [...asteroids].sort((a, b) => {
      let aValue: number;
      let bValue: number;

      switch (sortField) {
        case 'size':
          aValue = a.average_size;
          bValue = b.average_size;
          break;
        case 'distance':
          aValue = a.closeness_to_earth_km;
          bValue = b.closeness_to_earth_km;
          break;
        case 'velocity':
          aValue = a.relative_velocity_kmh;
          bValue = b.relative_velocity_kmh;
          break;
        default:
          return 0;
      }

      if (sortDirection === 'asc') {
        return aValue - bValue;
      } else {
        return bValue - aValue;
      }
    });

    return sorted;
  };

  const sortedAsteroids = getSortedAsteroids();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-center">NASA Asteroid Tracker</h1>

        <div className="max-w-2xl mx-auto mb-8">
          <div className="rounded-lg border bg-card p-6">
            <h2 className="text-xl font-semibold mb-4">Select Date Range</h2>
            <div className="flex flex-col gap-4">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !date && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date?.from ? (
                      date.to ? (
                        <>
                          {format(date.from, 'LLL dd, y')} - {format(date.to, 'LLL dd, y')}
                        </>
                      ) : (
                        format(date.from, 'LLL dd, y')
                      )
                    ) : (
                      <span>Pick a date range</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={date?.from}
                    selected={date}
                    onSelect={setDate}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>

              <Button onClick={fetchAsteroids} disabled={loading || !date?.from || !date?.to}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  'Fetch Asteroids'
                )}
              </Button>

              {error && (
                <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                  {error}
                </div>
              )}
            </div>
          </div>
        </div>

        {sortedAsteroids.length > 0 && (
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4">
              Found {sortedAsteroids.length} Asteroid{sortedAsteroids.length !== 1 ? 's' : ''}
            </h2>
            <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold">
                        <button
                          onClick={() => handleSort('size')}
                          className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Average Size (km)
                          <ArrowUpDown className="h-3 w-3" />
                          {sortField === 'size' && (
                            <span className="text-xs">
                              {sortDirection === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </button>
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-semibold">
                        <button
                          onClick={() => handleSort('distance')}
                          className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Distance from Earth (km)
                          <ArrowUpDown className="h-3 w-3" />
                          {sortField === 'distance' && (
                            <span className="text-xs">
                              {sortDirection === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </button>
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-semibold">
                        <button
                          onClick={() => handleSort('velocity')}
                          className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Velocity (km/h)
                          <ArrowUpDown className="h-3 w-3" />
                          {sortField === 'velocity' && (
                            <span className="text-xs">
                              {sortDirection === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {sortedAsteroids.map((asteroid, index) => (
                      <tr key={index} className="hover:bg-muted/50 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{asteroid.name}</td>
                        <td className="px-4 py-3 text-sm text-right">
                          {asteroid.average_size.toFixed(3)}
                        </td>
                        <td className="px-4 py-3 text-sm text-right">
                          {asteroid.closeness_to_earth_km.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm text-right">
                          {asteroid.relative_velocity_kmh.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {!loading && sortedAsteroids.length === 0 && !error && (
          <div className="text-center text-muted-foreground mt-8">
            Select a date range and click "Fetch Asteroids" to see NASA data
          </div>
        )}
      </div>
    </div>
  );
}

export default App;