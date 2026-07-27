import React from 'react';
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
  Star,
  X,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  FileText,
} from 'lucide-react';
import {
  formatCurrency,
  formatDate,
  formatDistance,
  formatCO2,
  calculateCO2SavedKg,
  calculateMoneySaved,
  calculateTotalTripCost,
} from '../lib/calculations';
import { getCurrentUser } from '../lib/storage';

interface RideDetailsModalProps {
  ride: Ride | null;
  isOpen: boolean;
  onClose: () => void;
  onJoin?: (rideId: string) => void;
  onLeave?: (rideId: string) => void;
  onCancel?: (rideId: string) => void;
}

export const RideDetailsModal: React.FC<RideDetailsModalProps> = ({
  ride,
  isOpen,
  onClose,
  onJoin,
  onLeave,
  onCancel,
}) => {
  if (!isOpen || !ride) return null;

  const currentUser = getCurrentUser();
  const isDriver = ride.driverId === currentUser.id;
  const isJoined = ride.passengers.some((p) => p.id === currentUser.id);

  const co2SavedKg = calculateCO2SavedKg(ride.distanceKm, Math.max(1, ride.passengers.length));
  const estimatedTotalTripCost = calculateTotalTripCost(ride.distanceKm);
  const moneySaved = calculateMoneySaved(ride.distanceKm, ride.pricePerPassenger);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 my-8 transform transition-all animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 rounded-xl p-2 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Route Header */}
        <div className="mb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full mb-3">
            <Leaf className="w-3.5 h-3.5" />
            <span>EcoRide Certified Route</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center flex-wrap gap-2">
                <span>{ride.origin}</span>
                <span className="text-emerald-500 font-light">→</span>
                <span>{ride.destination}</span>
              </h2>
              <p className="text-sm text-slate-500 mt-1 flex items-center space-x-3">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>{formatDate(ride.date)}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>{ride.time}</span>
                </span>
              </p>
            </div>

            <div className="text-left sm:text-right bg-emerald-50/80 p-3 sm:p-4 rounded-2xl border border-emerald-100 shrink-0">
              <span className="text-xs text-slate-500 font-medium block">Price per seat</span>
              <span className="text-2xl font-black text-emerald-700">
                {formatCurrency(ride.pricePerPassenger)}
              </span>
            </div>
          </div>
        </div>

        {/* Driver Section */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <UserAvatar name={ride.driverName} avatar={ride.driverAvatar} size="lg" showBadge />
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="text-base font-bold text-slate-900">{ride.driverName}</h4>
                {isDriver && (
                  <span className="text-[10px] bg-emerald-600 text-white font-bold px-2 py-0.5 rounded-md">
                    YOU
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">{ride.driverEmail}</p>
              <div className="flex items-center space-x-1 mt-1 text-amber-500 text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{ride.driverRating}</span>
                <span className="text-slate-400 font-normal ml-1">• Verified Driver</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs text-slate-600 bg-white p-2.5 rounded-xl border border-slate-200">
            <Car className="w-4 h-4 text-emerald-600" />
            <span className="font-semibold">{ride.carModel}</span>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-center">
            <span className="text-[11px] font-medium text-slate-500 block mb-1">Available Seats</span>
            <span
              className={`text-lg font-bold ${
                ride.availableSeats > 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {ride.availableSeats} of {ride.totalSeats}
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-center">
            <span className="text-[11px] font-medium text-slate-500 block mb-1">Distance</span>
            <span className="text-lg font-bold text-slate-800">
              {formatDistance(ride.distanceKm)}
            </span>
          </div>

          <div className="p-3.5 bg-emerald-50/60 rounded-2xl border border-emerald-100 text-center">
            <span className="text-[11px] font-medium text-emerald-800 block mb-1">CO₂ Savings</span>
            <span className="text-lg font-bold text-emerald-700">{formatCO2(co2SavedKg, true)}</span>
          </div>

          <div className="p-3.5 bg-teal-50/60 rounded-2xl border border-teal-100 text-center">
            <span className="text-[11px] font-medium text-teal-800 block mb-1">Est. Savings</span>
            <span className="text-lg font-bold text-teal-700">
              {formatCurrency(moneySaved)}
            </span>
          </div>
        </div>

        {/* Ride Notes */}
        {ride.notes && (
          <div className="mb-6 p-4 bg-amber-50/60 rounded-2xl border border-amber-200/60 text-amber-900 text-xs sm:text-sm">
            <div className="flex items-center space-x-2 font-bold mb-1 text-amber-800">
              <FileText className="w-4 h-4 text-amber-600" />
              <span>Driver Notes</span>
            </div>
            <p className="leading-relaxed text-slate-700">{ride.notes}</p>
          </div>
        )}

        {/* Passengers List */}
        <div className="mb-6">
          <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center justify-between">
            <span className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-slate-500" />
              <span>Joined Passengers ({ride.passengers.length})</span>
            </span>
            <span className="text-xs text-slate-500 font-normal">
              {ride.totalSeats - ride.availableSeats} seat(s) reserved
            </span>
          </h4>

          {ride.passengers.length === 0 ? (
            <div className="p-4 bg-slate-50 rounded-2xl text-center text-xs text-slate-500 border border-slate-100">
              No passengers have joined yet. Be the first to claim a seat!
            </div>
          ) : (
            <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
              {ride.passengers.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100"
                >
                  <div className="flex items-center space-x-3">
                    <UserAvatar name={p.name} avatar={p.avatar} size="sm" />
                    <div>
                      <p className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                        <span>{p.name}</span>
                        {p.id === currentUser.id && (
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.2 rounded">
                            You
                          </span>
                        )}
                      </p>
                      <p className="text-[10px] text-slate-400">{p.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-[11px] text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded-lg">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Confirmed</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Financial Breakdown Info */}
        <div className="p-4 bg-slate-900 text-slate-300 rounded-2xl mb-6 text-xs space-y-2">
          <div className="flex items-center justify-between text-slate-100 font-semibold">
            <span>Trip Operating Cost Estimate</span>
            <span>{formatCurrency(estimatedTotalTripCost)}</span>
          </div>
          <div className="flex items-center justify-between text-slate-400">
            <span>Split cost per passenger ({ride.totalSeats} seats)</span>
            <span>{formatCurrency(ride.pricePerPassenger)} / seat</span>
          </div>
          <p className="text-[10px] text-slate-400 pt-1 border-t border-slate-800">
            Cost sharing covers fuel and vehicle wear with zero added driver profit.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-3 pt-2 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>

          {isDriver ? (
            <button
              onClick={() => {
                if (onCancel) onCancel(ride.id);
                onClose();
              }}
              className="px-5 py-2.5 text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              Cancel Ride
            </button>
          ) : isJoined ? (
            <button
              onClick={() => {
                if (onLeave) onLeave(ride.id);
                onClose();
              }}
              className="px-5 py-2.5 text-sm font-semibold bg-amber-600 hover:bg-amber-700 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              Leave Ride
            </button>
          ) : ride.availableSeats > 0 ? (
            <button
              onClick={() => {
                if (onJoin) onJoin(ride.id);
                onClose();
              }}
              className="px-6 py-2.5 text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
            >
              Join Ride ({formatCurrency(ride.pricePerPassenger)})
            </button>
          ) : (
            <button
              disabled
              className="px-6 py-2.5 text-sm font-semibold bg-slate-200 text-slate-400 rounded-xl cursor-not-allowed"
            >
              Ride Full
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
