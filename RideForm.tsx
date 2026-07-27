import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, PlusCircle, Search, LayoutDashboard, Info, UserCheck, Menu, X, Leaf, RefreshCw } from 'lucide-react';
import { UserAvatar } from './UserAvatar';
import { getCurrentUser, resetStorage } from '../lib/storage';
import { useToast } from './ToastNotification';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentUser = getCurrentUser();
  const { showToast } = useToast();

  const navLinks = [
    { path: '/', label: 'Home', icon: Leaf },
    { path: '/rides', label: 'Find a Ride', icon: Search },
    { path: '/offer', label: 'Offer a Ride', icon: PlusCircle },
    { path: '/my-rides', label: 'My Rides', icon: Car },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/about', label: 'About', icon: Info },
  ];

  const handleResetData = () => {
    resetStorage();
    showToast('Demo data restored!', 'info');
    setTimeout(() => {
      window.location.reload();
    }, 400);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold shadow-xs group-hover:bg-emerald-600 transition-colors">
              <Leaf className="w-5 h-5 fill-current text-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-emerald-900">
              EcoRide
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`transition-colors ${
                    isActive
                      ? 'text-emerald-600 font-bold'
                      : 'hover:text-emerald-600'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Demo User Pill + Reset Button */}
          <div className="hidden sm:flex items-center gap-3 pl-6 border-l border-slate-200">
            <button
              onClick={handleResetData}
              title="Reset sample rides to default state"
              className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-1 text-xs cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden xl:inline font-medium">Reset Demo</span>
            </button>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-xs font-bold text-slate-900">{currentUser.name}</div>
                <div className="text-[10px] text-slate-500">{currentUser.email}</div>
              </div>
              <UserAvatar name={currentUser.name} avatar={currentUser.avatar} size="md" showBadge />
            </div>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <UserAvatar name={currentUser.name} avatar={currentUser.avatar} size="sm" />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Reset application sample data</span>
            <button
              onClick={handleResetData}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center space-x-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
