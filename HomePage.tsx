import React, { useState } from 'react';
import { MapPin, Calendar, Search, ArrowRightLeft, Sparkles } from 'lucide-react';

interface RideSearchProps {
  onSearch: (origin: string, destination: string, date: string) => void;
  initialOrigin?: string;
  initialDestination?: string;
  initialDate?: string;
  className?: string;
}

export const POPULAR_CITIES = [
  'Pristina',
  'Prizren',
  'Ferizaj',
  'Gjilan',
  'Peja',
  'Mitrovica',
  'Gjakova',
];

export const RideSearch: React.FC<RideSearchProps> = ({
  onSearch,
  initialOrigin = '',
  initialDestination = '',
  initialDate = '',
  className = '',
}) => {
  const [origin, setOrigin] = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDestination);
  const [date, setDate] = useState(initialDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(origin, destination, date);
  };

  const handleSwap = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  return (
    <div className={`bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-xs ${className}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Origin */}
          <div className="md:col-span-4 relative">
            <label className="text-[10px] uppercase font-bold text-slate-400 absolute top-2 left-3 z-10 pointer-events-none">
              From
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter starting point"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full pt-6 pb-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-1 flex justify-center">
            <button
              type="button"
              onClick={handleSwap}
              title="Swap origin and destination"
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-emerald-100 text-slate-600 hover:text-emerald-700 transition-all cursor-pointer hover:scale-105"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Destination */}
          <div className="md:col-span-4 relative">
            <label className="text-[10px] uppercase font-bold text-slate-400 absolute top-2 left-3 z-10 pointer-events-none">
              To
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full pt-6 pb-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Date */}
          <div className="md:col-span-3 relative">
            <label className="text-[10px] uppercase font-bold text-slate-400 absolute top-2 left-3 z-10 pointer-events-none">
              Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pt-6 pb-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
              />
            </div>
          </div>
        </div>

        {/* Quick city chips & Search trigger */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
          <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 text-xs">
            <span className="text-slate-400 font-semibold shrink-0 flex items-center text-[11px]">
              <Sparkles className="w-3 h-3 text-amber-500 mr-1" /> Quick routes:
            </span>
            {POPULAR_CITIES.slice(0, 5).map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setDestination(city)}
                className="px-2.5 py-1 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-600 font-medium rounded-lg text-xs transition-colors shrink-0 cursor-pointer"
              >
                {city}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-xs transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Search Rides</span>
          </button>
        </div>
      </form>
    </div>
  );
};
