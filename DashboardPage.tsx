import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

// Monthly Activity Sample Data
const MONTHLY_SAVINGS_DATA = [
  { month: 'May', savings: 45, co2Saved: 18, rides: 6 },
  { month: 'Jun', savings: 68, co2Saved: 28, rides: 9 },
  { month: 'Jul', savings: 92, co2Saved: 38, rides: 12 },
  { month: 'Aug', savings: 110, co2Saved: 46, rides: 14 },
  { month: 'Sep', savings: 135, co2Saved: 58, rides: 17 },
  { month: 'Oct', savings: 160, co2Saved: 72, rides: 20 },
];

const ROUTE_DISTRIBUTION_DATA = [
  { name: 'Pristina - Prizren', value: 45, color: '#10b981' },
  { name: 'Pristina - Ferizaj', value: 25, color: '#0d9488' },
  { name: 'Gjilan - Pristina', value: 15, color: '#0284c7' },
  { name: 'Peja - Pristina', value: 15, color: '#6366f1' },
];

export const DashboardChart: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Monthly Financial & Environmental Savings Bar Chart */}
      <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Monthly Savings & CO₂ Reduction Trend</h3>
            <p className="text-xs text-slate-500">
              Estimated accumulated savings ($) and CO₂ emissions offset (kg)
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            2026 Season
          </span>
        </div>

        <div className="h-64 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MONTHLY_SAVINGS_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorCO2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '12px',
                  color: '#fff',
                  border: 'none',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
                  fontSize: '12px',
                }}
                formatter={(value: any, name: any) => [
                  name === 'savings' ? `$${value}` : `${value} kg`,
                  name === 'savings' ? 'Money Saved' : 'CO₂ Offset',
                ]}
              />
              <Area
                type="monotone"
                dataKey="savings"
                stroke="#10b981"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorSavings)"
              />
              <Area
                type="monotone"
                dataKey="co2Saved"
                stroke="#0d9488"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorCO2)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Route Distribution Donut Chart */}
      <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 mb-1">Top Commute Corridors</h3>
          <p className="text-xs text-slate-500 mb-4">
            Percentage of community rides by popular route
          </p>

          <div className="h-52 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ROUTE_DISTRIBUTION_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {ROUTE_DISTRIBUTION_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderRadius: '8px',
                    color: '#fff',
                    border: 'none',
                    fontSize: '11px',
                  }}
                  formatter={(value: any) => [`${value}%`, 'Share']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
          {ROUTE_DISTRIBUTION_DATA.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="font-semibold text-slate-700">{item.name}</span>
              </div>
              <span className="font-bold text-slate-900">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
