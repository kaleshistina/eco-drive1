import React, { useState } from 'react';
import {
  calculateMoneySaved,
  calculateCO2SavedKg,
  calculateTreeEquivalent,
  formatCurrency,
  formatCO2,
} from '../lib/calculations';
import { DollarSign, Leaf, TreeDeciduous, Fuel, Sparkles, Sliders } from 'lucide-react';

export const ImpactCalculator: React.FC = () => {
  const [weeklyKm, setWeeklyKm] = useState<number>(100);
  const [passengersCount, setPassengersCount] = useState<number>(2);

  const annualKm = weeklyKm * 52;
  // Estimate cost per km if driving solo = $0.28 vs splitting with passengers
  const soloAnnualCost = annualKm * 0.28;
  const sharedAnnualCost = soloAnnualCost / (passengersCount + 1);
  const annualSavingsUsd = soloAnnualCost - sharedAnnualCost;

  const annualCO2SavedKg = calculateCO2SavedKg(annualKm, passengersCount);
  const treesEquivalent = calculateTreeEquivalent(annualCO2SavedKg);
  const gasGallonsSaved = Math.round(annualKm / 35); // ~35 miles per gallon / 56km per gallon

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-bold mb-4 border border-emerald-500/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Impact Estimator</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
          Calculate Your Annual Savings
        </h2>
        <p className="text-sm text-slate-300 mb-8 leading-relaxed">
          See how much money you keep in your pocket and how much CO₂ you keep out of the atmosphere by car-pooling with colleagues or fellow students.
        </p>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-800/80 p-6 rounded-2xl border border-slate-700 mb-8">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-1.5">
                <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                <span>Weekly Commute Distance</span>
              </label>
              <span className="text-sm font-black text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-md border border-emerald-800/60">
                {weeklyKm} km / week
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={500}
              step={10}
              value={weeklyKm}
              onChange={(e) => setWeeklyKm(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
              <span>10 km (Local)</span>
              <span>250 km</span>
              <span>500 km (Long commute)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Passengers Sharing Ride
              </label>
              <span className="text-sm font-black text-teal-400 bg-teal-950/80 px-2.5 py-0.5 rounded-md border border-teal-800/60">
                {passengersCount} Passengers
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              step={1}
              value={passengersCount}
              onChange={(e) => setPassengersCount(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
              <span>1 Passenger</span>
              <span>2 Passengers</span>
              <span>4 Passengers</span>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-emerald-950/80 rounded-2xl border border-emerald-800/60 text-center">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-medium text-emerald-300 block mb-1">Yearly Money Saved</span>
            <span className="text-xl sm:text-2xl font-black text-emerald-200">
              {formatCurrency(annualSavingsUsd)}
            </span>
          </div>

          <div className="p-4 bg-teal-950/80 rounded-2xl border border-teal-800/60 text-center">
            <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center mx-auto mb-2">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-medium text-teal-300 block mb-1">CO₂ Offset / Year</span>
            <span className="text-xl sm:text-2xl font-black text-teal-200">
              {formatCO2(annualCO2SavedKg, true)}
            </span>
          </div>

          <div className="p-4 bg-amber-950/80 rounded-2xl border border-amber-800/60 text-center">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-2">
              <TreeDeciduous className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-medium text-amber-300 block mb-1">Trees Equivalent</span>
            <span className="text-xl sm:text-2xl font-black text-amber-200">
              ~{treesEquivalent} trees
            </span>
          </div>

          <div className="p-4 bg-sky-950/80 rounded-2xl border border-sky-800/60 text-center">
            <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center mx-auto mb-2">
              <Fuel className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-medium text-sky-300 block mb-1">Fuel Saved</span>
            <span className="text-xl sm:text-2xl font-black text-sky-200">
              ~{gasGallonsSaved} gal
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
