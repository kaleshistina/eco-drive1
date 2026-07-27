import React, { useState } from 'react';
import { Ride } from '../types/ride';
import { UserAvatar } from './UserAvatar';
import {
  MapPin,
  Calendar,
  Clock,
  Car,
  Users,
  DollarSign,
  Leaf,
  ChevronRight,
  Star,
  CheckCircle2,
  AlertCircle,
  Eye,
} from 'lucide-react';
import {
  formatCurrency,
  formatDate,
  formatDistance,
  formatCO2,
  calculateCO2SavedKg,
  getDateBadge,
} from '../lib/calculations';
import { getCurrentUser } from '../lib/storage';
import { RideDetailsModal } from './RideDetailsModal';

interface RideCardProps {
  ride: Ride;
  onJoin?: (rideId: string) => void;
  onLeave?: (rideId: string) => void;
  onCancel?: (rideId: string) => void;
  showManageActions?: boolean;
}

export const RideCard: React.FC<RideCardProps> = ({
  ride,
  onJoin,
  onLeave,
  onCancel,
  showManageActions = false,
}) => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const currentUser = getCurrentUser();

  const isDriver = ride.driverId === currentUser.id;
  const isJoined = ride.passengers.some((p) => p.id === currentUser.id);
  const dateBadge = getDateBadge(ride.date);
  const co2SavedKg = calculateCO2SavedKg(ride.distanceKm, Math.max(1, ride.passengers.length));

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-300 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col justify-between">
        {/* Top Header: Driver & Status Badges */}
        <div className="p-5 pb-4 border-b border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <UserAvatar name={ride.driverName} avatar={ride.driverAvatar} size="md" showBadge />
              <div>
                <div className="flex items-center space-x-1.5">
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {ride.driverName}
                  </h4>
                  {isDriver && (
                    <span className="text-[10px] bg-emerald-600 text-white font-extrabold px-1.5 py-0.2 rounded uppercase">
                      Driver (You)
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-1 text-xs text-slate-500">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span className="font-semibold text-slate-700">{ride.driverRating}</span>
                  <span>• {ride.carModel}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-1">
              <div className="bg-emerald-50 text-emerald-800 text-xs font-black px-3 py-1 rounded-full border border-emerald-100">
                {formatCurrency(ride.pricePerPassenger)} <span className="font-normal text-[11px] text-emerald-700">/ seat</span>
              </div>
              {dateBadge && (
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md">
                  {dateBadge}
                </span>
              )}
            </div>
          </div>

          {/* Route Visualizer */}
          <div className="mt-3 py-2 px-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100 shrink-0" />
                <span className="text-sm font-bold text-slate-900">{ride.origin}</span>
              </div>
              <div className="flex-1 mx-3 flex items-center justify-center relative">
                <div className="w-full h-0.5 bg-slate-200" />
                <span className="absolute bg-white px-2 py-0.5 rounded-full border border-slate-200 text-[10px] text-slate-500 font-medium whitespace-nowrap shadow-2xs">
                  {formatDistance(ride.distanceKm)}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-bold text-slate-900">{ride.destination}</span>
                <div className="w-2.5 h-2.5 rounded-full bg-teal-600 ring-4 ring-teal-100 shrink-0" />
              </div>
            </div>
          </div>
        </div>

        {/* Middle Info Details */}
        <div className="p-5 pt-4 space-y-3 flex-1 flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center space-x-2 text-slate-600">
              <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="font-medium">{formatDate(ride.date)}</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-600">
              <Clock className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="font-medium">{ride.time}</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-600">
              <Users className="w-4 h-4 text-slate-400 shrink-0" />
              <span
                className={`font-semibold ${
                  ride.availableSeats > 0 ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {ride.availableSeats > 0 ? `${ride.availableSeats} seat(s) left` : 'Fully Booked'}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-700 font-medium">
              <Leaf className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{formatCO2(co2SavedKg, true)} saved</span>
            </div>
          </div>

          {/* Passenger Avatars Row */}
          {ride.passengers.length > 0 && (
            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
              <span className="text-[11px] font-medium">Passengers:</span>
              <div className="flex items-center -space-x-1.5">
                {ride.passengers.slice(0, 4).map((p) => (
                  <UserAvatar key={p.id} name={p.name} avatar={p.avatar} size="sm" />
                ))}
                {ride.passengers.length > 4 && (
                  <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold flex items-center justify-center border border-white">
                    +{ride.passengers.length - 4}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Action Buttons */}
        <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            onClick={() => setDetailsOpen(true)}
            className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors cursor-pointer flex items-center space-x-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>

          {isDriver ? (
            <div className="flex items-center space-x-2">
              {onCancel && (
                <button
                  onClick={() => onCancel(ride.id)}
                  className="px-3 py-2 text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel Ride
                </button>
              )}
            </div>
          ) : isJoined ? (
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1.5 rounded-xl">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Joined</span>
              </span>
              {onLeave && (
                <button
                  onClick={() => onLeave(ride.id)}
                  className="px-3 py-2 text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 rounded-xl transition-colors cursor-pointer"
                >
                  Leave
                </button>
              )}
            </div>
          ) : ride.availableSeats > 0 ? (
            <button
              onClick={() => onJoin && onJoin(ride.id)}
              className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center space-x-1"
            >
              <span>Join Ride</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              disabled
              className="px-4 py-2 text-xs font-semibold bg-slate-200 text-slate-400 rounded-xl cursor-not-allowed"
            >
              Full
            </button>
          )}
        </div>
      </div>

      {/* Details Modal */}
      <RideDetailsModal
        ride={ride}
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        onJoin={onJoin}
        onLeave={onLeave}
        onCancel={onCancel}
      />
    </>
  );
};
