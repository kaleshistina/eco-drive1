import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatisticsCardProps {
  title: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  variant?: 'emerald' | 'teal' | 'sky' | 'indigo' | 'amber';
  trend?: string;
}

export const StatisticsCard: React.FC<StatisticsCardProps> = ({
  title,
  value,
  subtext,
  icon: Icon,
  variant = 'emerald',
  trend,
}) => {
  const variantStyles = {
    emerald: {
      bg: 'bg-emerald-50 text-emerald-700',
      border: 'hover:border-emerald-300',
      iconBg: 'bg-emerald-500 text-white shadow-emerald-500/20',
      valueColor: 'text-slate-900',
    },
    teal: {
      bg: 'bg-teal-50 text-teal-700',
      border: 'hover:border-teal-300',
      iconBg: 'bg-teal-600 text-white shadow-teal-600/20',
      valueColor: 'text-slate-900',
    },
    sky: {
      bg: 'bg-sky-50 text-sky-700',
      border: 'hover:border-sky-300',
      iconBg: 'bg-sky-600 text-white shadow-sky-600/20',
      valueColor: 'text-slate-900',
    },
    indigo: {
      bg: 'bg-indigo-50 text-indigo-700',
      border: 'hover:border-indigo-300',
      iconBg: 'bg-indigo-600 text-white shadow-indigo-600/20',
      valueColor: 'text-slate-900',
    },
    amber: {
      bg: 'bg-amber-50 text-amber-700',
      border: 'hover:border-amber-300',
      iconBg: 'bg-amber-500 text-white shadow-amber-500/20',
      valueColor: 'text-slate-900',
    },
  };

  const style = variantStyles[variant];

  return (
    <div
      className={`bg-white rounded-2xl p-5 border border-slate-200/80 ${style.border} shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            {title}
          </span>
          <span className={`text-2xl sm:text-3xl font-black mt-1 block tracking-tight ${style.valueColor}`}>
            {value}
          </span>
        </div>
        <div className={`p-3 rounded-2xl ${style.iconBg} shadow-md shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {(subtext || trend) && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          {subtext && <span>{subtext}</span>}
          {trend && (
            <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
              {trend}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
