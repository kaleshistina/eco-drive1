import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Car, Filter, RefreshCw, SlidersHorizontal, PlusCircle } from 'lucide-react';
import { RideCard } from '../components/RideCard';
import { RideSearch } from '../components/RideSearch';
import { RideFilters } from '../components/RideFilters';
import { EmptyState } from '../components/EmptyState';
import { getRides, joinRide, leaveRide, cancelRide } from '../lib/storage';
import { Ride, FilterOptions } from '../types/ride';
import { useToast } from '../components/ToastNotification';
import { Link } from 'react-router-dom';

export const RidesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [rides, setRides] = useState<Ride[]>([]);
  const { showToast } = useToast();

  const [filters, setFilters] = useState<FilterOptions>({
    origin: searchParams.get('origin') || '',
    destination: searchParams.get('destination') || '',
    date: searchParams.get('date') || '',
    minSeats: 1,
    maxPrice: 50,
    sortBy: 'time-asc',
  });

  const loadRides = () => {
    setRides(getRides());
  };

  useEffect(() => {
    loadRides();
  }, []);

  // Update URL search params when search changes
  const handleSearch = (origin: string, destination: string, date: string) => {
    setFilters((prev) => ({
      ...prev,
      origin,
      destination,
      date,
    }));
  };

  const handleJoinRide = (id: string) => {
    const res = joinRide(id);
    if (res.success) {
      showToast(res.message, 'success');
      loadRides();
    } else {
      showToast(res.message, 'error');
    }
  };

  const handleLeaveRide = (id: string) => {
    const res = leaveRide(id);
    if (res.success) {
      showToast(res.message, 'info');
      loadRides();
    } else {
      showToast(res.message, 'error');
    }
  };

  const handleCancelRide = (id: string) => {
    const res = cancelRide(id);
    if (res.success) {
      showToast(res.message, 'info');
      loadRides();
    } else {
      showToast(res.message, 'error');
    }
  };

  const resetFilters = () => {
    setFilters({
      origin: '',
      destination: '',
      date: '',
      minSeats: 1,
      maxPrice: 50,
      sortBy: 'time-asc',
    });
    setSearchParams({});
  };

  // Filter logic
  const filteredRides = rides.filter((ride) => {
    if (ride.status !== 'active') return false;

    if (filters.origin) {
      if (!ride.origin.toLowerCase().includes(filters.origin.toLowerCase())) return false;
    }
    if (filters.destination) {
      if (!ride.destination.toLowerCase().includes(filters.destination.toLowerCase())) return false;
    }
    if (filters.date) {
      if (ride.date !== filters.date) return false;
    }
    if (ride.availableSeats < filters.minSeats) return false;
    if (ride.pricePerPassenger > filters.maxPrice) return false;

    return true;
  });

  // Sort logic
  const sortedRides = [...filteredRides].sort((a, b) => {
    if (filters.sortBy === 'price-asc') return a.pricePerPassenger - b.pricePerPassenger;
    if (filters.sortBy === 'price-desc') return b.pricePerPassenger - a.pricePerPassenger;
    if (filters.sortBy === 'seats-desc') return b.availableSeats - a.availableSeats;
    if (filters.sortBy === 'distance-asc') return a.distanceKm - b.distanceKm;
    // default time-asc
    return `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Find an Available Ride
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Search for fellow students and colleagues sharing empty vehicle seats.
          </p>
        </div>

        <Link
          to="/offer"
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-xs transition-colors self-start md:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Offer a Ride</span>
        </Link>
      </div>

      {/* Search Bar Widget */}
      <RideSearch
        onSearch={handleSearch}
        initialOrigin={filters.origin}
        initialDestination={filters.destination}
        initialDate={filters.date}
      />

      {/* Filters and Sort Controls */}
      <RideFilters
        filters={filters}
        onFilterChange={setFilters}
        onReset={resetFilters}
        totalResults={sortedRides.length}
      />

      {/* Rides Grid or Empty State */}
      {sortedRides.length === 0 ? (
        <EmptyState
          icon={Car}
          title="No rides match your criteria"
          description="Try broadening your search locations or dates, or be the first to post a new ride on this route!"
          actionText="Reset Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedRides.map((ride) => (
            <RideCard
              key={ride.id}
              ride={ride}
              onJoin={handleJoinRide}
              onLeave={handleLeaveRide}
              onCancel={handleCancelRide}
            />
          ))}
        </div>
      )}
    </div>
  );
};
