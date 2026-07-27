import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  MapPin,
  Calendar,
  Clock,
  Car,
  Users,
  DollarSign,
  Route,
  FileText,
  Sparkles,
  Leaf,
  CheckCircle2,
} from 'lucide-react';
import {
  calculateTotalTripCost,
  calculateCO2SavedKg,
  formatCurrency,
  formatCO2,
} from '../lib/calculations';
import { getCurrentUser, addRide } from '../lib/storage';
import { useToast } from './ToastNotification';
import confetti from 'canvas-confetti';

const rideSchema = z.object({
  origin: z.string().min(2, 'Starting location is required (min 2 chars)'),
  destination: z.string().min(2, 'Destination is required (min 2 chars)'),
  date: z.string().refine((val) => {
    if (!val) return false;
    const selectedDate = new Date(val + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
  }, 'Date must be today or in the future'),
  time: z.string().min(1, 'Departure time is required'),
  availableSeats: z.preprocess(
    (val) => (val === '' || val === undefined ? undefined : Number(val)),
    z.number({ message: 'Seats must be a number' }).min(1, 'At least 1 seat is required').max(8, 'Maximum 8 seats allowed')
  ),
  pricePerPassenger: z.preprocess(
    (val) => (val === '' || val === undefined ? undefined : Number(val)),
    z.number({ message: 'Price must be a number' }).min(0, 'Price must be greater than or equal to $0')
  ),
  distanceKm: z.preprocess(
    (val) => (val === '' || val === undefined ? undefined : Number(val)),
    z.number({ message: 'Distance must be a number' }).min(1, 'Distance must be greater than 0 km')
  ),
  carModel: z.string().min(2, 'Car model/vehicle description is required'),
  notes: z.string().optional(),
});

export type RideFormData = z.infer<typeof rideSchema>;

interface RideFormProps {
  onSuccess: () => void;
}

export const RideForm: React.FC<RideFormProps> = ({ onSuccess }) => {
  const currentUser = getCurrentUser();
  const { showToast } = useToast();

  const todayStr = new Date().toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RideFormData>({
    resolver: zodResolver(rideSchema) as any,
    defaultValues: {
      origin: 'Pristina',
      destination: 'Prizren',
      date: todayStr,
      time: '14:00',
      availableSeats: 3,
      pricePerPassenger: 5,
      distanceKm: 85,
      carModel: 'Renault Clio (2021)',
      notes: 'Leaving from University Campus. Non-smoking ride!',
    },
  });

  const formValues = watch();

  // Auto calculate suggested distance & price when origin/dest match popular routes
  const handleQuickRouteSelect = (originCity: string, destCity: string, dist: number, suggestedPrice: number) => {
    setValue('origin', originCity);
    setValue('destination', destCity);
    setValue('distanceKm', dist);
    setValue('pricePerPassenger', suggestedPrice);
  };

  const onSubmit = (data: RideFormData) => {
    try {
      addRide({
        origin: data.origin,
        destination: data.destination,
        date: data.date,
        time: data.time,
        availableSeats: data.availableSeats,
        totalSeats: data.availableSeats + 1,
        pricePerPassenger: data.pricePerPassenger,
        distanceKm: data.distanceKm,
        carModel: data.carModel,
        notes: data.notes,
        driverAvatar: currentUser.avatar,
        driverEmail: currentUser.email,
        driverName: currentUser.name,
        driverPhone: currentUser.phone,
        driverRating: 5.0,
      });

      // Fire celebratory confetti!
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });

      showToast('Ride created successfully!', 'success');
      onSuccess();
    } catch (err) {
      showToast('Failed to create ride. Please try again.', 'error');
    }
  };

  // Live calculations for preview
  const totalTripCost = calculateTotalTripCost(formValues.distanceKm || 0);
  const potentialEarnings = (formValues.pricePerPassenger || 0) * (formValues.availableSeats || 1);
  const estCO2SavedKg = calculateCO2SavedKg(formValues.distanceKm || 0, formValues.availableSeats || 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Main Form */}
      <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 bg-emerald-100 text-emerald-700 rounded-2xl">
            <Car className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Post a New Ride</h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Share empty seats on your journey and split travel costs cleanly.
            </p>
          </div>
        </div>

        {/* Quick Route Shortcuts */}
        <div className="mb-6 p-3.5 bg-emerald-50/70 rounded-2xl border border-emerald-100 text-xs">
          <span className="font-bold text-emerald-900 block mb-2 flex items-center">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 mr-1" /> Quick Popular Route Templates:
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleQuickRouteSelect('Pristina', 'Prizren', 85, 5)}
              className="px-2.5 py-1 bg-white hover:bg-emerald-600 hover:text-white text-emerald-800 font-semibold rounded-lg border border-emerald-200 transition-colors cursor-pointer"
            >
              Pristina → Prizren (85km • $5)
            </button>
            <button
              type="button"
              onClick={() => handleQuickRouteSelect('Pristina', 'Ferizaj', 38, 3)}
              className="px-2.5 py-1 bg-white hover:bg-emerald-600 hover:text-white text-emerald-800 font-semibold rounded-lg border border-emerald-200 transition-colors cursor-pointer"
            >
              Pristina → Ferizaj (38km • $3)
            </button>
            <button
              type="button"
              onClick={() => handleQuickRouteSelect('Gjilan', 'Pristina', 46, 4)}
              className="px-2.5 py-1 bg-white hover:bg-emerald-600 hover:text-white text-emerald-800 font-semibold rounded-lg border border-emerald-200 transition-colors cursor-pointer"
            >
              Gjilan → Pristina (46km • $4)
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Origin & Destination */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Starting Location (Origin) *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600" />
                <input
                  type="text"
                  placeholder="e.g. Pristina"
                  {...register('origin')}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              {errors.origin && (
                <p className="mt-1 text-xs text-rose-600 font-medium">{errors.origin.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Destination *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-600" />
                <input
                  type="text"
                  placeholder="e.g. Prizren"
                  {...register('destination')}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              {errors.destination && (
                <p className="mt-1 text-xs text-rose-600 font-medium">{errors.destination.message}</p>
              )}
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="date"
                  min={todayStr}
                  {...register('date')}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              {errors.date && (
                <p className="mt-1 text-xs text-rose-600 font-medium">{errors.date.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Departure Time *
              </label>
              <div className="relative">
                <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="time"
                  {...register('time')}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              {errors.time && (
                <p className="mt-1 text-xs text-rose-600 font-medium">{errors.time.message}</p>
              )}
            </div>
          </div>

          {/* Seats, Price, Distance */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Available Seats (1-8) *
              </label>
              <div className="relative">
                <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="number"
                  min={1}
                  max={8}
                  {...register('availableSeats', { valueAsNumber: true })}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              {errors.availableSeats && (
                <p className="mt-1 text-xs text-rose-600 font-medium">
                  {errors.availableSeats.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Price per Seat ($) *
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600" />
                <input
                  type="number"
                  step="0.5"
                  min={0}
                  {...register('pricePerPassenger', { valueAsNumber: true })}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              {errors.pricePerPassenger && (
                <p className="mt-1 text-xs text-rose-600 font-medium">
                  {errors.pricePerPassenger.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Distance (km) *
              </label>
              <div className="relative">
                <Route className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="number"
                  min={1}
                  {...register('distanceKm', { valueAsNumber: true })}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              {errors.distanceKm && (
                <p className="mt-1 text-xs text-rose-600 font-medium">{errors.distanceKm.message}</p>
              )}
            </div>
          </div>

          {/* Vehicle Info */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Car Model / Vehicle Description *
            </label>
            <div className="relative">
              <Car className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="e.g. VW Golf 8 (2022) - Silver"
                {...register('carModel')}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
            {errors.carModel && (
              <p className="mt-1 text-xs text-rose-600 font-medium">{errors.carModel.message}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Trip Notes / Pickup Instructions (Optional)
            </label>
            <div className="relative">
              <FileText className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <textarea
                rows={3}
                placeholder="e.g. Meeting point near University Library entrance. Trunk has space for medium suitcases."
                {...register('notes')}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base rounded-2xl shadow-lg shadow-emerald-600/25 transition-all cursor-pointer flex items-center justify-center space-x-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>Publish Ride Offer</span>
          </button>
        </form>
      </div>

      {/* Live Financial & Impact Summary Card */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 translate-x-4 -translate-y-4 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

          <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <span>Live Trip Economics</span>
          </h3>

          <div className="space-y-4 text-sm border-b border-slate-800 pb-6 mb-6">
            <div className="flex justify-between items-center text-slate-400">
              <span>Estimated Solo Operating Cost</span>
              <span className="font-semibold text-slate-200">
                {formatCurrency(totalTripCost)}
              </span>
            </div>

            <div className="flex justify-between items-center text-slate-400">
              <span>Potential Passenger Contributions</span>
              <span className="font-bold text-emerald-400">
                +{formatCurrency(potentialEarnings)}
              </span>
            </div>

            <div className="flex justify-between items-center pt-2 text-base font-bold text-white border-t border-slate-800">
              <span>Your Net Driving Cost</span>
              <span className="text-emerald-400">
                {formatCurrency(Math.max(0, totalTripCost - potentialEarnings))}
              </span>
            </div>
          </div>

          {/* CO2 Savings Callout */}
          <div className="p-4 bg-emerald-950/80 rounded-2xl border border-emerald-800/80 flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-800/80 rounded-xl text-emerald-300">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-emerald-300 font-semibold uppercase tracking-wider block">
                Estimated CO₂ Offset
              </span>
              <span className="text-lg font-black text-emerald-100">
                {formatCO2(estCO2SavedKg, true)}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 mt-4 leading-relaxed">
            By sharing {formValues.availableSeats || 1} seats on this trip, you offset the emissions of up to {formValues.availableSeats || 1} separate cars!
          </p>
        </div>

        {/* Demo User Badge info */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 text-xs text-slate-600 flex items-center space-x-3.5">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-emerald-500/20"
          />
          <div>
            <p className="font-bold text-slate-900">{currentUser.name}</p>
            <p className="text-slate-500">{currentUser.role}</p>
            <p className="text-emerald-600 font-semibold mt-0.5">Posting as verified driver</p>
          </div>
        </div>
      </div>
    </div>
  );
};
