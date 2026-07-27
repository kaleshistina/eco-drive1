import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Heart, Shield, Award, Users, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
                <Leaf className="w-5 h-5 fill-current text-white/90" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Eco<span className="text-emerald-400">Ride</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              The eco-friendly car-pooling network designed for university students and colleagues to share rides, split travel expenses, and reduce urban traffic & carbon emissions together.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <div className="flex items-center space-x-1.5 text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-3 py-1.5 rounded-lg">
                <Shield className="w-4 h-4" />
                <span>Verified Campus & Work Pool</span>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-teal-400 bg-teal-950/60 border border-teal-800/60 px-3 py-1.5 rounded-lg">
                <Award className="w-4 h-4" />
                <span>Zero Commission</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/rides" className="hover:text-emerald-400 transition-colors">
                  Find Available Rides
                </Link>
              </li>
              <li>
                <Link to="/offer" className="hover:text-emerald-400 transition-colors">
                  Post a Ride
                </Link>
              </li>
              <li>
                <Link to="/my-rides" className="hover:text-emerald-400 transition-colors">
                  My Active Rides
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-emerald-400 transition-colors">
                  Impact Dashboard
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors">
                  How EcoRide Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Commute Routes */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Popular Routes</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Pristina ↔ Prizren (85 km)</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Pristina ↔ Ferizaj (38 km)</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Gjilan ↔ Pristina (46 km)</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Peja ↔ Pristina (95 km)</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Mitrovica ↔ Pristina (40 km)</span>
              </li>
            </ul>
          </div>

          {/* Student & Colleague Benefits */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Eco Impact</h4>
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/80 space-y-3">
              <div className="flex items-center space-x-2 text-emerald-400">
                <Users className="w-4 h-4" />
                <span className="text-xs font-semibold">Community Shared Miles</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                By filling empty seats, our student community saves up to 120g of CO₂ per kilometer traveled!
              </p>
              <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-700">
                Estimates based on standard passenger car emission factors.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} EcoRide Car-Pooling Platform. Built for Students & Colleagues.</p>
          <div className="flex items-center space-x-1 text-slate-400">
            <span>Designed with care for a greener future</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current inline mx-1" />
          </div>
        </div>
      </div>

      {/* Simple Status Bar */}
      <div className="px-8 py-3 bg-white border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest gap-2">
        <div className="flex gap-6">
          <span>Active Rides: 1,204</span>
          <span>Global CO₂ Reduction: 14.2 Tons</span>
        </div>
        <div className="text-emerald-600 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
          <span>System Active & Stable</span>
        </div>
      </div>
    </footer>
  );
};
