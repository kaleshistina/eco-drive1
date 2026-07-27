import React from 'react';
import { FilterOptions } from '../types/ride';
import { SlidersHorizontal, ArrowUpDown, X, Users, DollarSign, Calendar } from 'lucide-react';

interface RideFiltersProps {
  filters: FilterOptions;
  onFilterChange: (newFilters: FilterOptions) => void;
  onReset: () => void;
  totalResults: number;
}

export const RideFilters: React.FC<RideFiltersProps> = ({
  filters,
  onFilterChange,
  onReset,
  totalResults,
}) => {
  const handleChange = (key: keyof FilterOptions, value: any) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  const hasActiveFilters =
    filters.origin ||
    filters.destination ||
    filters.date ||
    filters.minSeats > 1 ||
    filters.maxPrice < 50;

  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left header & results count */}
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Filter & Sort Rides</h3>
            <p className="text-xs text-slate-500">
              Found <span className="font-bold text-emerald-700">{totalResults}</span> available ride(s)
            </p>
          </div>
        </div>

        {/* Filters Controls Grid */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Min Seats */}
          <div className="flex items-center space-x-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-600 font-medium">Min Seats:</span>
            <select
              value={filters.minSeats}
              onChange={(e) => handleChange('minSeats', Number(e.target.value))}
              className="bg-transparent font-bold text-slate-900 focus:outline-none cursor-pointer"
            >
              <option value={1}>1+</option>
              <option value={2}>2+</option>
              <option value={3}>3+</option>
              <option value={4}>4+</option>
            </select>
          </div>

          {/* Max Price Slider/Select */}
          <div className="flex items-center space-x-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
            <DollarSign className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-600 font-medium">Max Price:</span>
            <select
              value={filters.maxPrice}
              onChange={(e) => handleChange('maxPrice', Number(e.target.value))}
              className="bg-transparent font-bold text-slate-900 focus:outline-none cursor-pointer"
            >
              <option value={50}>Any Price</option>
              <option value={10}>Under $10</option>
              <option value={6}>Under $6</option>
              <option value={4}>Under $4</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center space-x-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-600 font-medium">Sort:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => handleChange('sortBy', e.target.value)}
              className="bg-transparent font-bold text-slate-900 focus:outline-none cursor-pointer"
            >
              <option value="time-asc">Earliest Departure</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="seats-desc">Most Seats Available</option>
              <option value="distance-asc">Shortest Distance</option>
            </select>
          </div>

          {/* Reset Filters button */}
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors cursor-pointer flex items-center space-x-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
